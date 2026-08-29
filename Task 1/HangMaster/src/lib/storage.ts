/**
 * LocalStorage-backed persistence: player profile, leaderboard and achievements.
 * All reads are SSR-safe (they return defaults when `window` is unavailable).
 */

import type { Difficulty } from "./game";
import { levelFromXp } from "./game";

const PROFILE_KEY = "hangmaster.profile.v1";
const BOARD_KEY = "hangmaster.leaderboard.v1";
const SETTINGS_KEY = "hangmaster.settings.v1";

export interface Profile {
  username: string;
  gamesPlayed: number;
  wins: number;
  losses: number;
  correctGuesses: number;
  totalGuesses: number;
  currentStreak: number;
  bestStreak: number;
  xp: number;
  categoryPlays: Record<string, number>;
  achievements: string[];
  lastDaily: string | null;
}

export interface ScoreRow {
  id: string;
  name: string;
  score: number;
  timeTaken: number;
  category: string;
  difficulty: Difficulty;
  won: boolean;
  date: string;
}

export interface Settings {
  muted: boolean;
  volume: number;
}

export const EMPTY_PROFILE: Profile = {
  username: "Player One",
  gamesPlayed: 0,
  wins: 0,
  losses: 0,
  correctGuesses: 0,
  totalGuesses: 0,
  currentStreak: 0,
  bestStreak: 0,
  xp: 0,
  categoryPlays: {},
  achievements: [],
  lastDaily: null,
};

const isBrowser = () => typeof window !== "undefined";

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? ({ ...fallback, ...JSON.parse(raw) } as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — gameplay continues without persistence */
  }
}

export function loadProfile(): Profile {
  return read<Profile>(PROFILE_KEY, EMPTY_PROFILE);
}

export function saveProfile(profile: Profile) {
  write(PROFILE_KEY, profile);
}

export function loadBoard(): ScoreRow[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(BOARD_KEY);
    return raw ? (JSON.parse(raw) as ScoreRow[]) : [];
  } catch {
    return [];
  }
}

export function saveScore(row: ScoreRow): ScoreRow[] {
  const board = [...loadBoard(), row].sort((a, b) => b.score - a.score).slice(0, 10);
  write(BOARD_KEY, board);
  return board;
}

export function loadSettings(): Settings {
  return read<Settings>(SETTINGS_KEY, { muted: false, volume: 0.35 });
}

export function saveSettings(settings: Settings) {
  write(SETTINGS_KEY, settings);
}

export function accuracy(profile: Profile): number {
  if (profile.totalGuesses === 0) return 0;
  return Math.round((profile.correctGuesses / profile.totalGuesses) * 100);
}

export function favoriteCategory(profile: Profile): string {
  const entries = Object.entries(profile.categoryPlays);
  if (entries.length === 0) return "—";
  return entries.sort((a, b) => b[1] - a[1])[0][0];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: (p: Profile) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-blood",
    name: "First Blood",
    description: "Win your very first round",
    icon: "🎯",
    earned: (p) => p.wins >= 1,
  },
  {
    id: "hat-trick",
    name: "Hat Trick",
    description: "Win 3 rounds in a row",
    icon: "🔥",
    earned: (p) => p.bestStreak >= 3,
  },
  {
    id: "unstoppable",
    name: "Unstoppable",
    description: "Reach a 7-win streak",
    icon: "⚡",
    earned: (p) => p.bestStreak >= 7,
  },
  {
    id: "sharpshooter",
    name: "Sharpshooter",
    description: "Hold 70%+ guess accuracy over 10 games",
    icon: "🏹",
    earned: (p) => p.gamesPlayed >= 10 && accuracy(p) >= 70,
  },
  {
    id: "veteran",
    name: "Veteran",
    description: "Play 25 games",
    icon: "🛡️",
    earned: (p) => p.gamesPlayed >= 25,
  },
  {
    id: "scholar",
    name: "Scholar",
    description: "Reach level 5",
    icon: "🎓",
    earned: (p) => levelFromXp(p.xp).level >= 5,
  },
  {
    id: "daily-devotee",
    name: "Daily Devotee",
    description: "Complete a Daily Challenge",
    icon: "📅",
    earned: (p) => Boolean(p.lastDaily),
  },
  {
    id: "explorer",
    name: "Explorer",
    description: "Play in 5 different categories",
    icon: "🧭",
    earned: (p) => Object.keys(p.categoryPlays).length >= 5,
  },
];

export function earnedAchievements(profile: Profile): Achievement[] {
  return ACHIEVEMENTS.filter((a) => a.earned(profile));
}
