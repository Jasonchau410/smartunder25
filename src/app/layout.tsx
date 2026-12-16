import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.smartunder25.com"),
  title: "SmartUnder25 | Best Gifts Under $25 & Christmas Gift Ideas",
  description:
    "Browse 170 hand-picked, top-rated Amazon US bestsellers across Kids Toys, Party & Board Games, Books, WFH Stress Relief, Birthday Gifts, and Desk Gadgets — from $5 to $150.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SmartUnder25.com — 170 Curated Amazon Picks Across Toys, Games, Books & WFH Relief",
    description:
      "Clean, fast gift discovery sorted by category and budget ($10 to $150) with verified ratings, 10-second Gift Finder, and real prices.",
    url: "https://www.smartunder25.com",
    siteName: "SmartUnder25",
    type: "website",
    images: [
      {
        url: "/og-cover.png",
        width: 1600,
        height: 900,
        alt: "SmartUnder25.com — 10-Second Gift Finder & 170 Hand-Picked Amazon Gifts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@smartunder25",
    creator: "@smartunder25",
    title: "SmartUnder25.com — 10-Second Gift Finder & 170 Curated Amazon Picks",
    description:
      "Stop scrolling past sponsored junk. Find top-rated gifts, kids toys, party games, books & WFH stress-relief toys under $25 in 10 seconds.",
    images: ["/og-cover.png"],
  },
  other: {
    "p:domain_verify": "d6128c19a6489b84915176483d526a1d",
  },
};

const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.smartunder25.com/#organization",
      name: "SmartUnder25",
      url: "https://www.smartunder25.com",
      logo: "https://www.smartunder25.com/og-cover.png",
      description:
        "Independent gift discovery website and 10-second Gift Finder curating 170+ top-rated Amazon US gifts, kids toys, party games, books, and WFH stress-relief desk toys.",
      sameAs: [
        "https://www.pinterest.com/SmartUnder25/",
        "https://www.instagram.com/smartunder25/",
        "https://www.youtube.com/@smartunder25",
        "https://x.com/smartunder25",
        "https://www.facebook.com/profile.php?id=61597530621563",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.smartunder25.com/#website",
      url: "https://www.smartunder25.com",
      name: "SmartUnder25",
      description:
        "10-Second Interactive Gift Finder and 25 curated Amazon US buying guides across Everyday Gifts, New Year's Eve, Valentine's Day, Christmas Gifts, White Elephant, Kids Toys, Party Games, Books, and WFH Desk Toys.",
      publisher: {
        "@id": "https://www.smartunder25.com/#organization",
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="impact-site-verification"
          content="6e757130-730f-4fe9-86e6-ee3c78d2e088"
          {...({ value: "6e757130-730f-4fe9-86e6-ee3c78d2e088" } as Record<string, string>)}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-amber-300 selection:text-gray-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_SCHEMA) }}
        />
        {children}
        <Analytics />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "zpnm2x62b1");`}
        </Script>
      </body>
    </html>
  );
}
