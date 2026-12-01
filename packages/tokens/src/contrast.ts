const HEX6 = /^#([0-9a-f]{6})$/i;

function channel(value: number): number {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

/** Parses a six-digit hex color to RGB channels. */
export function parseHexColor(
  input: string,
): { r: number; g: number; b: number } | null {
  const match = HEX6.exec(input.trim());
  if (!match) return null;
  const hex = match[1];
  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  };
}

/** WCAG 2.x relative luminance for sRGB hex colors. */
export function relativeLuminance(hex: string): number | null {
  const rgb = parseHexColor(hex);
  if (!rgb) return null;
  return (
    0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b)
  );
}

/** Contrast ratio between two hex foreground/background colors (1–21). */
export function contrastRatio(
  foreground: string,
  background: string,
): number | null {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  if (l1 === null || l2 === null) return null;
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export type ContrastPair = {
  foreground: string;
  background: string;
  label: string;
};

const MIN_CONTRAST = 4.5;

export function meetsContrastRequirement(
  foreground: string,
  background: string,
  minimum = MIN_CONTRAST,
): boolean {
  const ratio = contrastRatio(foreground, background);
  if (ratio === null) return false;
  return ratio >= minimum;
}

export function validateContrastPairs(
  pairs: ContrastPair[],
  minimum = MIN_CONTRAST,
): {
  ok: boolean;
  failures: Array<{ pair: ContrastPair; ratio: number | null }>;
} {
  const failures: Array<{ pair: ContrastPair; ratio: number | null }> = [];
  for (const pair of pairs) {
    const ratio = contrastRatio(pair.foreground, pair.background);
    if (ratio === null || ratio < minimum) failures.push({ pair, ratio });
  }
  return { ok: failures.length === 0, failures };
}
