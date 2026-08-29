# 🎯 HangMaster AI — Premium Hangman Game

A production-quality, full-stack Hangman web game. Eight categories, 176 curated
words with hints, three difficulties, countdown timers, hints, free reveals,
combo streaks, XP, achievements, a local leaderboard and a neon glassmorphism UI.

> **Two editions in one repository**
> - **`HangMaster-AI/`** — the Python **Flask + Jinja2** edition (this README's focus).
> - **Repository root** — a TypeScript/Vite edition of the same game that runs in the
>   hosted preview, sharing the identical word bank, rules and scoring formula.

---

## ✨ Features

| Area | What you get |
| --- | --- |
| Categories | Technology, Programming, Animals, Countries, Movies, Sports, Space, Science — 20+ words each, every word with a hint |
| Difficulty | Easy (120s, 3 hints, short words), Medium (90s, 2 hints), Hard (60s, 1 hint, long words) |
| Modes | Classic · Daily Challenge (+25%) · Lucky Word (+50%) · Mystery Category |
| Gameplay | Clickable alphabet **and** physical keyboard input, 6 wrong guesses, animated SVG gallows, green pop on hits, red shake on misses, live lives counter |
| Helpers | Hint button, one free letter reveal, skip word, restart, play again, share score |
| Progression | Combo streak system, XP points, level curve, 8 unlockable achievements |
| Feedback | Random motivational quote after every win, playful roast after every loss |
| Leaderboard | Top 10 runs with player, score, time, category and difficulty |
| Profile | Username, games played, wins, losses, accuracy, best streak, favourite category |
| Sound | Synthesised Web Audio click / correct / wrong / win / lose cues, ambient loop and a mute toggle — no binary audio assets |
| Polish | Loading screen, animated cursor, floating letters, confetti, custom 404, favicon, SEO meta tags, fully responsive |

---

## 🖼️ Screenshots

| Landing | Gameplay | Result |
| --- | --- | --- |
| _`docs/screenshot-home.png`_ | _`docs/screenshot-game.png`_ | _`docs/screenshot-result.png`_ |

Capture your own with any screenshot tool and drop them into a `docs/` folder.

---

## ⚙️ Installation

```bash
git clone <your-repo-url>
cd HangMaster-AI

python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate

pip install -r requirements.txt
```

## ▶️ Run

```bash
python app.py
```

Open **http://127.0.0.1:5000**

Optional environment variables:

```bash
export SECRET_KEY="a-long-random-string"   # required in production
export PORT=5000
```

---

## 📁 Folder structure

```
HangMaster-AI/
├── app.py                 # Flask routes, session game state, JSON API
├── game_data.py           # Categories, words, hints, difficulties, quotes, roasts
├── requirements.txt
├── Procfile               # gunicorn entry point for Render / Railway / Heroku
├── LICENSE
├── README.md
├── static/
│   ├── css/style.css      # Full hand-written design system (no Bootstrap)
│   ├── js/script.js       # Game loop, timer, sounds, confetti, cursor, loader
│   ├── images/favicon.svg
│   └── sounds/README.md   # Why there are no audio files (Web Audio synthesis)
└── templates/
    ├── base.html          # Shared layout: head, nav, footer, loader, cursor
    ├── index.html         # Landing page: hero, stats, categories, setup form
    ├── game.html          # Gameplay screen
    ├── result.html        # Score breakdown, quote/roast, share
    ├── about.html
    ├── contact.html
    ├── privacy.html
    └── 404.html           # Custom 404 (also serves 500)
```

---

## 🔌 Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/` | Landing page |
| GET/POST | `/game` | Start or resume a round |
| GET | `/result` | Score breakdown for the last round |
| GET | `/about` | Project and architecture |
| GET/POST | `/contact` | Feedback form |
| GET | `/privacy` | Privacy policy |
| POST | `/api/guess` | Submit a letter, returns updated state |
| POST | `/api/hint` | Spend a hint |
| POST | `/api/reveal` | Spend the free reveal |
| POST | `/api/skip` | Deal a new word |
| POST | `/api/timeout` | Client reports the clock hit zero |
| GET | `/api/state` | Current game state |

The secret word is **never** sent to the browser while the round is live — the
client only receives the masked string, so the game cannot be cheated from
DevTools.

---

## 🧮 Scoring

```
base       = word_length * 12 * difficulty_multiplier   # easy 1.0, medium 1.6, hard 2.4
lives      = lives_remaining * 40
time       = seconds_remaining * 2.5
combo      = min(streak, 10) * 35
penalty    = hints_used * 45
subtotal   = max(0, base + lives + time + combo - penalty)
mode_bonus = 25% (daily) | 50% (lucky) | 0%
total      = subtotal + mode_bonus
```

---

## 🚀 Deployment

**Render / Railway**
1. Push the repository to GitHub.
2. Create a new Web Service pointing at this folder.
3. Build command: `pip install -r requirements.txt`
4. Start command: `gunicorn app:app`
5. Add the `SECRET_KEY` environment variable.

**PythonAnywhere**
1. Upload the folder, create a virtualenv, `pip install -r requirements.txt`.
2. In the Web tab set the WSGI file to import `app` from `app.py`.
3. Set the static files mapping `/static/` → `<project>/static`.

**Vercel** — add a `vercel.json` with `@vercel/python` pointing at `app.py`.

---

## 🔭 Future improvements

- Multiplayer duels over WebSockets
- Server-side leaderboard with SQLite/Postgres and user accounts
- AI-generated hints and dynamically expanded word banks
- Localisation into multiple languages
- Accessibility pass: full screen-reader narration of the gallows state
- Progressive Web App install + offline play

---

## 📄 License

MIT — see [LICENSE](LICENSE).
