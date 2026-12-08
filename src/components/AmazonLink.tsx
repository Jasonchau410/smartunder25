"use client";

import type { ReactNode } from "react";
import { track } from "@vercel/analytics";
import { buildAmazonUrl } from "@/data/catalog";

export interface AmazonLinkProps {
  asin: string;
  title: string;
  priceUsd: number;
  category: string;
  placement:
    | "home_grid"
    | "shortlist_drawer"
    | "gift_finder"
    | "gift_finder_combo"
    | "guide_quick_winner"
    | "guide_table"
    | "guide_card";
  guideSlug?: string;
  className?: string;
  children: ReactNode;
}

export function AmazonLink({
  asin,
  title,
  priceUsd,
  category,
  placement,
  guideSlug,
  className,
  children,
}: AmazonLinkProps) {
  const handleClick = () => {
    try {
      track("amazon_click", {
        asin,
        title: title.slice(0, 120),
        price: Number(priceUsd.toFixed(2)),
        category,
        placement,
        guide: guideSlug ?? "home",
      });
    } catch {
      // Never block outbound navigation if analytics is unavailable
    }

    try {
      const w = window as unknown as {
        clarity?: (cmd: string, ...args: string[]) => void;
      };
      if (typeof w.clarity === "function") {
        w.clarity("set", "clicked_asin", asin);
        w.clarity("set", "clicked_product", title.slice(0, 80));
        w.clarity("set", "clicked_placement", placement);
        w.clarity("set", "clicked_guide", guideSlug ?? "home");
        w.clarity("event", "amazon_click");
      }
    } catch {
      // Never block outbound navigation if Clarity is unavailable
    }
  };

  return (
    <a
      href={buildAmazonUrl(asin)}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
