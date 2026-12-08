import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Gift, Lock } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { PRICE_UPDATED_LABEL, PRODUCTS } from "@/data/catalog";
import { GIFT_GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Privacy Policy | SmartUnder25.com",
  description:
    "Privacy Policy for SmartUnder25.com covering analytics, local browser shortlist storage, outbound Amazon affiliate links, and email subscriptions.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              <Lock className="h-3.5 w-3.5 text-slate-600" />
              Privacy &amp; Data Practices
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
              Privacy Policy
            </h1>
            <p className="mt-1 text-xs font-semibold text-slate-400">
              Last updated: {PRICE_UPDATED_LABEL}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            SmartUnder25.com respects your privacy. We keep data collection to a
            minimum and never sell or rent your personal information to third
            parties.
          </p>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              1. Site Analytics &amp; Heatmaps
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              We use Vercel Web Analytics to understand aggregate site traffic
              (such as popular gift guides, referral sources, and device types).
              We also partner with Microsoft Clarity to capture how visitors
              interact with our website through behavioral metrics, heatmaps,
              and session replay to improve layout and gift recommendations.
              Website usage data is captured using first- and third-party
              cookies and other tracking technologies; for more information
              about how Microsoft collects and uses your data, visit the{" "}
              <a
                href="https://privacy.microsoft.com/privacystatement"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-700 hover:underline"
              >
                Microsoft Privacy Statement
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              2. Saved Gift Shortlist (Local Storage)
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              When you tap the heart icon (♡) to save items to your gift
              shortlist, your selection is stored locally inside your own
              browser&apos;s{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                localStorage
              </code>
              . It is not tied to any user account and can be cleared anytime by
              clicking &ldquo;Clear shortlist&rdquo; or clearing your browser
              data.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              3. Outbound Links &amp; Amazon Affiliate Program
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Product links on SmartUnder25.com direct you to Amazon.com using
              Amazon Associates referral parameters. Once you leave
              SmartUnder25.com and visit Amazon.com, Amazon&apos;s own Privacy
              Notice and Cookie Policy govern your browsing and purchasing
              activity.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              4. No Account Registration or Email Collection
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              You can browse all guides, use the Gift Finder, and save
              shortlists without creating an account or submitting an email
              address. If you choose to follow SmartUnder25 on Pinterest, X, or
              Facebook, your activity on those platforms is governed by their
              respective privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-950">
              5. Contact
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              If you have questions about this Privacy Policy or want to request
              data deletion, reach out via our official social channels listed
              on our{" "}
              <Link
                href="/about"
                className="font-bold text-blue-700 hover:underline"
              >
                About page
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter maxWidth="max-w-4xl" />
    </div>
  );
}
