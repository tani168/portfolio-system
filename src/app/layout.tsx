import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tetiana Tukash — Portfolio",
  description:
    "Digital products for publishers, libraries, archives and education.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
