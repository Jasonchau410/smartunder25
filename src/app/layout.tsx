import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartUnder25.com | Curated Gifts, Kids Toys, Party Games & Books ($5–$150)",
  description:
    "Browse 66 hand-picked, top-rated Amazon US bestsellers across Kids Toys, Party & Board Games, Books, Birthday Gifts, and Desk Gadgets — from $5 to $150.",
  openGraph: {
    title: "SmartUnder25.com — 66 Curated Amazon Picks Across Toys, Games, Books & Gifts",
    description:
      "Clean, fast gift discovery sorted by category and budget ($10 to $150) with verified ratings and direct Amazon US links.",
    url: "https://smartunder25.com",
    siteName: "SmartUnder25",
    type: "website",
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
      </body>
    </html>
  );
}
