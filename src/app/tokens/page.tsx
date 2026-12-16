import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design tokens — Tetiana Tukash",
  robots: { index: false },
};

// Colors are read from globals.css so this page cannot drift from the tokens.
function readColors() {
  const css = readFileSync(
    join(process.cwd(), "src/app/globals.css"),
    "utf8",
  );
  return Object.fromEntries(
    [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})/g)].map(
      ([, name, hex]) => [name, hex],
    ),
  );
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// [foreground, background, WCAG AA minimum]: 4.5 for text, 3 for UI parts.
const pairs: [string, string, number][] = [
  ["ink", "canvas", 4.5],
  ["ink", "surface", 4.5],
  ["muted", "canvas", 4.5],
  ["muted", "surface", 4.5],
  ["accent", "canvas", 4.5],
  ["accent", "surface", 4.5],
  ["accent-hover", "canvas", 4.5],
  ["on-accent", "accent", 4.5],
  ["on-accent", "accent-hover", 4.5],
  ["line-strong", "canvas", 3],
  ["line-strong", "surface", 3],
];

// Class names are written out in full so Tailwind can find them.
const sizes = [
  ["display", "text-display font-serif"],
  ["2xl", "text-2xl font-serif"],
  ["xl", "text-xl font-serif"],
  ["lg", "text-lg"],
  ["base", "text-base"],
  ["sm", "text-sm"],
];

export default function TokensPage() {
  const colors = readColors();

  return (
    <main className="mx-auto max-w-page px-gutter py-section">
      <h1 className="text-display">Design tokens</h1>

      <h2 className="mt-section text-2xl">Color</h2>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {Object.entries(colors).map(([name, hex]) => (
          <li
            key={name}
            className="rounded-md border border-line bg-surface p-3"
          >
            <div
              className="h-16 rounded-sm border border-line"
              style={{ background: hex }}
            />
            <p className="mt-2">{name}</p>
            <p className="text-sm text-muted">{hex}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-section text-2xl">Contrast</h2>
      <ul className="mt-6 max-w-text divide-y divide-line">
        {pairs.map(([fg, bg, min]) => {
          const ratio = contrast(colors[fg], colors[bg]);
          return (
            <li key={`${fg}-${bg}`} className="flex justify-between gap-4 py-2">
              <span>
                {fg} on {bg}
              </span>
              <span>
                {ratio.toFixed(2)}:1 · {ratio >= min ? "passes" : "FAILS"} AA (
                {min}:1)
              </span>
            </li>
          );
        })}
      </ul>

      <h2 className="mt-section text-2xl">Type</h2>
      <ul className="mt-6 space-y-6">
        {sizes.map(([name, className]) => (
          <li key={name}>
            <p className="text-sm text-muted">{name}</p>
            <p className={className}>
              Libraries, archives and education · Žluťoučký kůň
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
