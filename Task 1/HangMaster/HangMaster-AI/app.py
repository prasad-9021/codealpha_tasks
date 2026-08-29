"""
HangMaster AI — Flask edition
=============================

A premium Hangman web game served by Flask + Jinja2 templates.
Game state lives in the signed Flask session; no database is required.

Run:
    pip install -r requirements.txt
    python app.py
    open http://127.0.0.1:5000
"""

from __future__ import annotations

import os
import random
import time
from typing import Any

from flask import (
    Flask,
    jsonify,
    redirect,
    render_template,
    request,
    session,
    url_for,
)

from game_data import CATEGORIES, DIFFICULTIES, LOSS_ROASTS, MAX_WRONG, WIN_QUOTES

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "hangmaster-ai-dev-secret-change-me")


# --------------------------------------------------------------------------- #
# Helpers                                                                      #
# --------------------------------------------------------------------------- #
def get_difficulty(name: str) -> dict[str, Any]:
    """Return the difficulty config, defaulting to medium."""
    return DIFFICULTIES.get(name, DIFFICULTIES["medium"])


def words_for(category_id: str, difficulty: str) -> list[dict[str, str]]:
    """Filter a category's words by the length window of the difficulty."""
    category = CATEGORIES.get(category_id, next(iter(CATEGORIES.values())))
    cfg = get_difficulty(difficulty)
    pool = [
        w
        for w in category["words"]
        if cfg["min_length"] <= len(w["word"]) <= cfg["max_length"]
    ]
    return pool or category["words"]


def pick_word(category_id: str, difficulty: str, mode: str) -> tuple[str, dict[str, str]]:
    """Choose the round's category and word based on the selected mode."""
    if mode == "daily":
        seed = int(time.strftime("%Y%m%d"))
        rng = random.Random(seed)
        category_id = rng.choice(list(CATEGORIES))
        pool = words_for(category_id, difficulty)
        return category_id, rng.choice(pool)

    if mode in ("lucky", "mystery") or category_id not in CATEGORIES:
        category_id = random.choice(list(CATEGORIES))

    return category_id, random.choice(words_for(category_id, difficulty))


def new_game(category_id: str, difficulty: str, mode: str) -> dict[str, Any]:
    """Create a fresh game state dictionary and store it in the session."""
    category_id, entry = pick_word(category_id, difficulty, mode)
    cfg = get_difficulty(difficulty)
    state: dict[str, Any] = {
        "word": entry["word"],
        "hint": entry["hint"],
        "category": category_id,
        "difficulty": difficulty,
        "mode": mode,
        "guessed": [],
        "wrong": 0,
        "hints_used": 0,
        "reveals_used": 0,
        "started_at": time.time(),
        "seconds": cfg["seconds"],
        "status": "live",
    }
    session["game"] = state
    return state


def masked(state: dict[str, Any]) -> str:
    """Render the word with unguessed letters hidden."""
    return " ".join(c if c in state["guessed"] else "_" for c in state["word"])


def seconds_left(state: dict[str, Any]) -> int:
    elapsed = int(time.time() - state["started_at"])
    return max(0, state["seconds"] - elapsed)


def compute_score(state: dict[str, Any], won: bool) -> int:
    """Score = (base + lives + time + combo - hints) x difficulty x mode bonus."""
    if not won:
        return 0
    cfg = get_difficulty(state["difficulty"])
    combo = session.get("streak", 0)
    base = round(len(state["word"]) * 12 * cfg["multiplier"])
    lives = (MAX_WRONG - state["wrong"]) * 40
    timing = round(seconds_left(state) * 2.5)
    combo_bonus = min(combo, 10) * 35
    penalty = state["hints_used"] * 45
    subtotal = max(0, base + lives + timing + combo_bonus - penalty)
    bonus = {"daily": 0.25, "lucky": 0.5}.get(state["mode"], 0.0)
    return int(subtotal * (1 + bonus))


def finish(state: dict[str, Any], won: bool, timed_out: bool = False) -> None:
    """Close out the round, update session counters and stash the summary."""
    state["status"] = "won" if won else "lost"
    score = compute_score(state, won)
    session["streak"] = session.get("streak", 0) + 1 if won else 0
    session["played"] = session.get("played", 0) + 1
    session["wins"] = session.get("wins", 0) + (1 if won else 0)
    session["losses"] = session.get("losses", 0) + (0 if won else 1)
    session["result"] = {
        "won": won,
        "timed_out": timed_out,
        "word": state["word"],
        "hint": state["hint"],
        "category": CATEGORIES[state["category"]]["name"],
        "difficulty": state["difficulty"],
        "mode": state["mode"],
        "score": score,
        "lives_left": MAX_WRONG - state["wrong"] if won else 0,
        "time_taken": state["seconds"] - seconds_left(state),
        "hints_used": state["hints_used"],
        "combo": session.get("streak", 0),
        "message": random.choice(WIN_QUOTES if won else LOSS_ROASTS),
    }
    session["game"] = state


def payload(state: dict[str, Any]) -> dict[str, Any]:
    """JSON payload consumed by static/js/script.js."""
    return {
        "masked": masked(state),
        "word": state["word"] if state["status"] != "live" else None,
        "guessed": state["guessed"],
        "wrong": state["wrong"],
        "lives": MAX_WRONG - state["wrong"],
        "status": state["status"],
        "seconds_left": seconds_left(state),
        "hints_left": get_difficulty(state["difficulty"])["hints"] - state["hints_used"],
        "reveals_left": get_difficulty(state["difficulty"])["reveals"] - state["reveals_used"],
        "hint": state["hint"] if state["hints_used"] > 0 else None,
    }


# --------------------------------------------------------------------------- #
# Page routes                                                                  #
# --------------------------------------------------------------------------- #
@app.route("/")
def index():
    """Landing page with hero, stats and category grid."""
    return render_template(
        "index.html",
        categories=CATEGORIES,
        difficulties=DIFFICULTIES,
        stats={
            "played": session.get("played", 0),
            "wins": session.get("wins", 0),
            "losses": session.get("losses", 0),
            "streak": session.get("streak", 0),
        },
    )


@app.route("/game", methods=["GET", "POST"])
def game():
    """Start a round (POST from the setup form) or resume the current one."""
    if request.method == "POST":
        state = new_game(
            request.form.get("category", "technology"),
            request.form.get("difficulty", "medium"),
            request.form.get("mode", "classic"),
        )
    else:
        state = session.get("game")
        if not state or state["status"] != "live":
            state = new_game("technology", "medium", "classic")

    return render_template(
        "game.html",
        state=state,
        masked=masked(state),
        category=CATEGORIES[state["category"]],
        difficulty=get_difficulty(state["difficulty"]),
        seconds_left=seconds_left(state),
        max_wrong=MAX_WRONG,
        alphabet=[chr(c) for c in range(97, 123)],
    )


@app.route("/result")
def result():
    """Score breakdown for the most recent round."""
    return render_template("result.html", result=session.get("result"))


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/contact", methods=["GET", "POST"])
def contact():
    sent = False
    if request.method == "POST":
        # A portfolio demo: the message is validated then discarded.
        sent = bool(request.form.get("message", "").strip())
    return render_template("contact.html", sent=sent)


@app.route("/privacy")
def privacy():
    return render_template("privacy.html")


# --------------------------------------------------------------------------- #
# JSON API used by the front-end                                               #
# --------------------------------------------------------------------------- #
@app.post("/api/guess")
def api_guess():
    """Register a single letter guess and return the updated game state."""
    state = session.get("game")
    if not state:
        return jsonify({"error": "no active game"}), 400

    letter = (request.json or {}).get("letter", "").lower()
    if len(letter) != 1 or not letter.isalpha():
        return jsonify({"error": "invalid letter"}), 400

    if state["status"] == "live" and letter not in state["guessed"]:
        state["guessed"].append(letter)
        if letter not in state["word"]:
            state["wrong"] += 1

        if all(c in state["guessed"] for c in state["word"]):
            finish(state, True)
        elif state["wrong"] >= MAX_WRONG:
            finish(state, False)
        elif seconds_left(state) <= 0:
            finish(state, False, timed_out=True)

    session["game"] = state
    return jsonify(payload(state))


@app.post("/api/hint")
def api_hint():
    """Spend a hint and reveal the word's clue."""
    state = session.get("game")
    if not state:
        return jsonify({"error": "no active game"}), 400
    cfg = get_difficulty(state["difficulty"])
    if state["hints_used"] < cfg["hints"]:
        state["hints_used"] += 1
    session["game"] = state
    return jsonify(payload(state))


@app.post("/api/reveal")
def api_reveal():
    """Spend the free reveal to unmask one random hidden letter."""
    state = session.get("game")
    if not state:
        return jsonify({"error": "no active game"}), 400
    cfg = get_difficulty(state["difficulty"])
    hidden = [c for c in set(state["word"]) if c not in state["guessed"]]
    if state["reveals_used"] < cfg["reveals"] and hidden:
        state["reveals_used"] += 1
        state["guessed"].append(random.choice(hidden))
        if all(c in state["guessed"] for c in state["word"]):
            finish(state, True)
    session["game"] = state
    return jsonify(payload(state))


@app.post("/api/timeout")
def api_timeout():
    """Called by the client when the countdown reaches zero."""
    state = session.get("game")
    if state and state["status"] == "live":
        finish(state, False, timed_out=True)
    return jsonify(payload(state)) if state else (jsonify({"error": "no game"}), 400)


@app.post("/api/skip")
def api_skip():
    """Abandon the current word and deal a new one with the same settings."""
    state = session.get("game") or {}
    new = new_game(
        state.get("category", "technology"),
        state.get("difficulty", "medium"),
        state.get("mode", "classic"),
    )
    return jsonify(payload(new))


@app.route("/api/state")
def api_state():
    state = session.get("game")
    return jsonify(payload(state)) if state else (jsonify({"error": "no game"}), 400)


# --------------------------------------------------------------------------- #
# Error handlers                                                               #
# --------------------------------------------------------------------------- #
@app.errorhandler(404)
def not_found(_error):
    return render_template("404.html"), 404


@app.errorhandler(500)
def server_error(_error):
    return render_template("404.html", server_error=True), 500


@app.route("/favicon.ico")
def favicon():
    return redirect(url_for("static", filename="images/favicon.svg"))


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
