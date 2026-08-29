/** Motivational quotes (wins) and playful roasts (losses). */

export const WIN_QUOTES = [
  "Vocabulary: sharpened. Ego: justified.",
  "Every word you crack rewires your brain a little.",
  "Champions are just players who guessed one more letter.",
  "That was pure pattern recognition. Beautiful.",
  "You didn't guess — you deduced.",
  "Genius is 1% inspiration, 99% not picking Q first.",
  "Small wins compound. Keep stacking them.",
  "The dictionary trembled slightly just now.",
  "Consistency beats talent. You had both.",
  "Language is a superpower and you just flexed it.",
];

export const LOSS_ROASTS = [
  "The word escaped. It's out there. Living its best life.",
  "Bold strategy: guessing every letter except the right ones.",
  "Even the stick figure is disappointed, and he has no face.",
  "Somewhere, a dictionary just laughed out loud.",
  "You had 26 options. You found the wrong ones with precision.",
  "That word will haunt your dreams. Politely.",
  "Statistically impressive. Just... in the wrong direction.",
  "Don't worry — vowels are overrated anyway. (They're not.)",
  "The gallows is now structurally complete. Congratulations?",
  "Skill issue. Affectionately.",
];

export function randomFrom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}
