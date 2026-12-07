"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Gift,
  PartyPopper,
  RotateCcw,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  ToyBrick,
  Truck,
  X,
  Zap,
} from "lucide-react";
import {
  BUDGET_CARDS,
  CATEGORY_TABS,
  PRODUCTS,
  buildAmazonUrl,
  type BudgetTierId,
  type CategoryId,
  type ProductItem,
  type SortMode,
} from "@/data/catalog";

function getTimeLeftToday() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
  const h = String(Math.floor(diff / 3600)).padStart(2, "0");
  const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
  const s = String(diff % 60).padStart(2, "0");
  return { h, m, s };
}

function ProductCard({
  item,
  compact = false,
}: {
  item: ProductItem;
  compact?: boolean;
}) {
  const href = buildAmazonUrl(item.asin);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
    >
      {/* Crisp white product cutout image */}
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-white p-4">
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Top-left audience pill */}
        <span className="absolute top-2.5 left-2.5 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 shadow-xs">
          {item.audienceTag}
        </span>

        {/* Optional top-right highlight badge */}
        {item.badge && (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white shadow-xs">
            {item.badge}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col border-t border-slate-100 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
            {item.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-slate-600">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {item.rating.toFixed(1)}
            <span className="font-normal text-slate-400">
              ({item.reviewsDisplay})
            </span>
          </span>
        </div>

        <h3 className="mt-1.5 line-clamp-2 text-sm font-extrabold leading-snug text-slate-900 group-hover:text-rose-600 transition-colors">
          {item.title}
        </h3>

        {!compact && (
          <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
            {item.blurb}
          </p>
        )}

        {/* Signature ToysUnder Bottom Split Row */}
        <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <div className="leading-tight">
            <span className="block text-sm font-black text-slate-950">
              Under ${item.budgetTier}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
              <Truck className="h-2.5 w-2.5" />
              Amazon US
            </span>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 shadow-xs transition-colors group-hover:bg-amber-300">
            See it
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </a>
  );
}

export function SmartUnder25App() {
  const [selectedBudget, setSelectedBudget] = useState<BudgetTierId>("all");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState({ h: "08", m: "24", s: "15" });

  // Newsletter state
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  useEffect(() => {
    setCountdown(getTimeLeftToday());
    const id = setInterval(() => setCountdown(getTimeLeftToday()), 1000);
    return () => clearInterval(id);
  }, []);

  const topDeals = useMemo(
    () => PRODUCTS.filter((p) => p.featuredDeal).slice(0, 8),
    []
  );
  const dailyPicks = useMemo(
    () => PRODUCTS.filter((p) => p.dailyPick).slice(0, 8),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }

      if (selectedBudget === "under10" && item.budgetTier > 10) return false;
      if (selectedBudget === "under15" && item.budgetTier > 15) return false;
      if (selectedBudget === "under20" && item.budgetTier > 20) return false;

      if (q.length > 0) {
        const hay =
          `${item.title} ${item.categoryLabel} ${item.audienceTag} ${item.blurb}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === "budget-asc") {
        return a.budgetTier - b.budgetTier || b.reviewsNum - a.reviewsNum;
      }
      if (sortMode === "reviews-desc") {
        return b.reviewsNum - a.reviewsNum;
      }
      return 0;
    });
  }, [selectedBudget, selectedCategory, searchQuery, sortMode]);

  const jumpToDirectory = (budget?: BudgetTierId, category?: CategoryId) => {
    if (budget) setSelectedBudget(budget);
    if (category) setSelectedCategory(category);
    const el = document.getElementById("directory");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleShare = async () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : "https://smartunder25.com";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "SmartUnder25 — 40 Top-Rated Amazon Gifts & Toys Under $25",
          text: "Found this super clean list of 40 top-rated gifts, toys & games under $25:",
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale: "en" }),
      });
      if (!res.ok) {
        setSubStatus("error");
        return;
      }
      setSubStatus("success");
      setEmail("");
    } catch {
      setSubStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* 1. Sticky White Header (ToysUnder-inspired) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Colorful 2x2 Grid Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-lg bg-white p-0.5 shadow-xs ring-1 ring-slate-200">
              <span className="rounded-[4px] bg-rose-500" />
              <span className="rounded-[4px] bg-amber-400" />
              <span className="rounded-[4px] bg-blue-600" />
              <span className="rounded-[4px] bg-purple-600" />
            </span>
            <span className="text-lg font-black tracking-tight text-slate-900">
              Smart<span className="text-rose-600">Under25</span>
            </span>
          </a>

          {/* Center Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            <a
              href="#daily-picks"
              className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-rose-700"
            >
              <Zap className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              Daily Picks
            </a>
            <button
              type="button"
              onClick={() => jumpToDirectory("under10", "all")}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Under $10
            </button>
            <button
              type="button"
              onClick={() => jumpToDirectory("under15", "all")}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Under $15
            </button>
            <button
              type="button"
              onClick={() => jumpToDirectory("under20", "all")}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Under $20
            </button>
            <button
              type="button"
              onClick={() => jumpToDirectory("all", "gifts")}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Gifts
            </button>
            <button
              type="button"
              onClick={() => jumpToDirectory("all", "toys")}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Kids Toys
            </button>
            <button
              type="button"
              onClick={() => jumpToDirectory("all", "games")}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Card Games
            </button>
            <button
              type="button"
              onClick={() => jumpToDirectory("all", "gadgets")}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Desk Gadgets
            </button>
          </nav>

          {/* Right Pills */}
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 sm:inline-flex">
              <Truck className="h-3.5 w-3.5 text-emerald-600" />
              US · EN
            </span>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white transition-all hover:bg-amber-400 hover:text-slate-950 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  Share
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Quick Pill Bar */}
        <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden">
          <a
            href="#daily-picks"
            className="shrink-0 rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold text-white"
          >
            ⚡ Daily Picks
          </a>
          <button
            type="button"
            onClick={() => jumpToDirectory("under10", "all")}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700"
          >
            Under $10
          </button>
          <button
            type="button"
            onClick={() => jumpToDirectory("under15", "all")}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700"
          >
            Under $15
          </button>
          <button
            type="button"
            onClick={() => jumpToDirectory("all", "toys")}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700"
          >
            Kids Toys
          </button>
          <button
            type="button"
            onClick={() => jumpToDirectory("all", "games")}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700"
          >
            Card Games
          </button>
          <button
            type="button"
            onClick={() => jumpToDirectory("all", "gadgets")}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700"
          >
            Gadgets
          </button>
        </div>
      </header>

      {/* 2. Dark Navy Live Picks Strip (Signature ToysUnder Top Band) */}
      <section className="bg-[#0f172a] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400">
                HAND-CHECKED ON AMAZON US · ALL UNDER $25
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
                Top-rated picks on Amazon right now
              </h2>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                40 crowd-loved gifts, toys, card games &amp; desk finds — all 4.5★+ rated with fast US shipping.
              </p>
            </div>
            <button
              type="button"
              onClick={() => jumpToDirectory("all", "all")}
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition-colors hover:bg-amber-300 cursor-pointer"
            >
              See all 40 picks
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {topDeals.map((item) => (
              <ProductCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Pastel Hero + Inline Email Capture */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-amber-50/70 via-white to-[#f8fafc] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/70 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-950">
            <Star className="h-3.5 w-3.5 fill-slate-950 text-slate-950" />
            ONLY TOP-RATED, CROWD-LOVED FINDS
          </span>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-6xl leading-[1.08]">
            Gifts everyone loves.{" "}
            <span className="relative inline-block text-rose-600">
              Prices under $25.
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                className="absolute -bottom-2 left-0 w-full text-amber-400"
                fill="none"
              >
                <path
                  d="M3 10.5C75 3.5 198 2.5 277 9.5"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-lg">
            Skip hours of scrolling through mediocre Amazon listings. Every item on
            SmartUnder25 is hand-picked, strictly under $25, and backed by thousands of real US reviews.
          </p>

          {/* Soft-Yellow Inline Newsletter Box (Exact ToysUnder Pattern) */}
          <div className="mx-auto mt-7 max-w-lg rounded-2xl border border-amber-200 bg-amber-50 p-3 shadow-xs">
            {subStatus === "success" ? (
              <div className="flex items-center justify-center gap-2 py-2 text-sm font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                You&apos;re in! Fresh under-$25 picks land every Friday.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={subStatus === "loading"}
                  className="shrink-0 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-xs transition-colors hover:bg-amber-300 disabled:opacity-60 cursor-pointer"
                >
                  {subStatus === "loading" ? "Joining..." : "Get weekly picks"}
                </button>
              </form>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#daily-picks"
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-xs hover:bg-amber-300"
            >
              <Zap className="h-3.5 w-3.5" />
              See today&apos;s picks
            </a>
            <button
              type="button"
              onClick={() => jumpToDirectory("all", "all")}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              Search all 40 finds
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6">
        {/* 4. 4 Color-Coded Budget Cards Row */}
        <section>
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {BUDGET_CARDS.map((card) => {
              const count = PRODUCTS.filter(
                (p) => p.budgetTier <= card.maxTier
              ).length;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => jumpToDirectory(card.id, "all")}
                  className={`flex flex-col justify-between rounded-2xl p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer ${card.bgClass} ${card.textClass}`}
                >
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider opacity-90">
                      Shop Budget
                    </span>
                    <h3 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-snug opacity-90">
                      {card.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold">
                    {count} picks
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 5. Crimson "Today's Picks" Block with Live Countdown */}
        <section
          id="daily-picks"
          className="mt-12 scroll-mt-24 rounded-3xl bg-rose-600 p-5 text-white shadow-lg sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                <Zap className="h-3 w-3 fill-amber-300 text-amber-300" />
                FRESH DAILY
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                Today&apos;s Picks Under $25
              </h2>
              <p className="mt-1 text-xs text-rose-100 sm:text-sm">
                Eight standout crowd-pleasers across gifts, toys, card games, and workspace finds.
              </p>
            </div>

            {/* Countdown Timer Boxes */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-xs font-bold text-rose-100">
                New picks in
              </span>
              <div className="flex items-center gap-1 font-mono text-sm font-black">
                <span className="rounded-lg bg-slate-950/35 px-2.5 py-1.5">
                  {countdown.h}
                </span>
                <span>:</span>
                <span className="rounded-lg bg-slate-950/35 px-2.5 py-1.5">
                  {countdown.m}
                </span>
                <span>:</span>
                <span className="rounded-lg bg-slate-950/35 px-2.5 py-1.5">
                  {countdown.s}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {dailyPicks.map((item) => (
              <ProductCard key={item.id} item={item} compact />
            ))}
          </div>

          <p className="mt-5 text-center text-[11px] text-rose-100/90">
            Tap any card to check live Amazon.com pricing, Prime shipping eligibility, and stock.
          </p>
        </section>

        {/* 6. Full Search + Filterable 40-Product Directory */}
        <section id="directory" className="mt-14 scroll-mt-24">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
                COMPLETE CURATED CATALOG
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Find the right gift in seconds
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-500">
              Showing {filteredProducts.length} of {PRODUCTS.length} verified picks
            </span>
          </div>

          {/* Search Bar + Filter Pills Container */}
          <div className="mt-5 space-y-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6">
            {/* Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search all 40 picks — try "candle", "UNO", "magnetic", "fan", or "blanket"...'
                className="w-full rounded-full border border-slate-300 bg-slate-50 py-3 pr-10 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Category Tabs + Budget Pills + Sort */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Category Pills */}
              <div className="flex flex-wrap gap-2">
                {CATEGORY_TABS.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
                        active
                          ? "bg-slate-900 text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {cat.id === "all" && <Sparkles className="h-3.5 w-3.5" />}
                      {cat.id === "gifts" && <Gift className="h-3.5 w-3.5" />}
                      {cat.id === "toys" && <ToyBrick className="h-3.5 w-3.5" />}
                      {cat.id === "games" && <PartyPopper className="h-3.5 w-3.5" />}
                      {cat.id === "gadgets" && <Zap className="h-3.5 w-3.5" />}
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Budget + Sort */}
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "all", label: "All $25" },
                    { id: "under10", label: "Under $10" },
                    { id: "under15", label: "Under $15" },
                    { id: "under20", label: "Under $20" },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBudget(b.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      selectedBudget === b.id
                        ? "bg-amber-400 text-slate-950"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}

                <select
                  aria-label="Sort products"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 focus:border-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="featured">Editor&apos;s Order</option>
                  <option value="budget-asc">Lowest Budget First</option>
                  <option value="reviews-desc">Most Reviewed</option>
                </select>
              </div>
            </div>
          </div>

          {/* 4-Column Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <p className="text-sm font-bold text-slate-600">
                No products matched that search or filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedBudget("all");
                  setSelectedCategory("all");
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-extrabold text-white hover:bg-amber-400 hover:text-slate-950 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>

        {/* 7. 3-Card Trust Row (Matching ToysUnder) */}
        <section className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              title: "Top-rated only (4.5★+)",
              desc: "Every single item is backed by hundreds to tens of thousands of verified Amazon US customer reviews.",
            },
            {
              title: "Hand-checked picks",
              desc: "Zero paid brand placements or filler junk — curated for birthday parties, Secret Santa, and everyday upgrades.",
            },
            {
              title: "Sorted by real budgets",
              desc: "Jump straight to Under $10, $15, $20, or $25 so you never blow your gift budget.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <h3 className="mt-3 text-base font-extrabold text-slate-950">
                {card.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {card.desc}
              </p>
            </div>
          ))}
        </section>
      </main>

      {/* 8. Dark Navy Footer (Exact ToysUnder Footer Layout) */}
      <footer className="bg-[#0f172a] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-lg bg-white p-0.5">
                  <span className="rounded-[4px] bg-rose-500" />
                  <span className="rounded-[4px] bg-amber-400" />
                  <span className="rounded-[4px] bg-blue-600" />
                  <span className="rounded-[4px] bg-purple-600" />
                </span>
                <span className="text-lg font-black tracking-tight text-white">
                  Smart<span className="text-rose-400">Under25</span>
                </span>
              </div>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-400">
                Curated gifts, kids toys, viral card games, and clever desk finds strictly under $25. Prices and stock are updated live on Amazon.com.
              </p>

              <div className="mt-5 max-w-sm">
                <p className="text-xs font-extrabold text-white">
                  Fresh under-$25 picks every Friday
                </p>
                {subStatus === "success" ? (
                  <p className="mt-2 text-xs font-semibold text-emerald-400">
                    Subscribed! Watch your inbox this Friday.
                  </p>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="mt-2 flex gap-2"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300 cursor-pointer"
                    >
                      Join Free
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Shop by Budget
              </p>
              <ul className="mt-3 space-y-2 text-xs font-semibold">
                <li>
                  <a
                    href="#daily-picks"
                    className="text-amber-400 hover:underline"
                  >
                    ⚡ Daily Picks
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("under10", "all")}
                    className="hover:text-white cursor-pointer"
                  >
                    Under $10
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("under15", "all")}
                    className="hover:text-white cursor-pointer"
                  >
                    Under $15
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("under20", "all")}
                    className="hover:text-white cursor-pointer"
                  >
                    Under $20
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("all", "all")}
                    className="hover:text-white cursor-pointer"
                  >
                    All Under $25
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Categories
              </p>
              <ul className="mt-3 space-y-2 text-xs font-semibold">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("all", "gifts")}
                    className="hover:text-white cursor-pointer"
                  >
                    Birthday &amp; Gifts
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("all", "toys")}
                    className="hover:text-white cursor-pointer"
                  >
                    Kids &amp; Screen-Free Toys
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("all", "games")}
                    className="hover:text-white cursor-pointer"
                  >
                    Card &amp; Party Games
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToDirectory("all", "gadgets")}
                    className="hover:text-white cursor-pointer"
                  >
                    Desk &amp; Tech Gadgets
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Official Amazon Associates Disclosure Box */}
          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-[11px] leading-relaxed text-slate-400">
            <strong className="text-slate-200">Affiliate Disclosure:</strong>{" "}
            SmartUnder25.com is reader-supported. As an Amazon Associate I earn
            from qualifying purchases. When you buy through links on our site,
            we may earn a small commission at no extra cost to you. Live
            pricing, Prime delivery eligibility, and availability are subject to
            change on Amazon.com.
          </div>

          <p className="mt-6 text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()} SmartUnder25 · smartunder25.com
          </p>
        </div>
      </footer>
    </div>
  );
}
