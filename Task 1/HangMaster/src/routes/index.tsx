import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FloatingLetters } from "@/components/FloatingLetters";
import { CATEGORIES } from "@/lib/words";
import { DIFFICULTIES, levelFromXp } from "@/lib/game";
import { loadProfile, type Profile, EMPTY_PROFILE, accuracy } from "@/lib/storage";
import { play } from "@/lib/sound";

const TITLE = "HangMaster AI — Premium Hangman Word Game";
const DESCRIPTION =
  "Play HangMaster AI: a neon hangman arcade with 8 categories, 3 difficulties, timers, hints, XP levels, achievements and a local leaderboard.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "hangman, word game, vocabulary game, flask game, python portfolio" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Landing,
});

const FEATURES = [
  { icon: "🎯", title: "8 Categories", text: "Technology, Programming, Animals, Countries, Movies, Sports, Space and Science — 170+ curated words." },
  { icon: "⏱️", title: "Beat the Clock", text: "120 / 90 / 60 second countdowns scale with the difficulty you pick." },
  { icon: "💡", title: "Hints & Reveals", text: "Spend a hint for a clue, or burn your single free reveal to unmask a letter." },
  { icon: "🔥", title: "Combo Streaks", text: "Consecutive wins stack a combo multiplier straight into your score." },
  { icon: "🏅", title: "XP & Achievements", text: "Earn XP, climb levels and unlock eight collectible achievements." },
  { icon: "📅", title: "Daily Challenge", text: "One shared word per day for every player, worth a 25% score bonus." },
];

function Landing() {
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);

  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  const level = levelFromXp(profile.xp);

  const stats = [
    { label: "Games Played", value: profile.gamesPlayed },
    { label: "Wins", value: profile.wins },
    { label: "Losses", value: profile.losses },
    { label: "Current Streak", value: profile.currentStreak },
  ];

  return (
    <div>
      <section className="relative overflow-hidden">
        <FloatingLetters />
        <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-20 text-center sm:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground animate-rise">
            <span className="h-2 w-2 rounded-full bg-success animate-glow-pulse" />
            Level {level.level} · {profile.xp} XP
          </span>

          <h1
            className="mt-7 font-display text-5xl font-black leading-[1.05] sm:text-7xl lg:text-8xl animate-rise"
            style={{ animationDelay: "80ms" }}
          >
            <span className="neon-text">HangMaster</span>{" "}
            <span className="gold-text">AI</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl animate-rise"
            style={{ animationDelay: "160ms" }}
          >
            Challenge Your Vocabulary — six lives, one ticking clock and a word that refuses to
            reveal itself.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-rise"
            style={{ animationDelay: "240ms" }}
          >
            <Link to="/game" className="btn-neon !px-10 !py-4 !text-base" onClick={() => play("click")}>
              ▶ Play Now
            </Link>
            <Link
              to="/game"
              search={{ mode: "daily" }}
              className="btn-ghost !px-7 !py-3.5"
              onClick={() => play("click")}
            >
              📅 Daily Challenge
            </Link>
          </div>

          <dl
            className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 animate-rise"
            style={{ animationDelay: "320ms" }}
          >
            {stats.map((s) => (
              <div key={s.label} className="glass px-4 py-6">
                <dd className="font-display text-3xl font-black neon-text">{s.value}</dd>
                <dt className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">
            Accuracy {accuracy(profile)}% · Best streak {profile.bestStreak}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-center font-display text-3xl font-black sm:text-4xl">
          Not your average <span className="neon-text">hangman</span>
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="glass group p-6 transition-transform hover:-translate-y-1.5">
              <span className="text-3xl" aria-hidden="true">{f.icon}</span>
              <h3 className="mt-4 font-display text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-black sm:text-4xl">Pick your arena</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to="/game"
              search={{ category: c.id }}
              onClick={() => play("click")}
              className="glass p-5 transition-all hover:-translate-y-1.5 hover:border-primary/60"
            >
              <span className="text-2xl" aria-hidden="true">{c.icon}</span>
              <h3 className="mt-3 font-display text-base font-bold">{c.name}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground">{c.blurb}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-primary">
                {c.words.length} words
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-8">
        <div className="glass p-8 text-center">
          <h2 className="font-display text-2xl font-black">Three ways to suffer</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {DIFFICULTIES.map((d) => (
              <div key={d.id} className="rounded-2xl border border-border bg-secondary/40 p-5">
                <p className="font-display text-lg font-bold gold-text">{d.label}</p>
                <p className="mt-2 text-xs text-muted-foreground">{d.blurb}</p>
                <p className="mt-3 font-display text-2xl font-black">×{d.multiplier}</p>
              </div>
            ))}
          </div>
          <Link to="/game" className="btn-neon mt-8" onClick={() => play("click")}>
            Start Playing
          </Link>
        </div>
      </section>
    </div>
  );
}
