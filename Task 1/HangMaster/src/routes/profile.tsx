import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { levelFromXp } from "@/lib/game";
import {
  ACHIEVEMENTS,
  EMPTY_PROFILE,
  accuracy,
  favoriteCategory,
  loadProfile,
  saveProfile,
  type Profile,
} from "@/lib/storage";
import { play } from "@/lib/sound";

const TITLE = "Player Profile — HangMaster AI";
const DESCRIPTION =
  "Track your HangMaster AI career: games played, wins, losses, accuracy, best streak, favourite category, XP level and achievements.";

export const Route = createFileRoute("/profile")({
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
  component: ProfilePage,
});

function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);

  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  const level = levelFromXp(profile.xp);
  const pct = Math.round((level.into / level.needed) * 100);

  const rename = (username: string) => {
    const next = { ...profile, username };
    setProfile(next);
    saveProfile(next);
  };

  const reset = () => {
    play("click");
    saveProfile({ ...EMPTY_PROFILE, username: profile.username });
    setProfile({ ...EMPTY_PROFILE, username: profile.username });
  };

  const stats = [
    { label: "Games Played", value: profile.gamesPlayed },
    { label: "Wins", value: profile.wins },
    { label: "Losses", value: profile.losses },
    { label: "Accuracy", value: `${accuracy(profile)}%` },
    { label: "Current Streak", value: profile.currentStreak },
    { label: "Best Streak", value: profile.bestStreak },
    { label: "Total XP", value: profile.xp },
    { label: "Favourite Category", value: favoriteCategory(profile) },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-center font-display text-4xl font-black sm:text-5xl">
        Player <span className="neon-text">Profile</span>
      </h1>

      <section className="glass mt-10 p-7 animate-rise">
        <div className="flex flex-wrap items-center gap-5">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] font-display text-2xl font-black text-primary-foreground shadow-[var(--shadow-neon)]">
            {profile.username.charAt(0).toUpperCase() || "P"}
          </span>
          <div className="min-w-[220px] flex-1">
            <input
              value={profile.username}
              onChange={(e) => rename(e.target.value.slice(0, 18))}
              aria-label="Username"
              className="w-full rounded-full border border-input bg-secondary/50 px-5 py-2.5 font-display text-lg font-bold outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/40"
            />
            <div className="mt-3 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Level {level.level}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary/70">
                <div
                  className="h-full rounded-full bg-[image:var(--gradient-primary)] transition-[width] duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">
                {level.into}/{level.needed} XP
              </span>
            </div>
          </div>
        </div>
      </section>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass px-4 py-5 text-center">
            <dd className="font-display text-xl font-black neon-text">{s.value}</dd>
            <dt className="mt-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
              {s.label}
            </dt>
          </div>
        ))}
      </dl>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-black">Achievements</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {ACHIEVEMENTS.map((a) => {
            const earned = a.earned(profile);
            return (
              <article
                key={a.id}
                className={`glass flex items-center gap-4 p-4 transition-all ${
                  earned ? "border-accent/50" : "opacity-55 grayscale"
                }`}
              >
                <span className="text-2xl" aria-hidden="true">{a.icon}</span>
                <div>
                  <h3 className="font-display text-sm font-bold">{a.name}</h3>
                  <p className="text-xs text-muted-foreground">{a.description}</p>
                </div>
                {earned && <span className="ml-auto text-xs font-bold text-success">Unlocked</span>}
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link to="/game" className="btn-neon">Play a round</Link>
        <button type="button" onClick={reset} className="btn-ghost">Reset statistics</button>
      </div>
    </div>
  );
}
