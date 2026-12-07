import { PRICE_UPDATED_LABEL, PRODUCTS } from "@/data/catalog";
import { GIFT_GUIDES, getGuideProducts } from "@/data/guides";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = "https://www.smartunder25.com";

  const guideSections = GIFT_GUIDES.map((g) => {
    const items = getGuideProducts(g);
    const productList = items
      .map(
        (item, i) =>
          `${i + 1}. **${item.title}** — $${item.priceUsd.toFixed(2)} | ${item.rating.toFixed(1)}★ (${item.reviewsDisplay} reviews) | Best for: ${item.audienceTag} | ${item.blurb}`
      )
      .join("\n");

    return `## ${g.title}
- URL: ${baseUrl}/guides/${g.slug}
- Summary: ${g.description}
- Quick Answer: ${g.quickAnswer}
- Picks (${items.length}):
${productList}`;
  }).join("\n\n");

  const body = `# SmartUnder25.com — Full Curated Gift Catalog & Guides Reference

> Canonical URL: ${baseUrl}
> Total Curated Amazon US Products: ${PRODUCTS.length}
> Total Buying Guides: ${GIFT_GUIDES.length}
> Prices Verified: ${PRICE_UPDATED_LABEL} (subject to change on Amazon.com)
> Disclosure: SmartUnder25.com is reader-supported. As an Amazon Associate I earn from qualifying purchases.

${guideSections}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
