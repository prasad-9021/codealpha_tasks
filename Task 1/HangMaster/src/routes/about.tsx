import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "About HangMaster AI — Project & Tech Stack";
const DESCRIPTION =
  "How HangMaster AI was built: game design, scoring formula, the Flask/Jinja2 edition and the TypeScript playable build.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-4xl font-black sm:text-5xl">
        About <span className="neon-text">HangMaster AI</span>
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        A premium take on hangman built as an internship portfolio piece — designed to demonstrate
        game logic, state management, UI craft and clean, modular code.
      </p>

      <section className="glass mt-9 p-7">
        <h2 className="font-display text-xl font-bold">How a round works</h2>
        <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
          <li>• Pick one of four modes: Classic, Daily Challenge, Lucky Word or Mystery Category.</li>
          <li>• Pick one of eight categories, each holding 20+ curated words with hints.</li>
          <li>• Difficulty controls word length, hint count and the countdown (120 / 90 / 60s).</li>
          <li>• Six wrong guesses complete the gallows and end the round.</li>
          <li>• Wins bank XP, extend your combo streak and can unlock achievements.</li>
        </ul>
      </section>

      <section className="glass mt-6 p-7">
        <h2 className="font-display text-xl font-bold">Scoring formula</h2>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-secondary/50 p-4 text-xs leading-relaxed">
{`base       = word_length * 12 * difficulty_multiplier
lives      = lives_remaining * 40
time       = seconds_remaining * 2.5
combo      = min(streak, 10) * 35
penalty    = hints_used * 45
subtotal   = max(0, base + lives + time + combo - penalty)
mode_bonus = 25% (daily) | 50% (lucky) | 0%
total      = subtotal + mode_bonus`}
        </pre>
      </section>

      <section className="glass mt-6 p-7">
        <h2 className="font-display text-xl font-bold">Two editions, one game</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The build you are playing is the TypeScript/Vite edition so the game runs instantly in the
          browser. The repository also ships a complete{" "}
          <strong className="text-foreground">Python + Flask + Jinja2</strong> edition in the{" "}
          <code className="rounded bg-secondary/70 px-1.5 py-0.5 text-xs">HangMaster-AI/</code>{" "}
          folder: <code className="text-xs">app.py</code>, session-backed game state, the same word
          bank in Python dictionaries, Jinja templates, vanilla JS and hand-written CSS. Run it with{" "}
          <code className="rounded bg-secondary/70 px-1.5 py-0.5 text-xs">pip install -r requirements.txt</code>{" "}
          then <code className="rounded bg-secondary/70 px-1.5 py-0.5 text-xs">python app.py</code>.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/game" className="btn-neon">Play a round</Link>
        <Link to="/contact" className="btn-ghost">Get in touch</Link>
      </div>
    </div>
  );
}
