import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Privacy Policy — HangMaster AI";
const DESCRIPTION =
  "HangMaster AI stores your profile, scores and settings only in your own browser. No accounts, no tracking, no third-party data sharing.";

export const Route = createFileRoute("/privacy")({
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
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "What we store",
    body: "Your chosen username, game statistics (games played, wins, losses, guess accuracy, streaks, XP), unlocked achievements, your top 10 scores and your sound preference.",
  },
  {
    title: "Where it is stored",
    body: "Entirely in your browser's localStorage on this device. Nothing is uploaded, no account is created and no server-side copy exists.",
  },
  {
    title: "Cookies and tracking",
    body: "HangMaster AI sets no advertising or analytics cookies and embeds no third-party trackers. The Flask edition uses a single signed session cookie purely to hold the in-progress word.",
  },
  {
    title: "Third parties",
    body: "Web fonts are requested from Google Fonts. Sound effects are synthesised in your browser with the Web Audio API, so no audio files are fetched.",
  },
  {
    title: "Your control",
    body: "Clear the leaderboard from the Leaderboard page, reset your statistics from the Profile page, or clear site data in your browser to remove everything instantly and permanently.",
  },
  {
    title: "Children's privacy",
    body: "The game is suitable for all ages and collects no personal information, so no age verification or parental consent flow is required.",
  },
];

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-4xl font-black sm:text-5xl">
        Privacy <span className="neon-text">Policy</span>
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: 29 July 2026</p>

      <div className="mt-9 space-y-4">
        {SECTIONS.map((s) => (
          <section key={s.title} className="glass p-6">
            <h2 className="font-display text-lg font-bold">{s.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/game" className="btn-neon">Back to the game</Link>
        <Link to="/contact" className="btn-ghost">Ask a question</Link>
      </div>
    </div>
  );
}
