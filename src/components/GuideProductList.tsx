"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Star,
  Truck,
} from "lucide-react";
import { PRICE_UPDATED_LABEL, type ProductItem } from "@/data/catalog";
import { getProductVerdict } from "@/data/verdicts";
import { AmazonLink } from "@/components/AmazonLink";

type GuidePriceFilter = "all" | "10" | "15" | "25";

interface GuideProductListProps {
  guideSlug: string;
  items: ProductItem[];
  budgetPickId?: string;
  mostReviewedPickId?: string;
}

export function GuideProductList({
  guideSlug,
  items,
  budgetPickId,
  mostReviewedPickId,
}: GuideProductListProps) {
  const [priceFilter, setPriceFilter] = useState<GuidePriceFilter>("all");

  const filterCounts = useMemo(
    () => ({
      all: items.length,
      "10": items.filter((i) => i.priceUsd <= 10).length,
      "15": items.filter((i) => i.priceUsd <= 15).length,
      "25": items.filter((i) => i.priceUsd <= 25).length,
    }),
    [items]
  );

  const availablePills = useMemo(() => {
    const pills: { id: GuidePriceFilter; label: string; count: number }[] = [
      { id: "all", label: "All Picks", count: filterCounts.all },
    ];
    if (filterCounts["10"] > 0 && filterCounts["10"] < items.length) {
      pills.push({ id: "10", label: "Under $10", count: filterCounts["10"] });
    }
    if (
      filterCounts["15"] > 0 &&
      filterCounts["15"] < items.length &&
      filterCounts["15"] !== filterCounts["10"]
    ) {
      pills.push({ id: "15", label: "Under $15", count: filterCounts["15"] });
    }
    if (
      filterCounts["25"] > 0 &&
      filterCounts["25"] < items.length &&
      filterCounts["25"] !== filterCounts["15"]
    ) {
      pills.push({ id: "25", label: "Under $25", count: filterCounts["25"] });
    }
    return pills;
  }, [filterCounts, items.length]);

  const displayedItems = useMemo(() => {
    if (priceFilter === "all") return items;
    const maxPrice = Number(priceFilter);
    return items.filter((i) => i.priceUsd <= maxPrice);
  }, [items, priceFilter]);

  return (
    <section id="all-picks" className="mt-10 scroll-mt-24">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            Every Pick in This Guide
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Showing {displayedItems.length} of {items.length} hand-checked Amazon US picks
          </p>
        </div>

        {availablePills.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
              <SlidersHorizontal className="h-3 w-3" />
              Filter:
            </span>
            {availablePills.map((pill) => {
              const active = priceFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setPriceFilter(pill.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-slate-900 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {pill.label} ({pill.count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
        {displayedItems.map((item) => {
          const origIdx = items.findIndex((x) => x.id === item.id);
          const verdict = getProductVerdict(item);
          const awardLabel =
            origIdx === 0
              ? "★ Best Overall"
              : budgetPickId && item.id === budgetPickId
                ? "Best Value"
                : mostReviewedPickId && item.id === mostReviewedPickId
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
                guideSlug={guideSlug}
                className="relative flex aspect-[4/3] items-center justify-center bg-white p-5"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-400">
                  #{origIdx + 1}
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
                  guideSlug={guideSlug}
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
                  <AmazonLink
                    asin={item.asin}
                    title={item.title}
                    priceUsd={item.priceUsd}
                    category={item.category}
                    placement="guide_card"
                    guideSlug={guideSlug}
                    className="group/price"
                  >
                    <div className="text-xl font-black text-slate-950 group-hover/price:text-blue-700">
                      ${item.priceUsd.toFixed(2)}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                      <Truck className="h-3 w-3 text-emerald-600" />
                      Amazon US · {PRICE_UPDATED_LABEL}
                    </div>
                  </AmazonLink>

                  <AmazonLink
                    asin={item.asin}
                    title={item.title}
                    priceUsd={item.priceUsd}
                    category={item.category}
                    placement="guide_card"
                    guideSlug={guideSlug}
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                  >
                    Check Price
                    <ArrowRight className="h-3.5 w-3.5" />
                  </AmazonLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
