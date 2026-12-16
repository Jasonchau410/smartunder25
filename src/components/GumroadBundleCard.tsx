"use client";

import { track } from "@vercel/analytics";
import { CheckCircle2, ExternalLink, Sparkles } from "lucide-react";

const GUMROAD_URL = "https://smartunder25.gumroad.com/l/holiday-nye-party-bundle";

const HIGHLIGHTS = [
  "12 Unique Holiday Bingo Cards (zero duplicates)",
  "White Elephant + 20 'Steal Challenge' Cards",
  "40 Holiday Trivia Questions + Full Key",
  "12-Round Holiday Family Feud + Host Board",
  "72 Charades Cards (Family, Office & Party)",
  "BONUS: 9-Page New Year's Eve 2027 Pack!",
];

export function GumroadBundleCard() {
  const handleClick = () => {
    try {
      track("gumroad_bundle_click", { product: "holiday-nye-party-bundle", price: 7 });
      const w = window as unknown as { clarity?: (cmd: string, name: string) => void };
      if (typeof w.clarity === "function") {
        w.clarity("event", "gumroad_bundle_click");
      }
    } catch {
      // ignore analytics errors
    }
  };

  return (
    <section className="mt-6 overflow-hidden rounded-3xl border border-amber-300/60 bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 p-5 text-white shadow-md sm:p-7">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-400/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Complete Host Edition · 45 Print-Ready Pages · Only $7
          </span>

          <h2 className="mt-3 text-xl font-black tracking-tight text-white sm:text-2xl lg:text-[28px] leading-tight">
            Hosting a Big Party? Upgrade to the{" "}
            <span className="text-amber-300">Holiday &amp; NYE 2027 Mega Bundle</span>
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
            Our 8 starter packs below are 100% free — or grab our complete 45-page instant PDF bundle so you have zero-prep games for Christmas, office Secret Santa, AND New Year&apos;s Eve 2027.
          </p>

          <ul className="mt-4 grid grid-cols-1 gap-1.5 text-xs font-semibold text-slate-100 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={GUMROAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-xs font-black text-slate-950 shadow-sm transition-all hover:bg-emerald-300 sm:text-sm"
            >
              <span>Get the 45-Page Holiday &amp; NYE Bundle ($7)</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="https://smartunder25.gumroad.com/l/all-ages-birthday-party-bundle"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/60 bg-white/10 px-4 py-3 text-xs font-extrabold text-amber-200 transition-all hover:bg-white/20 sm:text-sm"
            >
              <span>Year-Round Birthday Bundle · 30 Pages ($7)</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <span className="text-[11px] font-semibold text-slate-400">
              Instant PDF download on Gumroad · US Letter 8.5×11&quot;
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <a
            href={GUMROAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="block overflow-hidden rounded-2xl border border-white/15 shadow-xl transition-transform hover:scale-[1.01]"
          >
            <img
              src="/printables/covers/mega-party-bundle-cover.png"
              alt="45-Page Holiday and New Year's Eve 2027 Mega Party Bundle Printable PDF"
              className="h-auto w-full object-cover"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
