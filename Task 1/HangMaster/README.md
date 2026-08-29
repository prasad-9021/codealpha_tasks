# HangMaster AI

A polished, full-featured Hangman game with a neon glassmorphism UI — eight
word categories, three difficulties, combo streaks, XP/levels, achievements,
a local leaderboard and multiple game modes.

**Two editions live in this repository:**

- **Repository root** — a TypeScript / React / TanStack Start edition (this README).
- **[`HangMaster-AI/`](./HangMaster-AI)** — a Python / Flask / Jinja2 edition of the
  same game, sharing the identical word bank, rules and scoring formula. See
  [`HangMaster-AI/README.md`](./HangMaster-AI/README.md) for setup instructions.

## Features

- 8 word categories (Technology, Programming, Animals, Countries, Movies, Sports, Space, Science)
- Easy / Medium / Hard difficulty, each with its own timer, hint and reveal budget
- Classic, Daily Challenge, Lucky Word and Mystery Category modes
- Combo streaks, XP, levels and unlockable achievements
- Local leaderboard and player profile, persisted in the browser
- Clickable on-screen keyboard plus full physical keyboard support
- Synthesised sound effects (Web Audio — no binary audio assets)
- Fully responsive, animated UI with confetti, floating letters and a custom 404 page

## Technologies used

- [TanStack Start](https://tanstack.com/start) (React 19, file-based routing, SSR)
- TypeScript
- Tailwind CSS 4
- [shadcn/ui](https://ui.shadcn.com) component primitives (Radix UI + Tailwind)
- TanStack Query, TanStack Router
- Vite

## Installation

Requires Node.js (or [Bun](https://bun.sh)).

```bash
git clone <this-repository-url>
cd <repository-name>
npm install   # or: bun install
```

## Run locally

```bash
npm run dev   # or: bun run dev
```

The app is served with hot reload at the URL printed in your terminal.

## Build

```bash
npm run build     # production build
npm run preview   # preview the production build locally
```

## Linting & formatting

```bash
npm run lint
npm run format
```

## Environment variables

The TypeScript edition runs entirely client-side (state is persisted to
`localStorage`) and requires no environment variables. The Flask edition in
[`HangMaster-AI/`](./HangMaster-AI) documents its own configuration — see its README.

## Project structure

```
src/
├── components/     # UI components (Hangman board, keyboard, shell, etc.)
│   └── ui/         # shadcn/ui primitives
├── hooks/          # Reusable React hooks
├── lib/            # Game rules, word bank, storage, sound, error handling
├── routes/         # File-based routes (TanStack Router)
├── router.tsx      # Router setup
├── server.ts       # SSR entry / server error handling
├── start.ts        # Server middleware (CSRF, error handling)
└── styles.css      # Global styles

public/             # Static assets (favicon, robots.txt)
HangMaster-AI/       # Python/Flask edition of the same game
```
