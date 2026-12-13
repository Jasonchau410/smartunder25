import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ChevronRight, Gift, Printer } from "lucide-react";
import { PrintablesHub } from "@/components/PrintablesHub";
import { GumroadBundleCard } from "@/components/GumroadBundleCard";
import { SiteFooter } from "@/components/SiteFooter";
import { PRICE_UPDATED_LABEL, PRODUCTS } from "@/data/catalog";
import { GIFT_GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title:
    "8 Free Printable Holiday Packs: White Elephant Rules, Bingo, Gift Tags & Kids Books | SmartUnder25.com",
  description:
    "Unlock 8 free print-ready holiday PDFs (25 pages total): White Elephant Rules & Draw Cards, Secret Santa Wish List, Christmas Family Bingo, 12 Gift Tags, Budget Planner, Kids' Mazes, Sudoku & Coloring.",
  alternates: {
    canonical: "/printables",
  },
  openGraph: {
    title:
      "8 Free Printable Holiday Party Kits, Gift Tags & Kids' Activity Books",
    description:
      "8 instant-download US-Letter holiday printable PDFs (25 pages) plus filterable under-$25 Amazon gifts to pair with them.",
    url: "https://www.smartunder25.com/printables",
    type: "website",
    images: [
      {
        url: "/printables/covers/white-elephant-kit.png",
        width: 1360,
        height: 1760,
        alt: "Free Printable White Elephant Rules & Holiday Party Packs — SmartUnder25.com",
      },
    ],
  },
};

export default function PrintablesPage() {
  const faqs = [
    {
      question: "Are all 8 printable packs really 100% free?",
      answer:
        "Yes! Entering your email once unlocks all 8 high-resolution US-Letter PDFs (25 printable pages total) immediately in your browser, with zero paywalls or credit card required.",
    },
    {
      question: "What paper size and printer settings work best?",
      answer:
        "All 8 PDFs are formatted for standard US Letter (8.5 × 11 inches) and print cleanly at 100% scale on any home inkjet or laser printer. For the Gift Tags, Bingo boards, and White Elephant draw cards, light cardstock works great, while regular printer paper is perfect for the Kids' Activity, Maze, Sudoku, and Coloring books.",
    },
    {
      question: "Can I print extra copies for my office or classroom?",
      answer:
        "Absolutely — print as many copies as you need for family parties, office Secret Santa exchanges, or classroom holiday activities.",
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.smartunder25.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Free Printables",
            item: "https://www.smartunder25.com/printables",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-xs">
              <Gift className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-black tracking-tight text-slate-950">
                Smart<span className="text-amber-500">Under25</span>
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
                Free Holiday Printables &amp; Under-$25 Picks
              </span>
            </div>
          </Link>

          <nav className="flex shrink-0 items-center gap-1.5 text-xs font-bold sm:gap-2">
            <Link
              href="/"
              className="whitespace-nowrap rounded-full px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
            >
              All {PRODUCTS.length} Picks
            </Link>
            <Link
              href="/printables"
              className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-violet-100 px-3 py-2 text-violet-900"
            >
              <Printer className="h-3.5 w-3.5 text-violet-700" />
              Printables
              <span className="rounded-full bg-violet-700 px-1.5 py-0.5 text-[9px] font-black uppercase text-white">
                NEW
              </span>
            </Link>
            <Link
              href="/guides"
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-2 text-white hover:bg-slate-800"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              Guides ({GIFT_GUIDES.length})
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-5 sm:px-6 sm:pt-9">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500"
        >
          <Link href="/" className="hover:text-slate-950">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-900">Free Printables</span>
        </nav>

        {/* Clean Hero */}
        <section className="mt-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-9">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-[11px] font-bold text-violet-800 ring-1 ring-violet-200/80 sm:text-xs">
            <Printer className="h-3.5 w-3.5 text-violet-600" />
            8 Free Packs · 25 Print-Ready Pages · Updated {PRICE_UPDATED_LABEL}
          </span>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] leading-[1.12]">
            Free printable party games, gift tags &amp; kids&apos; activity
            books.
          </h1>

          <p className="mt-2.5 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-base">
            Hosting a White Elephant exchange, organizing office Secret Santa,
            playing Christmas Family Bingo, planning an under-$25 budget, or
            keeping kids entertained screen-free? Unlock all 8 US-Letter PDFs
            free with one email — then browse our matching under-$25 Amazon
            crowd favorites right below.
          </p>
        </section>

        {/* Paid $7 45-Page Holiday + NYE 2027 Mega Bundle Upgrade Card */}
        <GumroadBundleCard />

        {/* Interactive Email-Unlockable Printables + Filterable Paired Gifts */}
        <PrintablesHub />

        {/* FAQ Section */}
        <section className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-lg font-black tracking-tight text-slate-950 sm:text-xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-slate-100">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-sm font-extrabold text-slate-950">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter maxWidth="max-w-7xl" />
    </div>
  );
}
