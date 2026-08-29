/** Decorative floating alphabet particles for the hero background. */

import { useMemo } from "react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function FloatingLetters({ count = 18 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        char: LETTERS[Math.floor(Math.random() * LETTERS.length)],
        left: Math.random() * 96,
        top: Math.random() * 88,
        size: 1.4 + Math.random() * 3.4,
        delay: Math.random() * 6,
        duration: 6 + Math.random() * 8,
        opacity: 0.06 + Math.random() * 0.14,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((l) => (
        <span
          key={l.id}
          className="absolute font-display font-black text-primary animate-float select-none"
          style={{
            left: `${l.left}%`,
            top: `${l.top}%`,
            fontSize: `${l.size}rem`,
            opacity: l.opacity,
            animationDelay: `${l.delay}s`,
            animationDuration: `${l.duration}s`,
          }}
        >
          {l.char}
        </span>
      ))}
    </div>
  );
}
