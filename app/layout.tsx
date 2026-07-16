import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { Shell } from "@/components/shell";
import "./globals.css";

// Styrene B and Copernicus are licensed, so these are the closest free stand-ins.
const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-serif-face" });

export const metadata: Metadata = {
  title: "Claude",
  description: "A frontend-only clone of the Claude interface.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // suppressHydrationWarning is required: next-themes writes the class before paint.
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <body className="antialiased">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
