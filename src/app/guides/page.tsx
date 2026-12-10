import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Gift, Printer } from "lucide-react";
import {
  GIFT_GUIDES,
  GUIDE_GROUPS,
  getGuideProducts,
} from "@/data/guides";
import { PRODUCTS } from "@/data/catalog";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: `Gift Guides Hub | SmartUnder25.com — ${GIFT_GUIDES.length} Curated Amazon Buying Guides`,
  description: `Browse ${GIFT_GUIDES.length} hand-checked gift guides organized by budget ($10 to $150), occasion, category, and age — covering Kids Toys, Party Games, Books, WFH Stress Relief, and Desk Gadgets.`,
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: `Gift Guides Hub — ${GIFT_GUIDES.length} Curated Amazon Buying Guides | SmartUnder25.com`,
    description: `Browse ${GIFT_GUIDES.length} hand-checked gift guides organized by budget ($10 to $150), occasion, category, and age.`,
    url: "https://www.smartunder25.com/guides",
    type: "website",
  },
};

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-xs">
              <Gift className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-black tracking-tight text-slate-950">
                Smart<span className="text-amber-500">Under25</span>
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
                Curated Amazon Picks · $5 to $150
              </span>
            </div>
          </Link>

          <nav className="flex shrink-0 items-center gap-1 text-xs font-bold sm:gap-2">
            <Link
              href="/"
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 sm:px-3.5 sm:py-2 sm:text-xs"
            >
              <span className="hidden sm:inline">{`Browse All ${PRODUCTS.length} Picks`}</span>
              <span className="sm:hidden">{`All ${PRODUCTS.length} Picks`}</span>
            </Link>
            <Link
              href="/printables"
              className="inline-flex whitespace-nowrap items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1.5 text-[11px] text-violet-900 hover:bg-violet-100 sm:px-3 sm:py-2 sm:text-xs"
            >
              <Printer className="hidden h-3.5 w-3.5 text-violet-600 sm:block" />
              Printables
            </Link>
            <Link
              href="/guides"
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-slate-900 px-3 py-2 text-white sm:px-3.5"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              Gift Guides
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        {/* Guides Hub Hero */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200/80">
              <Compass className="h-3.5 w-3.5 text-amber-600" />
              {GIFT_GUIDES.length} Curated Buying Guides
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl leading-[1.1]">
              Gift Guides for every budget, age &amp; occasion.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Pick a guide below for instant quick answers, side-by-side price
              tables, and hand-checked Amazon US bestsellers from $5.50 to
              $139.95.
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            <Link
              href="/printables"
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-300 bg-violet-600 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-2xs transition-colors hover:bg-violet-700"
            >
              <Printer className="h-3.5 w-3.5 text-amber-300" />
              8 Free Printables (PDF)
            </Link>
            {GUIDE_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-950"
              >
                {group.title}
              </a>
            ))}
          </div>
        </section>

        {/* Grouped Guides Sections */}
        <div className="mt-12 space-y-12">
          {GUIDE_GROUPS.map((group) => {
            const guidesInGroup = GIFT_GUIDES.filter(
              (g) => g.group === group.id
            );

            return (
              <section
                key={group.id}
                id={group.id}
                className="scroll-mt-24"
              >
                <div className="mb-5">
                  <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                    {group.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    {group.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {guidesInGroup.map((guide) => {
                    const items = getGuideProducts(guide);
                    const previews = items.slice(0, 3);
                    const minPrice = items.length
                      ? Math.min(...items.map((i) => i.priceUsd))
                      : 0;
                    const maxPrice = items.length
                      ? Math.max(...items.map((i) => i.priceUsd))
                      : 0;

                    return (
                      <Link
                        key={guide.slug}
                        href={`/guides/${guide.slug}`}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                              {guide.eyebrow}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-400">
                              {items.length} picks · ${minPrice.toFixed(0)}–$
                              {maxPrice.toFixed(0)}
                            </span>
                          </div>

                          <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-950 transition-colors group-hover:text-blue-700">
                            {guide.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                            {guide.description}
                          </p>
                        </div>

                        {/* Mini Product Thumbnail Strip */}
                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                          <div className="flex -space-x-2">
                            {previews.map((item) => (
                              <div
                                key={item.id}
                                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
                              >
                                <img
                                  src={item.imageUrl}
                                  alt={item.title}
                                  loading="lazy"
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-900 group-hover:text-amber-600">
                            Read guide
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <SiteFooter maxWidth="max-w-7xl" />
    </div>
  );
}
