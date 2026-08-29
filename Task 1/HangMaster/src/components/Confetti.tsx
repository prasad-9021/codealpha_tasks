/** Lightweight CSS confetti burst used on wins. */

import { useMemo } from "react";

const COLORS = [
  "var(--primary)",
  "var(--primary-glow)",
  "var(--accent)",
  "var(--success)",
  "var(--warning)",
];

export function Confetti({ pieces = 90 }: { pieces?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 2.2 + Math.random() * 1.6,
        dx: `${(Math.random() - 0.5) * 260}px`,
        size: 6 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        round: Math.random() > 0.6,
      })),
    [pieces],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {bits.map((b) => (
        <span
          key={b.id}
          className="absolute top-0 animate-confetti"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size * 1.6,
            background: b.color,
            borderRadius: b.round ? "999px" : "2px",
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
            ["--dx" as string]: b.dx,
          }}
        />
      ))}
    </div>
  );
}
