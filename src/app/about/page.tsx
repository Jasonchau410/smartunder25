import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gift,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { CATEGORIES, PRICE_UPDATED_LABEL, PRODUCTS } from "@/data/catalog";
import { GIFT_GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "About SmartUnder25 & How We Pick Products | SmartUnder25.com",
  description:
    "Learn how SmartUnder25 curates 170+ top-rated Amazon US gifts, kids toys, party games, books, and WFH desk stress-relief finds — with zero paid brand placements.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About SmartUnder25 & Editorial Methodology",
    description:
      "How we hand-pick 170+ high-rated gifts and everyday finds from $5 to $150 with zero sponsored clutter.",
    url: "https://www.smartunder25.com/about",
    type: "website",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About SmartUnder25",
    url: "https://www.smartunder25.com/about",
    description:
      "Editorial methodology and mission of SmartUnder25.com — an independent gift discovery site and 10-second Gift Finder for curated Amazon US picks.",
    mainEntity: {
      "@type": "Organization",
      name: "SmartUnder25",
      url: "https://www.smartunder25.com",
      founder: {
        "@type": "Person",
        name: "Jason C.",
        jobTitle: "Founder & Lead Gift Curator",
      },
      sameAs: [
        "https://www.pinterest.com/SmartUnder25/",
        "https://www.instagram.com/smartunder25/",
        "https://www.youtube.com/@smartunder25",
        "https://x.com/smartunder25",
        "https://www.facebook.com/profile.php?id=61597530621563",
      ],
    },
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-xs">
              <Gift className="h-4 w-4" />
            </span>
            <span className="text-base font-black tracking-tight text-slate-950">
              Smart<span className="text-amber-500">Under25</span>
            </span>
          </Link>

          <nav className="flex shrink-0 items-center gap-1.5 text-xs font-bold sm:gap-2">
            <Link
              href="/"
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-950 sm:px-3"
            >
              {`All ${PRODUCTS.length} Picks`}
            </Link>
            <Link
              href="/guides"
              className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-white hover:bg-slate-800 sm:px-3.5"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              <span>{`Gift Guides (${GIFT_GUIDES.length})`}</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200/80">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Independent Editorial Curation · Updated {PRICE_UPDATED_LABEL}
          </span>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Why we built SmartUnder25.com
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Shopping for a great gift under $25 shouldn&apos;t take two hours of
            scrolling past sponsored knockoffs and inflated reviews.{" "}
            <strong className="text-slate-900">SmartUnder25.com</strong> is an
            independent gift discovery site and 10-second Gift Finder built to
            surface proven, crowd-pleasing Amazon US products across{" "}
            {CATEGORIES.length - 1} core categories: Kids Toys, Party &amp;
            Board Games, Books, WFH Stress Relief, Birthday &amp; Everyday
            Gifts, and Desk Gadgets.
          </p>

          {/* Transparent Founder & Editorial Verification Box */}
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sm font-black text-amber-400 shadow-xs">
              JC
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-extrabold text-slate-950">
                  Jason C. — Founder &amp; Lead Curator
                </h2>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                  {`Last Catalog Audit: ${PRICE_UPDATED_LABEL}`}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                Hi, I&apos;m Jason C., founder of SmartUnder25.com. I built this
                site after getting tired of spending an hour scrolling past
                sponsored knockoffs every time I needed a quick $20 Secret Santa
                or kid&apos;s birthday gift. Rather than pretending I personally
                unboxed all {PRODUCTS.length} items, SmartUnder25 is 100%
                transparent: I audit Amazon US listings for real buyer review
                depth, read through critical 1-star to 3-star reviews to write
                honest <strong className="text-slate-800">Heads-up</strong>{" "}
                warnings (like missing batteries, click noise on Zoom calls, or
                sizing quirks), and verify current US prices before publishing.
                Any future hands-on tested items will be clearly badged with
                original photos and test dates.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: `${PRODUCTS.length}`, label: "Hand-Checked Products" },
              { value: `${GIFT_GUIDES.length}`, label: "Curated Gift Guides" },
              { value: "$5–$150", label: "Under-$25 Core + Upgrades" },
              { value: "0", label: "Paid Brand Placements" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-center"
              >
                <div className="text-2xl font-black text-slate-950">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selection Methodology */}
        <section
          id="methodology"
          className="mt-8 scroll-mt-24 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10"
        >
          <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            How we select every product
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Every product in our catalog passes four editorial checks before it
            appears in our Gift Finder or buying guides:
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                icon: Star,
                title: "1. Proven Review Depth",
                desc: "We prioritize products with strong real-world ratings (typically 4.5★+ with hundreds to tens of thousands of verified Amazon buyer reviews) rather than untested novelty listings.",
              },
              {
                icon: CheckCircle2,
                title: "2. High Giftability & Practical Use",
                desc: "Whether it is a screen-free toy for a 6-year-old's birthday party, a 15-minute family card game, or a silent fidget toy for Zoom calls, every item must actually get used—not gather dust.",
              },
              {
                icon: Sparkles,
                title: "3. Transparent Budget Tiers",
                desc: "Our core catalog centers on under-$25 winners (plus a $25 two-item Combo Builder), with clearly labeled $25–$150 upgrade picks when you want a milestone showstopper.",
              },
              {
                icon: ShieldCheck,
                title: "4. Editorial Independence",
                desc: "Brands cannot pay to appear on SmartUnder25.com. We are reader-supported through affiliate commissions only when you choose to purchase through our Amazon links.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5"
                >
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-950">
                    <Icon className="h-4 w-4 text-amber-600" />
                    {item.title}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Transparency & Social Links */}
        <section className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
          <h2 className="text-xl font-black tracking-tight text-slate-950">
            Reader Support &amp; Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            SmartUnder25.com is an independent project. As an Amazon Associate I
            earn from qualifying purchases. You can read our full{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-bold text-blue-700 hover:underline"
            >
              Affiliate Disclosure
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-bold text-blue-700 hover:underline"
            >
              Privacy Policy
            </Link>
            . Spot a broken link, outdated price, or a great under-$25 find we
            missed? Message our editorial desk directly on{" "}
            <a
              href="https://www.pinterest.com/SmartUnder25/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-700 hover:underline"
            >
              Pinterest (SmartUnder25)
            </a>
            ,{" "}
            <a
              href="https://www.instagram.com/smartunder25/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-700 hover:underline"
            >
              Instagram (@smartunder25)
            </a>
            ,{" "}
            <a
              href="https://www.youtube.com/@smartunder25"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-700 hover:underline"
            >
              YouTube (@smartunder25)
            </a>
            ,{" "}
            <a
              href="https://x.com/smartunder25"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-700 hover:underline"
            >
              X (@smartunder25)
            </a>
            , and{" "}
            <a
              href="https://www.facebook.com/profile.php?id=61597530621563"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-700 hover:underline"
            >
              Facebook (SmartUnder25)
            </a>
            .
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-amber-400 hover:text-slate-950"
            >
              Try the 10-Second Gift Finder
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-700 hover:border-slate-300 hover:text-slate-950"
            >
              Browse All {GIFT_GUIDES.length} Gift Guides
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter maxWidth="max-w-5xl" />
    </div>
  );
}
