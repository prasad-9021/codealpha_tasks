import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Confetti } from "@/components/Confetti";
import { loadLastResult, type LastResult } from "@/lib/result";
import { play } from "@/lib/sound";

const TITLE = "Round Result — HangMaster AI";
const DESCRIPTION =
  "See your HangMaster AI score breakdown: lives bonus, time bonus, combo multiplier, XP earned and unlocked achievements.";

export const Route = createFileRoute("/result")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: ResultPage,
});

function ResultPage() {
  const [result, setResult] = useState<LastResult | null>(null);
  const [ready, setReady] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    setResult(loadLastResult());
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted-foreground">Loading…</div>;
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="glass p-10">
          <h1 className="font-display text-3xl font-black">No round played yet</h1>
          <p className="mt-3 text-muted-foreground">Finish a game and your score breakdown lands here.</p>
          <Link to="/game" className="btn-neon mt-7">Play a round</Link>
        </div>
      </div>
    );
  }

  const rows: [string, number | string][] = [
    ["Base (word length × difficulty)", result.breakdown.base],
    ["Lives bonus", result.breakdown.lives],
    ["Time bonus", result.breakdown.time],
    ["Combo bonus", result.breakdown.combo],
    ["Hint penalty", -result.breakdown.hintPenalty],
    ["Mode bonus", result.breakdown.modeBonus],
  ];

  const share = async () => {
    play("click");
    const text = `I scored ${result.score} on HangMaster AI (${result.category} · ${result.difficulty}) — the word was "${result.word}". Can you beat it?`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "HangMaster AI", text });
      } else {
        await navigator.clipboard.writeText(text);
      }
      setShared(true);
      window.setTimeout(() => setShared(false), 2200);
    } catch {
      /* user dismissed the share sheet */
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      {result.won && <Confetti pieces={120} />}

      <div className="glass p-8 text-center animate-rise sm:p-12">
        <span className="text-6xl" aria-hidden="true">{result.won ? "🏆" : "💀"}</span>
        <h1 className="mt-5 font-display text-4xl font-black sm:text-5xl">
          {result.won ? <span className="neon-text">Victory</span> : <span className="text-destructive">Defeated</span>}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {result.timedOut ? "Time ran out. " : ""}
          {result.message}
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-5">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">The word was</p>
          <p className="mt-2 font-display text-3xl font-black uppercase gold-text">{result.word}</p>
          <p className="mt-2 text-sm text-muted-foreground">{result.hint}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Score", value: result.score },
            { label: "XP earned", value: `+${result.xpEarned}` },
            { label: "Level", value: result.level },
            { label: "Combo", value: `×${result.combo}` },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-secondary/40 px-3 py-4">
              <p className="font-display text-2xl font-black neon-text">{s.value}</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <dl className="mt-8 space-y-2 text-left text-sm">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-xl bg-secondary/30 px-4 py-2.5"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-display font-bold">{value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-xl border border-primary/40 bg-primary/10 px-4 py-3">
            <dt className="font-semibold">Total</dt>
            <dd className="font-display text-lg font-black neon-text">{result.score}</dd>
          </div>
        </dl>

        <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
          <Stat label="Category" value={result.category} />
          <Stat label="Difficulty" value={result.difficulty} />
          <Stat label="Time taken" value={`${result.timeTaken}s`} />
        </div>

        {result.unlocked.length > 0 && (
          <div className="mt-7 rounded-2xl border border-accent/40 bg-accent/10 p-5">
            <p className="font-display text-sm font-bold uppercase tracking-widest text-accent">
              Achievement unlocked
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {result.unlocked.map((a) => (
                <span
                  key={a.name}
                  className="animate-pop rounded-full border border-accent/50 px-4 py-1.5 text-sm"
                >
                  {a.icon} {a.name}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/game" className="btn-neon" onClick={() => play("click")}>▶ Play Again</Link>
          <button type="button" onClick={share} className="btn-ghost">
            {shared ? "✅ Copied!" : "📤 Share Score"}
          </button>
          <Link to="/leaderboard" className="btn-ghost">🏆 Leaderboard</Link>
          <Link to="/profile" className="btn-ghost">👤 Profile</Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/30 px-3 py-3">
      <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 font-semibold capitalize">{value}</p>
    </div>
  );
}
