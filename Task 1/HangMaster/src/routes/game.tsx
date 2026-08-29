import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Hangman } from "@/components/Hangman";
import { Keyboard } from "@/components/Keyboard";
import { Confetti } from "@/components/Confetti";
import { CATEGORIES, type Category } from "@/lib/words";
import {
  DIFFICULTIES,
  DIFFICULTY_MAP,
  MAX_WRONG,
  computeScore,
  isSolved,
  levelFromXp,
  pickWord,
  todayKey,
  xpForScore,
  type Difficulty,
  type GameMode,
} from "@/lib/game";
import { LOSS_ROASTS, WIN_QUOTES, randomFrom } from "@/lib/messages";
import {
  ACHIEVEMENTS,
  loadProfile,
  saveProfile,
  saveScore,
  type Profile,
  EMPTY_PROFILE,
} from "@/lib/storage";
import { play } from "@/lib/sound";
import type { LastResult } from "@/lib/result";
import { LAST_RESULT_KEY } from "@/lib/result";

const TITLE = "Play Hangman — HangMaster AI Arcade";
const DESCRIPTION =
  "Choose a category, set your difficulty and race the clock. Hints, reveals, combo streaks and XP in every round of HangMaster AI.";

interface GameSearch {
  category?: string;
  difficulty?: Difficulty;
  mode?: GameMode;
}

export const Route = createFileRoute("/game")({
  validateSearch: (search: Record<string, unknown>): GameSearch => ({
    category: typeof search.category === "string" ? search.category : undefined,
    difficulty: ["easy", "medium", "hard"].includes(String(search.difficulty))
      ? (search.difficulty as Difficulty)
      : undefined,
    mode: ["classic", "daily", "lucky", "mystery"].includes(String(search.mode))
      ? (search.mode as GameMode)
      : undefined,
  }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: GamePage,
});

const MODES: { id: GameMode; label: string; icon: string; text: string }[] = [
  { id: "classic", label: "Classic", icon: "🎮", text: "Your category, your rules" },
  { id: "daily", label: "Daily Challenge", icon: "📅", text: "Same word worldwide, +25% score" },
  { id: "lucky", label: "Lucky Word", icon: "🍀", text: "Random word, +50% score" },
  { id: "mystery", label: "Mystery Category", icon: "🎭", text: "Category hidden until the end" },
];

function GamePage() {
  const search = Route.useSearch();
  const navigate = useNavigate();

  const [phase, setPhase] = useState<"setup" | "playing">("setup");
  const [mode, setMode] = useState<GameMode>(search.mode ?? "classic");
  const [categoryId, setCategoryId] = useState<string>(search.category ?? CATEGORIES[0].id);
  const [difficulty, setDifficulty] = useState<Difficulty>(search.difficulty ?? "medium");
  const [name, setName] = useState("Player One");

  useEffect(() => {
    const p = loadProfile();
    setName(p.username);
  }, []);

  if (phase === "setup") {
    return (
      <Setup
        mode={mode}
        setMode={setMode}
        categoryId={categoryId}
        setCategoryId={setCategoryId}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        name={name}
        setName={setName}
        onStart={() => {
          play("click");
          setPhase("playing");
        }}
      />
    );
  }

  return (
    <Round
      key={`${mode}-${categoryId}-${difficulty}`}
      mode={mode}
      categoryId={categoryId}
      difficulty={difficulty}
      playerName={name}
      onExit={() => setPhase("setup")}
      onFinish={() => navigate({ to: "/result" })}
    />
  );
}

/* ------------------------------ Setup screen ------------------------------ */

interface SetupProps {
  mode: GameMode;
  setMode: (m: GameMode) => void;
  categoryId: string;
  setCategoryId: (c: string) => void;
  difficulty: Difficulty;
  setDifficulty: (d: Difficulty) => void;
  name: string;
  setName: (n: string) => void;
  onStart: () => void;
}

function Setup(props: SetupProps) {
  const catDisabled = props.mode !== "classic";

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="text-center font-display text-4xl font-black sm:text-5xl">
        Configure your <span className="neon-text">round</span>
      </h1>
      <p className="mt-3 text-center text-muted-foreground">
        Pick a mode, a category and how much pain you can handle.
      </p>

      <section className="glass mt-10 p-6 animate-rise">
        <h2 className="font-display text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">
          1 · Game mode
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                play("click");
                props.setMode(m.id);
              }}
              className={`rounded-2xl border p-4 text-left transition-all hover:-translate-y-1 ${
                props.mode === m.id
                  ? "border-primary bg-primary/15 shadow-[var(--shadow-neon)]"
                  : "border-border bg-secondary/40"
              }`}
            >
              <span className="text-xl" aria-hidden="true">{m.icon}</span>
              <p className="mt-2 font-display text-sm font-bold">{m.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{m.text}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="glass mt-6 p-6 animate-rise" style={{ animationDelay: "80ms" }}>
        <h2 className="font-display text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">
          2 · Category {catDisabled && <span className="text-primary">(chosen for you in this mode)</span>}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              disabled={catDisabled}
              onClick={() => {
                play("click");
                props.setCategoryId(c.id);
              }}
              className={`rounded-2xl border p-4 text-left transition-all disabled:opacity-40 ${
                props.categoryId === c.id && !catDisabled
                  ? "border-primary bg-primary/15 shadow-[var(--shadow-neon)]"
                  : "border-border bg-secondary/40 hover:-translate-y-1"
              }`}
            >
              <span className="text-xl" aria-hidden="true">{c.icon}</span>
              <p className="mt-2 font-display text-sm font-bold">{c.name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{c.words.length} words</p>
            </button>
          ))}
        </div>
      </section>

      <section className="glass mt-6 p-6 animate-rise" style={{ animationDelay: "160ms" }}>
        <h2 className="font-display text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">
          3 · Difficulty
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                play("click");
                props.setDifficulty(d.id);
              }}
              className={`rounded-2xl border p-5 text-left transition-all hover:-translate-y-1 ${
                props.difficulty === d.id
                  ? "border-primary bg-primary/15 shadow-[var(--shadow-neon)]"
                  : "border-border bg-secondary/40"
              }`}
            >
              <p className="font-display text-lg font-bold gold-text">{d.label}</p>
              <p className="mt-1.5 text-xs text-muted-foreground">{d.blurb}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-primary">
                Score ×{d.multiplier}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="glass mt-6 flex flex-col items-center gap-4 p-6 sm:flex-row sm:justify-between">
        <label className="w-full sm:w-auto">
          <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
            Player name
          </span>
          <input
            value={props.name}
            onChange={(e) => props.setName(e.target.value.slice(0, 18))}
            className="mt-2 w-full rounded-full border border-input bg-secondary/50 px-5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/40 sm:w-64"
            placeholder="Your name"
          />
        </label>
        <button type="button" onClick={props.onStart} className="btn-neon !px-10 !py-4">
          Start Round
        </button>
      </section>
    </div>
  );
}

/* ------------------------------- Live round ------------------------------- */

interface RoundProps {
  mode: GameMode;
  categoryId: string;
  difficulty: Difficulty;
  playerName: string;
  onExit: () => void;
  onFinish: () => void;
}

function Round({ mode, categoryId, difficulty, playerName, onExit, onFinish }: RoundProps) {
  const cfg = DIFFICULTY_MAP[difficulty];

  const [round, setRound] = useState(0);
  const picked = useMemo(
    () => pickWord(categoryId, difficulty, mode),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [categoryId, difficulty, mode, round],
  );
  const word = picked.entry.word;

  const [guessed, setGuessed] = useState<string[]>([]);
  const [wrong, setWrong] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(cfg.seconds);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [revealsUsed, setRevealsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<"live" | "won" | "lost">("live");
  const [shake, setShake] = useState(false);
  const [combo, setCombo] = useState(0);
  const finished = useRef(false);

  useEffect(() => {
    const stored = loadProfile();
    setCombo(stored.currentStreak);
  }, []);

  const resetRound = useCallback(() => {
    setGuessed([]);
    setWrong(0);
    setSecondsLeft(DIFFICULTY_MAP[difficulty].seconds);
    setHintsUsed(0);
    setRevealsUsed(0);
    setShowHint(false);
    setStatus("live");
    finished.current = false;
    setRound((r) => r + 1);
  }, [difficulty]);

  /* Persist the outcome, update the profile and hand off to /result. */
  const endRound = useCallback(
    (won: boolean, timeOut = false) => {
      if (finished.current) return;
      finished.current = true;
      setStatus(won ? "won" : "lost");
      play(won ? "win" : "lose");

      const livesLeft = MAX_WRONG - wrong;
      const breakdown = computeScore({
        difficulty,
        livesLeft: won ? livesLeft : 0,
        secondsLeft: won ? secondsLeft : 0,
        hintsUsed,
        combo: won ? combo : 0,
        wordLength: word.length,
        mode,
      });
      const score = won ? breakdown.total : 0;

      const before = loadProfile();
      const correctGuesses = guessed.filter((g) => word.includes(g)).length;
      const updated: Profile = {
        ...before,
        username: playerName || before.username,
        gamesPlayed: before.gamesPlayed + 1,
        wins: before.wins + (won ? 1 : 0),
        losses: before.losses + (won ? 0 : 1),
        correctGuesses: before.correctGuesses + correctGuesses,
        totalGuesses: before.totalGuesses + guessed.length,
        currentStreak: won ? before.currentStreak + 1 : 0,
        bestStreak: Math.max(before.bestStreak, won ? before.currentStreak + 1 : 0),
        xp: before.xp + xpForScore(score, won),
        categoryPlays: {
          ...before.categoryPlays,
          [picked.category.name]: (before.categoryPlays[picked.category.name] ?? 0) + 1,
        },
        lastDaily: mode === "daily" ? todayKey() : before.lastDaily,
        achievements: before.achievements,
      };
      const unlocked = ACHIEVEMENTS.filter(
        (a) => a.earned(updated) && !before.achievements.includes(a.id),
      );
      updated.achievements = [...before.achievements, ...unlocked.map((a) => a.id)];
      saveProfile(updated);

      const timeTaken = cfg.seconds - secondsLeft;
      if (won) {
        saveScore({
          id: `${Date.now()}`,
          name: updated.username,
          score,
          timeTaken,
          category: picked.category.name,
          difficulty,
          won,
          date: new Date().toISOString(),
        });
      }

      const result: LastResult = {
        won,
        timedOut: timeOut,
        word,
        hint: picked.entry.hint,
        category: picked.category.name,
        difficulty,
        mode,
        score,
        breakdown,
        livesLeft: won ? livesLeft : 0,
        timeTaken,
        hintsUsed,
        combo: won ? combo + 1 : 0,
        message: won ? randomFrom(WIN_QUOTES) : randomFrom(LOSS_ROASTS),
        xpEarned: xpForScore(score, won),
        level: levelFromXp(updated.xp).level,
        unlocked: unlocked.map((a) => ({ name: a.name, icon: a.icon })),
        playerName: updated.username,
        date: new Date().toISOString(),
      };
      if (typeof window !== "undefined") {
        window.localStorage.setItem(LAST_RESULT_KEY, JSON.stringify(result));
      }

      window.setTimeout(onFinish, won ? 1600 : 1200);
    },
    [
      cfg.seconds,
      combo,
      difficulty,
      guessed,
      hintsUsed,
      mode,
      onFinish,
      picked,
      playerName,
      secondsLeft,
      word,
      wrong,
    ],
  );

  const guess = useCallback(
    (letter: string) => {
      if (status !== "live" || guessed.includes(letter)) return;
      const next = [...guessed, letter];
      setGuessed(next);

      if (word.includes(letter)) {
        play("correct");
        if (isSolved(word, next)) endRound(true);
      } else {
        play("wrong");
        setShake(true);
        window.setTimeout(() => setShake(false), 450);
        const nextWrong = wrong + 1;
        setWrong(nextWrong);
        if (nextWrong >= MAX_WRONG) endRound(false);
      }
    },
    [endRound, guessed, status, word, wrong],
  );

  /* Physical keyboard support */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (/^[a-z]$/.test(key)) guess(key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guess]);

  /* Countdown timer */
  useEffect(() => {
    if (status !== "live") return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          endRound(false, true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [status, endRound]);

  const useHint = () => {
    if (hintsUsed >= cfg.hints || status !== "live") return;
    play("hint");
    setHintsUsed((h) => h + 1);
    setShowHint(true);
  };

  const useReveal = () => {
    if (revealsUsed >= cfg.reveals || status !== "live") return;
    const hidden = word.split("").filter((c) => !guessed.includes(c));
    if (hidden.length === 0) return;
    play("hint");
    setRevealsUsed((r) => r + 1);
    const letter = hidden[Math.floor(Math.random() * hidden.length)];
    const next = [...guessed, letter];
    setGuessed(next);
    if (isSolved(word, next)) endRound(true);
  };

  const skipWord = () => {
    play("click");
    resetRound();
  };

  const lives = MAX_WRONG - wrong;
  const timePct = (secondsLeft / cfg.seconds) * 100;
  const lowTime = secondsLeft <= 10;
  const letters = word.split("");
  const hideCategory = mode === "mystery" && status === "live";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {status === "won" && <Confetti />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest">
          <span className="rounded-full border border-border bg-secondary/50 px-3 py-1.5">
            {hideCategory ? "🎭 Mystery" : `${picked.category.icon} ${picked.category.name}`}
          </span>
          <span className="rounded-full border border-border bg-secondary/50 px-3 py-1.5">
            {cfg.label}
          </span>
          <span className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-primary">
            Combo ×{combo || 0}
          </span>
        </div>
        <button type="button" onClick={onExit} className="btn-ghost !py-2 !text-xs">
          ⚙ Change setup
        </button>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,340px)_1fr]">
        <div className="glass flex flex-col items-center p-6">
          <div className="h-56 w-full sm:h-64">
            <Hangman wrong={wrong} lost={status === "lost"} />
          </div>
          <div className="mt-3 flex gap-1.5" aria-label={`${lives} lives remaining`}>
            {Array.from({ length: MAX_WRONG }, (_, i) => (
              <span
                key={i}
                className={`text-xl transition-all ${i < lives ? "" : "opacity-25 grayscale"}`}
                aria-hidden="true"
              >
                ❤️
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
            {lives} lives left
          </p>
        </div>

        <div className="glass flex flex-col gap-6 p-6">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span>Time remaining</span>
              <span className={lowTime ? "text-destructive" : "text-primary"}>
                {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:
                {String(secondsLeft % 60).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-secondary/70">
              <div
                className={`h-full rounded-full transition-[width] duration-1000 ease-linear ${
                  lowTime ? "bg-destructive animate-glow-pulse" : "bg-[image:var(--gradient-primary)]"
                }`}
                style={{ width: `${timePct}%` }}
              />
            </div>
          </div>

          <div
            className={`flex flex-wrap items-end justify-center gap-2 sm:gap-3 ${shake ? "animate-shake" : ""}`}
            aria-label="Word to guess"
          >
            {letters.map((ch, i) => {
              const revealed = guessed.includes(ch) || status !== "live";
              return (
                <span
                  key={`${ch}-${i}`}
                  className={`grid h-12 w-9 place-items-center rounded-lg border-b-2 font-display text-2xl font-black uppercase transition-all sm:h-14 sm:w-11 sm:text-3xl ${
                    revealed
                      ? guessed.includes(ch)
                        ? "border-success text-success animate-pop"
                        : "border-destructive text-destructive animate-pop"
                      : "border-primary/60 text-muted-foreground/40"
                  }`}
                >
                  {revealed ? ch : "_"}
                </span>
              );
            })}
          </div>

          {showHint && (
            <p className="animate-pop rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-center text-sm text-accent">
              💡 {picked.entry.hint}
            </p>
          )}

          <Keyboard guessed={guessed} word={word} disabled={status !== "live"} onGuess={guess} />

          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={useHint}
              disabled={hintsUsed >= cfg.hints || status !== "live"}
              className="btn-ghost !py-2 !text-xs"
            >
              💡 Hint ({cfg.hints - hintsUsed})
            </button>
            <button
              type="button"
              onClick={useReveal}
              disabled={revealsUsed >= cfg.reveals || status !== "live"}
              className="btn-ghost !py-2 !text-xs"
            >
              🔓 Free Reveal ({cfg.reveals - revealsUsed})
            </button>
            <button
              type="button"
              onClick={skipWord}
              disabled={status !== "live"}
              className="btn-ghost !py-2 !text-xs"
            >
              ⏭ Skip Word
            </button>
            <button type="button" onClick={resetRound} className="btn-ghost !py-2 !text-xs">
              ↻ Restart
            </button>
            <Link to="/leaderboard" className="btn-ghost !py-2 !text-xs">
              🏆 Leaderboard
            </Link>
          </div>
        </div>
      </div>

      {status !== "live" && (
        <p className="mt-6 text-center font-display text-lg font-bold animate-pop">
          {status === "won" ? (
            <span className="text-success">Solved! Tallying your score…</span>
          ) : (
            <span className="text-destructive">The word was “{word}”…</span>
          )}
        </p>
      )}
    </div>
  );
}
