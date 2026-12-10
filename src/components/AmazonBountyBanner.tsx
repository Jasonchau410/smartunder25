"use client";

import { track } from "@vercel/analytics";
import { ArrowRight, BookOpen, Headphones, Truck } from "lucide-react";
import { AMAZON_ASSOCIATE_TAG } from "@/data/catalog";

export const AMAZON_BOUNTY_URLS = {
  prime: `https://www.amazon.com/prime?tag=${AMAZON_ASSOCIATE_TAG}`,
  audible: `https://www.amazon.com/hz/audible/arya/mlp?tag=${AMAZON_ASSOCIATE_TAG}`,
  kindleUnlimited: `https://www.amazon.com/kindleunlimited?tag=${AMAZON_ASSOCIATE_TAG}`,
} as const;

type BountyKey = keyof typeof AMAZON_BOUNTY_URLS;

function trackBountyClick(
  bounty: BountyKey,
  placement: string,
  guideSlug?: string
) {
  try {
    track("amazon_bounty_click", {
      bounty,
      placement,
      ...(guideSlug ? { guide: guideSlug } : {}),
    });
  } catch {
    // Ignore Vercel Analytics errors
  }

  try {
    const win = window as unknown as {
      clarity?: (...args: unknown[]) => void;
    };
    if (typeof win.clarity === "function") {
      win.clarity("event", "amazon_bounty_click");
      win.clarity("set", "bounty_type", bounty);
      win.clarity("set", "bounty_placement", placement);
      if (guideSlug) {
        win.clarity("set", "bounty_guide", guideSlug);
      }
    }
  } catch {
    // Ignore Clarity errors
  }
}

export function AmazonBountyBanner({
  variant,
  placement,
  guideSlug,
  compact = false,
}: {
  variant: "prime" | "audible" | "holiday-duo";
  placement: string;
  guideSlug?: string;
  compact?: boolean;
}) {
  if (variant === "holiday-duo") {
    return (
      <section className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Card 1: Amazon Prime 30-Day Free Trial */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-sky-200/90 bg-gradient-to-br from-sky-50 via-white to-blue-50/60 p-5 shadow-xs sm:p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-900">
              <Truck className="h-3.5 w-3.5 text-sky-700" />
              Fast Holiday Delivery
            </span>
            <h3 className="mt-2.5 text-lg font-black tracking-tight text-slate-950">
              Need free 2-day shipping on under-$25 gifts?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Start a 30-day Amazon Prime free trial for fast free delivery on
              eligible holiday picks (plus Prime Video). Cancel anytime.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <a
              href={AMAZON_BOUNTY_URLS.prime}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => trackBountyClick("prime", placement, guideSlug)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-sky-800 active:scale-95"
            >
              <span>Try Amazon Prime Free</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <span className="text-[10px] text-slate-400">
              Amazon Associate link · New/eligible accounts
            </span>
          </div>
        </div>

        {/* Card 2: Audible + Kindle Unlimited Free Trials */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50 via-white to-orange-50/60 p-5 shadow-xs sm:p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
              <Headphones className="h-3.5 w-3.5 text-amber-700" />
              Zero-Shipping Digital Perks
            </span>
            <h3 className="mt-2.5 text-lg font-black tracking-tight text-slate-950">
              Shopping for book lovers or commuters?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Try Audible free for bestselling audiobooks &amp; originals, or
              unlock millions of eBooks with a Kindle Unlimited free trial.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={AMAZON_BOUNTY_URLS.audible}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => trackBountyClick("audible", placement, guideSlug)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-amber-400 hover:text-slate-950 active:scale-95"
            >
              <span>Try Audible Free</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={AMAZON_BOUNTY_URLS.kindleUnlimited}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() =>
                trackBountyClick("kindleUnlimited", placement, guideSlug)
              }
              className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-slate-900 hover:text-slate-950"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-600" />
              <span>Kindle Unlimited Free</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "audible") {
    return (
      <section
        className={`${compact ? "mt-5" : "mt-10"} rounded-2xl border border-amber-200/90 bg-gradient-to-r from-amber-50 via-white to-orange-50/70 p-4 shadow-2xs sm:p-5`}
      >
        <div className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
              <Headphones className="h-3 w-3 text-amber-700" />
              Zero-Shipping Digital Bonus
            </span>
            <h2 className="mt-1.5 text-sm font-black text-slate-950 sm:text-base">
              Love books or audiobooks? Try Audible or Kindle Unlimited free
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Instant digital access with zero shipping wait — cancel anytime.{" "}
              <span className="text-slate-400">(Amazon Associate link)</span>
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={AMAZON_BOUNTY_URLS.audible}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => trackBountyClick("audible", placement, guideSlug)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-amber-400 hover:text-slate-950 active:scale-95"
            >
              <span>Try Audible Free</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={AMAZON_BOUNTY_URLS.kindleUnlimited}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() =>
                trackBountyClick("kindleUnlimited", placement, guideSlug)
              }
              className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-slate-900"
            >
              <span>Kindle Unlimited</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  // Default: "prime"
  return (
    <section
      className={`${compact ? "mt-5" : "mt-10"} rounded-2xl border border-sky-200/90 bg-gradient-to-r from-sky-50 via-white to-blue-50/70 p-4 shadow-2xs sm:p-5`}
    >
      <div className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-center">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sky-900">
            <Truck className="h-3 w-3 text-sky-700" />
            Fast Holiday Shipping Tip
          </span>
          <h2 className="mt-1.5 text-sm font-black text-slate-950 sm:text-base">
            Need free 2-day shipping on these gifts? Try Amazon Prime free for
            30 days
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Skip shipping fees on under-$25 orders and cancel anytime before
            renewal.{" "}
            <span className="text-slate-400">(Amazon Associate link)</span>
          </p>
        </div>
        <a
          href={AMAZON_BOUNTY_URLS.prime}
          target="_blank"
          rel="noopener noreferrer sponsored"
          onClick={() => trackBountyClick("prime", placement, guideSlug)}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-sky-800 active:scale-95"
        >
          <span>Try Prime Free (30 Days)</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
