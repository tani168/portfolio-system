import { Inter, Literata } from "next/font/google";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

// opsz lets large headings use the display cut of the typeface.
export const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin", "latin-ext", "cyrillic"],
  axes: ["opsz"],
});
