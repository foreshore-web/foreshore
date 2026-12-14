/* The logo letter, drawn as lines. Any other first letter shows the window without one. */
const LETTERS: Record<string, string> = {
  A: "M36 67 L50 41 L64 67 M42 59 H58",
  F: "M40 67 V41 H60 M40 54 H55",
};

/** The letter for a business name, or an empty path if it isn't drawn above. */
export const markPath = (name: string) => LETTERS[name.trim().charAt(0).toUpperCase()] ?? "";
