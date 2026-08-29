import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { play } from "@/lib/sound";

const TITLE = "Contact — HangMaster AI";
const DESCRIPTION =
  "Send feedback, bug reports, word suggestions or collaboration requests to the HangMaster AI team.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", topic: "Feedback", message: "" });
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || form.message.trim().length < 10) {
      setError("Please add your name, a valid email and a message of at least 10 characters.");
      return;
    }
    setError(null);
    play("correct");
    setSent(true);
  };

  const field =
    "mt-2 w-full rounded-2xl border border-input bg-secondary/50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/40";
  const label = "block text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground";

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="font-display text-4xl font-black sm:text-5xl">
        Contact <span className="neon-text">us</span>
      </h1>
      <p className="mt-4 text-muted-foreground">
        Found a bug, want a new category, or spotted a word that deserves to be in the bank? Tell us.
      </p>

      {sent ? (
        <div className="glass mt-9 animate-pop p-10 text-center">
          <span className="text-5xl" aria-hidden="true">✅</span>
          <h2 className="mt-4 font-display text-2xl font-bold">Message received</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Thanks {form.name.split(" ")[0]} — we'll reply to {form.email} shortly.
          </p>
          <button
            type="button"
            className="btn-ghost mt-7"
            onClick={() => {
              setSent(false);
              setForm({ name: "", email: "", topic: "Feedback", message: "" });
            }}
          >
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="glass mt-9 space-y-5 p-7" noValidate>
          <div>
            <label className={label} htmlFor="name">Name</label>
            <input
              id="name"
              className={field}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ada Lovelace"
            />
          </div>
          <div>
            <label className={label} htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className={field}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className={label} htmlFor="topic">Topic</label>
            <select
              id="topic"
              className={field}
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
            >
              <option>Feedback</option>
              <option>Bug report</option>
              <option>Word suggestion</option>
              <option>Collaboration</option>
            </select>
          </div>
          <div>
            <label className={label} htmlFor="message">Message</label>
            <textarea
              id="message"
              rows={5}
              className={field}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us what's on your mind…"
            />
          </div>

          {error && (
            <p className="animate-shake rounded-xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </p>
          )}

          <button type="submit" className="btn-neon w-full">Send message</button>
          <p className="text-center text-xs text-muted-foreground">
            This demo form validates locally and never transmits your data.
          </p>
        </form>
      )}
    </div>
  );
}
