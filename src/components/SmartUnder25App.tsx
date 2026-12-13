"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Compass,
  Gift,
  Heart,
  PartyPopper,
  Printer,
  RotateCcw,
  Search,
  Share2,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Star,
  ToyBrick,
  Trash2,
  Truck,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  CATEGORIES,
  PRICE_UPDATED_LABEL,
  PRODUCTS,
  type BudgetFilterId,
  type CategoryId,
  type ProductItem,
  type SortMode,
} from "@/data/catalog";
import { AmazonCartLink, AmazonLink } from "@/components/AmazonLink";
import { AmazonBountyBanner } from "@/components/AmazonBountyBanner";
import { GiftFinder } from "@/components/GiftFinder";
import { SocialLinksRow } from "@/components/SocialLinksRow";
import { GIFT_GUIDES } from "@/data/guides";

const CATEGORY_ICONS: Record<CategoryId, typeof Sparkles> = {
  all: Sparkles,
  toys: ToyBrick,
  games: PartyPopper,
  books: BookOpen,
  fidget: Brain,
  gifts: Gift,
  gadgets: Zap,
};

const CATEGORY_BADGE_COLORS: Record<Exclude<CategoryId, "all">, string> = {
  toys: "bg-sky-50 text-sky-700 border-sky-200/80",
  games: "bg-violet-50 text-violet-700 border-violet-200/80",
  books: "bg-amber-50 text-amber-800 border-amber-200/80",
  fidget: "bg-teal-50 text-teal-700 border-teal-200/80",
  gifts: "bg-rose-50 text-rose-700 border-rose-200/80",
  gadgets: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
};

const PAGE_SIZE = 24;
const STORAGE_KEY = "smartunder25_saved_asins_v1";

function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

function ProductCard({
  item,
  isSaved,
  onToggleSave,
}: {
  item: ProductItem;
  isSaved: boolean;
  onToggleSave: (asin: string) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg">
      {/* Clickable Image Stage */}
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-white p-5">
        <AmazonLink
          asin={item.asin}
          title={item.title}
          priceUsd={item.priceUsd}
          category={item.category}
          placement="home_grid"
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </AmazonLink>

        {/* Audience Tag */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 backdrop-blur-xs">
          {item.audienceTag}
        </span>

        {/* Heart Shortlist Toggle */}
        <button
          type="button"
          onClick={() => onToggleSave(item.asin)}
          aria-label={isSaved ? "Remove from shortlist" : "Save to shortlist"}
          className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border shadow-xs transition-all active:scale-90 cursor-pointer ${
            isSaved
              ? "border-rose-200 bg-rose-50 text-rose-600"
              : "border-slate-200/90 bg-white/95 text-slate-400 hover:border-rose-200 hover:text-rose-500"
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? "fill-rose-500" : ""}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col border-t border-slate-100 p-4 sm:p-5">
        {/* Category & Rating Row */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${CATEGORY_BADGE_COLORS[item.category]}`}
          >
            {item.subLabel}
          </span>

          <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{item.rating.toFixed(1)}</span>
            <span className="text-[11px] font-normal text-slate-400">
              ({item.reviewsDisplay})
            </span>
          </div>
        </div>

        {/* Title */}
        <AmazonLink
          asin={item.asin}
          title={item.title}
          priceUsd={item.priceUsd}
          category={item.category}
          placement="home_grid"
          className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700 sm:text-[15px]"
        >
          {item.title}
        </AmazonLink>

        {/* Concise Description */}
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
          {item.blurb}
        </p>

        {/* Exact Real Price + Clean Check Price CTA */}
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-slate-100 pt-3.5">
          <AmazonLink
            asin={item.asin}
            title={item.title}
            priceUsd={item.priceUsd}
            category={item.category}
            placement="home_grid"
            className="group/price"
          >
            <div className="text-xl font-black tracking-tight text-slate-950 group-hover/price:text-blue-700">
              {formatPrice(item.priceUsd)}
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
              <Truck className="h-3 w-3 text-emerald-600" />
              <span>Amazon US · {PRICE_UPDATED_LABEL}</span>
            </div>
          </AmazonLink>

          <AmazonLink
            asin={item.asin}
            title={item.title}
            priceUsd={item.priceUsd}
            category={item.category}
            placement="home_grid"
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-2.5 text-xs font-extrabold text-slate-950 shadow-xs transition-all hover:bg-amber-300 active:scale-95"
          >
            Check Price
            <ArrowRight className="h-3.5 w-3.5" />
          </AmazonLink>
        </div>
      </div>
    </article>
  );
}

export function SmartUnder25App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  // Brand-aligned default: flagship Under $25 collection first!
  const [selectedBudget, setSelectedBudget] =
    useState<BudgetFilterId>("under25");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Shortlist state + shared URL state
  const [savedAsins, setSavedAsins] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sharedBannerCount, setSharedBannerCount] = useState(0);
  const [copiedShortlist, setCopiedShortlist] = useState(false);

  // Load saved shortlist from URL (?saved=...) or localStorage
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedParam = params.get("saved");
      if (sharedParam) {
        const validSet = new Set(PRODUCTS.map((p) => p.asin));
        const parsed = sharedParam
          .split(",")
          .map((s) => s.trim())
          .filter((a) => validSet.has(a));
        if (parsed.length > 0) {
          setSavedAsins(Array.from(new Set(parsed)));
          setSharedBannerCount(parsed.length);
          setDrawerOpen(true);
          return;
        }
      }

      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        if (Array.isArray(parsed)) setSavedAsins(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSave = (asin: string) => {
    setSavedAsins((prev) => {
      const next = prev.includes(asin)
        ? prev.filter((a) => a !== asin)
        : [...prev, asin];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const clearSaved = () => {
    setSavedAsins([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const savedProducts = useMemo(
    () =>
      savedAsins
        .map((asin) => PRODUCTS.find((p) => p.asin === asin))
        .filter((p): p is ProductItem => Boolean(p)),
    [savedAsins]
  );

  const savedTotal = useMemo(
    () => savedProducts.reduce((sum, item) => sum + item.priceUsd, 0),
    [savedProducts]
  );

  const under25Count = useMemo(
    () => PRODUCTS.filter((p) => p.priceUsd <= 25).length,
    []
  );

  // Category counts reflecting active budget filter
  const categoryCounts = useMemo(() => {
    const budgetOpt = BUDGET_OPTIONS.find((b) => b.id === selectedBudget);
    const minP = budgetOpt?.minPrice ?? 0;
    const maxP = budgetOpt?.maxPrice ?? 150;

    const counts: Record<CategoryId, number> = {
      all: 0,
      toys: 0,
      games: 0,
      books: 0,
      fidget: 0,
      gifts: 0,
      gadgets: 0,
    };

    for (const p of PRODUCTS) {
      if (selectedBudget !== "all" && (p.priceUsd < minP || p.priceUsd > maxP)) {
        continue;
      }
      counts.all += 1;
      counts[p.category] += 1;
    }
    return counts;
  }, [selectedBudget]);

  const filteredProducts = useMemo(() => {
    const budgetOpt = BUDGET_OPTIONS.find((b) => b.id === selectedBudget);
    const minPrice = budgetOpt?.minPrice ?? 0;
    const maxPrice = budgetOpt?.maxPrice ?? 150;
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (
        selectedBudget !== "all" &&
        (item.priceUsd < minPrice || item.priceUsd > maxPrice)
      ) {
        return false;
      }
      if (q.length > 0) {
        const hay =
          `${item.title} ${item.subLabel} ${item.audienceTag} ${item.blurb} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === "price-asc") return a.priceUsd - b.priceUsd;
      if (sortMode === "price-desc") return b.priceUsd - a.priceUsd;
      if (sortMode === "reviews-desc") return b.reviewsNum - a.reviewsNum;
      if (sortMode === "rating-desc") {
        return b.rating - a.rating || b.reviewsNum - a.reviewsNum;
      }
      return a.featuredRank - b.featuredRank;
    });
  }, [selectedCategory, selectedBudget, searchQuery, sortMode]);

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.id === selectedCategory) ?? CATEGORIES[0];

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedBudget !== "under25" ||
    searchQuery.trim().length > 0;

  const resetAll = () => {
    setSelectedCategory("all");
    setSelectedBudget("under25");
    setSearchQuery("");
    setSortMode("featured");
    setVisibleCount(PAGE_SIZE);
  };

  const handleCategoryChange = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleBudgetChange = (budget: BudgetFilterId) => {
    setSelectedBudget(budget);
    setVisibleCount(PAGE_SIZE);
  };

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProducts.length - visibleCount);

  const handleShareShortlist = async () => {
    const base =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : "https://www.smartunder25.com";
    const shareUrl =
      savedAsins.length > 0
        ? `${base}?saved=${savedAsins.join(",")}`
        : base;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Help me pick a gift! (${savedProducts.length} ideas on SmartUnder25)`,
          text: `Shortlisted ${savedProducts.length} gift ideas on SmartUnder25 — which one should I get?`,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShortlist(true);
      setTimeout(() => setCopiedShortlist(false), 2400);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Shared Shortlist Incoming Banner */}
      {sharedBannerCount > 0 && (
        <div className="bg-slate-900 px-4 py-2.5 text-center text-xs font-bold text-white">
          <span>
            Someone shared {sharedBannerCount} shortlisted gift ideas with you!{" "}
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="ml-1 underline decoration-amber-400 text-amber-300 hover:text-amber-200 cursor-pointer"
          >
            View Shortlist →
          </button>
          <button
            type="button"
            onClick={() => setSharedBannerCount(0)}
            aria-label="Dismiss banner"
            className="ml-3 text-slate-400 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Clean Sticky Header (Zero Horizontal Overflow on 360px+ Mobile) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          {/* Logo */}
          <button
            type="button"
            onClick={resetAll}
            className="flex shrink-0 items-center gap-1.5 text-left cursor-pointer sm:gap-2.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-xs sm:h-9 sm:w-9">
              <Gift className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-black tracking-tight text-slate-950 sm:text-base">
                Smart<span className="text-amber-500">Under25</span>
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
                Under $25 Core + Upgrades to $150
              </span>
            </div>
          </button>

          {/* Desktop Global Search Input */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
                if (e.target.value.trim().length > 0 && selectedBudget === "under25") {
                  setSelectedBudget("all");
                }
              }}
              placeholder={`Search all ${PRODUCTS.length} picks — "LEGO", "UNO", "cookbook", "lamp"...`}
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls: Free Printables + Gift Guides + Saved Shortlist */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              href="/printables"
              className="inline-flex whitespace-nowrap items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2 py-1.5 text-[11px] font-bold text-violet-900 transition-colors hover:border-violet-300 hover:bg-violet-100 sm:px-3 sm:py-2 sm:text-xs"
            >
              <Printer className="hidden h-3.5 w-3.5 text-violet-600 sm:block" />
              <span>Printables</span>
              <span className="hidden rounded-full bg-violet-700 px-1.5 py-0.5 text-[9px] font-black uppercase text-white sm:inline">
                NEW
              </span>
            </Link>

            <Link
              href="/guides"
              className="inline-flex whitespace-nowrap items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs"
            >
              <Compass className="hidden h-3.5 w-3.5 text-amber-500 sm:block" />
              <span className="hidden sm:inline">Gift Guides</span>
              <span className="sm:hidden">Guides</span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open saved shortlist (${savedAsins.length})`}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-extrabold transition-all cursor-pointer sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs ${
                savedAsins.length > 0
                  ? "bg-rose-600 text-white shadow-xs hover:bg-rose-700"
                  : "bg-slate-900 text-white hover:bg-amber-400 hover:text-slate-950"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${savedAsins.length > 0 ? "fill-white" : ""}`}
              />
              <span className="hidden sm:inline">Saved</span>
              <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                {savedAsins.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 sm:pt-8">
        {/* Clean Brand-Aligned Hero (Compact on Mobile) */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200/80 sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    {`${under25Count} Under-$25 Picks + ${PRODUCTS.length - under25Count} Upgrades ($25–$150)`}
                  </span>
                </div>
                <a
                  href="#gift-finder"
                  className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-extrabold text-amber-400 shadow-xs hover:bg-slate-800 md:hidden"
                >
                  <Wand2 className="h-3 w-3" />
                  10-Sec Finder ↓
                </a>
              </div>
              <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] leading-[1.12]">
                Smart gifts under $25 —{" "}
                <span className="text-amber-600">
                  plus upgrades up to $150.
                </span>
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-base">
                Start with our flagship Under-$25 collection across Kids Toys,
                Party Games, Books, Gifts &amp; Desk Tech — or tap{" "}
                <strong className="font-semibold text-slate-900">
                  Upgrades ($25–$150)
                </strong>{" "}
                when you want a bigger milestone gift.
              </p>
            </div>

            {/* Mobile Search Bar */}
            <div className="relative md:hidden">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                  if (e.target.value.trim().length > 0 && selectedBudget === "under25") {
                    setSelectedBudget("all");
                  }
                }}
                placeholder={`Search all ${PRODUCTS.length} picks...`}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Quick Trust Stats (Desktop) */}
            <div className="hidden shrink-0 items-center gap-6 border-l border-slate-100 pl-6 lg:flex">
              <div>
                <div className="text-2xl font-black text-slate-950">
                  {PRODUCTS.length}
                </div>
                <div className="text-xs font-medium text-slate-500">
                  Verified Picks
                </div>
              </div>
              <div>
                <div className="text-2xl font-black text-amber-600">
                  {under25Count}
                </div>
                <div className="text-xs font-medium text-slate-500">
                  Under $25 Core
                </div>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-950">
                  {GIFT_GUIDES.length}
                </div>
                <div className="text-xs font-medium text-slate-500">
                  Gift Guides
                </div>
              </div>
            </div>
          </div>

          {/* Holiday & Popular 1-Tap Quick-Jump Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
              Trending Now:
            </span>
            <Link
              href="/printables"
              className="inline-flex items-center gap-1 rounded-full border border-violet-300 bg-violet-600 px-3 py-1 text-xs font-extrabold text-white shadow-2xs transition-colors hover:bg-violet-700"
            >
              <Printer className="h-3 w-3" />
              8 Free Printables (PDF)
            </Link>
            {[
              {
                href: "/guides/best-stocking-stuffers-under-15",
                label: "Stocking Stuffers (<$15)",
              },
              {
                href: "/guides/best-white-elephant-and-secret-santa-gifts",
                label: "White Elephant (<$25)",
              },
              {
                href: "/guides/best-last-minute-christmas-gifts-under-25",
                label: "Last-Minute Christmas",
              },
              {
                href: "/guides/best-secret-santa-gifts-for-coworkers-under-20",
                label: "Coworker (<$20)",
              },
              {
                href: "/guides/best-gifts-for-kids-ages-3-to-7",
                label: "Kids Ages 3–7",
              },
              {
                href: "/guides/best-wfh-stress-relief-desk-toys",
                label: "WFH Desk Toys",
              },
            ].map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                className="rounded-full border border-amber-200/90 bg-amber-50/80 px-3 py-1 text-xs font-bold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
              >
                {chip.label}
              </Link>
            ))}
          </div>

          {/* 5 Clear Category Tabs */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${active ? "text-amber-400" : "text-slate-500"}`}
                  />
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-slate-200/80 text-slate-600"
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Above-the-First-Link Amazon Associates Disclosure */}
        <p className="mt-4 px-1 text-[11px] text-slate-500">
          <strong className="text-slate-700">Reader-supported:</strong> As an
          Amazon Associate I earn from qualifying purchases at no extra cost to
          you.{" "}
          <Link
            href="/affiliate-disclosure"
            className="font-semibold text-slate-700 underline hover:text-slate-950"
          >
            Affiliate Disclosure
          </Link>{" "}
          ·{" "}
          <Link
            href="/about"
            className="font-semibold text-slate-700 underline hover:text-slate-950"
          >
            How we pick products
          </Link>
        </p>

        {/* Feature 1: 10-Second Interactive Gift Finder + Smart $25 Combo */}
        <GiftFinder savedAsins={savedAsins} onToggleSave={toggleSave} />

        {/* Feature 3: Brand-Aligned Budget Filter Bar (Under $25 Core vs Upgrades $25-$150) */}
        <section className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Budget:
            </span>
            {BUDGET_OPTIONS.map((opt) => {
              const active = selectedBudget === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleBudgetChange(opt.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-amber-400 text-slate-950 shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-2.5 lg:border-t-0 lg:pt-0">
            <span className="text-xs font-semibold text-slate-500">
              {visibleProducts.length < filteredProducts.length
                ? `Showing ${visibleProducts.length} of ${filteredProducts.length} items`
                : `Showing ${filteredProducts.length} ${filteredProducts.length === 1 ? "item" : "items"}`}
            </span>

            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              )}

              <select
                aria-label="Sort products"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-slate-900 focus:outline-none cursor-pointer"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="reviews-desc">Most Reviewed</option>
                <option value="rating-desc">Highest Rated</option>
              </select>
            </div>
          </div>
        </section>

        {/* Active Section Heading */}
        <div className="mt-7 flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              {activeCategoryMeta.label}
              {selectedBudget === "under25" && (
                <span className="ml-2 text-sm font-bold text-amber-600">
                  · Under $25 Core
                </span>
              )}
              {selectedBudget === "upgrades" && (
                <span className="ml-2 text-sm font-bold text-blue-600">
                  · Upgrade Picks ($25–$150)
                </span>
              )}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              {activeCategoryMeta.description}
            </p>
          </div>
          <p className="text-[11px] text-slate-400">
            Tap ♡ on any item to save &amp; share a shortlist · Prices as of{" "}
            {PRICE_UPDATED_LABEL}
          </p>
        </div>

        {/* Clean Responsive Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <p className="text-sm font-bold text-slate-700">
              No products match your current filter or search.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try switching to &ldquo;All {PRODUCTS.length} ($5–$150)&rdquo; or
              clearing the search box.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSelectedBudget("all");
                setSearchQuery("");
                setVisibleCount(PAGE_SIZE);
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-amber-400 hover:text-slate-950 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{`Show all ${PRODUCTS.length} picks`}</span>
            </button>
          </div>
        ) : (
          <>
            <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
              {visibleProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  isSaved={savedAsins.includes(item.asin)}
                  onToggleSave={toggleSave}
                />
              ))}
            </section>

            {remainingCount > 0 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-extrabold text-white shadow-xs transition-all hover:bg-amber-400 hover:text-slate-950 active:scale-95 cursor-pointer"
                >
                  <span>{`Load more picks (${remainingCount} left)`}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredProducts.length)}
                  className="rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 cursor-pointer"
                >
                  {`Show all ${filteredProducts.length}`}
                </button>
              </div>
            )}
          </>
        )}

        {/* Amazon Free Trial Perks (Prime 30-Day Free Shipping + Audible / Kindle Unlimited) */}
        <AmazonBountyBanner
          variant="holiday-duo"
          placement="home_holiday_duo"
        />

        {/* Free Printable Holiday Packs Showcase Banner */}
        <section className="mt-14 overflow-hidden rounded-3xl border-2 border-violet-200/90 bg-gradient-to-br from-violet-50 via-white to-amber-50/80 p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-700 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
                <Printer className="h-3.5 w-3.5 text-amber-300" />
                Free Bonus · 8 Print-Ready PDFs (25 Pages)
              </span>
              <h2 className="mt-3 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                Hosting White Elephant, Secret Santa, or a Family Party?
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Unlock all 8 free US-Letter printable packs in seconds: Official
                White Elephant Rules &amp; #1–#22 Draw Cards, Secret Santa Wish
                List Cards, Christmas Family Bingo, 12 Holiday Gift Tags, Gift
                Budget Planner, plus Kids&apos; Mazes, Sudoku &amp; Coloring!
              </p>
              <div className="mt-4">
                <Link
                  href="/printables"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-violet-700 active:scale-95 sm:text-sm"
                >
                  Unlock All 8 Free Printables
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>
              </div>
            </div>

            {/* 4 Real Cover Mini Previews */}
            <Link
              href="/printables"
              aria-label="Preview all 8 free printable packs"
              className="grid grid-cols-4 gap-2.5 sm:gap-3 lg:w-[420px] shrink-0"
            >
              {[
                {
                  src: "/printables/covers/white-elephant-kit.png",
                  alt: "White Elephant Rules & Cards PDF",
                },
                {
                  src: "/printables/covers/christmas-bingo.png",
                  alt: "Christmas Family Bingo PDF",
                },
                {
                  src: "/printables/covers/holiday-gift-tags.png",
                  alt: "12 Modern Holiday Gift Tags PDF",
                },
                {
                  src: "/printables/covers/coloring-mandala.png",
                  alt: "Holiday Coloring & Mandala Book PDF",
                },
              ].map((thumb) => (
                <div
                  key={thumb.src}
                  className="overflow-hidden rounded-xl border-2 border-amber-300/80 bg-white p-1 shadow-sm transition-transform duration-200 hover:-translate-y-1"
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-lg object-cover"
                  />
                </div>
              ))}
            </Link>
          </div>
        </section>

        {/* Popular Gift Guides Strip */}
        <section className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
                Curated Buying Guides
              </span>
              <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                Popular Gift Guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-blue-700 hover:underline"
            >
              <span>{`View all ${GIFT_GUIDES.length} Gift Guides`}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                slug: "best-stocking-stuffers-under-15",
                tag: "Holiday · Under $15",
                title: "Best Stocking Stuffers Under $15",
              },
              {
                slug: "best-last-minute-christmas-gifts-under-25",
                tag: "Fast Prime · Under $25",
                title: "Last-Minute Amazon Christmas Gifts",
              },
              {
                slug: "best-secret-santa-gifts-for-coworkers-under-20",
                tag: "Office · Under $20",
                title: "Secret Santa Gifts for Coworkers",
              },
              {
                slug: "best-wfh-stress-relief-desk-toys",
                tag: "WFH · Desk Toys",
                title: "WFH Stress-Relief & Desk Fidget Toys",
              },
            ].map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all hover:border-slate-300 hover:bg-white hover:shadow-xs"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                  {g.tag}
                </span>
                <h3 className="mt-1 text-sm font-extrabold leading-snug text-slate-900 group-hover:text-blue-700">
                  {g.title}
                </h3>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-slate-500 group-hover:text-slate-900">
                  Read guide
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>

          {/* Complete Internal Link Directory to All 22 Guides */}
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="mb-2.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              {`Quick Jump — All ${GIFT_GUIDES.length} Curated Buying Guides`}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {GIFT_GUIDES.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-700 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-slate-950"
                >
                  {guide.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Follow SmartUnder25 Daily Picks (Pinterest + X + Facebook) */}
        <section
          id="follow"
          className="mt-12 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200/80">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                SmartUnder25 Gift Radar · Boards &amp; Short Videos
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                Follow SmartUnder25 for fresh under-$25 finds
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Save our visual gift boards, quick under-$25 combos, and
                short-form top-3 gift videos across your favorite feeds.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
              <a
                href="https://www.pinterest.com/SmartUnder25/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-rose-200/80 bg-rose-50/60 p-3.5 transition-all hover:-translate-y-0.5 hover:border-rose-300 hover:bg-rose-50 hover:shadow-xs"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-700">
                    Pinterest
                  </span>
                  <p className="mt-1 text-sm font-black text-slate-950">
                    Visual Boards
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    Save gift cheat sheets
                  </p>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-extrabold text-rose-700">
                  Follow Pins
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>

              <a
                href="https://www.instagram.com/smartunder25/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-fuchsia-200/80 bg-fuchsia-50/60 p-3.5 transition-all hover:-translate-y-0.5 hover:border-fuchsia-300 hover:bg-fuchsia-50 hover:shadow-xs"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-fuchsia-700">
                    Instagram Reels
                  </span>
                  <p className="mt-1 text-sm font-black text-slate-950">
                    @smartunder25
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    Quick 20-sec gift demos
                  </p>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-extrabold text-fuchsia-700">
                  Watch Reels
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>

              <a
                href="https://www.youtube.com/@smartunder25"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-red-200/80 bg-red-50/60 p-3.5 transition-all hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-50 hover:shadow-xs"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-700">
                    YouTube Shorts
                  </span>
                  <p className="mt-1 text-sm font-black text-slate-950">
                    @smartunder25
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    Top-3 holiday roundups
                  </p>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-extrabold text-red-700">
                  Subscribe
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>

              <a
                href="https://x.com/smartunder25"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 transition-all hover:-translate-y-0.5 hover:border-slate-900 hover:bg-white hover:shadow-xs"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
                    X (Twitter)
                  </span>
                  <p className="mt-1 text-sm font-black text-slate-950">
                    @smartunder25
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    Daily 4-pick shortlists
                  </p>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-extrabold text-slate-900">
                  Follow on X
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61597530621563"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-blue-200/80 bg-blue-50/60 p-3.5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xs sm:col-span-2 lg:col-span-2"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">
                    Facebook Page
                  </span>
                  <p className="mt-1 text-sm font-black text-slate-950">
                    SmartUnder25
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    Daily gift guides, family board games &amp; parent-approved kids toys
                  </p>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-extrabold text-blue-700">
                  Follow Page
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Feature 2: Slide-Over Saved Shortlist Drawer with Shareable Vote URL */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
                <h2 className="text-base font-black text-slate-950">
                  Your Gift Shortlist ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close shortlist"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Heart className="h-10 w-10 text-slate-200" />
                  <p className="mt-3 text-sm font-bold text-slate-700">
                    Your shortlist is empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    Tap the ♡ icon on any gift to compare options side-by-side
                    or share a link with a friend or partner to help decide.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedProducts.map((item) => (
                    <div
                      key={item.asin}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/50 p-3"
                    >
                      <AmazonLink
                        asin={item.asin}
                        title={item.title}
                        priceUsd={item.priceUsd}
                        category={item.category}
                        placement="shortlist_drawer"
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 border border-slate-100"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </AmazonLink>
                      <div className="min-w-0 flex-1">
                        <AmazonLink
                          asin={item.asin}
                          title={item.title}
                          priceUsd={item.priceUsd}
                          category={item.category}
                          placement="shortlist_drawer"
                          className="line-clamp-2 text-xs font-bold text-slate-900 hover:text-blue-700"
                        >
                          {item.title}
                        </AmazonLink>
                        <div className="mt-1.5 flex items-center justify-between">
                          <span className="text-sm font-black text-slate-950">
                            {formatPrice(item.priceUsd)}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <AmazonLink
                              asin={item.asin}
                              title={item.title}
                              priceUsd={item.priceUsd}
                              category={item.category}
                              placement="shortlist_drawer"
                              className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-slate-950 hover:bg-amber-300"
                            >
                              See it
                              <ArrowRight className="h-3 w-3" />
                            </AmazonLink>
                            <button
                              type="button"
                              aria-label="Remove item"
                              onClick={() => toggleSave(item.asin)}
                              className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {savedProducts.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-600">
                    {`Combined Total (${savedProducts.length} ${savedProducts.length === 1 ? "item" : "items"})`}
                  </span>
                  <span className="text-lg font-black text-slate-950">
                    {formatPrice(savedTotal)}
                  </span>
                </div>

                <AmazonCartLink
                  asins={savedProducts.map((p) => p.asin)}
                  totalUsd={savedTotal}
                  placement="shortlist_drawer_cart"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-slate-950 shadow-xs transition-all hover:bg-amber-300 active:scale-95"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{`Add All ${savedProducts.length} to Amazon Cart (${formatPrice(savedTotal)})`}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </AmazonCartLink>

                <button
                  type="button"
                  onClick={handleShareShortlist}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white transition-all hover:bg-slate-800 cursor-pointer"
                >
                  {copiedShortlist ? (
                    <>
                      <Check className="h-4 w-4" />
                      Shortlist link copied — send to a friend!
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      Copy Share Link to Ask a Friend
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={clearSaved}
                  className="w-full text-center text-[11px] font-semibold text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  Clear shortlist
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Clean Minimal Footer with Amazon Associates Disclosure */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl space-y-5 px-4 py-10 text-xs text-slate-500 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
                <Gift className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-black text-slate-950">
                Smart<span className="text-amber-500">Under25</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-4 font-semibold text-slate-600">
              <Link href="/guides" className="text-amber-600 hover:underline">
                {`Gift Guides (${GIFT_GUIDES.length})`}
              </Link>
              <Link href="/printables" className="text-violet-700 hover:underline">
                Free Printables
              </Link>
              <Link href="/about" className="hover:text-slate-950">
                About
              </Link>
              <Link
                href="/affiliate-disclosure"
                className="hover:text-slate-950"
              >
                Affiliate Disclosure
              </Link>
              <Link href="/privacy" className="hover:text-slate-950">
                Privacy Policy
              </Link>
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    handleCategoryChange(c.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-slate-950 cursor-pointer"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <SocialLinksRow />

          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 leading-relaxed text-slate-500">
            <strong className="text-slate-700">Affiliate Disclosure:</strong>{" "}
            SmartUnder25.com is reader-supported.{" "}
            <strong className="text-slate-700">
              As an Amazon Associate I earn from qualifying purchases.
            </strong>{" "}
            When you buy through links on our site, we may earn a small
            commission at no extra cost to you. Product prices and availability
            displayed above were checked on Amazon.com as of{" "}
            {PRICE_UPDATED_LABEL} and are subject to change; any price and
            availability information displayed on Amazon.com at the time of
            purchase will apply.{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-semibold text-slate-700 underline hover:text-slate-950"
            >
              Read full disclosure
            </Link>
            .
          </div>

          <p className="text-center text-[11px] text-slate-400">
            {`© ${new Date().getFullYear()} SmartUnder25 · www.smartunder25.com`}
          </p>
        </div>
      </footer>
    </div>
  );
}
