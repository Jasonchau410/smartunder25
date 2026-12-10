"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Lock,
  Sparkles,
  Star,
  Truck,
  Unlock,
} from "lucide-react";
import {
  PRINTABLE_PACKS,
  type PrintableCategory,
  type PrintablePack,
} from "@/data/printables";
import { PRICE_UPDATED_LABEL, PRODUCTS, type ProductItem } from "@/data/catalog";
import { AmazonLink } from "@/components/AmazonLink";
import { AmazonBountyBanner } from "@/components/AmazonBountyBanner";

const UNLOCK_STORAGE_KEY = "smartunder25_printables_unlocked_v1";

const PRINTABLE_CATEGORY_TABS: {
  id: "all" | PrintableCategory;
  label: string;
}[] = [
  { id: "all", label: `All ${PRINTABLE_PACKS.length} Packs` },
  { id: "party", label: "Party & Games (3)" },
  { id: "prep", label: "Gift Tags & Budget (2)" },
  { id: "kids", label: "Kids Activities (3)" },
];

type GiftFilterTab =
  | "all"
  | "white-elephant"
  | "secret-santa"
  | "kids"
  | "stocking";

const FILTER_TABS: { id: GiftFilterTab; label: string; guideHref: string; guideLabel: string }[] = [
  {
    id: "all",
    label: "All Under $25",
    guideHref: "/guides/best-gifts-under-25",
    guideLabel: "See full Under-$25 Guide",
  },
  {
    id: "white-elephant",
    label: "White Elephant",
    guideHref: "/guides/best-white-elephant-and-secret-santa-gifts",
    guideLabel: "See White Elephant Guide",
  },
  {
    id: "secret-santa",
    label: "Secret Santa (<$20)",
    guideHref: "/guides/best-secret-santa-gifts-for-coworkers-under-20",
    guideLabel: "See Coworker Secret Santa Guide",
  },
  {
    id: "kids",
    label: "Kids Ages 4–10",
    guideHref: "/guides/best-gifts-for-kids-ages-3-to-7",
    guideLabel: "See Kids Gift Guides",
  },
  {
    id: "stocking",
    label: "Stocking Stuffers (<$15)",
    guideHref: "/guides/best-stocking-stuffers-under-15",
    guideLabel: "See Stocking Stuffers Guide",
  },
];

const WHITE_ELEPHANT_IDS = new Set([
  "burrito-blanket",
  "last-nerve-candle",
  "snoop-dogg-cookbook",
  "taco-cat-goat-cheese-pizza",
  "car-fry-holder",
  "tequila-mockingbird-book",
  "shower-steamers-6pk",
  "wooden-tree-coasters",
  "candle-warmer-lamp",
  "people-of-walmart-coloring",
  "sriracha-the-game",
  "cassette-tape-dispenser",
]);

function filterPairedGifts(tab: GiftFilterTab): ProductItem[] {
  let list: ProductItem[];
  if (tab === "white-elephant") {
    list = PRODUCTS.filter((p) => WHITE_ELEPHANT_IDS.has(p.id));
  } else if (tab === "secret-santa") {
    list = PRODUCTS.filter(
      (p) =>
        p.priceUsd <= 20 &&
        (p.category === "fidget" ||
          p.category === "gadgets" ||
          WHITE_ELEPHANT_IDS.has(p.id))
    );
  } else if (tab === "kids") {
    list = PRODUCTS.filter(
      (p) =>
        p.priceUsd <= 25 &&
        (p.category === "toys" ||
          (p.category === "books" &&
            p.audienceTag.toLowerCase().includes("kid")) ||
          p.id === "spot-it-classic" ||
          p.id === "taco-cat-goat-cheese-pizza")
    );
  } else if (tab === "stocking") {
    list = PRODUCTS.filter((p) => p.priceUsd <= 15);
  } else {
    list = PRODUCTS.filter((p) => p.priceUsd <= 25);
  }
  return [...list]
    .sort((a, b) => a.featuredRank - b.featuredRank)
    .slice(0, 12);
}

function trackClarityEvent(eventName: string, extraTag?: string) {
  try {
    const win = window as unknown as {
      clarity?: (...args: unknown[]) => void;
    };
    if (typeof win.clarity === "function") {
      win.clarity("event", eventName);
      if (extraTag) {
        win.clarity("set", "printable_pack", extraTag);
      }
    }
  } catch {
    // Ignore analytics errors
  }
}

function PrintableCard({
  pack,
  unlocked,
  submittingId,
  onUnlock,
}: {
  pack: PrintablePack;
  unlocked: boolean;
  submittingId: string | null;
  onUnlock: (email: string, printableId: string) => Promise<string | null>;
}) {
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const isSubmitting = submittingId === pack.id;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const err = await onUnlock(email, pack.id);
    if (err) {
      setErrorMsg(err);
    }
  };

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        unlocked ? "border-emerald-300" : "border-amber-300/90"
      }`}
    >
      {/* Cover Thumbnail Stage */}
      <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-amber-50/40 p-4">
        <img
          src={pack.coverUrl}
          alt={pack.title}
          className="h-full w-full rounded-xl object-contain shadow-sm"
        />

        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-slate-200 bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 shadow-2xs">
          {pack.badge}
        </span>

        <span
          className={`pointer-events-none absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-2xs ${
            unlocked ? "bg-emerald-600" : "bg-rose-600"
          }`}
        >
          {unlocked ? "UNLOCKED" : "FREE"}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
        <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider">
          <span className="text-sky-700">FREE PRINTABLE</span>
          <span className="text-slate-400">{pack.pagesLabel}</span>
        </div>

        <h3 className="mt-1.5 text-base font-black leading-snug text-slate-950">
          {pack.title}
        </h3>

        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-500">
          {pack.description}
        </p>

        {/* Unlock Gate OR Instant PDF Download */}
        <div className="mt-4 border-t border-slate-100 pt-3.5">
          {unlocked ? (
            <div className="space-y-2">
              <a
                href={pack.pdfUrl}
                download={pack.fileName}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClarityEvent("printable_pdf_download", pack.id)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-emerald-700 active:scale-95"
              >
                <Download className="h-4 w-4" />
                Download PDF ({pack.pagesLabel.split("·")[0].trim()})
              </a>
              <p className="text-center text-[10px] font-semibold text-emerald-700">
                US Letter (8.5×11 in) · Print as many copies as you need
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2.5 text-xs font-black text-slate-950 shadow-xs transition-all hover:bg-amber-300 active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                <Unlock className="h-3.5 w-3.5" />
                {isSubmitting ? "Unlocking all 8..." : "Unlock all 8 for free"}
              </button>

              <label
                htmlFor={`email-${pack.id}`}
                className="block text-[11px] font-bold text-slate-700"
              >
                Enter your email for instant PDF access
              </label>

              <div className="flex items-center gap-1.5">
                <input
                  id={`email-${pack.id}`}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={`Unlock ${pack.title}`}
                  disabled={isSubmitting}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition-colors hover:bg-amber-400 hover:text-slate-950 disabled:opacity-50 cursor-pointer"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {errorMsg && (
                <p className="text-[11px] font-semibold text-rose-600">
                  {errorMsg}
                </p>
              )}

              <p className="text-[10px] leading-snug text-slate-400">
                Unlocks all 8 PDF packs (25 pages) instantly, plus occasional
                under-$25 seasonal gift picks. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </article>
  );
}

export function PrintablesHub() {
  const [unlocked, setUnlocked] = useState(false);
  const [unlockedEmail, setUnlockedEmail] = useState<string | null>(null);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [printableCat, setPrintableCat] = useState<"all" | PrintableCategory>(
    "all"
  );
  const [activeTab, setActiveTab] = useState<GiftFilterTab>("all");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(UNLOCK_STORAGE_KEY);
      if (saved) {
        setUnlocked(true);
        setUnlockedEmail(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleUnlock = async (
    email: string,
    printableId: string
  ): Promise<string | null> => {
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned)) {
      return "Please enter a valid email address.";
    }

    setSubmittingId(printableId);
    try {
      const res = await fetch("/api/unlock-printables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleaned, printableId }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        return data.error ?? "Something went wrong. Please try again.";
      }

      setUnlocked(true);
      setUnlockedEmail(cleaned);
      try {
        window.localStorage.setItem(UNLOCK_STORAGE_KEY, cleaned);
      } catch {
        // Ignore storage errors
      }
      trackClarityEvent("printable_unlock", printableId);
      return null;
    } catch {
      return "Network error — please try again.";
    } finally {
      setSubmittingId(null);
    }
  };

  const visiblePacks = useMemo(
    () =>
      printableCat === "all"
        ? PRINTABLE_PACKS
        : PRINTABLE_PACKS.filter((p) => p.category === printableCat),
    [printableCat]
  );

  const pairedGifts = useMemo(() => filterPairedGifts(activeTab), [activeTab]);
  const activeTabMeta =
    FILTER_TABS.find((t) => t.id === activeTab) ?? FILTER_TABS[0];

  return (
    <>
      {/* Section 1: 8 Free Printable Packs (Clean 4x2 Grid with Category Filter) */}
      <section className="mt-7">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
              🎁 8 Free Printable Holiday &amp; Party Packs (25 Pages)
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Enter your email once on any card to unlock all 8 US-Letter PDFs
              instantly — print as many copies as you like.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-600">
            {unlocked ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                All 8 PDFs Unlocked
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-amber-600" />
                1 Email Unlocks All 8 Packs
              </>
            )}
          </div>
        </div>

        {/* Printable Category Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {PRINTABLE_CATEGORY_TABS.map((tab) => {
            const active = printableCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPrintableCat(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-violet-700 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {unlocked && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-xs font-bold text-emerald-900">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              All 8 printable PDF packs (25 pages) are unlocked
              {unlockedEmail ? ` for ${unlockedEmail}` : ""}! Tap any green
              button below to download &amp; print.
            </span>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {visiblePacks.map((pack) => (
            <PrintableCard
              key={pack.id}
              pack={pack}
              unlocked={unlocked}
              submittingId={submittingId}
              onUnlock={handleUnlock}
            />
          ))}
        </div>
      </section>

      {/* Section 2: Filterable Amazon Gift Picks That Pair With These Printables */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              <Sparkles className="h-3.5 w-3.5" />
              Ready to Shop?
            </span>
            <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
              Top Under-$25 Gifts to Pair With Your Printables
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Hand-checked Amazon US crowd favorites — filter by occasion below
              so you don&apos;t have to scroll blindly.
            </p>
          </div>
          <Link
            href={activeTabMeta.guideHref}
            className="inline-flex w-fit items-center gap-1 text-xs font-extrabold text-blue-700 hover:underline"
          >
            {activeTabMeta.guideLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Interactive Filter Tabs (Beat ToysUnder's Zero-Filter List!) */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-slate-900 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Above-the-First-Affiliate-Link Disclosure */}
        <p className="mt-3 text-[11px] text-slate-500">
          <strong className="text-slate-700">Reader-supported:</strong> As an
          Amazon Associate I earn from qualifying purchases at no extra cost to
          you. Prices verified {PRICE_UPDATED_LABEL}.{" "}
          <Link
            href="/affiliate-disclosure"
            className="font-semibold text-slate-700 underline hover:text-slate-950"
          >
            Disclosure
          </Link>
        </p>

        {/* Paired Amazon Gift Grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {pairedGifts.map((item) => (
            <article
              key={item.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-white p-5">
                <AmazonLink
                  asin={item.asin}
                  title={item.title}
                  priceUsd={item.priceUsd}
                  category={item.category}
                  placement="printables_paired_gift"
                  className="flex h-full w-full items-center justify-center"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </AmazonLink>
                <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  {item.audienceTag}
                </span>
              </div>

              <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-amber-700">
                    {item.subLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {item.rating.toFixed(1)}{" "}
                    <span className="text-[11px] font-normal text-slate-400">
                      ({item.reviewsDisplay})
                    </span>
                  </span>
                </div>

                <AmazonLink
                  asin={item.asin}
                  title={item.title}
                  priceUsd={item.priceUsd}
                  category={item.category}
                  placement="printables_paired_gift"
                  className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-slate-900 group-hover:text-blue-700"
                >
                  {item.title}
                </AmazonLink>

                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
                  {item.blurb}
                </p>

                <div className="mt-3.5 flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
                  <AmazonLink
                    asin={item.asin}
                    title={item.title}
                    priceUsd={item.priceUsd}
                    category={item.category}
                    placement="printables_paired_gift"
                    className="group/price"
                  >
                    <div className="text-lg font-black text-slate-950 group-hover/price:text-blue-700">
                      ${item.priceUsd.toFixed(2)}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Truck className="h-3 w-3 text-emerald-600" />
                      <span>Amazon US</span>
                    </div>
                  </AmazonLink>

                  <AmazonLink
                    asin={item.asin}
                    title={item.title}
                    priceUsd={item.priceUsd}
                    category={item.category}
                    placement="printables_paired_gift"
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 transition-all hover:bg-amber-300 active:scale-95"
                  >
                    Check Price
                    <ArrowRight className="h-3.5 w-3.5" />
                  </AmazonLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Fast Holiday Delivery Prime Trial Banner */}
        <AmazonBountyBanner
          variant="prime"
          placement="printables_prime_banner"
          compact
        />
      </section>
    </>
  );
}
