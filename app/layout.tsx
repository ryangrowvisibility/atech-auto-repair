import type { Metadata } from "next";
import { Zilla_Slab, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const zillaSlab = Zilla_Slab({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Atech Auto Repair — Daly City's Most-Reviewed Honest Mechanic",
  description:
    "25+ years on Mission Street. 4.9 stars across 468 Google reviews. Alex explains every repair before he touches your car. Foreign, domestic, and classic. Daly City, San Francisco, Colma, South San Francisco, Brisbane.",
  openGraph: {
    title: "Atech Auto Repair — Honest Service Since 1999",
    description:
      "Daly City's most-reviewed independent shop. Foreign, domestic, classic. (415) 337-5425.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${zillaSlab.variable} ${hanken.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col font-body">{children}</body>
    </html>
  );
}
