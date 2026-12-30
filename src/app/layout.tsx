import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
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
      <body>
        <div className="border-b border-line">
          <div className="mx-auto box-content max-w-page px-gutter">
            <Navigation />
          </div>
        </div>
        {children}
        <div id="contact" className="border-t border-line">
          <div className="mx-auto box-content max-w-page px-gutter">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
