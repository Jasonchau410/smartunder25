export type Locale = "en" | "hk";
export type CategoryId = "all" | "gifts" | "toys" | "gadgets" | "party";
export type BudgetTierId = "all" | "tier1" | "tier2" | "tier3" | "tier4";
export type SortMode = "featured" | "price-asc" | "rating-desc";

/** Official Amazon Associates Tracking ID */
export const AMAZON_ASSOCIATE_TAG = "smartunder25-20";

/** Builds an Amazon Associates compliant product URL */
export function buildAmazonUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_ASSOCIATE_TAG}`;
}

export interface CatalogItem {
  id: string;
  asin: string;
  category: Exclude<CategoryId, "all">;
  featuredRank: number;
  image: string;
  rating: number;
  reviewsCount: string;
  primeFriendly: boolean;
  /** Strictly-verified US budget ceiling tier (compliant with Amazon Associates rules) */
  tierUsd: 10 | 15 | 20 | 25;
  tierHkd: 80 | 120 | 160 | 200;
  en: {
    name: string;
    tagline: string;
    badge: string;
    bestFor: string;
    whyItWins: string;
    merchant: string;
    affiliateUrl: string;
  };
  hk: {
    name: string;
    tagline: string;
    badge: string;
    bestFor: string;
    whyItWins: string;
    merchant: string;
    affiliateUrl: string;
  };
}

/**
 * SmartUnder25.com Curated Product Directory
 * All 12 items are verified Amazon US bestsellers strictly under $25 with US Prime shipping,
 * tagged with `smartunder25-20`.
 */
export const CATALOG_ITEMS: CatalogItem[] = [
  // ========================
  // 1. BIRTHDAY & GIFTS
  // ========================
  {
    id: "laneige-lip-mask",
    asin: "B09HN5CMBX",
    category: "gifts",
    featuredRank: 1,
    image: "/images/laneige-mask.svg",
    rating: 4.7,
    reviewsCount: "45,000+",
    primeFriendly: true,
    tierUsd: 25,
    tierHkd: 200,
    en: {
      name: "LANEIGE Lip Sleeping Mask (Berry, 20g)",
      tagline: "Cult-favorite overnight vitamin C & shea butter lip care",
      badge: "Viral Gift",
      bestFor: "Her / Bestie / Teens",
      whyItWins:
        "One of the most gifted beauty items on Amazon — feels genuinely luxury in a cute glass jar while staying under $25.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B09HN5CMBX"),
    },
    hk: {
      name: "LANEIGE 莓果睡眠唇膜（20g）",
      tagline: "歐美爆紅夜間修護唇膜 · 玻璃樽質感送禮首選",
      badge: "人氣送禮王",
      bestFor: "閨蜜／女生生日",
      whyItWins:
        "Amazon 逾 4.5 萬好評嘅爆款唇膜，質感十足又唔超預算，送女生零伏位。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B09HN5CMBX"),
    },
  },
  {
    id: "yankee-candle-jar",
    asin: "B0000IMWEK",
    category: "gifts",
    featuredRank: 2,
    image: "/images/candle-gift-set.svg",
    rating: 4.7,
    reviewsCount: "30,000+",
    primeFriendly: true,
    tierUsd: 20,
    tierHkd: 160,
    en: {
      name: "Yankee Candle Classic Large Jar Candle",
      tagline: "Up to 150 hours burn time · Iconic home fragrance gift",
      badge: "Classic Winner",
      bestFor: "Housewarming / Hosts",
      whyItWins:
        "Instantly recognizable brand, hefty glass jar that lasts for months, and makes any housewarming or birthday effortless.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B0000IMWEK"),
    },
    hk: {
      name: "Yankee Candle 經典大容量香薰蠟燭樽",
      tagline: "長達 110–150 小時燃燒時間 · 體面送禮經典",
      badge: "經典零伏",
      bestFor: "新居入伙／朋友",
      whyItWins:
        "大品牌兼大大樽夠燒幾個月，買嚟送新居入伙、生日定節日交換禮物都極大方得體。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B0000IMWEK"),
    },
  },
  {
    id: "burts-bees-tips-toes",
    asin: "B004EDYQX6",
    category: "gifts",
    featuredRank: 3,
    image: "/images/burts-bees-kit.svg",
    rating: 4.8,
    reviewsCount: "25,000+",
    primeFriendly: true,
    tierUsd: 15,
    tierHkd: 120,
    en: {
      name: "Burt's Bees Tips & Toes 6-Piece Gift Set",
      tagline: "Beeswax lip balm, hand salve, foot cream & cuticle balm",
      badge: "Under $15 Gift",
      bestFor: "Coworker / Secret Santa",
      whyItWins:
        "Six travel-size natural skincare staples packed in a ready-to-gift box — impossible to beat for under fifteen bucks.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B004EDYQX6"),
    },
    hk: {
      name: "Burt's Bees 6 件裝天然手足唇部護理禮盒",
      tagline: "蜜蠟潤唇膏、護手霜、足霜一盒齊全 · 即送免包裝",
      badge: "HK$120 以下",
      bestFor: "同事／交換禮物",
      whyItWins:
        "六件皇牌天然護理小物裝喺精緻禮盒入面，性價比極高，交換禮物或答謝同事必買。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B004EDYQX6"),
    },
  },

  // ========================
  // 2. KIDS & SCREEN-FREE TOYS (TOYSUNDER FAVORITES)
  // ========================
  {
    id: "picassotiles-60pc",
    asin: "B00APVXSM6",
    category: "toys",
    featuredRank: 4,
    image: "/images/magnetic-tiles.svg",
    rating: 4.8,
    reviewsCount: "45,000+",
    primeFriendly: true,
    tierUsd: 25,
    tierHkd: 200,
    en: {
      name: "PicassoTiles 60-Piece Magnetic Building Tiles",
      tagline: "Screen-free STEM play · Vibrant clear 3D magnetic blocks",
      badge: "Parents' #1",
      bestFor: "Kids Age 3–8",
      whyItWins:
        "The single safest kids' birthday party gift: zero screens, strong magnets, and kids build castles with them for years.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B00APVXSM6"),
    },
    hk: {
      name: "PicassoTiles 60 片透光磁力片積木盒",
      tagline: "無螢幕 STEM 益智玩具 · 強磁透光立體拼砌",
      badge: "家長激推",
      bestFor: "3–8 歲小朋友生日",
      whyItWins:
        "去小朋友生日會最穩陣首選！無電子螢幕家長最放心，由 3 歲砌到小學都仲鍾意玩。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B00APVXSM6"),
    },
  },
  {
    id: "stomp-rocket-jr-glow",
    asin: "B00J4S98AW",
    category: "toys",
    featuredRank: 5,
    image: "/images/stomp-rocket.svg",
    rating: 4.7,
    reviewsCount: "25,000+",
    primeFriendly: true,
    tierUsd: 20,
    tierHkd: 160,
    en: {
      name: "Stomp Rocket Original Jr. Glow Launcher Kit",
      tagline: "100% kid-powered · Soft glow-in-the-dark foam rockets",
      badge: "Outdoor Hit",
      bestFor: "Kids Age 3–8",
      whyItWins:
        "Zero batteries required — kids run, jump, and stomp the air pad to blast foam rockets up to 100 feet in the yard.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B00J4S98AW"),
    },
    hk: {
      name: "Stomp Rocket 夜光腳踏氣壓火箭發射組",
      tagline: "免電芯純氣壓發射 · 夜光軟海綿火箭",
      badge: "公園放電王",
      bestFor: "3–8 歲戶外放電",
      whyItWins:
        "唔使入電池、一踩即飛上幾層樓高！海綿頭安全唔怕撞親，週末去公園成班小朋友搶住玩。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B00J4S98AW"),
    },
  },
  {
    id: "uno-classic-card-game",
    asin: "B07P6MZPK3",
    category: "toys",
    featuredRank: 6,
    image: "/images/uno-cards.svg",
    rating: 4.8,
    reviewsCount: "60,000+",
    primeFriendly: true,
    tierUsd: 10,
    tierHkd: 80,
    en: {
      name: "UNO Classic Card Game (Mattel)",
      tagline: "2–10 players · Screen-free family & kids party staple",
      badge: "Under $10 Icon",
      bestFor: "Ages 7+ / Family",
      whyItWins:
        "An unbeatable under-$10 birthday gift or add-on that gets kids, teens, and grandparents laughing around one table.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B07P6MZPK3"),
    },
    hk: {
      name: "Mattel UNO 經典正版派對紙牌遊戲",
      tagline: "2–10 人同樂 · 屋企聚會同旅行必備桌遊",
      badge: "HK$80 以下",
      bestFor: "7 歲以上／全家玩",
      whyItWins:
        "幾十蚊永遠唔會錯嘅經典桌遊！細路大人一齊玩即刻開心。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B07P6MZPK3"),
    },
  },

  // ========================
  // 3. DESK & CLEVER GADGETS
  // ========================
  {
    id: "anker-511-nano-30w",
    asin: "B0B2MLRF93",
    category: "gadgets",
    featuredRank: 7,
    image: "/images/mag-charger.svg",
    rating: 4.8,
    reviewsCount: "18,000+",
    primeFriendly: true,
    tierUsd: 20,
    tierHkd: 160,
    en: {
      name: "Anker 511 Nano 3 (30W) GaN USB-C Charger",
      tagline: "Foldable prongs · Pocket-sized fast charger for phone & MacBook Air",
      badge: "Tech Essential",
      bestFor: "Travelers / WFH",
      whyItWins:
        "70% smaller than bulky charging bricks yet packs 30W GaN speed for iPhones, iPads, and even a MacBook Air.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B0B2MLRF93"),
    },
    hk: {
      name: "Anker 511 Nano 3 (30W) 氮化鎵迷你快充頭",
      tagline: "可摺疊插腳 · 細過 AirPods 盒但充到 MacBook Air",
      badge: "旅行 3C 神器",
      bestFor: "返工／外遊必備",
      whyItWins:
        "體積極細但有 30W 快充，一部搞掂手機、iPad 同輕薄手提電腦，出街帶少粒大牛火牛超輕鬆。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B0B2MLRF93"),
    },
  },
  {
    id: "mr-coffee-mug-warmer",
    asin: "B000CO89T8",
    category: "gadgets",
    featuredRank: 8,
    image: "/images/mug-warmer.svg",
    rating: 4.5,
    reviewsCount: "48,000+",
    primeFriendly: true,
    tierUsd: 15,
    tierHkd: 120,
    en: {
      name: "Mr. Coffee Electric Desk Mug Warmer",
      tagline: "One-switch hot plate · Keeps coffee or tea warm all morning",
      badge: "Under $15 Desk",
      bestFor: "Office / Coffee Lovers",
      whyItWins:
        "Nearly 50,000 reviews for a reason: set your mug down next to your laptop and never drink lukewarm coffee after a meeting.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B000CO89T8"),
    },
    hk: {
      name: "Mr. Coffee 經典桌面電動暖杯墊",
      tagline: "一鍵開關持續保溫 · 冷氣房返工咖啡救星",
      badge: "HK$120 以下",
      bestFor: "上班族／咖啡控",
      whyItWins:
        "Amazon 近五萬好評嘅長青桌面神器！開完長會杯咖啡依然暖笠笠。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B000CO89T8"),
    },
  },
  {
    id: "oxo-laptop-cleaner",
    asin: "B07WJ48B4V",
    category: "gadgets",
    featuredRank: 9,
    image: "/images/tech-cleaner.svg",
    rating: 4.7,
    reviewsCount: "35,000+",
    primeFriendly: true,
    tierUsd: 15,
    tierHkd: 120,
    en: {
      name: "OXO Good Grips Sweep & Swipe Laptop Cleaner",
      tagline: "Retractable keyboard brush + microfiber screen pad in one",
      badge: "Clever Gadget",
      bestFor: "Remote Workers / Teens",
      whyItWins:
        "Slips into any backpack pocket and wipes away keyboard crumbs and screen smudges in 15 seconds flat.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B07WJ48B4V"),
    },
    hk: {
      name: "OXO Good Grips 二合一鍵盤與螢幕清潔刷",
      tagline: "伸縮軟毛掃＋超細纖維抹布 · 一枝清晒塵同指紋",
      badge: "高分小工具",
      bestFor: "電腦／手機用家",
      whyItWins:
        "美國人氣品牌 OXO 出品，15 秒掃清電腦鍵盤碎屑同螢幕指紋油漬。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B07WJ48B4V"),
    },
  },

  // ========================
  // 4. PARTY & RECOVERY
  // ========================
  {
    id: "taco-cat-goat-cheese-pizza",
    asin: "B077Z1R28P",
    category: "party",
    featuredRank: 10,
    image: "/images/party-cards.jpg",
    rating: 4.8,
    reviewsCount: "65,000+",
    primeFriendly: true,
    tierUsd: 10,
    tierHkd: 80,
    en: {
      name: "Taco Cat Goat Cheese Pizza Party Card Game",
      tagline: "60-second rules · Fast, hilarious group icebreaker",
      badge: "Under $10 Party",
      bestFor: "Game Night / Parties",
      whyItWins:
        "Over 65,000 rave reviews: takes one minute to learn and instantly turns any quiet living room into nonstop laughter.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B077Z1R28P"),
    },
    hk: {
      name: "Taco Cat Goat Cheese Pizza 爆笑派對反應卡牌",
      tagline: "1 分鐘學識規則 · 65,000+ 好評全場爆笑破冰",
      badge: "HK$80 以下破冰",
      bestFor: "Party Room／朋友聚會",
      whyItWins:
        "Amazon 破六萬好評嘅神級破冰卡！一分鐘教識全場，考反應超好笑。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B077Z1R28P"),
    },
  },
  {
    id: "vintorio-wine-aerator",
    asin: "B00T1F5CSU",
    category: "party",
    featuredRank: 11,
    image: "/images/wine-aerator.jpg",
    rating: 4.7,
    reviewsCount: "22,000+",
    primeFriendly: true,
    tierUsd: 20,
    tierHkd: 160,
    en: {
      name: "Vintorio Wine Aerator Pourer & Decanter Spout",
      tagline: "Instant aeration as you pour · Drip-free silicone seal",
      badge: "Host Gift",
      bestFor: "Wine Lovers / Hosts",
      whyItWins:
        "Makes an everyday $12 bottle of red taste noticeably smoother on the very first pour — a classy dinner-party gift.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B00T1F5CSU"),
    },
    hk: {
      name: "Vintorio 即倒即醒紅酒醒酒倒酒器",
      tagline: "倒酒瞬間注氣醒酒 · 防滴漏矽膠密封口",
      badge: "聚會送禮",
      bestFor: "紅酒愛好者／屋主禮物",
      whyItWins:
        "裝上樽口一倒即刻幫平價紅酒柔順單寧，帶去朋友屋企食飯送禮超有品味。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B00T1F5CSU"),
    },
  },
  {
    id: "liquid-iv-electrolyte",
    asin: "B01IT9NLHW",
    category: "party",
    featuredRank: 12,
    image: "/images/electrolyte-pack.jpg",
    rating: 4.7,
    reviewsCount: "110,000+",
    primeFriendly: true,
    tierUsd: 25,
    tierHkd: 200,
    en: {
      name: "Liquid I.V. Hydration Multiplier (16 Sticks, Lemon Lime)",
      tagline: "Fast electrolyte + vitamin B/C morning-after recovery mix",
      badge: "Morning Saver",
      bestFor: "After-Party / Travel",
      whyItWins:
        "Over 110,000 reviews: stir one stick into cold water after drinks or a long flight and wake up feeling human again.",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B01IT9NLHW"),
    },
    hk: {
      name: "Liquid I.V. 檸檬青檸電解質補水粉（16 包裝）",
      tagline: "11 萬好評 · 飲酒後／長途機快速補水防宿醉",
      badge: "解酒急救王",
      bestFor: "Happy Hour／隔朝急救",
      whyItWins:
        "全美銷量冠軍補水粉！飲完酒臨瞓前沖一包飲晒先瞓，聽朝照常清醒返工。",
      merchant: "Amazon",
      affiliateUrl: buildAmazonUrl("B01IT9NLHW"),
    },
  },
];

export const UI_COPY = {
  en: {
    brandSubtitle: "Curated Amazon gifts & finds strictly under $25",
    shippingPill: "Fast US Prime Delivery",
    shareBtn: "Share List",
    copiedBtn: "Link Copied!",
    heroBadge: "Hand-picked · Zero junk · Real Amazon US bestsellers",
    heroTitle: "Great gifts & smart finds,",
    heroTitleAccent: "strictly under $25.",
    heroDesc:
      "Stop scrolling through thousands of mediocre listings. Filter by budget or category and grab a 4.5★+ crowd-pleasing Amazon winner with fast US delivery in 30 seconds.",
    budgetLabel: "Shop by Budget",
    budgets: [
      { id: "all" as BudgetTierId, label: "All Under $25", maxPrice: 25 },
      { id: "tier1" as BudgetTierId, label: "Under $10", maxPrice: 10 },
      { id: "tier2" as BudgetTierId, label: "Under $15", maxPrice: 15 },
      { id: "tier3" as BudgetTierId, label: "Under $20", maxPrice: 20 },
      { id: "tier4" as BudgetTierId, label: "$20 – $25", maxPrice: 25, minPrice: 21 },
    ],
    categories: [
      { id: "all" as CategoryId, label: "All Picks" },
      { id: "gifts" as CategoryId, label: "Birthday & Gifts" },
      { id: "toys" as CategoryId, label: "Kids & Toys" },
      { id: "gadgets" as CategoryId, label: "Desk & Gadgets" },
      { id: "party" as CategoryId, label: "Party & Recovery" },
    ],
    sortLabel: "Sort",
    sortOptions: [
      { id: "featured" as SortMode, label: "Editor's Order" },
      { id: "price-asc" as SortMode, label: "Budget: Low to High" },
      { id: "rating-desc" as SortMode, label: "Highest Rated" },
    ],
    showingCount: (n: number) => `Showing ${n} curated ${n === 1 ? "pick" : "picks"}`,
    resetFilters: "Reset filters",
    emptyState: "No picks match this exact filter combo yet.",
    ctaPrefix: "Check Live Price on",
    ctaSuffix: "",
    reviewsSuffix: "reviews",
    priceTierLabel: (tier: number) => `Under $${tier}`,
    primeLabel: "Fast US Prime Delivery",
    livePriceHint: "Ships fast via Amazon · Live price & stock on retailer page",
    trustTitle: "Why people bookmark SmartUnder25",
    trustItems: [
      {
        title: "Strictly Under $25",
        desc: "Every pick is chosen to fit real birthday party, Secret Santa, and impulse-gift budgets without feeling cheap.",
      },
      {
        title: "Proven by Thousands of Buyers",
        desc: "No paid placements or filler listings — every product has 18,000 to 110,000+ real Amazon customer reviews.",
      },
      {
        title: "Ships Fast Across the US",
        desc: "All picks are widely stocked on Amazon US with Prime-eligible fast delivery straight to your door or recipient.",
      },
    ],
    newsletterBadge: "Free Friday Gift Radar",
    newsletterTitle: "Get 3 viral gifts & smart finds under $25 every Friday",
    newsletterDesc:
      "One 60-second weekly email with fresh birthday gift ideas, price drops, and zero fluff.",
    emailPlaceholder: "you@example.com",
    subscribeBtn: "Join Free",
    subscribingBtn: "Joining...",
    subscribeDoneTitle: "You're on the list!",
    subscribeDoneDesc: "Look out for this Friday's curated under-$25 picks.",
    disclosureTitle: "Affiliate Disclosure",
    disclosureBody:
      "SmartUnder25.com is reader-supported. As an Amazon Associate I earn from qualifying purchases. When you buy through links on our site, we may earn a small commission at no extra cost to you. Live prices, Prime shipping eligibility, and availability are subject to change on Amazon.com.",
  },
  hk: {
    brandSubtitle: "HK$200 以下聰明送禮與好物清單",
    shippingPill: "Amazon 精選好物",
    shareBtn: "分享清單",
    copiedBtn: "已複製連結！",
    heroBadge: "嚴選高好評熱賣爆款 · 專治選擇困難症",
    heroTitle: "唔使諗、唔超支，",
    heroTitleAccent: "全場 HK$200 以下必買精選。",
    heroDesc:
      "唔使再喺網店睇幾百頁評價。直接按預算上限同送禮分類篩選，30 秒揀到高顏值、高回購嘅送禮同生活好物。",
    budgetLabel: "按預算篩選",
    budgets: [
      { id: "all" as BudgetTierId, label: "全部 HK$200 以下", maxPrice: 200 },
      { id: "tier1" as BudgetTierId, label: "HK$80 以下", maxPrice: 80 },
      { id: "tier2" as BudgetTierId, label: "HK$120 以下", maxPrice: 120 },
      { id: "tier3" as BudgetTierId, label: "HK$160 以下", maxPrice: 160 },
      { id: "tier4" as BudgetTierId, label: "HK$160 – $200", maxPrice: 200, minPrice: 161 },
    ],
    categories: [
      { id: "all" as CategoryId, label: "全部精選" },
      { id: "gifts" as CategoryId, label: "生日送禮神器" },
      { id: "toys" as CategoryId, label: "兒童玩具" },
      { id: "gadgets" as CategoryId, label: "生活 3C 小物" },
      { id: "party" as CategoryId, label: "派對與解酒" },
    ],
    sortLabel: "排序",
    sortOptions: [
      { id: "featured" as SortMode, label: "編輯精選排序" },
      { id: "price-asc" as SortMode, label: "預算由低至高" },
      { id: "rating-desc" as SortMode, label: "最高評分優先" },
    ],
    showingCount: (n: number) => `共顯示 ${n} 款嚴選好物`,
    resetFilters: "重設篩選條件",
    emptyState: "呢個預算同分類組合暫時未有商品，可以試下切換其他條件。",
    ctaPrefix: "前往",
    ctaSuffix: "查看即時價錢",
    reviewsSuffix: "好評",
    priceTierLabel: (tier: number) => `HK$${tier} 以下`,
    primeLabel: "Amazon 熱門暢銷款",
    livePriceHint: "點擊查看即時售價與送貨詳情",
    trustTitle: "點解大家會 Bookmark SmartUnder25",
    trustItems: [
      {
        title: "嚴格控制預算",
        desc: "每款精選都鎖定平價高質感區間，生日送禮、交換禮物輕鬆入手唔超支。",
      },
      {
        title: "數萬真實買家驗證",
        desc: "無業配充數，每件商品都擁有 1.8 萬至 11 萬以上真實買家好評。",
      },
      {
        title: "直連官方電商頁面",
        desc: "點擊即睇即時售價、庫存同送貨時間，買得安心又快捷。",
      },
    ],
    newsletterBadge: "每週免費好物雷達",
    newsletterTitle: "每星期五放工前，收 3 件 HK$200 以下必買神器",
    newsletterDesc:
      "幫你整理最實用嘅生日送禮清單、Amazon 好物同節日減價精選，絕無 Spam。",
    emailPlaceholder: "輸入你嘅 Email",
    subscribeBtn: "免費訂閱",
    subscribingBtn: "提交中...",
    subscribeDoneTitle: "訂閱成功！",
    subscribeDoneDesc: "下個星期五放工前會寄最新精選清單俾你。",
    disclosureTitle: "聯盟行銷透明聲明（Affiliate Disclosure）",
    disclosureBody:
      "SmartUnder25.com 為讀者支持嘅精選導購目錄。As an Amazon Associate I earn from qualifying purchases. 當你透過本站連結前往 Amazon 完成購買時，我們可能會獲得少量聯盟佣金，但絕不會增加你嘅任何購買成本。",
  },
} as const;
