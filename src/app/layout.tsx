import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartUnder25.com | 170 Curated Gifts, Kids Toys, Party Games, Books & WFH Stress Relief",
  description:
    "Browse 170 hand-picked, top-rated Amazon US bestsellers across Kids Toys, Party & Board Games, Books, WFH Stress Relief, Birthday Gifts, and Desk Gadgets — from $5 to $150.",
  openGraph: {
    title: "SmartUnder25.com — 170 Curated Amazon Picks Across Toys, Games, Books & WFH Relief",
    description:
      "Clean, fast gift discovery sorted by category and budget ($10 to $150) with verified ratings, 10-second Gift Finder, and real prices.",
    url: "https://smartunder25.com",
    siteName: "SmartUnder25",
    type: "website",
  },
  other: {
    "p:domain_verify": "d6128c19a6489b84915176483d526a1d",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased selection:bg-amber-300 selection:text-gray-950">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
