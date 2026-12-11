import type { Metadata } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const kufi = Alexandria({ subsets: ["arabic", "latin"], weight: ["500", "600", "700"], variable: "--font-kufi" });
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600"], variable: "--font-plex" });

export const metadata: Metadata = {
  title: "الفنان آرت | شلالات ونوافير ولاندسكيب في مصر",
  description: "تصميم وتنفيذ الشلالات الصناعية والنوافير والبحيرات والبرجولات منذ 25 عامًا.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${kufi.variable} ${plex.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
