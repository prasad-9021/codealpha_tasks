import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { loadBoard, type ScoreRow } from "@/lib/storage";
import { play } from "@/lib/sound";

const TITLE = "Leaderboard — Top 10 HangMaster AI Players";
const DESCRIPTION =
  "The local top 10 HangMaster AI scores with player name, points, time, category and difficulty for every run.";

export const Route = createFileRoute("/leaderboard")({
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
  component: LeaderboardPage,
});

const MEDALS = ["🥇", "🥈", "🥉"];

function LeaderboardPage() {
  const [rows, setRows] = useState<ScoreRow[]>([]);

  useEffect(() => {
    setRows(loadBoard());
  }, []);

  const clear = () => {
    play("click");
    window.localStorage.removeItem("hangmaster.leaderboard.v1");
    setRows([]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-center font-display text-4xl font-black sm:text-5xl">
        <span className="gold-text">Leaderboard</span>
      </h1>
      <p className="mt-3 text-center text-muted-foreground">
        Top 10 winning runs, stored privately in your browser.
      </p>

      {rows.length === 0 ? (
        <div className="glass mt-10 p-12 text-center">
          <p className="text-5xl" aria-hidden="true">🏁</p>
          <h2 className="mt-4 font-display text-xl font-bold">No scores yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Win a round to claim first place.</p>
          <Link to="/game" className="btn-neon mt-7">Play now</Link>
        </div>
      ) : (
        <>
          <div className="glass mt-10 overflow-x-auto p-2 sm:p-4">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  <th className="px-3 py-3">#</th>
                  <th className="px-3 py-3">Player</th>
                  <th className="px-3 py-3">Score</th>
                  <th className="px-3 py-3">Time</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Difficulty</th>
                  <th className="px-3 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={r.id}
                    className={`rounded-xl transition-colors hover:bg-secondary/40 ${
                      i < 3 ? "bg-primary/5" : ""
                    }`}
                  >
                    <td className="px-3 py-3 font-display font-bold">{MEDALS[i] ?? i + 1}</td>
                    <td className="px-3 py-3 font-semibold">{r.name}</td>
                    <td className="px-3 py-3 font-display font-black neon-text">{r.score}</td>
                    <td className="px-3 py-3 text-muted-foreground">{r.timeTaken}s</td>
                    <td className="px-3 py-3 text-muted-foreground">{r.category}</td>
                    <td className="px-3 py-3 capitalize text-muted-foreground">{r.difficulty}</td>
                    <td className="px-3 py-3 text-muted-foreground">
                      {new Date(r.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/game" className="btn-neon">Beat this score</Link>
            <button type="button" onClick={clear} className="btn-ghost">Clear leaderboard</button>
          </div>
        </>
      )}
    </div>
  );
}
