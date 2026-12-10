import Link from "next/link";
import { Gift } from "lucide-react";
import { PRICE_UPDATED_LABEL, PRODUCTS } from "@/data/catalog";
import { GIFT_GUIDES } from "@/data/guides";

export function SiteFooter({ maxWidth = "max-w-6xl" }: { maxWidth?: string }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div
        className={`mx-auto ${maxWidth} space-y-5 px-4 py-10 text-xs text-slate-500 sm:px-6`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
              <Gift className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm font-black text-slate-950">
              Smart<span className="text-amber-500">Under25</span>
            </span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-slate-600"
          >
            <Link href="/" className="hover:text-slate-950">
              All {PRODUCTS.length} Picks
            </Link>
            <Link href="/guides" className="text-amber-700 hover:underline">
              Gift Guides ({GIFT_GUIDES.length})
            </Link>
            <Link href="/printables" className="text-violet-700 hover:underline">
              Free Printables
            </Link>
            <Link href="/about" className="hover:text-slate-950">
              About &amp; Methodology
            </Link>
            <Link href="/affiliate-disclosure" className="hover:text-slate-950">
              Affiliate Disclosure
            </Link>
            <Link href="/privacy" className="hover:text-slate-950">
              Privacy Policy
            </Link>
          </nav>
        </div>

        {/* Social Channels Row */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-[11px] font-bold">
          <span className="mr-1 text-slate-400">Follow SmartUnder25:</span>
          {[
            {
              label: "Pinterest",
              href: "https://www.pinterest.com/SmartUnder25/",
            },
            {
              label: "Instagram",
              href: "https://www.instagram.com/smartunder25/",
            },
            {
              label: "YouTube Shorts",
              href: "https://www.youtube.com/@smartunder25",
            },
            {
              label: "Facebook",
              href: "https://www.facebook.com/profile.php?id=61597530621563",
            },
            {
              label: "X (@smartunder25)",
              href: "https://x.com/smartunder25",
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-950"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 leading-relaxed text-slate-500">
          <strong className="text-slate-700">Affiliate Disclosure:</strong>{" "}
          SmartUnder25.com is reader-supported.{" "}
          <strong className="text-slate-700">
            As an Amazon Associate I earn from qualifying purchases.
          </strong>{" "}
          When you buy through links on our site, we may earn a small commission
          at no extra cost to you. Product prices and availability are accurate
          as of {PRICE_UPDATED_LABEL} and are subject to change; any price and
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
          © {new Date().getFullYear()} SmartUnder25 · www.smartunder25.com
        </p>
      </div>
    </footer>
  );
}
