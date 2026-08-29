/**
 * Core game rules: difficulty, word selection, scoring, XP and levels.
 * Pure functions only — no browser APIs here so it stays testable.
 */

import { CATEGORIES, CATEGORY_MAP, type Category, type WordEntry } from "./words";

export type Difficulty = "easy" | "medium" | "hard";

export interface DifficultyConfig {
  id: Difficulty;
  label: string;
  seconds: number;
  hints: number;
  reveals: number;
  minLength: number;
  maxLength: number;
  multiplier: number;
  blurb: string;
}

export const MAX_WRONG = 6;

export const DIFFICULTIES: DifficultyConfig[] = [
  {
    id: "easy",
    label: "Easy",
    seconds: 120,
    hints: 3,
    reveals: 1,
    minLength: 3,
    maxLength: 6,
    multiplier: 1,
    blurb: "Short words, 3 hints, 120 seconds",
  },
  {
    id: "medium",
    label: "Medium",
    seconds: 90,
    hints: 2,
    reveals: 1,
    minLength: 7,
    maxLength: 8,
    multiplier: 1.6,
    blurb: "Longer words, 2 hints, 90 seconds",
  },
  {
    id: "hard",
    label: "Hard",
    seconds: 60,
    hints: 1,
    reveals: 0,
    minLength: 9,
    maxLength: 30,
    multiplier: 2.4,
    blurb: "Long words, 1 hint, 60 seconds",
  },
];

export const DIFFICULTY_MAP: Record<Difficulty, DifficultyConfig> = Object.fromEntries(
  DIFFICULTIES.map((d) => [d.id, d]),
) as Record<Difficulty, DifficultyConfig>;

export type GameMode = "classic" | "daily" | "lucky" | "mystery";

export interface PickedWord {
  entry: WordEntry;
  category: Category;
}

/** Deterministic hash so the daily challenge is identical for everyone, all day. */
export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

export function todayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

function poolFor(category: Category, difficulty: Difficulty): WordEntry[] {
  const cfg = DIFFICULTY_MAP[difficulty];
  const filtered = category.words.filter(
    (w) => w.word.length >= cfg.minLength && w.word.length <= cfg.maxLength,
  );
  return filtered.length > 0 ? filtered : category.words;
}

/** Selects the word for a round based on category, difficulty and mode. */
export function pickWord(
  categoryId: string,
  difficulty: Difficulty,
  mode: GameMode = "classic",
): PickedWord {
  if (mode === "daily") {
    const seed = hashString(todayKey());
    const category = CATEGORIES[seed % CATEGORIES.length];
    const pool = poolFor(category, difficulty);
    return { entry: pool[seed % pool.length], category };
  }

  const category =
    mode === "mystery" || !CATEGORY_MAP[categoryId]
      ? CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]
      : CATEGORY_MAP[categoryId];

  const pool = poolFor(category, difficulty);
  return { entry: pool[Math.floor(Math.random() * pool.length)], category };
}

export interface ScoreInput {
  difficulty: Difficulty;
  livesLeft: number;
  secondsLeft: number;
  hintsUsed: number;
  combo: number;
  wordLength: number;
  mode: GameMode;
}

export interface ScoreBreakdown {
  base: number;
  lives: number;
  time: number;
  combo: number;
  hintPenalty: number;
  modeBonus: number;
  total: number;
}

/** Score = (base + lives + time + combo - hints) x difficulty x mode bonus. */
export function computeScore(input: ScoreInput): ScoreBreakdown {
  const cfg = DIFFICULTY_MAP[input.difficulty];
  const base = Math.round(input.wordLength * 12 * cfg.multiplier);
  const lives = input.livesLeft * 40;
  const time = Math.round(input.secondsLeft * 2.5);
  const combo = Math.min(input.combo, 10) * 35;
  const hintPenalty = input.hintsUsed * 45;
  const raw = Math.max(0, base + lives + time + combo - hintPenalty);
  const modeBonus =
    input.mode === "daily" ? Math.round(raw * 0.25) : input.mode === "lucky" ? Math.round(raw * 0.5) : 0;

  return {
    base,
    lives,
    time,
    combo,
    hintPenalty,
    modeBonus,
    total: raw + modeBonus,
  };
}

export function xpForScore(score: number, won: boolean): number {
  return won ? Math.round(score / 4) + 25 : 8;
}

export function levelFromXp(xp: number): { level: number; into: number; needed: number } {
  let level = 1;
  let remaining = xp;
  let needed = 120;
  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = Math.round(needed * 1.25);
  }
  return { level, into: remaining, needed };
}

export function maskedWord(word: string, guessed: string[]): string[] {
  return word.split("").map((ch) => (guessed.includes(ch) ? ch : ""));
}

export function isSolved(word: string, guessed: string[]): boolean {
  return word.split("").every((ch) => guessed.includes(ch));
}

export const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");
