
export type InvisibleCharType =
  | "hangul"
  | "zeroWidth"
  | "braille"
  | "halfwidth"
  | "space";

export const INVISIBLE_CHARS: Record<
  InvisibleCharType,
  {
    char: string;
    name: string;
    unicode: string;
    description: string;
  }
> = {
  hangul: {
    char: "\u3164",
    name: "Hangul Filler",
    unicode: "U+3164",
    description: "Most popular blank character.",
  },
  zeroWidth: {
    char: "\u200B",
    name: "Zero-Width Space",
    unicode: "U+200B",
    description: "Invisible zero-width character.",
  },
  braille: {
    char: "\u2800",
    name: "Braille Blank Pattern",
    unicode: "U+2800",
    description: "Braille blank symbol.",
  },
  halfwidth: {
    char: "\uFFA0",
    name: "Halfwidth Hangul Filler",
    unicode: "U+FFA0",
    description: "Shorter width blank character.",
  },
  space: {
    char: "\u0020",
    name: "Standard Space",
    unicode: "U+0020",
    description: "Standard space character.",
  },
};

export function generateInvisibleText(
  length: number = 1,
  type: InvisibleCharType = 'hangul'
): string {
  const safeLength = Math.min(
    10000,
    Math.max(1, Math.floor(Number(length) || 1))
  );

  const character = INVISIBLE_CHARS[type]?.char ?? '\u3164';

  return character.repeat(safeLength);
}
