import { PRODUCTS, type ProductItem } from "./catalog";

export type GuideGroup = "budget" | "category" | "occasion" | "recipient";

export interface GiftGuide {
  slug: string;
  group: GuideGroup;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  quickAnswer: string;
  /** Optional explicit ordered product IDs pinned to the very top of this guide (e.g., matching ad creatives) */
  featuredIds?: string[];
  /** Product IDs or filter rule to populate this guide */
  filter: (p: ProductItem) => boolean;
  maxItems?: number;
}

export const GUIDE_GROUPS: {
  id: GuideGroup;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "budget",
    title: "Guides by Budget",
    subtitle: "Never overspend — hand-checked winners at every price ceiling.",
  },
  {
    id: "occasion",
    title: "Guides by Occasion",
    subtitle: "Birthday parties, Secret Santa, housewarming & game nights solved fast.",
  },
  {
    id: "category",
    title: "Guides by Category",
    subtitle: "Deep dives into Kids Toys, Board Games, Books, and Desk Tech.",
  },
  {
    id: "recipient",
    title: "Guides by Recipient & Age",
    subtitle: "Matched to who you are actually shopping for.",
  },
];

export const GIFT_GUIDES: GiftGuide[] = [
  // ========================
  // BY BUDGET
  // ========================
  {
    slug: "best-gifts-under-10",
    group: "budget",
    title: "Best Gifts, Games & Stocking Stuffers Under $10",
    shortTitle: "Best Gifts Under $10",
    eyebrow: "Under $10 Guide",
    description:
      "Every single pick here is strictly under $10 on Amazon US — proven crowd-pleasers from viral card games to self-care steamers and clever desk hacks.",
    quickAnswer:
      "If you only grab one under-$10 hit, Taco Cat Goat Cheese Pizza ($9.95) and Monopoly Deal ($7.99) have over 90,000 combined reviews and work for almost any age.",
    filter: (p) => p.priceUsd <= 10,
  },
  {
    slug: "best-gifts-under-25",
    group: "budget",
    title: "Best Gifts Under $25 (2026): Top-Rated Ideas for Everyone",
    shortTitle: "Best Gifts Under $25",
    eyebrow: "Under $25 Guide",
    description:
      "Our flagship sweet spot: top-rated gifts, screen-free kids toys, bestselling cookbooks, and cozy throws strictly under $25.",
    quickAnswer:
      "For adults, Burt's Bees 6-Piece Tin ($21.75) or Snoop Dogg's Cookbook ($14.40) rarely miss. For kids, Magnetic Building Bricks ($14.24) and NatGeo Dino Terrarium ($16.99) steal the party.",
    filter: (p) => p.priceUsd <= 25,
    maxItems: 16,
  },
  {
    slug: "best-gifts-under-50",
    group: "budget",
    title: "Best Gifts Under $50 (2026–2027): Top Crowd-Pleasers ($20–$50)",
    shortTitle: "Best Gifts Under $50",
    eyebrow: "Under $50 Guide",
    description:
      "Step-up gifts that feel substantial without breaking the bank — award-winning board games, STEM kits, LEGO builds, and self-care tins backed by thousands of reviews.",
    quickAnswer:
      "Snap Circuits Jr. ($32.99) is a 29,000-review STEM classic for kids, Azul ($31.99) and Ticket to Ride ($38.99) anchor family game nights, and Burt's Bees 6-Piece Tin ($21.75) is an effortless under-$25 win.",
    featuredIds: [
      "snap-circuits-jr",
      "azul-board-game",
      "ticket-to-ride",
      "burts-bees-tin-6pc",
    ],
    filter: (p) => p.priceUsd >= 18 && p.priceUsd <= 50,
  },
  {
    slug: "best-splurge-gifts-under-150",
    group: "budget",
    title: "Best Upgrade & Splurge Gifts ($50–$150)",
    shortTitle: "Splurge Gifts ($50–$150)",
    eyebrow: "Premium Picks",
    description:
      "Milestone birthday and holiday showstoppers — from collector LEGO sets and coding robots to smart lamps, 100W GaN chargers, and levitating pens.",
    quickAnswer:
      "Go with the LEGO Fortnite Battle Bus ($99.84) for gamers and kids 10+, or the UGREEN Uno 100W Charger ($59.84) and Hoverpen ($99.00) for tech-loving adults.",
    filter: (p) => p.priceUsd >= 50 && p.priceUsd <= 150,
  },

  // ========================
  // BY OCCASION
  // ========================
  {
    slug: "best-kids-birthday-party-gifts",
    group: "occasion",
    title: "Best Kids' Birthday Party Gifts Under $25",
    shortTitle: "Kids' Birthday Party ($25)",
    eyebrow: "Birthday Guide",
    description:
      "Invited to a classmate's birthday party this weekend? Every toy and kids book here is parent-approved, screen-free, and strictly under $25.",
    quickAnswer:
      "You cannot go wrong with BUNMO Pop Tubes ($6.98), Upgraded Magnetic STEM Bricks ($14.24), or NatGeo Little Kids First Big Book of Why ($15.27).",
    filter: (p) =>
      (p.category === "toys" ||
        (p.category === "books" &&
          p.audienceTag.toLowerCase().includes("kid")) ||
        p.id === "amelia-bedelia-box-set") &&
      p.priceUsd <= 25,
  },
  {
    slug: "best-white-elephant-and-secret-santa-gifts",
    group: "occasion",
    title: "Best White Elephant & Secret Santa Gifts",
    shortTitle: "Secret Santa & White Elephant",
    eyebrow: "Holiday & Office",
    description:
      "Funny, useful, and genuinely worth fighting over — the highest-rated Secret Santa and White Elephant picks from $6.48 to $25.",
    quickAnswer:
      "The Burrito Tortilla Blanket ($13.98), \"My Last Nerve\" Candle ($8.99), Snoop Dogg's Cookbook ($14.40), and Taco Cat Goat Cheese Pizza ($9.95) get the biggest laughs and actually get kept.",
    featuredIds: [
      "burrito-blanket",
      "last-nerve-candle",
      "snoop-dogg-cookbook",
      "taco-cat-goat-cheese-pizza",
    ],
    filter: (p) =>
      [
        "car-fry-holder",
        "last-nerve-candle",
        "shower-steamers-6pk",
        "novelty-crew-socks",
        "burrito-blanket",
        "taco-cat-goat-cheese-pizza",
        "sriracha-the-game",
        "people-of-walmart-coloring",
        "snoop-dogg-cookbook",
        "tequila-mockingbird-book",
        "excel-shortcuts-mousepad",
        "cassette-tape-dispenser",
      ].includes(p.id),
  },
  {
    slug: "best-stocking-stuffers-under-15",
    group: "occasion",
    title: "Best Stocking Stuffers Under $15 for Kids, Teens & Adults",
    shortTitle: "Stocking Stuffers (<$15)",
    eyebrow: "Holiday Favorite",
    description:
      "Compact, genuinely useful, and zero dollar-store junk — hand-checked stocking stuffers strictly under $15 across games, fidgets, bath treats, and clever desk hacks.",
    quickAnswer:
      "Spot It! ($5.50), BUNMO Pop Tubes ($6.98), Taco Cat Goat Cheese Pizza ($9.95), and Shower Steamers ($9.99) fit cleanly in any stocking and get used immediately on Christmas morning.",
    filter: (p) => p.priceUsd <= 15,
    maxItems: 18,
  },
  {
    slug: "best-last-minute-christmas-gifts-under-25",
    group: "occasion",
    title: "Best Last-Minute Amazon Christmas Gifts Under $25",
    shortTitle: "Last-Minute Christmas (<$25)",
    eyebrow: "Fast Prime Picks",
    description:
      "Down to the wire? Every crowd-pleasing gift here is strictly under $25 with thousands of verified Amazon US buyer reviews — zero guesswork for family, friends, or kids.",
    quickAnswer:
      "When you need a guaranteed safe bet under $25, grab Burt's Bees 6-Piece Tin ($21.75), Candle Warmer Lamp ($16.19), Snoop Dogg's Cookbook ($14.40), or Upgraded Magnetic STEM Bricks ($14.24).",
    filter: (p) => p.priceUsd <= 25 && p.reviewsNum >= 1000,
    maxItems: 18,
  },
  {
    slug: "best-secret-santa-gifts-for-coworkers-under-20",
    group: "occasion",
    title: "Best Secret Santa Gifts for Coworkers Under $20",
    shortTitle: "Coworker Secret Santa (<$20)",
    eyebrow: "Office Under $20",
    description:
      "Strictly under a $20 office cap, zero HR awkwardness, and actually useful at a desk — proven picks coworkers keep instead of regifting.",
    quickAnswer:
      "Lamicall Aluminum Phone Stand ($12.99), Candle Warmer Lamp ($16.19), and Infinity Cube Fidget ($9.99) feel thoughtful and stay under a strict $20 office limit.",
    filter: (p) =>
      p.priceUsd <= 20 &&
      (p.category === "fidget" ||
        p.category === "gadgets" ||
        [
          "last-nerve-candle",
          "shower-steamers-6pk",
          "wooden-tree-coasters",
          "candle-warmer-lamp",
          "snoop-dogg-cookbook",
          "tequila-mockingbird-book",
          "movie-night-popcorn-set",
          "burrito-blanket",
        ].includes(p.id)),
    maxItems: 16,
  },
  {
    slug: "best-housewarming-gifts",
    group: "occasion",
    title: "Best Housewarming & Host Gifts",
    shortTitle: "Housewarming & Host Gifts",
    eyebrow: "Home & Hosting",
    description:
      "Never show up empty-handed — cozy lamps, aromatherapy gifts, cocktail recipe books, and tabletop upgrades any host will put out right away.",
    quickAnswer:
      "Pair the Candle Warmer Lamp ($16.19) with Tequila Mockingbird ($6.48), or upgrade to the Govee Smart Table Lamp 2 ($53.99) for close friends.",
    filter: (p) =>
      [
        "candle-warmer-lamp",
        "tequila-mockingbird-book",
        "wooden-tree-coasters",
        "movie-night-popcorn-set",
        "sherpa-blanket-hoodie",
        "govee-table-lamp-2",
        "ornithography-book",
        "50-states-5000-ideas",
        "shower-steamers-6pk",
        "smart-mug-warmer",
      ].includes(p.id),
  },
  {
    slug: "best-wfh-and-desk-upgrades",
    group: "occasion",
    title: "Best Desk & Work-From-Home Upgrades",
    shortTitle: "WFH & Desk Upgrades",
    eyebrow: "Workspace Guide",
    description:
      "Practical desk tools, silent fans, ergonomic risers, smart notebooks, and creator mics that make 9-to-5 hours noticeably better.",
    quickAnswer:
      "Start with Lamicall's Aluminum Phone Stand ($12.99) and the Excel Shortcuts Mouse Pad ($7.99), or splurge on the UGREEN 100W Robot Charger ($59.84).",
    filter: (p) => p.category === "gadgets",
  },
  {
    slug: "best-travel-and-road-trip-games",
    group: "occasion",
    title: "Best Travel & Road-Trip Games & Books",
    shortTitle: "Travel & Road-Trip Picks",
    eyebrow: "On-The-Go",
    description:
      "Compact card games, mess-free kids toys, and road-trip books that slip into a carry-on and beat airport or backseat boredom.",
    quickAnswer:
      "Spot It! ($5.50), Flip 7 ($7.97), Monopoly Deal ($7.99), and National Geographic's 50 States, 5,000 Ideas ($25.95) pack flat and deliver hours of fun.",
    filter: (p) =>
      [
        "spot-it-classic",
        "flip-7-card-game",
        "monopoly-deal",
        "scrabble-slam",
        "uno-no-mercy-tin",
        "bunmo-pop-tubes",
        "how-to-draw-everything",
        "50-states-5000-ideas",
        "ultimate-random-fun-facts",
        "gaiatop-usb-desk-fan",
      ].includes(p.id),
  },

  // ========================
  // BY CATEGORY
  // ========================
  {
    slug: "best-screen-free-kids-toys",
    group: "category",
    title: "Best Screen-Free Kids Toys (Ages 2–12)",
    shortTitle: "Screen-Free Kids Toys",
    eyebrow: "Kids Toys",
    description:
      "Zero tablets, zero annoying loud batteries — hands-on building sets, Play-Doh, sensory bins, and science kits parents actually love.",
    quickAnswer:
      "BUNMO Pop Tubes ($6.98) for toddlers, Upgraded Magnetic STEM Bricks ($14.24) for ages 4–8, and Snap Circuits Jr. ($32.99) for curious 8+ builders.",
    filter: (p) => p.category === "toys",
  },
  {
    slug: "best-stem-and-lego-toys",
    group: "category",
    title: "Best STEM, Magnetic & LEGO Building Sets",
    shortTitle: "STEM & LEGO Sets",
    eyebrow: "STEM & Building",
    description:
      "From $8.99 magnetic cubes to Snap Circuits, programmable robots, and collector LEGO builds up to $139.95.",
    quickAnswer:
      "Snap Circuits Jr. ($32.99) is unmatched for learning real electronics, while LEGO City Fire Rescue Boat ($28.95) and LEGO Fortnite Battle Bus ($99.84) thrill brick fans.",
    filter: (p) =>
      [
        "soyee-magnetic-cubes",
        "magnetic-tiles-starter",
        "upgraded-magnetic-bricks",
        "natgeo-dino-terrarium",
        "lego-city-fire-boat",
        "snap-circuits-jr",
        "apitor-coding-robot",
        "lego-fortnite-battle-bus",
        "lego-star-wars-c3po",
        "way-things-work-book",
      ].includes(p.id),
  },
  {
    slug: "best-party-and-card-games",
    group: "category",
    title: "Best Party & Card Games for Game Night",
    shortTitle: "Party & Card Games",
    eyebrow: "Party Games",
    description:
      "Fast-teaching, loud-laughing card and social deduction games that turn any dinner party or family gathering into a hit.",
    quickAnswer:
      "Grab Taco Cat Goat Cheese Pizza ($9.95) and Flip 7 ($7.97) for mixed ages, or Secret Hitler ($45.00) for unforgettable 5–10 player adult game nights.",
    filter: (p) =>
      p.category === "games" &&
      p.subLabel !== "Strategy Board" &&
      p.subLabel !== "Classic Board",
  },
  {
    slug: "best-strategy-board-games",
    group: "category",
    title: "Best Family & Strategy Board Games",
    shortTitle: "Strategy Board Games",
    eyebrow: "Board Games",
    description:
      "Modern tabletop classics with gorgeous components and high replay value — easy enough for beginners, deep enough for board-game veterans.",
    quickAnswer:
      "Azul ($31.99) is the prettiest 30-minute strategy game you can buy, and Ticket to Ride ($38.99) remains the #1 gateway board game for families.",
    filter: (p) =>
      [
        "azul-board-game",
        "ticket-to-ride",
        "secret-hitler",
        "7-wonders-board-game",
        "flip-7-card-game",
        "monopoly-deal",
      ].includes(p.id),
  },
  {
    slug: "best-wfh-stress-relief-desk-toys",
    group: "category",
    title: "Best WFH Stress-Relief & Desk Fidget Toys for Adults",
    shortTitle: "WFH Stress-Relief Toys",
    eyebrow: "WFH Stress Relief",
    description:
      "Silent rollers, weighted infinity cubes, magnetic sliders, tactile keycap clickers, and mini Zen gardens built for calm focus during long remote workdays.",
    quickAnswer:
      "For zero noise on Zoom calls, grab the ONO Roller ($40.00) or Speks Odds Magnetic Balls ($24.95). Under $10, the classic Infinity Cube ($9.99, 23K+ reviews) and 4-Key Mechanical Clicker ($6.99) are unbeatable.",
    filter: (p) => p.category === "fidget",
  },
  {
    slug: "best-gift-books-kids-and-adults",
    group: "category",
    title: "Best Gift Books for Kids & Adults",
    shortTitle: "Best Gift Books",
    eyebrow: "Books Guide",
    description:
      "From Snoop Dogg's 40,000-review cookbook and witty cocktail guides to National Geographic kids hardcovers and early-reader box sets.",
    quickAnswer:
      "From Crook to Cook ($14.40) wins for adults, while National Geographic Little Kids First Big Book of Why ($15.27) is a staple for curious kids.",
    filter: (p) => p.category === "books",
  },

  // ========================
  // BY RECIPIENT & AGE
  // ========================
  {
    slug: "best-gifts-for-coworkers",
    group: "recipient",
    title: "Best Gifts for Coworkers & Bosses",
    shortTitle: "Gifts for Coworkers",
    eyebrow: "Office Gifts",
    description:
      "Work-appropriate, genuinely useful, and zero awkwardness — from $7.99 desk upgrades to executive pens and smart notebooks.",
    quickAnswer:
      "Lamicall's Aluminum Phone Stand ($12.99) and Smart Coffee Mug Warmer ($21.99) are universally appreciated, while the novium Hoverpen ($99.00) impresses bosses.",
    filter: (p) =>
      [
        "last-nerve-candle",
        "excel-shortcuts-mousepad",
        "gaiatop-usb-desk-fan",
        "wooden-tree-coasters",
        "lamicall-phone-stand",
        "smart-mug-warmer",
        "rocketbook-smart-notebook",
        "novium-hoverpen",
        "burts-bees-tin-6pc",
      ].includes(p.id),
  },
  {
    slug: "best-gifts-for-tech-lovers",
    group: "recipient",
    title: "Best Gifts for Tech Lovers & Gamers",
    shortTitle: "Tech Lovers & Gamers",
    eyebrow: "Tech & Gaming",
    description:
      "Smart lighting, fast 100W GaN robot chargers, studio USB microphones, and collectible gaming LEGO builds.",
    quickAnswer:
      "Under $60, the UGREEN Uno 100W Charger ($59.84) and Govee Smart Lamp 2 ($53.99) feel futuristic; for serious creators, grab the HyperX QuadCast 2 Mic ($118.48).",
    filter: (p) =>
      [
        "lamicall-phone-stand",
        "magnetic-fidget-pen",
        "gianotter-monitor-riser",
        "rocketbook-smart-notebook",
        "govee-table-lamp-2",
        "ugreen-uno-100w-charger",
        "novium-hoverpen",
        "hyperx-quadcast-2",
        "lego-fortnite-battle-bus",
        "lego-star-wars-c3po",
      ].includes(p.id),
  },
  {
    slug: "best-gifts-for-kids-ages-3-to-7",
    group: "recipient",
    title: "Best Gifts for Kids Ages 3–7 (2026–2027): Parent-Approved Screen-Free Picks",
    shortTitle: "Kids Ages 3–7",
    eyebrow: "Ages 3–7",
    description:
      "Tactile, durable, screen-free toys and early-reader books tailored for preschoolers, kindergarteners, and ages 3, 4, 5, 6, and 7 — most strictly under $25.",
    quickAnswer:
      "Play-Doh Smoothies ($7.99), Magnetic Building Tiles ($9.99), and NatGeo's Big Book of Why ($15.27) keep ages 3–7 engaged without screens. Stepping up, LEGO City Fire Rescue Boat ($28.95) is a birthday favorite.",
    featuredIds: [
      "playdoh-smoothies-blender",
      "magnetic-tiles-starter",
      "natgeo-big-book-why",
      "lego-city-fire-boat",
    ],
    filter: (p) =>
      [
        "bunmo-pop-tubes",
        "playdoh-smoothies-blender",
        "squirrel-finger-puppets",
        "soyee-magnetic-cubes",
        "magnetic-tiles-starter",
        "glow-castle-sand-bin",
        "lego-city-fire-boat",
        "natgeo-big-book-why",
        "how-to-draw-everything",
        "amelia-bedelia-box-set",
      ].includes(p.id),
  },
  {
    slug: "best-bachelor-pad-and-first-apartment-gifts",
    group: "occasion",
    title: "Best Bachelor Pad & First Apartment Gifts (2026–2027) — Practical & Fun",
    shortTitle: "Bachelor Pad Gifts",
    eyebrow: "First Apartment",
    description:
      "Useful, funny, and genuinely cool bachelor pad & first apartment gifts under $25–$60 — cocktail books, flameless lamps, cozy throws, and game-night hits guys actually keep.",
    quickAnswer:
      "Pair Tequila Mockingbird ($6.48) or Snoop Dogg's Cookbook ($14.40) with a Candle Warmer Lamp ($16.19) or Movie Night Popcorn Set ($18.50) for instant apartment vibes — or splurge on the Govee Smart Table Lamp 2 ($53.99).",
    featuredIds: [
      "snoop-dogg-cookbook",
      "tequila-mockingbird-book",
      "candle-warmer-lamp",
      "govee-table-lamp-2",
    ],
    filter: (p) =>
      [
        "snoop-dogg-cookbook",
        "tequila-mockingbird-book",
        "candle-warmer-lamp",
        "govee-table-lamp-2",
        "movie-night-popcorn-set",
        "wooden-tree-coasters",
        "smart-mug-warmer",
        "sherpa-blanket-hoodie",
        "burrito-blanket",
        "taco-cat-goat-cheese-pizza",
        "last-nerve-candle",
        "lamicall-phone-stand",
      ].includes(p.id),
  },
  {
    slug: "best-gifts-for-kids-ages-8-to-12",
    group: "recipient",
    title: "Best Gifts for Kids Ages 8–12 (2026–2027): Parent-Approved Tween Picks",
    shortTitle: "Kids Ages 8–12",
    eyebrow: "Ages 8–12",
    description:
      "Shopping for an 8, 9, 10, 11, or 12-year-old? Top-rated screen-free STEM kits, magnetic bricks, hilarious card games, and cool tween gifts — most strictly under $25.",
    quickAnswer:
      "Under $25, the NatGeo Dino Terrarium ($16.99), UNO Show 'Em No Mercy ($14.28), and Upgraded Magnetic STEM Bricks ($14.24) are instant birthday hits. Stepping up, Snap Circuits Jr. ($32.99) is a 29K-review STEM classic.",
    featuredIds: [
      "natgeo-dino-terrarium",
      "uno-no-mercy-tin",
      "upgraded-magnetic-bricks",
      "snap-circuits-jr",
    ],
    filter: (p) =>
      [
        "upgraded-magnetic-bricks",
        "natgeo-dino-terrarium",
        "magic-gel-water-pets",
        "snap-circuits-jr",
        "apitor-coding-robot",
        "lego-fortnite-battle-bus",
        "uno-no-mercy-tin",
        "taco-cat-goat-cheese-pizza",
        "flip-7-card-game",
        "way-things-work-book",
      ].includes(p.id),
  },
  {
    slug: "best-birthday-gifts-for-8-10-year-olds-under-25",
    group: "recipient",
    title: "Best Birthday Gifts for 8–10 Year Olds Under $25 (2026–2027)",
    shortTitle: "Birthday Gifts for Ages 8–10 (<$25)",
    eyebrow: "Ages 8–10 Birthday",
    description:
      "Need a classmate or niece/nephew birthday gift for an 8, 9, or 10-year-old strictly under $25? Every screen-free toy, STEM kit, and party card game here is parent-approved with 4.6★+ Amazon reviews.",
    quickAnswer:
      "For an 8–10 year old's birthday under $25, you can't miss with the NatGeo Light-Up Dino Terrarium ($16.99), Upgraded Magnetic STEM Bricks ($14.24), UNO Show 'Em No Mercy ($14.28), or Taco Cat Goat Cheese Pizza ($9.95).",
    featuredIds: [
      "natgeo-dino-terrarium",
      "upgraded-magnetic-bricks",
      "uno-no-mercy-tin",
      "taco-cat-goat-cheese-pizza",
    ],
    filter: (p) =>
      p.priceUsd <= 25 &&
      [
        "natgeo-dino-terrarium",
        "upgraded-magnetic-bricks",
        "uno-no-mercy-tin",
        "taco-cat-goat-cheese-pizza",
        "flip-7-card-game",
        "magic-gel-water-pets",
        "how-to-draw-everything",
        "ultimate-random-fun-facts",
        "magnetic-tiles-starter",
        "monopoly-deal",
        "spot-it-classic",
        "bunmo-pop-tubes",
      ].includes(p.id),
  },
  {
    slug: "best-nye-2027-party-games-and-host-gifts",
    group: "occasion",
    title: "Best New Year's Eve 2027 Party Games & Host Gifts Under $25",
    shortTitle: "NYE 2027 Party Games & Gifts",
    eyebrow: "New Year's Eve 2027",
    description:
      "Ring in 2027 without awkward lulls — fast-setup group card games, hilarious trivia, cocktail books, and thoughtful under-$25 host gifts ready for countdown night.",
    quickAnswer:
      "For instant group laughs before midnight, pair Moose Master ($21.99) or Who's Most Likely To ($17.99) with Flip 7 ($7.97) — and bring Tequila Mockingbird ($6.48) or a Candle Warmer Lamp ($16.19) as an easy host thank-you.",
    featuredIds: [
      "moose-master-party",
      "whos-most-likely-to",
      "flip-7-card-game",
      "candle-warmer-lamp",
    ],
    filter: (p) =>
      [
        "moose-master-party",
        "whos-most-likely-to",
        "mount-cleverest-trivia",
        "flip-7-card-game",
        "taco-cat-goat-cheese-pizza",
        "uno-no-mercy-tin",
        "tequila-mockingbird-book",
        "movie-night-popcorn-set",
        "candle-warmer-lamp",
        "snoop-dogg-cookbook",
        "wooden-tree-coasters",
        "last-nerve-candle",
      ].includes(p.id),
  },
  {
    slug: "best-valentines-day-gifts-under-25",
    group: "occasion",
    title: "Best Valentine's Day Gifts Under $25 (2027): For Him, Her & Friends",
    shortTitle: "Valentine's Day Under $25",
    eyebrow: "Valentine's Day 2027",
    description:
      "Thoughtful, cozy, and genuinely useful Valentine's Day and Galentine's Day gifts strictly under $25 — zero cheesy clutter, all backed by thousands of 4.6★+ Amazon reviews.",
    quickAnswer:
      "For cozy self-care, the Candle Warmer Lamp ($16.19), BodyRestore Shower Steamers ($9.99), and Burt's Bees 6-Piece Tin ($21.75) feel far more expensive than their price tag. For date-night fun, grab the Movie Night Popcorn Set ($18.50) or Tequila Mockingbird ($6.48).",
    featuredIds: [
      "candle-warmer-lamp",
      "shower-steamers-6pk",
      "burts-bees-tin-6pc",
      "movie-night-popcorn-set",
    ],
    filter: (p) =>
      [
        "candle-warmer-lamp",
        "shower-steamers-6pk",
        "burts-bees-tin-6pc",
        "sherpa-blanket-hoodie",
        "movie-night-popcorn-set",
        "tequila-mockingbird-book",
        "burrito-blanket",
        "last-nerve-candle",
        "novelty-crew-socks",
        "snoop-dogg-cookbook",
        "smart-mug-warmer",
        "wooden-tree-coasters",
      ].includes(p.id),
  },
  {
    slug: "best-useful-everyday-gifts-under-25",
    group: "budget",
    title: "Best Useful Everyday Gifts Under $25 (Year-Round Crowd Favorites)",
    shortTitle: "Useful Everyday Gifts Under $25",
    eyebrow: "Evergreen Picks",
    description:
      "Practical, zero-clutter gifts under $25 that people actually use every week — perfect for birthdays, thank-yous, coworkers, parents, and hard-to-shop-for adults all year long.",
    quickAnswer:
      "When you want a practical gift that never sits in a drawer, the BodyRestore Shower Steamers ($9.99), Candle Warmer Lamp ($16.19), Smart Mug Warmer, and Burt's Bees 6-Piece Tin ($21.75) are our highest-repeat year-round winners.",
    featuredIds: [
      "shower-steamers-6pk",
      "candle-warmer-lamp",
      "burts-bees-tin-6pc",
      "lamicall-phone-stand",
    ],
    filter: (p) =>
      [
        "shower-steamers-6pk",
        "burts-bees-tin-6pc",
        "candle-warmer-lamp",
        "telescoping-back-scratcher",
        "lamicall-phone-stand",
        "smart-mug-warmer",
        "gaiatop-usb-desk-fan",
        "excel-shortcuts-mousepad",
        "car-fry-holder",
        "sherpa-blanket-hoodie",
        "wooden-tree-coasters",
        "monopoly-deal",
      ].includes(p.id),
  },
  {
    slug: "best-super-bowl-game-day-hosting-gifts-under-25",
    group: "occasion",
    title: "Best Super Bowl & Game Day Hosting Gifts & Party Games Under $25 (2027)",
    shortTitle: "Super Bowl & Game Day (<$25)",
    eyebrow: "Game Day 2027",
    description:
      "Heading to a Super Bowl or Game Day watch party? Bring a crowd-pleasing host gift or halftime group game strictly under $25 — fast-playing card hits, cookbooks, and cozy living-room upgrades.",
    quickAnswer:
      "Bring Snoop Dogg's Cookbook ($14.40) or the Movie Night Popcorn Set ($18.50) for the host, and toss Taco Cat Goat Cheese Pizza ($9.95) or Flip 7 ($7.97) on the table for commercial breaks and halftime laughs.",
    featuredIds: [
      "snoop-dogg-cookbook",
      "movie-night-popcorn-set",
      "taco-cat-goat-cheese-pizza",
      "flip-7-card-game",
    ],
    filter: (p) =>
      p.priceUsd <= 25 &&
      [
        "snoop-dogg-cookbook",
        "movie-night-popcorn-set",
        "taco-cat-goat-cheese-pizza",
        "flip-7-card-game",
        "moose-master-party",
        "whos-most-likely-to",
        "mount-cleverest-trivia",
        "tequila-mockingbird-book",
        "wooden-tree-coasters",
        "burrito-blanket",
        "sriracha-the-game",
        "uno-no-mercy-tin",
      ].includes(p.id),
  },
];

export function getGuideProducts(guide: GiftGuide): ProductItem[] {
  const matched = PRODUCTS.filter(guide.filter).sort((a, b) => {
    if (guide.featuredIds && guide.featuredIds.length > 0) {
      const idxA = guide.featuredIds.indexOf(a.id);
      const idxB = guide.featuredIds.indexOf(b.id);
      if (idxA !== -1 || idxB !== -1) {
        if (idxA === -1) return 1;
        if (idxB === -1) return -1;
        return idxA - idxB;
      }
    }
    return a.featuredRank - b.featuredRank;
  });
  return guide.maxItems ? matched.slice(0, guide.maxItems) : matched;
}

export function getGuideBySlug(slug: string): GiftGuide | undefined {
  return GIFT_GUIDES.find((g) => g.slug === slug);
}
