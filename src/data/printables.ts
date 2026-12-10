export type PrintableCategory = "party" | "prep" | "kids";

export interface PrintablePack {
  id: string;
  category: PrintableCategory;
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
    category: "party",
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
    category: "party",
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
    category: "prep",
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
    id: "christmas-bingo",
    category: "party",
    badge: "Family Game",
    pagesLabel: "4 Pages · 6 Boards",
    title: "Christmas Family Bingo Pack",
    description:
      "6 unique 5×5 holiday Bingo boards plus 24 cut-out host calling cards for family gatherings or office parties.",
    coverUrl: "/printables/covers/christmas-bingo.png",
    pdfUrl: "/printables/pdfs/christmas-family-bingo.pdf",
    fileName: "SmartUnder25-Christmas-Family-Bingo.pdf",
    highlights: [
      "6 distinct shuffled 5×5 Bingo boards",
      "24 cut-out holiday calling slips",
      "Zero prep for kids & adults",
    ],
  },
  {
    id: "budget-planner",
    category: "prep",
    badge: "Gift Prep",
    pagesLabel: "2 Pages · PDF",
    title: "Under-$25 Gift Budget Planner",
    description:
      "16-person holiday gift budget tracker (budget vs. actual + wrapped checkboxes) plus an under-$15 stocking stuffer sheet.",
    coverUrl: "/printables/covers/budget-planner.png",
    pdfUrl: "/printables/pdfs/holiday-gift-budget-planner.pdf",
    fileName: "SmartUnder25-Holiday-Gift-Budget-Planner.pdf",
    highlights: [
      "16-recipient budget & wrapping tracker",
      "Under-$15 stocking stuffer planner",
      "Wrapping & shipping checklist",
    ],
  },
  {
    id: "kids-christmas-pack",
    category: "kids",
    badge: "Ages 4–10",
    pagesLabel: "4 Pages · PDF",
    title: "Kids' Christmas Activity Pack",
    description:
      "Screen-free holiday fun: 12-word Christmas word search, Santa maze, ornament coloring, Tic-Tac-Toe & Santa letter.",
    coverUrl: "/printables/covers/kids-christmas-pack.png",
    pdfUrl: "/printables/pdfs/kids-christmas-activity-pack.pdf",
    fileName: "SmartUnder25-Kids-Christmas-Activity-Pack.pdf",
    highlights: [
      "12×12 Holiday Word Search + Santa Maze",
      "3 printable ornaments to color",
      "Letter to Santa + Thank-You note",
    ],
  },
  {
    id: "maze-sudoku-book",
    category: "kids",
    badge: "Ages 5–10",
    pagesLabel: "4 Pages · PDF",
    title: "Kids' Mega Maze & Sudoku Book",
    description:
      "3 skill-level holiday mazes (Easy, Medium & North Pole Mega) plus 4 brain-building 4×4 kids' Sudoku puzzles with answer key.",
    coverUrl: "/printables/covers/maze-sudoku-book.png",
    pdfUrl: "/printables/pdfs/kids-maze-sudoku-book.pdf",
    fileName: "SmartUnder25-Kids-Mega-Maze-and-Sudoku.pdf",
    highlights: [
      "3 progressively harder solvable mazes",
      "4 kids' 4×4 number Sudoku puzzles",
      "Full parent answer key included",
    ],
  },
  {
    id: "coloring-mandala-book",
    category: "kids",
    badge: "Ages 4–12",
    pagesLabel: "4 Pages · PDF",
    title: "Holiday Coloring & Mandala Book",
    description:
      "4 crisp black-line vector coloring sheets: Christmas Tree, Happy Snowman, Gingerbread House & Calming Snowflake Mandala.",
    coverUrl: "/printables/covers/coloring-mandala.png",
    pdfUrl: "/printables/pdfs/holiday-coloring-mandala-book.pdf",
    fileName: "SmartUnder25-Holiday-Coloring-and-Mandala.pdf",
    highlights: [
      "Bold clean lines for crayons or markers",
      "3 classic holiday scenes for kids",
      "1 intricate winter mandala for tweens & adults",
    ],
  },
];
