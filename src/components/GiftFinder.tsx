"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Heart,
  Layers,
  RefreshCw,
  ShoppingCart,
  Star,
  Wand2,
} from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/catalog";
import { AmazonCartLink, AmazonLink } from "@/components/AmazonLink";

type RecipientKey = "kids" | "friends" | "coworker" | "tech";
type FinderBudgetKey = "10" | "25" | "50" | "150";
type VibeKey = "any" | "fun" | "practical" | "creative";

interface GiftFinderProps {
  savedAsins: string[];
  onToggleSave: (asin: string) => void;
}

function matchesRecipient(item: ProductItem, recipient: RecipientKey): boolean {
  const hay =
    `${item.category} ${item.subLabel} ${item.audienceTag} ${item.title}`.toLowerCase();

  if (recipient === "kids") {
    return (
      item.category === "toys" ||
      hay.includes("kid") ||
      hay.includes("age") ||
      hay.includes("tween") ||
      hay.includes("reader")
    );
  }
  if (recipient === "coworker") {
    return (
      item.category === "fidget" ||
      hay.includes("coworker") ||
      hay.includes("office") ||
      hay.includes("wfh") ||
      hay.includes("boss") ||
      hay.includes("secret santa") ||
      item.category === "gadgets"
    );
  }
  if (recipient === "tech") {
    return (
      item.category === "gadgets" ||
      item.category === "fidget" ||
      hay.includes("tech") ||
      hay.includes("gamer") ||
      hay.includes("lego") ||
      hay.includes("stem") ||
      hay.includes("robot")
    );
  }
  // friends & family
  return (
    item.category === "gifts" ||
    item.category === "games" ||
    item.category === "books"
  );
}

function matchesVibe(item: ProductItem, vibe: VibeKey): boolean {
  if (vibe === "any") return true;
  const hay =
    `${item.category} ${item.subLabel} ${item.title} ${item.blurb}`.toLowerCase();

  if (vibe === "fun") {
    return (
      item.category === "games" ||
      hay.includes("funny") ||
      hay.includes("gag") ||
      hay.includes("party") ||
      hay.includes("laugh") ||
      hay.includes("humor")
    );
  }
  if (vibe === "practical") {
    return (
      item.category === "gadgets" ||
      item.category === "fidget" ||
      hay.includes("charger") ||
      hay.includes("stand") ||
      hay.includes("blanket") ||
      hay.includes("bag") ||
      hay.includes("warmer") ||
      hay.includes("tool") ||
      hay.includes("skincare") ||
      hay.includes("cookbook")
    );
  }
  // creative / STEM / books
  return (
    item.category === "books" ||
    hay.includes("stem") ||
    hay.includes("lego") ||
    hay.includes("craft") ||
    hay.includes("draw") ||
    hay.includes("science") ||
    hay.includes("magnetic") ||
    hay.includes("board")
  );
}

const RECIPIENT_LABELS: Record<RecipientKey, string> = {
  kids: "Kids (3–12)",
  friends: "Friends & Family",
  coworker: "Coworker",
  tech: "Tech & Gamers",
};

const BUDGET_LABELS: Record<FinderBudgetKey, string> = {
  "10": "Under $10",
  "25": "Under $25",
  "50": "Under $50",
  "150": "Upgrade $25–$150",
};

const VIBE_LABELS: Record<VibeKey, string> = {
  any: "Any Vibe",
  fun: "Funny & Party",
  practical: "Practical",
  creative: "STEM & Books",
};

export function GiftFinder({ savedAsins, onToggleSave }: GiftFinderProps) {
  const [recipient, setRecipient] = useState<RecipientKey>("friends");
  const [budget, setBudget] = useState<FinderBudgetKey>("25");
  const [vibe, setVibe] = useState<VibeKey>("any");
  const [pageOffset, setPageOffset] = useState(0);

  const pool = useMemo(() => {
    const maxPrice = Number(budget);
    const minPrice = budget === "150" ? 25.01 : 0;

    let matched = PRODUCTS.filter(
      (p) =>
        p.priceUsd <= maxPrice &&
        p.priceUsd >= minPrice &&
        matchesRecipient(p, recipient) &&
        matchesVibe(p, vibe)
    );

    // Graceful fallback if strict combo has fewer than 3 picks
    if (matched.length < 3) {
      matched = PRODUCTS.filter(
        (p) =>
          p.priceUsd <= maxPrice &&
          p.priceUsd >= minPrice &&
          matchesRecipient(p, recipient)
      );
    }
    if (matched.length < 3) {
      matched = PRODUCTS.filter((p) => p.priceUsd <= maxPrice);
    }

    // Rank by review depth + rating, then spread across categories so top 3 feel varied
    const ranked = [...matched].sort(
      (a, b) =>
        b.rating * Math.log10(Math.max(b.reviewsNum, 10)) -
        a.rating * Math.log10(Math.max(a.reviewsNum, 10))
    );

    if (ranked.length <= 3) return ranked;
    const diverseHead: ProductItem[] = [];
    const seenCats = new Set<string>();
    const rest: ProductItem[] = [];
    for (const item of ranked) {
      if (diverseHead.length < 3 && !seenCats.has(item.category)) {
        diverseHead.push(item);
        seenCats.add(item.category);
      } else {
        rest.push(item);
      }
    }
    return [...diverseHead, ...rest];
  }, [recipient, budget, vibe]);

  const picks = useMemo(() => {
    if (pool.length <= 3) return pool;
    const start = (pageOffset * 3) % pool.length;
    const result: ProductItem[] = [];
    for (let i = 0; i < 3; i++) {
      result.push(pool[(start + i) % pool.length]);
    }
    return result;
  }, [pool, pageOffset]);

  // Smart Under-$25 2-Item Bundle Builder
  const under25Bundle = useMemo(() => {
    if (budget !== "25") return null;
    const cheap = pool.filter((p) => p.priceUsd <= 14);
    for (let i = 0; i < cheap.length; i++) {
      for (let j = i + 1; j < cheap.length; j++) {
        const a = cheap[i];
        const b = cheap[j];
        const sum = a.priceUsd + b.priceUsd;
        if (sum <= 25 && sum >= 16 && a.category !== b.category) {
          return { a, b, total: sum };
        }
      }
    }
    // Same category fallback if needed
    for (let i = 0; i < cheap.length; i++) {
      for (let j = i + 1; j < cheap.length; j++) {
        const sum = cheap[i].priceUsd + cheap[j].priceUsd;
        if (sum <= 25 && sum >= 15) {
          return { a: cheap[i], b: cheap[j], total: sum };
        }
      }
    }
    return null;
  }, [pool, budget]);

  const handleFilterChange = <T,>(setter: (v: T) => void, val: T) => {
    setter(val);
    setPageOffset(0);
  };

  return (
    <section
      id="gift-finder"
      className="mt-6 scroll-mt-24 overflow-hidden rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50/70 via-white to-sky-50/40 p-5 shadow-xs sm:p-7"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/25 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-950">
            <Wand2 className="h-3.5 w-3.5 text-amber-700" />
            10-Second Gift Finder
          </span>
          <h2 className="mt-2 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            Not sure what to pick? Get 3 instant matches.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPageOffset((n) => n + 1)}
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5 text-amber-600" />
          Shuffle 3 new ideas ({pool.length} matches)
        </button>
      </div>

      {/* 3 Quick Selector Rows */}
      <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 md:grid-cols-3">
        {/* 1. Who */}
        <div>
          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
            1. Who is it for?
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(
              [
                { id: "kids", label: "Kids (3–12)" },
                { id: "friends", label: "Friends & Family" },
                { id: "coworker", label: "Coworker" },
                { id: "tech", label: "Tech & Gamers" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleFilterChange(setRecipient, opt.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  recipient === opt.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Budget */}
        <div>
          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
            2. Your budget
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(
              [
                { id: "10", label: "Under $10" },
                { id: "25", label: "Under $25 ★" },
                { id: "50", label: "Under $50" },
                { id: "150", label: "Upgrade $25–$150" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleFilterChange(setBudget, opt.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  budget === opt.id
                    ? "bg-amber-400 text-slate-950"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Vibe */}
        <div>
          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
            3. Gift vibe
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(
              [
                { id: "any", label: "Surprise Me" },
                { id: "fun", label: "Funny & Party" },
                { id: "practical", label: "Practical" },
                { id: "creative", label: "STEM & Books" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleFilterChange(setVibe, opt.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  vibe === opt.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Explicit Match Context Line */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600">
        <span>
          Showing picks{" "}
          <strong className="text-slate-900">
            {pool.length === 0 ? 0 : ((pageOffset * 3) % pool.length) + 1}–
            {Math.min(
              ((pageOffset * 3) % Math.max(pool.length, 1)) + picks.length,
              pool.length
            )}
          </strong>{" "}
          of <strong className="text-slate-900">{pool.length}</strong> matches
          for{" "}
          <strong className="text-slate-900">
            {RECIPIENT_LABELS[recipient]}
          </strong>{" "}
          ·{" "}
          <strong className="text-slate-900">{BUDGET_LABELS[budget]}</strong>
          {vibe !== "any" ? (
            <>
              {" "}
              · <strong className="text-slate-900">{VIBE_LABELS[vibe]}</strong>
            </>
          ) : null}
        </span>
      </div>

      {/* 3 Instant Pick Cards */}
      <div className="mt-2.5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {picks.map((item, idx) => {
          const isSaved = savedAsins.includes(item.asin);
          return (
            <div
              key={item.id}
              className="group flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
            >
              <AmazonLink
                asin={item.asin}
                title={item.title}
                priceUsd={item.priceUsd}
                category={item.category}
                placement="gift_finder"
                className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-2"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-1 left-1 rounded-md bg-slate-900 px-1.5 py-0.5 text-[10px] font-black text-amber-400">
                  #{idx + 1}
                </span>
              </AmazonLink>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {item.rating.toFixed(1)} ({item.reviewsDisplay})
                  </span>
                  <button
                    type="button"
                    aria-label={isSaved ? "Remove from shortlist" : "Save to shortlist"}
                    onClick={() => onToggleSave(item.asin)}
                    className={`rounded-full p-1 transition-colors cursor-pointer ${
                      isSaved
                        ? "text-rose-500 bg-rose-50"
                        : "text-slate-400 hover:bg-slate-100 hover:text-rose-500"
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${isSaved ? "fill-rose-500" : ""}`}
                    />
                  </button>
                </div>

                <AmazonLink
                  asin={item.asin}
                  title={item.title}
                  priceUsd={item.priceUsd}
                  category={item.category}
                  placement="gift_finder"
                  className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug text-slate-900 hover:text-blue-700"
                >
                  {item.title}
                </AmazonLink>
                <p className="mt-1 line-clamp-1 text-[11px] text-slate-500">
                  {item.blurb}
                </p>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <AmazonLink
                    asin={item.asin}
                    title={item.title}
                    priceUsd={item.priceUsd}
                    category={item.category}
                    placement="gift_finder"
                    className="text-base font-black text-slate-950 hover:text-blue-700"
                  >
                    ${item.priceUsd.toFixed(2)}
                  </AmazonLink>
                  <AmazonLink
                    asin={item.asin}
                    title={item.title}
                    priceUsd={item.priceUsd}
                    category={item.category}
                    placement="gift_finder"
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-950 hover:bg-amber-300"
                  >
                    Check Price
                    <ArrowRight className="h-3 w-3" />
                  </AmazonLink>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Smart 2-Item Under-$25 Combo Suggestion */}
      {under25Bundle && (
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5 text-xs">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <div>
              <span className="font-extrabold text-emerald-950">
                Smart 2-Item Combo Under $25 (Total $
                {under25Bundle.total.toFixed(2)}):{" "}
              </span>
              <span className="text-emerald-900">
                Pair{" "}
                <AmazonLink
                  asin={under25Bundle.a.asin}
                  title={under25Bundle.a.title}
                  priceUsd={under25Bundle.a.priceUsd}
                  category={under25Bundle.a.category}
                  placement="gift_finder_combo"
                  className="font-bold underline decoration-emerald-400 hover:text-slate-950"
                >
                  {under25Bundle.a.title} (${under25Bundle.a.priceUsd.toFixed(2)})
                </AmazonLink>{" "}
                +{" "}
                <AmazonLink
                  asin={under25Bundle.b.asin}
                  title={under25Bundle.b.title}
                  priceUsd={under25Bundle.b.priceUsd}
                  category={under25Bundle.b.category}
                  placement="gift_finder_combo"
                  className="font-bold underline decoration-emerald-400 hover:text-slate-950"
                >
                  {under25Bundle.b.title} (${under25Bundle.b.priceUsd.toFixed(2)})
                </AmazonLink>
              </span>
            </div>
          </div>
          <AmazonCartLink
            asins={[under25Bundle.a.asin, under25Bundle.b.asin]}
            totalUsd={under25Bundle.total}
            placement="gift_finder_combo_cart"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-emerald-800 active:scale-95"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add Both to Cart (${under25Bundle.total.toFixed(2)})
            <ArrowRight className="h-3 w-3" />
          </AmazonCartLink>
        </div>
      )}
    </section>
  );
}
