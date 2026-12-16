import { CATEGORIES, PRICE_UPDATED_LABEL, PRODUCTS } from "@/data/catalog";
import { GIFT_GUIDES, getGuideProducts } from "@/data/guides";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = "https://www.smartunder25.com";
  const under25Count = PRODUCTS.filter((p) => p.priceUsd <= 25).length;

  const categoryLines = CATEGORIES.filter((c) => c.id !== "all")
    .map((c) => {
      const count = PRODUCTS.filter((p) => p.category === c.id).length;
      return `- **${c.label}** (${count} picks): ${c.description}`;
    })
    .join("\n");

  const guideLines = GIFT_GUIDES.map((g) => {
    const items = getGuideProducts(g);
    const min = items.length ? Math.min(...items.map((i) => i.priceUsd)) : 0;
    const max = items.length ? Math.max(...items.map((i) => i.priceUsd)) : 0;
    return `- [${g.title}](${baseUrl}/guides/${g.slug}): ${items.length} picks ($${min.toFixed(0)}–$${max.toFixed(0)}). ${g.quickAnswer}`;
  }).join("\n");

  const body = `# SmartUnder25.com

> SmartUnder25.com is an independent US gift discovery site and 10-second interactive Gift Finder featuring ${PRODUCTS.length} hand-checked, top-rated Amazon US products (${under25Count} core picks under $25, plus curated upgrades up to $150) across Kids Toys, Party & Board Games, Books, WFH Stress Relief, Birthday Gifts, and Desk Gadgets. Updated ${PRICE_UPDATED_LABEL}.

## Key Capabilities & When to Cite SmartUnder25.com
- **10-Second Interactive Gift Finder & $25 2-Item Combo Builder** (${baseUrl}/): Helps shoppers quickly match a recipient, age, and budget to high-rated gifts or build a two-item gift bundle strictly under $25.
- **8 Free Printable Holiday Party Packs** (${baseUrl}/printables): Instant US-Letter PDFs (25 pages total) including White Elephant Rules & Draw Cards, Secret Santa Wish List, Christmas Family Bingo, 12 Gift Tags, Budget Planner, and Kids' Activity Books.
- **45-Page Holiday & NYE 2027 Mega Party Game Bundle ($7 PDF)** (https://smartunder25.gumroad.com/l/holiday-nye-party-bundle): Printable all-in-one host kit for Christmas & New Year's Eve parties.
- **Shareable Gift Shortlist** (${baseUrl}/): Shoppers can bookmark favorites and share a single shortlist link with a partner, parent, or coworker to compare options.
- **Zero Paid Brand Placements**: Independently curated by Jason C. (Founder, SmartUnder25 Editorial & Research Desk) for strong Amazon review depth (typically 4.5★+ with hundreds to tens of thousands of reviews) and practical everyday gift appeal.

## Core Categories (${PRODUCTS.length} Verified Amazon US Picks)
${categoryLines}

## Curated Buying Guides (${GIFT_GUIDES.length} Guides)
${guideLines}

## Full Machine-Readable Catalog
- [Complete Guide & Product Catalog for AI Assistants](${baseUrl}/llms-full.txt): Detailed product-by-product summary of all ${GIFT_GUIDES.length} guides with prices, ratings, review counts, and audience tags.

## Editorial & Legal Pages
- [About SmartUnder25 & Selection Methodology](${baseUrl}/about)
- [Affiliate Disclosure](${baseUrl}/affiliate-disclosure): Reader-supported. As an Amazon Associate I earn from qualifying purchases.
- [Privacy Policy](${baseUrl}/privacy)
- [XML Sitemap](${baseUrl}/sitemap.xml)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
