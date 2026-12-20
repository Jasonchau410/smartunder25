import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Gift,
  Printer,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  GIFT_GUIDES,
  getGuideBySlug,
  getGuideProducts,
} from "@/data/guides";
import { PRICE_UPDATED_LABEL, PRODUCTS, buildAmazonUrl } from "@/data/catalog";
import { AmazonLink } from "@/components/AmazonLink";
import { AmazonBountyBanner } from "@/components/AmazonBountyBanner";
import { GuideProductList } from "@/components/GuideProductList";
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

  const currentIdx = GIFT_GUIDES.findIndex((g) => g.slug === guide.slug);
  const guideTokens = new Set(
    `${guide.slug} ${guide.eyebrow} ${guide.title}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length > 2 && !["best", "gifts", "under", "for", "and", "the", "with"].includes(t))
  );
  const otherGuides = GIFT_GUIDES.filter((g) => g.slug !== guide.slug);
  const relatedGuides = [...otherGuides]
    .sort((a, b) => {
      const score = (g: (typeof GIFT_GUIDES)[number]) => {
        const words = `${g.slug} ${g.eyebrow} ${g.title}`.toLowerCase().split(/[^a-z0-9]+/);
        let s = 0;
        for (const w of words) if (guideTokens.has(w)) s += 2;
        const idx = GIFT_GUIDES.findIndex((x) => x.slug === g.slug);
        const dist = (idx - currentIdx + GIFT_GUIDES.length) % GIFT_GUIDES.length;
        return s * 100 - dist;
      };
      return score(b) - score(a);
    })
    .slice(0, 4);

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
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        url: `https://www.smartunder25.com/guides/${guide.slug}`,
        mainEntityOfPage: `https://www.smartunder25.com/guides/${guide.slug}`,
        datePublished: "2026-12-08",
        dateModified: "2026-12-20",
        inLanguage: "en-US",
        author: {
          "@type": "Person",
          name: "Jason C.",
          url: "https://www.smartunder25.com/about",
        },
        publisher: {
          "@type": "Organization",
          name: "SmartUnder25",
          url: "https://www.smartunder25.com",
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "[data-aeo-answer]"],
        },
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

          <nav className="flex shrink-0 items-center gap-1 text-xs font-bold sm:gap-2">
            <Link
              href="/"
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-950 sm:px-3 sm:text-xs"
            >
              {`All ${PRODUCTS.length} Picks`}
            </Link>
            <Link
              href="/printables"
              className="inline-flex whitespace-nowrap items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1.5 text-[11px] text-violet-900 hover:bg-violet-100 sm:px-3 sm:text-xs"
            >
              <Printer className="hidden h-3.5 w-3.5 text-violet-600 sm:block" />
              Printables
            </Link>
            <Link
              href="/guides"
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-white hover:bg-slate-800"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              All Guides
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-4 sm:px-6 sm:pt-8 md:pb-20">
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

        {/* Guide Header (Compact Above-the-Fold on Mobile) */}
        <section className="mt-3.5 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs sm:mt-5 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200/80 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            {guide.eyebrow} · Updated {PRICE_UPDATED_LABEL}
          </span>

          <h1 className="mt-2.5 text-2xl font-black tracking-tight text-slate-950 sm:mt-3.5 sm:text-4xl leading-[1.12]">
            {guide.title}
          </h1>

          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
            {guide.description}
          </p>

          {/* Editorial Byline & Transparency Strip */}
          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-slate-950"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-900 text-[9px] font-black text-amber-400">
                JC
              </span>
              Curated by Jason C. (Founder)
            </Link>
            <span>·</span>
            <span>{`Prices checked ${PRICE_UPDATED_LABEL}`}</span>
            <span>·</span>
            <Link
              href="/about#methodology"
              className="font-semibold text-blue-700 hover:underline"
            >
              How we pick products
            </Link>
          </div>

          {/* Above-the-First-Link FTC & Amazon Associates Disclosure */}
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500 sm:mt-3">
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

          {/* Above-the-Fold "QUICK ANSWER" + Featured Winners Grid */}
          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 sm:mt-5 sm:p-5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
              ⚡ Quick Answer — Tap Any Pick to Check Live Amazon Price
            </p>
            <p
              data-aeo-answer="true"
              className="mt-1 text-xs leading-relaxed text-slate-800 sm:text-sm"
            >
              {guide.quickAnswer}
            </p>

            {/* Featured 4-Pick Grid (Ad-Matched Guides) OR Top 3 Quick Winner Cards */}
            {guide.featuredIds && guide.featuredIds.length >= 4 ? (
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {items.slice(0, 4).map((item, idx) => {
                  const isKidsOrBirthday =
                    guide.slug.includes("kids") ||
                    guide.slug.includes("birthday") ||
                    guide.slug.includes("8-10");
                  const labels = isKidsOrBirthday
                    ? [
                        "★ #1 Parent Pick",
                        "🎲 Kids Party Hit",
                        "🧠 Screen-Free STEM",
                        "⭐ Most Loved",
                      ]
                    : [
                        "★ #1 Crowd Favorite",
                        "🔥 Party & Gift Hit",
                        "⭐ Top Rated Pick",
                        "🎲 Fan Favorite",
                      ];
                  return (
                    <AmazonLink
                      key={item.id}
                      asin={item.asin}
                      title={item.title}
                      priceUsd={item.priceUsd}
                      category={item.category}
                      placement="guide_quick_winner"
                      guideSlug={guide.slug}
                      className="group flex items-center gap-3 rounded-2xl border border-amber-200/90 bg-white p-2.5 text-xs shadow-2xs transition-all hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-sm sm:flex-col sm:items-stretch sm:p-3"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-1.5 sm:h-28 sm:w-full">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                          {labels[idx] ?? `#${idx + 1} Pick`}
                        </span>
                        <span className="mt-0.5 block truncate font-extrabold text-slate-950 group-hover:text-blue-700">
                          {item.title}
                        </span>
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-slate-500">
                            ★ {item.rating.toFixed(1)} ({item.reviewsDisplay})
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-black text-slate-950">
                            ${item.priceUsd.toFixed(2)} →
                          </span>
                        </div>
                      </div>
                    </AmazonLink>
                  );
                })}
              </div>
            ) : (
              topPick &&
              budgetPick &&
              mostReviewedPick && (
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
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
              )
            )}
          </div>
        </section>

        {/* High-Intent Top Bounty Strip on Last-Minute Christmas (Prime) & Gift Books (Audible) */}
        {(guide.slug === "best-last-minute-christmas-gifts-under-25" ||
          guide.slug === "best-gift-books-kids-and-adults") && (
          <AmazonBountyBanner
            variant={
              guide.slug === "best-gift-books-kids-and-adults"
                ? "audible"
                : "prime"
            }
            placement="guide_top_bounty"
            guideSlug={guide.slug}
            compact
          />
        )}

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
                  <th className="px-3 py-2.5 sm:px-5 sm:py-3">Product</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Best For</th>
                  <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Rating</th>
                  <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Price</th>
                  <th className="px-3 py-2.5 text-right sm:px-5 sm:py-3">
                    Link
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-3 py-2.5 font-bold text-slate-900 sm:px-5 sm:py-3">
                      <AmazonLink
                        asin={item.asin}
                        title={item.title}
                        priceUsd={item.priceUsd}
                        category={item.category}
                        placement="guide_table"
                        guideSlug={guide.slug}
                        className="line-clamp-2 hover:text-blue-700 hover:underline sm:line-clamp-none"
                      >
                        {item.title}
                      </AmazonLink>
                      <span className="mt-0.5 block text-[10px] font-medium text-slate-400 sm:hidden">
                        {item.audienceTag}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell">
                      {item.audienceTag}
                    </td>
                    <td className="px-2.5 py-2.5 font-semibold text-slate-700 whitespace-nowrap sm:px-4 sm:py-3">
                      ★ {item.rating.toFixed(1)}
                      <span className="hidden sm:inline">
                        {" "}
                        ({item.reviewsDisplay})
                      </span>
                    </td>
                    <td className="px-2.5 py-2.5 font-black text-slate-950 whitespace-nowrap sm:px-4 sm:py-3">
                      <AmazonLink
                        asin={item.asin}
                        title={item.title}
                        priceUsd={item.priceUsd}
                        category={item.category}
                        placement="guide_table"
                        guideSlug={guide.slug}
                        className="hover:text-blue-700"
                      >
                        ${item.priceUsd.toFixed(2)}
                      </AmazonLink>
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap sm:px-5 sm:py-3">
                      <AmazonLink
                        asin={item.asin}
                        title={item.title}
                        priceUsd={item.priceUsd}
                        category={item.category}
                        placement="guide_table"
                        guideSlug={guide.slug}
                        className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-950 hover:bg-amber-300 sm:px-3 sm:text-xs"
                      >
                        <span className="hidden sm:inline">Check Price</span>
                        <span className="sm:hidden">View</span>
                        <ArrowRight className="h-3 w-3" />
                      </AmazonLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Full Visual Cards with In-Guide Budget Filter & Honest Verdicts */}
        <GuideProductList
          guideSlug={guide.slug}
          items={items}
          budgetPickId={budgetPick?.id}
          mostReviewedPickId={mostReviewedPick?.id}
        />

        {/* Contextual Amazon Bounty Trial Banner (Prime $12 / Audible $20 / Kindle Unlimited $3) */}
        {guide.slug !== "best-last-minute-christmas-gifts-under-25" &&
          guide.slug !== "best-gift-books-kids-and-adults" && (
            <AmazonBountyBanner
              variant={
                guide.slug.includes("book") ||
                guide.slug.includes("travel") ||
                guide.slug.includes("wfh")
                  ? "audible"
                  : "prime"
              }
              placement="guide_bounty_banner"
              guideSlug={guide.slug}
            />
          )}

        {/* Contextual Free Printables Bonus Banner (Turns Guide & Ad Traffic into Email Subscribers!) */}
        {(() => {
          const isNyeOrParty =
            guide.slug.includes("nye") ||
            guide.slug.includes("party") ||
            guide.slug.includes("super-bowl") ||
            guide.slug.includes("white-elephant");
          const isBirthdayOrKids =
            guide.slug.includes("birthday") ||
            guide.slug.includes("kids") ||
            guide.slug.includes("8-10");
          const isWhiteElephant = guide.slug.includes("white-elephant");
          const isCoworker =
            guide.slug.includes("coworker") ||
            guide.slug.includes("secret-santa");
          const isKids =
            guide.slug.includes("kids") ||
            guide.slug.includes("8-10") ||
            guide.slug.includes("stem") ||
            guide.slug.includes("toy");
          const headline = guide.slug.includes("nye")
            ? "Hosting a New Year's Eve 2027 party? Print 45 pages of NYE Bingo, Trivia & Party Games in 2 minutes!"
            : guide.slug.includes("super-bowl")
              ? "Hosting a Super Bowl watch party? Print 45 pages of Trivia, Charades & Group Party Games in 2 minutes!"
              : isWhiteElephant
                ? "Hosting a White Elephant exchange? Print our official Rules & #1–#22 Draw Cards free!"
                : isCoworker
                  ? "Running office Secret Santa? Grab our free Wish List Cards, Tracker & 12 Gift Tags!"
                  : isBirthdayOrKids
                    ? "Planning a birthday party? Grab our 30-page All-Ages Birthday Party Games Bundle ($7) or 8 free printable packs!"
                    : "Wrapping these gifts? Unlock 8 free printable Holiday Gift Tags, Party Games & Budget Planner!";
          const coverSrc = isWhiteElephant
            ? "/printables/covers/white-elephant-kit.png"
            : isCoworker
              ? "/printables/covers/secret-santa-kit.png"
              : isKids
                ? "/printables/covers/kids-christmas-pack.png"
                : "/printables/covers/holiday-gift-tags.png";

          return (
            <section className="mt-10 overflow-hidden rounded-3xl border-2 border-violet-200/90 bg-gradient-to-r from-violet-50 via-white to-amber-50/70 p-5 shadow-xs sm:p-6">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <Link
                    href="/printables"
                    className="hidden h-24 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-amber-300 bg-white p-0.5 shadow-xs sm:block"
                  >
                    <img
                      src={coverSrc}
                      alt="Free Printable Holiday Pack"
                      loading="lazy"
                      className="h-full w-full rounded-lg object-cover"
                    />
                  </Link>
                  <div className="max-w-xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-700 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                      <Printer className="h-3 w-3 text-amber-300" />
                      Free Printable Bonus · 8 PDF Packs (25 Pages)
                    </span>
                    <h2 className="mt-2 text-base font-black leading-snug text-slate-950 sm:text-lg">
                      {headline}
                    </h2>
                    <p className="mt-1 text-xs text-slate-600">
                      Instant US-Letter PDF download — includes White Elephant
                      Rules, Secret Santa Cards, Family Bingo, 12 Gift Tags &amp;
                      Kids&apos; Activity Books.
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <Link
                    href="/printables"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-violet-700 px-4 py-3 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-violet-800 active:scale-95"
                  >
                    Unlock 8 Free PDFs
                    <ArrowRight className="h-3.5 w-3.5 text-amber-300" />
                  </Link>
                  {isNyeOrParty && !isBirthdayOrKids && (
                    <a
                      href="https://smartunder25.gumroad.com/l/holiday-nye-party-bundle"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-slate-950 shadow-xs transition-all hover:bg-amber-300 active:scale-95"
                    >
                      $7 45-Page Party Bundle
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {isBirthdayOrKids && (
                    <a
                      href="https://smartunder25.gumroad.com/l/all-ages-birthday-party-bundle"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-slate-950 shadow-xs transition-all hover:bg-amber-300 active:scale-95"
                    >
                      $7 30-Page Birthday Bundle
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Anti-Bounce Conversion Banner: Send Undecided Shoppers to 10-Sec Gift Finder */}
        <section className="mt-12 rounded-3xl border border-amber-200/90 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <Wand2 className="h-3.5 w-3.5" />
                Still Not Sure?
              </span>
              <h2 className="mt-2.5 text-xl font-black tracking-tight sm:text-2xl">
                Match the right gift in 10 seconds (or build a $25 2-item combo)
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Filter all {PRODUCTS.length} verified Amazon US picks by
                recipient, exact budget, and gift vibe — zero account required.
              </p>
            </div>
            <Link
              href="/#gift-finder"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-xs font-black text-slate-950 shadow-sm transition-all hover:bg-amber-300 active:scale-95 sm:text-sm"
            >
              Try 10-Second Gift Finder
              <ArrowRight className="h-4 w-4" />
            </Link>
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

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
              Check Price
              <ArrowRight className="h-3.5 w-3.5" />
            </AmazonLink>
          </div>
        </div>
      )}
    </div>
  );
}
