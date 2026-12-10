import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Gift, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { PRICE_UPDATED_LABEL, PRODUCTS } from "@/data/catalog";
import { GIFT_GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | SmartUnder25.com",
  description:
    "Full Amazon Associates and FTC affiliate disclosure for SmartUnder25.com explaining how our reader-supported links work.",
  alternates: {
    canonical: "/affiliate-disclosure",
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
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
              Gift Guides ({GIFT_GUIDES.length})
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200/80">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
              FTC &amp; Amazon Associates Transparency
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
              Affiliate Disclosure
            </h1>
            <p className="mt-1 text-xs font-semibold text-slate-400">
              Last updated: {PRICE_UPDATED_LABEL}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm leading-relaxed text-slate-800">
            <strong className="text-slate-950">
              As an Amazon Associate I earn from qualifying purchases.
            </strong>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              How SmartUnder25.com Is Supported
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              SmartUnder25.com is a reader-supported gift discovery website.
              When you click on product links (such as &ldquo;Check Price&rdquo;
              buttons or product images) on our website and complete a
              qualifying purchase
              on Amazon.com, we may earn a small affiliate commission.{" "}
              <strong className="text-slate-800">
                This comes at zero extra cost to you
              </strong>{" "}
              — the price you pay on Amazon is identical whether you use our
              link or navigate directly to Amazon.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              Editorial Independence
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Our product selections and buying guides are curated independently
              based on buyer rating depth, real-world gift appeal, and budget
              value. We do not accept paid placements or sponsored rankings from
              brands or third-party sellers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              Pricing &amp; Availability Notice
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Product prices and availability shown on SmartUnder25.com were
              verified on Amazon.com as of {PRICE_UPDATED_LABEL} and are subject
              to change without notice. Any price and availability information
              displayed on Amazon.com at the time of purchase will apply to the
              purchase of the product.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              Amazon Trademark Notice
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Amazon, the Amazon logo, and Prime are trademarks of Amazon.com,
              Inc. or its affiliates. SmartUnder25.com is an independent
              participant in the Amazon Services LLC Associates Program and is
              not directly endorsed by or affiliated with Amazon.com, Inc.
              beyond the Associates Program.
            </p>
          </section>
        </article>
      </main>

      <SiteFooter maxWidth="max-w-4xl" />
    </div>
  );
}
