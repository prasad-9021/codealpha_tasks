/** On-screen alphabet keyboard with correct / wrong state styling. */

import { ALPHABET } from "@/lib/game";

interface KeyboardProps {
  guessed: string[];
  word: string;
  disabled: boolean;
  onGuess: (letter: string) => void;
}

export function Keyboard({ guessed, word, disabled, onGuess }: KeyboardProps) {
  return (
    <div
      className="grid grid-cols-7 gap-1.5 sm:grid-cols-9 sm:gap-2"
      role="group"
      aria-label="Letter keyboard"
    >
      {ALPHABET.map((letter) => {
        const used = guessed.includes(letter);
        const hit = used && word.includes(letter);
        const miss = used && !word.includes(letter);
        return (
          <button
            key={letter}
            type="button"
            disabled={used || disabled}
            onClick={() => onGuess(letter)}
            aria-label={`Guess letter ${letter}`}
            className={[
              "key-tile uppercase",
              hit
                ? "border-success/70 bg-success/25 text-success animate-pop"
                : miss
                  ? "border-destructive/60 bg-destructive/20 text-destructive opacity-70"
                  : "",
              used || disabled ? "cursor-not-allowed" : "",
            ].join(" ")}
          >
            {letter}
          </button>
        );
      })}
    </div>
  );
}
