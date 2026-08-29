/** Persistent chrome: navigation bar, footer, sound toggle, cursor and loader. */

import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { isMuted, play, setMuted, startMusic, stopMusic } from "@/lib/sound";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/game", label: "Play" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SoundToggle() {
  const [muted, setMutedState] = useState(true);

  useEffect(() => {
    setMutedState(isMuted());
  }, []);

  const toggle = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    if (next) {
      stopMusic();
    } else {
      startMusic();
      play("click");
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? "Unmute sound" : "Mute sound"}
      className="btn-ghost !px-3.5 !py-2 text-sm"
    >
      <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
      <span className="hidden sm:inline">{muted ? "Muted" : "Sound"}</span>
    </button>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => play("click")}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[image:var(--gradient-primary)] font-display text-lg font-black text-primary-foreground shadow-[var(--shadow-neon)]">
            H
          </span>
          <span className="font-display text-base font-black tracking-tight sm:text-lg">
            HangMaster <span className="neon-text">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => play("click")}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              activeProps={{ className: "!text-foreground bg-secondary/70" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SoundToggle />
          <Link to="/game" className="btn-neon !px-4 !py-2 !text-xs" onClick={() => play("click")}>
            Play
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/70 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-display text-lg font-black">
            HangMaster <span className="neon-text">AI</span>
          </h3>
          <p className="mt-3 text-sm text-muted-foreground">
            A premium word-guessing arcade built as a full-stack portfolio project. Eight
            categories, three difficulties, XP, achievements and a local leaderboard.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-muted-foreground">
            Game
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/game" className="text-muted-foreground hover:text-primary">Play now</Link></li>
            <li><Link to="/leaderboard" className="text-muted-foreground hover:text-primary">Leaderboard</Link></li>
            <li><Link to="/profile" className="text-muted-foreground hover:text-primary">Player profile</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-muted-foreground">
            Project
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/about" className="text-muted-foreground hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            <li><Link to="/privacy" className="text-muted-foreground hover:text-primary">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-muted-foreground">
            Stack
          </h4>
          <p className="mt-3 text-sm text-muted-foreground">
            Playable build: TypeScript + Vite. A complete Flask / Jinja2 edition ships in the
            <code className="mx-1 rounded bg-secondary/70 px-1.5 py-0.5 text-xs">HangMaster-AI/</code>
            folder of the repository.
          </p>
        </div>
      </div>
      <div className="border-t border-border/60 px-4 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} HangMaster AI · Built for a Python internship portfolio · MIT License
      </div>
    </footer>
  );
}

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="hm-cursor hidden md:block"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${down ? 0.6 : 1})` }}
    />
  );
}

export function LoadingScreen() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setGone(true), 950);
    return () => window.clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500"
      aria-hidden="true"
    >
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-spin rounded-full border-2 border-border border-t-primary" />
        <p className="mt-5 font-display text-sm font-bold uppercase tracking-[0.35em] neon-text">
          HangMaster AI
        </p>
      </div>
    </div>
  );
}
