/** Shape of the round summary handed from /game to /result via localStorage. */

import type { Difficulty, GameMode, ScoreBreakdown } from "./game";

export const LAST_RESULT_KEY = "hangmaster.lastResult.v1";

export interface LastResult {
  won: boolean;
  timedOut: boolean;
  word: string;
  hint: string;
  category: string;
  difficulty: Difficulty;
  mode: GameMode;
  score: number;
  breakdown: ScoreBreakdown;
  livesLeft: number;
  timeTaken: number;
  hintsUsed: number;
  combo: number;
  message: string;
  xpEarned: number;
  level: number;
  unlocked: { name: string; icon: string }[];
  playerName: string;
  date: string;
}

export function loadLastResult(): LastResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LAST_RESULT_KEY);
    return raw ? (JSON.parse(raw) as LastResult) : null;
  } catch {
    return null;
  }
}
