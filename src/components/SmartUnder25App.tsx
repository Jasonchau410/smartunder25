"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Gift,
  Globe,
  Mail,
  PartyPopper,
  RotateCcw,
  Share2,
  Sparkles,
  Star,
  Tag,
  ToyBrick,
  Zap,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  UI_COPY,
  type BudgetTierId,
  type CategoryId,
  type Locale,
  type SortMode,
} from "@/data/catalog";

const CATEGORY_ICONS: Record<CategoryId, typeof Sparkles> = {
  all: Sparkles,
  gifts: Gift,
  toys: ToyBrick,
  gadgets: Zap,
  party: PartyPopper,
};

const CATEGORY_ACCENTS: Record<Exclude<CategoryId, "all">, string> = {
  gifts: "bg-rose-50 text-rose-700 border-rose-200/80",
  toys: "bg-sky-50 text-sky-700 border-sky-200/80",
  gadgets: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  party: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
};

interface SmartUnder25AppProps {
  initialLocale?: Locale;
}

export function SmartUnder25App({ initialLocale = "hk" }: SmartUnder25AppProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [selectedBudget, setSelectedBudget] = useState<BudgetTierId>("all");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [copied, setCopied] = useState(false);

  // Newsletter state
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const t = UI_COPY[locale];

  const filteredItems = useMemo(() => {
    const budgetDef = t.budgets.find((b) => b.id === selectedBudget);

    const list = CATALOG_ITEMS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }

      if (budgetDef && budgetDef.id !== "all") {
        const price = locale === "en" ? item.priceUsd : item.priceHkd;
        const min = "minPrice" in budgetDef ? budgetDef.minPrice : 0;
        if (price > budgetDef.maxPrice || price < min) {
          return false;
        }
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === "price-asc") {
        return locale === "en"
          ? a.priceUsd - b.priceUsd
          : a.priceHkd - b.priceHkd;
      }
      if (sortMode === "rating-desc") {
        return b.rating - a.rating || a.featuredRank - b.featuredRank;
      }
      return a.featuredRank - b.featuredRank;
    });
  }, [locale, selectedCategory, selectedBudget, sortMode, t.budgets]);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "https://smartunder25.com";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "SmartUnder25.com",
          text:
            locale === "en"
              ? "Curated gifts & smart finds strictly under $25:"
              : "HK$200 以下聰明送禮與好物清單：",
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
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
        body: JSON.stringify({ email, locale }),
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

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBudget("all");
    setSortMode("featured");
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] text-gray-950">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-950 text-amber-400 shadow-xs">
              <Tag className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-black tracking-tight text-gray-950">
                SmartUnder<span className="text-amber-500">25</span>
              </span>
              <span className="hidden text-[11px] font-medium text-gray-500 sm:block">
                {t.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Right Controls: Region/Language Switcher + Share */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Switch region and currency"
              className="inline-flex items-center rounded-full border border-gray-200 bg-gray-100 p-0.5 text-xs font-bold"
            >
              <button
                type="button"
                onClick={() => setLocale("hk")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 transition-all cursor-pointer ${
                  locale === "hk"
                    ? "bg-white text-gray-950 shadow-xs"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <span>香港 HK$</span>
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 transition-all cursor-pointer ${
                  locale === "en"
                    ? "bg-white text-gray-950 shadow-xs"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <Globe className="h-3 w-3" />
                <span>EN US$</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full bg-gray-950 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-amber-400 hover:text-gray-950 active:scale-95 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.shareBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        {/* Compact ToysUnder-Style Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-900">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-gray-950 sm:text-5xl leading-[1.12]">
            {t.heroTitle}
            <span className="mt-1 block text-amber-600">
              {t.heroTitleAccent}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            {t.heroDesc}
          </p>
        </section>

        {/* Budget Ceiling Pills + Category Tabs Control Center */}
        <section className="mt-8 rounded-3xl border border-gray-200/90 bg-white p-4 shadow-xs sm:p-6">
          {/* Row 1: Budget Tiers */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
              {t.budgetLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {t.budgets.map((budget) => {
                const active = selectedBudget === budget.id;
                return (
                  <button
                    key={budget.id}
                    type="button"
                    onClick={() => setSelectedBudget(budget.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-amber-400 text-gray-950 shadow-xs"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {budget.label}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="my-4 border-gray-100" />

          {/* Row 2: Expandable Category Tabs + Sort */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {t.categories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-gray-950 text-white shadow-xs"
                        : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 md:justify-end">
              <span className="text-xs font-semibold text-gray-500">
                {t.showingCount(filteredItems.length)}
              </span>

              <select
                aria-label={t.sortLabel}
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-bold text-gray-800 focus:border-gray-950 focus:outline-none cursor-pointer"
              >
                {t.sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Curated Product Directory Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-gray-300 bg-white py-16 text-center">
            <p className="text-sm font-semibold text-gray-600">{t.emptyState}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gray-950 px-4 py-2 text-xs font-bold text-white hover:bg-amber-400 hover:text-gray-950 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const localized = item[locale];
              const priceLabel =
                locale === "en" ? `$${item.priceUsd}` : `HK$${item.priceHkd}`;
              const origPriceLabel =
                locale === "en"
                  ? item.originalPriceUsd
                    ? `$${item.originalPriceUsd}`
                    : null
                  : item.originalPriceHkd
                    ? `HK$${item.originalPriceHkd}`
                    : null;
              const categoryLabel =
                t.categories.find((c) => c.id === item.category)?.label ?? "";

              return (
                <article
                  key={item.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={localized.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Top Left Badge */}
                    <span className="absolute top-3 left-3 rounded-full bg-gray-950/85 px-3 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-xs">
                      {localized.badge}
                    </span>

                    {/* Top Right Price Pill */}
                    <span className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-sm font-black text-gray-950 shadow-sm backdrop-blur-xs">
                      {priceLabel}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    {/* Meta Row: Category & Best For */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${CATEGORY_ACCENTS[item.category]}`}
                      >
                        {categoryLabel}
                      </span>
                      <span className="text-[11px] font-semibold text-gray-500">
                        {localized.bestFor}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h2 className="mt-3 text-base font-extrabold leading-snug text-gray-950 group-hover:text-amber-700 transition-colors">
                      {localized.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-gray-500">
                      {localized.tagline}
                    </p>

                    {/* Social Proof Review Bar (ToysUnder Signature) */}
                    <div className="mt-3 flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2 text-xs">
                      <div className="inline-flex items-center gap-1.5 font-semibold text-gray-700">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-extrabold text-gray-950">
                          {item.rating.toFixed(1)}
                        </span>
                        <span className="text-gray-400">·</span>
                        <span>
                          {item.reviewsCount} {t.reviewsSuffix}
                        </span>
                      </div>

                      {origPriceLabel && (
                        <span className="text-[11px] font-semibold text-gray-400 line-through">
                          {origPriceLabel}
                        </span>
                      )}
                    </div>

                    {/* Why It Wins */}
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-700">
                      {localized.whyItWins}
                    </p>

                    {/* Direct Affiliate CTA */}
                    <div className="mt-5 pt-3 border-t border-gray-100">
                      <a
                        href={localized.affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gray-950 px-4 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-amber-400 hover:text-gray-950 active:scale-[0.98]"
                      >
                        <span>
                          {locale === "en"
                            ? `${t.ctaPrefix} ${localized.merchant}`
                            : `${t.ctaPrefix} ${localized.merchant} ${t.ctaSuffix}`}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Newsletter Section */}
        <section
          id="newsletter"
          className="mt-16 overflow-hidden rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-orange-50/40 p-6 shadow-xs sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-900">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                {t.newsletterBadge}
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-gray-950 sm:text-3xl">
                {t.newsletterTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                {t.newsletterDesc}
              </p>
            </div>

            <div className="lg:col-span-5">
              {subStatus === "success" ? (
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-bold">{t.subscribeDoneTitle}</p>
                    <p className="mt-1 text-xs text-emerald-800">
                      {t.subscribeDoneDesc}
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2.5 rounded-2xl border border-gray-200 bg-white p-3.5 shadow-xs sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pr-3 pl-10 text-sm text-gray-950 placeholder:text-gray-400 focus:border-gray-950 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={subStatus === "loading"}
                    className="shrink-0 rounded-xl bg-gray-950 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-amber-400 hover:text-gray-950 active:scale-95 disabled:opacity-60 cursor-pointer"
                  >
                    {subStatus === "loading" ? t.subscribingBtn : t.subscribeBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Transparent Affiliate Disclosure Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-xs leading-relaxed text-gray-500 sm:px-6">
          <p className="font-bold text-gray-700">{t.disclosureTitle}</p>
          <p>{t.disclosureBody}</p>
          <div className="flex flex-col justify-between gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">
            <p className="font-semibold text-gray-700">
              SmartUnder25.com —{" "}
              {locale === "en"
                ? "Smart Gifts & Everyday Finds Under $25"
                : "HK$200 以下聰明送禮與好物清單"}
            </p>
            <p>© {new Date().getFullYear()} SmartUnder25.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
