import type { Metadata } from "next";
import { inter, literata } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tetiana Tukash — Portfolio",
  description:
    "Digital products for publishers, libraries, archives and education.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${literata.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
