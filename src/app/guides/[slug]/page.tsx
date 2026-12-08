import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Gift,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import {
  GIFT_GUIDES,
  getGuideBySlug,
  getGuideProducts,
} from "@/data/guides";
import { PRICE_UPDATED_LABEL, PRODUCTS, buildAmazonUrl } from "@/data/catalog";
import { getProductVerdict } from "@/data/verdicts";
import { AmazonLink } from "@/components/AmazonLink";
import { SiteFooter } from "@/components/SiteFooter";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GIFT_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found | SmartUnder25.com" };
  }
  return {
    title: `${guide.title} | SmartUnder25.com`,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.title} — SmartUnder25.com`,
      description: guide.description,
      url: `https://www.smartunder25.com/guides/${guide.slug}`,
      type: "article",
      images: [
        {
          url: "/og-cover.png",
          width: 1600,
          height: 900,
          alt: `${guide.title} — SmartUnder25.com`,
        },
      ],
    },
  };
}

export default async function SingleGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const items = getGuideProducts(guide);
  const topPick = items[0];
  const budgetPick = [...items].sort((a, b) => a.priceUsd - b.priceUsd)[0];
  const mostReviewedPick = [...items].sort(
    (a, b) => b.reviewsNum - a.reviewsNum
  )[0];

  const relatedGuides = GIFT_GUIDES.filter((g) => g.slug !== guide.slug).slice(
    0,
    3
  );

  const minPrice = items.length
    ? Math.min(...items.map((i) => i.priceUsd))
    : 0;
  const maxPrice = items.length
    ? Math.max(...items.map((i) => i.priceUsd))
    : 0;

  const faqs = [
    {
      question: `What is the #1 recommended pick in "${guide.shortTitle}"?`,
      answer: guide.quickAnswer,
    },
    ...(budgetPick && mostReviewedPick
      ? [
          {
            question: `What is the best budget option and most-reviewed pick in this guide?`,
            answer: `The most affordable pick is ${budgetPick.title} at $${budgetPick.priceUsd.toFixed(2)} (${budgetPick.rating.toFixed(1)}★), while the most reviewed crowd favorite is ${mostReviewedPick.title} with ${mostReviewedPick.reviewsDisplay} verified Amazon buyer reviews ($${mostReviewedPick.priceUsd.toFixed(2)}). All ${items.length} picks in this guide range from $${minPrice.toFixed(2)} to $${maxPrice.toFixed(2)}.`,
          },
        ]
      : []),
    {
      question: "How does SmartUnder25 choose products for this buying guide?",
      answer: `Every item on SmartUnder25.com is independently hand-selected for high verified Amazon US buyer ratings (typically 4.5★+), proven review depth, and practical gift appeal — with zero paid brand placements. Prices were checked on Amazon.com as of ${PRICE_UPDATED_LABEL} and may change.`,
    },
  ];

  const guideSchema = {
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
            name: "Gift Guides",
            item: "https://www.smartunder25.com/guides",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.shortTitle,
            item: `https://www.smartunder25.com/guides/${guide.slug}`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: guide.title,
        description: guide.description,
        url: `https://www.smartunder25.com/guides/${guide.slug}`,
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: item.title,
            description: item.blurb,
            image: item.imageUrl,
            sku: item.asin,
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: item.priceUsd.toFixed(2),
              availability: "https://schema.org/InStock",
              url: buildAmazonUrl(item.asin),
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: item.rating.toFixed(1),
              reviewCount: item.reviewsNum,
            },
          },
        })),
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema) }}
      />
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-xs">
              <Gift className="h-4 w-4" />
            </span>
            <span className="text-base font-black tracking-tight text-slate-950">
              Smart<span className="text-amber-500">Under25</span>
            </span>
          </Link>

          <nav className="flex items-center gap-2 text-xs font-bold">
            <Link
              href="/"
              className="rounded-full px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            >
              All {PRODUCTS.length} Picks
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-white hover:bg-slate-800"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              All Guides
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-7 sm:px-6 sm:pt-10 md:pb-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
        >
          <Link href="/" className="hover:text-slate-950">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href="/guides" className="hover:text-slate-950">
            Gift Guides
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-900">{guide.shortTitle}</span>
        </nav>

        {/* Guide Header */}
        <section className="mt-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200/80">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            {guide.eyebrow} · Updated {PRICE_UPDATED_LABEL}
          </span>

          <h1 className="mt-3.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl leading-[1.12]">
            {guide.title}
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {guide.description}
          </p>

          {/* Above-the-First-Link FTC & Amazon Associates Disclosure */}
          <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
            <strong className="text-slate-700">Reader-supported:</strong> As an
            Amazon Associate I earn from qualifying purchases at no extra cost
            to you.{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-semibold text-slate-700 underline hover:text-slate-950"
            >
              Affiliate Disclosure
            </Link>
            .
          </p>

          {/* ToysUnder-Style "QUICK ANSWER" Box */}
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/80 p-5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
              ⚡ Quick Answer
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
              {guide.quickAnswer}
            </p>

            {/* Top 3 Quick Winner Cards with Real Thumbnails (Mobile-First Above the Fold) */}
            {topPick && budgetPick && mostReviewedPick && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { label: "★ Best Overall", item: topPick },
                  { label: "Best Value", item: budgetPick },
                  { label: "Most Reviewed", item: mostReviewedPick },
                ].map((slot) => (
                  <AmazonLink
                    key={slot.label}
                    asin={slot.item.asin}
                    title={slot.item.title}
                    priceUsd={slot.item.priceUsd}
                    category={slot.item.category}
                    placement="guide_quick_winner"
                    guideSlug={guide.slug}
                    className="group flex items-center gap-3 rounded-2xl border border-amber-200/90 bg-white p-3 text-xs shadow-2xs transition-all hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-sm"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-1.5">
                      <img
                        src={slot.item.imageUrl}
                        alt={slot.item.title}
                        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                        {slot.label}
                      </span>
                      <span className="mt-0.5 block truncate font-extrabold text-slate-950 group-hover:text-blue-700">
                        {slot.item.title}
                      </span>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-500">
                          ★ {slot.item.rating.toFixed(1)} ({slot.item.reviewsDisplay})
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-black text-slate-950">
                          ${slot.item.priceUsd.toFixed(2)} →
                        </span>
                      </div>
                    </div>
                  </AmazonLink>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* At-a-Glance Comparison Table */}
        <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <h2 className="text-base font-extrabold text-slate-950 sm:text-lg">
              At-a-Glance Comparison ({items.length} Picks)
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-4 py-3">Best For</th>
                  <th className="px-4 py-3">Rating</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-5 py-3 text-right">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3 font-bold text-slate-900">
                      {item.title}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {item.audienceTag}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-700 whitespace-nowrap">
                      ★ {item.rating.toFixed(1)} ({item.reviewsDisplay})
                    </td>
                    <td className="px-4 py-3 font-black text-slate-950 whitespace-nowrap">
                      ${item.priceUsd.toFixed(2)}
                    </td>
                    <td className="px-5 py-3 text-right whitespace-nowrap">
                      <AmazonLink
                        asin={item.asin}
                        title={item.title}
                        priceUsd={item.priceUsd}
                        category={item.category}
                        placement="guide_table"
                        guideSlug={guide.slug}
                        className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                      >
                        See it
                        <ArrowRight className="h-3 w-3" />
                      </AmazonLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Full Visual Cards for This Guide */}
        <section className="mt-10">
          <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            Every Pick in This Guide
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
            {items.map((item, idx) => {
              const verdict = getProductVerdict(item);
              const awardLabel =
                idx === 0
                  ? "★ Best Overall"
                  : budgetPick && item.id === budgetPick.id
                    ? "Best Value"
                    : mostReviewedPick && item.id === mostReviewedPick.id
                      ? "Most Reviewed"
                      : null;

              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <AmazonLink
                    asin={item.asin}
                    title={item.title}
                    priceUsd={item.priceUsd}
                    category={item.category}
                    placement="guide_card"
                    guideSlug={guide.slug}
                    className="relative flex aspect-[4/3] items-center justify-center bg-white p-5"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-400">
                      #{idx + 1}
                      {awardLabel ? ` · ${awardLabel}` : ""}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full border border-slate-200 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {item.audienceTag}
                    </span>
                  </AmazonLink>

                  <div className="flex flex-1 flex-col border-t border-slate-100 p-4 sm:p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-blue-600">
                        {item.subLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {item.rating.toFixed(1)} ({item.reviewsDisplay})
                      </span>
                    </div>

                    <AmazonLink
                      asin={item.asin}
                      title={item.title}
                      priceUsd={item.priceUsd}
                      category={item.category}
                      placement="guide_card"
                      guideSlug={guide.slug}
                      className="mt-2 text-base font-extrabold leading-snug text-slate-950 hover:text-blue-700"
                    >
                      {item.title}
                    </AmazonLink>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.blurb}
                    </p>

                    {/* Honest Editorial Verdict: Why It Wins + Heads-Up Trade-Off */}
                    <div className="mt-3 flex-1 space-y-2 rounded-xl border border-slate-100 bg-slate-50/90 p-3 text-[11px] leading-relaxed">
                      <div className="flex items-start gap-1.5 text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>
                          <strong className="text-slate-900">Why it wins:</strong>{" "}
                          {verdict.whyItWins}
                        </span>
                      </div>
                      <div className="flex items-start gap-1.5 text-slate-600">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                        <span>
                          <strong className="text-slate-800">Heads-up:</strong>{" "}
                          {verdict.headsUp}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3.5">
                      <div>
                        <div className="text-xl font-black text-slate-950">
                          ${item.priceUsd.toFixed(2)}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                          <Truck className="h-3 w-3 text-emerald-600" />
                          Amazon US · {PRICE_UPDATED_LABEL}
                        </div>
                      </div>

                      <AmazonLink
                        asin={item.asin}
                        title={item.title}
                        priceUsd={item.priceUsd}
                        category={item.category}
                        placement="guide_card"
                        guideSlug={guide.slug}
                        className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                      >
                        See it
                        <ArrowRight className="h-3.5 w-3.5" />
                      </AmazonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Frequently Asked Questions (Direct Answers for Readers & AI Search) */}
        <section className="mt-12 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-lg font-black tracking-tight text-slate-950 sm:text-xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-slate-100">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-1 last:pb-0">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Guides */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-950">
              More Gift Guides
            </h2>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-blue-700 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All {GIFT_GUIDES.length} Guides
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                href={`/guides/${rel.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <span className="text-[11px] font-bold text-amber-700">
                  {rel.eyebrow}
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-slate-950 group-hover:text-blue-700">
                  {rel.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                  Read guide
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter maxWidth="max-w-6xl" />

      {/* Mobile Sticky Bottom #1 Top Pick Quick Bar */}
      {topPick && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-1">
                <img
                  src={topPick.imageUrl}
                  alt={topPick.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                  ★ #1 Pick · ${topPick.priceUsd.toFixed(2)}
                </span>
                <span className="block truncate text-xs font-extrabold text-slate-950">
                  {topPick.title}
                </span>
              </div>
            </div>
            <AmazonLink
              asin={topPick.asin}
              title={topPick.title}
              priceUsd={topPick.priceUsd}
              category={topPick.category}
              placement="guide_quick_winner"
              guideSlug={guide.slug}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-black text-slate-950 shadow-xs active:scale-95"
            >
              See it
              <ArrowRight className="h-3.5 w-3.5" />
            </AmazonLink>
          </div>
        </div>
      )}
    </div>
  );
}
