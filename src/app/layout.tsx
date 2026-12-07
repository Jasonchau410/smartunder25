import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartUnder25.com | Great Gifts, Toys & Smart Finds Under $25",
  description:
    "Curated birthday gifts, screen-free kids toys, clever desk gadgets, and party essentials — strictly under $25 with fast US Prime delivery on Amazon.",
  openGraph: {
    title: "SmartUnder25.com — Great Gifts & Smart Finds Strictly Under $25",
    description:
      "Zero decision fatigue. Hand-picked 4.5★+ rated gifts, toys, gadgets, and party picks strictly under $25 on Amazon US.",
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
