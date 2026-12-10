export interface PrintablePack {
  id: string;
  badge: string;
  pagesLabel: string;
  title: string;
  description: string;
  coverUrl: string;
  pdfUrl: string;
  fileName: string;
  highlights: string[];
}

export const PRINTABLE_PACKS: PrintablePack[] = [
  {
    id: "white-elephant-kit",
    badge: "Party Pack",
    pagesLabel: "3 Pages · PDF",
    title: "White Elephant Rules & Draw Cards",
    description:
      "Official 8-rule tabletop poster, #1–#22 cut-out draw cards, plus 2 optional Shield & Double Swap wildcards.",
    coverUrl: "/printables/covers/white-elephant-kit.png",
    pdfUrl: "/printables/pdfs/white-elephant-party-kit.pdf",
    fileName: "SmartUnder25-White-Elephant-Rules-and-Cards.pdf",
    highlights: [
      "Tabletop 8-rule poster (3-steal freeze rule)",
      "22 cut-out turn order draw cards",
      "2 bonus wildcard twists",
    ],
  },
  {
    id: "secret-santa-kit",
    badge: "Office & Friends",
    pagesLabel: "2 Pages · PDF",
    title: "Secret Santa Wish List & Tracker",
    description:
      "2-up fill-in questionnaire cards (favorite drinks, snacks, sizes & 3 under-$25 wishes) + 14-person organizer sheet.",
    coverUrl: "/printables/covers/secret-santa-kit.png",
    pdfUrl: "/printables/pdfs/secret-santa-wishlist-cards.pdf",
    fileName: "SmartUnder25-Secret-Santa-Wishlist-Kit.pdf",
    highlights: [
      "2 printable wish list cards per sheet",
      "Allergies & 'please skip' line",
      "14-person host assignment tracker",
    ],
  },
  {
    id: "holiday-gift-tags",
    badge: "All Ages",
    pagesLabel: "2 Pages · 12 Tags",
    title: "12 Modern Holiday Gift Tags",
    description:
      "12 print-and-cut gift tags mixing classic festive designs with funny White Elephant labels like 'Worth Stealing'.",
    coverUrl: "/printables/covers/holiday-gift-tags.png",
    pdfUrl: "/printables/pdfs/holiday-gift-tags-12pack.pdf",
    fileName: "SmartUnder25-12-Holiday-Gift-Tags.pdf",
    highlights: [
      "12 unique high-contrast designs",
      "Dashed cut lines & hole-punch guides",
      "Great for cardstock or matte paper",
    ],
  },
  {
    id: "kids-christmas-pack",
    badge: "Ages 4–10",
    pagesLabel: "4 Pages · PDF",
    title: "Kids' Christmas Activity Pack",
    description:
      "Screen-free holiday fun: 12-word Christmas word search, solvable Santa maze, ornament coloring, Tic-Tac-Toe & Santa letter.",
    coverUrl: "/printables/covers/kids-christmas-pack.png",
    pdfUrl: "/printables/pdfs/kids-christmas-activity-pack.pdf",
    fileName: "SmartUnder25-Kids-Christmas-Activity-Pack.pdf",
    highlights: [
      "12×12 Holiday Word Search + Santa Maze",
      "3 printable ornaments to color",
      "Letter to Santa + Thank-You note",
    ],
  },
];
