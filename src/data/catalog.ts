export type Locale = "en" | "hk";
export type CategoryId = "all" | "gifts" | "toys" | "gadgets" | "party";
export type BudgetTierId = "all" | "tier1" | "tier2" | "tier3" | "tier4";
export type SortMode = "featured" | "price-asc" | "rating-desc";

export interface CatalogItem {
  id: string;
  category: Exclude<CategoryId, "all">;
  featuredRank: number;
  image: string;
  rating: number;
  reviewsCount: string;
  priceUsd: number;
  originalPriceUsd?: number;
  priceHkd: number;
  originalPriceHkd?: number;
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
 * SmartUnder25.com 商品總表（中英雙語）
 * 想新增商品或換成你自己嘅聯盟連結？只要改呢個檔案嘅 `en.affiliateUrl`（Amazon Associates）
 * 同 `hk.affiliateUrl`（Pinkoi / 友和 YOHO / iHerb / Amazon 免運香港）就搞掂！
 */
export const CATALOG_ITEMS: CatalogItem[] = [
  // ========================
  // 1. 生日與送禮神器 (GIFTS)
  // ========================
  {
    id: "mini-pocket-printer",
    category: "gifts",
    featuredRank: 1,
    image: "/images/pocket-printer.svg",
    rating: 4.9,
    reviewsCount: "4,300+",
    priceUsd: 24,
    originalPriceUsd: 34,
    priceHkd: 188,
    originalPriceHkd: 258,
    en: {
      name: "Mini Bluetooth Thermal Pocket Printer",
      tagline: "Inkless photo, note & sticker printer from your phone",
      badge: "Viral Gift",
      bestFor: "Friends & Students",
      whyItWins:
        "Zero ink cartridges needed — prints study notes, polaroid-style memories, and to-do lists in 3 seconds.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/mini-pocket-printer",
    },
    hk: {
      name: "迷你藍牙無墨口袋打印機",
      tagline: "手機一撳即印相片、筆記同貼紙，免換墨水",
      badge: "爆紅送禮王",
      bestFor: "朋友／學生生日",
      whyItWins:
        "完全唔使買墨盒！熱感紙即連手機 3 秒印出復古黑白相、溫書筆記同手帳貼紙，送禮超有驚喜。",
      merchant: "友和 YOHO",
      affiliateUrl: "https://example.com/aff/hk/mini-pocket-printer",
    },
  },
  {
    id: "pastel-insulated-tumbler",
    category: "gifts",
    featuredRank: 2,
    image: "/images/pastel-tumbler.svg",
    rating: 4.9,
    reviewsCount: "6,800+",
    priceUsd: 22,
    originalPriceUsd: 29,
    priceHkd: 168,
    originalPriceHkd: 228,
    en: {
      name: "Pastel Vacuum Insulated Tumbler (30oz)",
      tagline: "Keeps iced drinks cold 24h · Fits car cup holders",
      badge: "Best Seller",
      bestFor: "Coworker / Bestie",
      whyItWins:
        "Looks twice the price with leak-resistant straw lid and sweat-free matte pastel finish anyone uses daily.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/pastel-tumbler",
    },
    hk: {
      name: "莫蘭迪色真空保冰隨行杯（附吸管）",
      tagline: "長效保冰 24 小時 · 防漏杯蓋返工必備",
      badge: "零伏送禮",
      bestFor: "同事／閨蜜送禮",
      whyItWins:
        "唔知對方鍾意咩買呢隻一定唔會錯！磨砂質感極靚、唔會倒汗水，每日返工沖凍啡必用。",
      merchant: "Pinkoi 香港",
      affiliateUrl: "https://example.com/aff/hk/pastel-tumbler",
    },
  },
  {
    id: "soy-candle-cloche-set",
    category: "gifts",
    featuredRank: 3,
    image: "/images/candle-gift-set.svg",
    rating: 4.8,
    reviewsCount: "2,150+",
    priceUsd: 18,
    originalPriceUsd: 25,
    priceHkd: 138,
    originalPriceHkd: 188,
    en: {
      name: "Botanical Soy Candle & Glass Match Cloche Set",
      tagline: "Cedar & fig scent · Ready-to-gift minimalist box",
      badge: "Under $20 Pick",
      bestFor: "Housewarming / Her",
      whyItWins:
        "Comes gift-ready with long aesthetic matches in a glass bottle — feels boutique without the $60 markup.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/soy-candle-set",
    },
    hk: {
      name: "天然雪松無花果香薰蠟燭＋火柴瓶禮盒",
      tagline: "質感禮盒裝免再包裝 · 送新居入伙一流",
      badge: "HK$150 有找",
      bestFor: "新居入伙／女生",
      whyItWins:
        "連復古玻璃火柴瓶一齊送，拆開似賣 HK$400 嘅精品香薰，係高顏值又唔超支嘅送禮首選。",
      merchant: "Pinkoi 香港",
      affiliateUrl: "https://example.com/aff/hk/soy-candle-set",
    },
  },
  {
    id: "sunset-ambience-lamp",
    category: "gifts",
    featuredRank: 4,
    image: "/images/sunset-lamp.svg",
    rating: 4.7,
    reviewsCount: "3,400+",
    priceUsd: 12,
    originalPriceUsd: 19,
    priceHkd: 95,
    originalPriceHkd: 148,
    en: {
      name: "Rechargeable Mini Sunset Projection Lamp",
      tagline: "16 warm glow modes · Pocket-sized bedroom upgrade",
      badge: "Under $15 Gem",
      bestFor: "Teens / Secret Santa",
      whyItWins:
        "Turns any plain wall into golden hour instantly — unbeatable visual impact for twelve bucks.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/sunset-lamp",
    },
    hk: {
      name: "充電式迷你日落氛圍投影燈",
      tagline: "16 色柔光切換 · 房內一秒變黃金日落",
      badge: "HK$100 有找",
      bestFor: "交換禮物／房間打卡",
      whyItWins:
        "唔使一百蚊就有超強視覺效果！無線充電想放床頭定書枱都得，交換禮物拆開即刻全場搶住試。",
      merchant: "Amazon（直寄香港）",
      affiliateUrl: "https://example.com/aff/hk/sunset-lamp",
    },
  },

  // ========================
  // 2. 兒童玩具禮物 (TOYS — 復刻 ToysUnder 核心分類)
  // ========================
  {
    id: "magnetic-tiles-starter",
    category: "toys",
    featuredRank: 5,
    image: "/images/magnetic-tiles.svg",
    rating: 4.9,
    reviewsCount: "9,500+",
    priceUsd: 23,
    originalPriceUsd: 32,
    priceHkd: 178,
    originalPriceHkd: 245,
    en: {
      name: "42-Piece Clear Magnetic Building Tiles Set",
      tagline: "Screen-free STEM creativity · Compatible with major brands",
      badge: "Parents' #1",
      bestFor: "Kids Age 3–8",
      whyItWins:
        "The single safest kids' birthday gift: parents love that it's screen-free, and kids play with it for years.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/magnetic-tiles",
    },
    hk: {
      name: "42 片透光磁力片積木入門盒",
      tagline: "無螢幕 STEM 益智玩具 · 兼容主流磁力片品牌",
      badge: "家長激推",
      bestFor: "3–8 歲小朋友生日",
      whyItWins:
        "去小朋友生日會最穩陣禮物！無電子螢幕家長最放心，城堡、車仔任砌，由 3 歲玩到小學都唔悶。",
      merchant: "Amazon（直寄香港）",
      affiliateUrl: "https://example.com/aff/hk/magnetic-tiles",
    },
  },
  {
    id: "kids-instant-camera",
    category: "toys",
    featuredRank: 6,
    image: "/images/kids-camera.svg",
    rating: 4.8,
    reviewsCount: "5,200+",
    priceUsd: 24,
    originalPriceUsd: 36,
    priceHkd: 188,
    originalPriceHkd: 268,
    en: {
      name: "Kids Instant Print Digital Camera (3 Rolls)",
      tagline: "Prints real black-and-white photos kids can color in",
      badge: "Birthday Hit",
      bestFor: "Kids Age 4–10",
      whyItWins:
        "Prints pennies-per-shot thermal photos right out of the camera so kids snap and doodle all afternoon.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/kids-instant-camera",
    },
    hk: {
      name: "兒童即影即印數碼相機（連 3 卷相紙）",
      tagline: "影完即印黑白相，小朋友仲可以拎畫筆填色",
      badge: "生日必搶",
      bestFor: "4–10 歲小朋友",
      whyItWins:
        "每張相紙成本唔使一毫子！小朋友影完即刻出相仲可以當填色紙畫，比傳統即影即有平一大截。",
      merchant: "友和 YOHO",
      affiliateUrl: "https://example.com/aff/hk/kids-instant-camera",
    },
  },
  {
    id: "stomp-rocket-set",
    category: "toys",
    featuredRank: 7,
    image: "/images/stomp-rocket.svg",
    rating: 4.8,
    reviewsCount: "7,100+",
    priceUsd: 15,
    originalPriceUsd: 20,
    priceHkd: 118,
    originalPriceHkd: 158,
    en: {
      name: "Stomp Air Rocket Launcher (6 Foam Rockets)",
      tagline: "100% kid-powered · Soars up to 100 ft outdoors",
      badge: "Outdoor Fun",
      bestFor: "Kids Age 3–9",
      whyItWins:
        "No batteries, instant park energy burner — kids stomp the air pad and launch soft foam rockets into the sky.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/stomp-rocket",
    },
    hk: {
      name: "腳踏氣壓火箭發射組（附 6 支海綿火箭）",
      tagline: "免電池純氣壓發射 · 公園放電神器",
      badge: "放電首選",
      bestFor: "3–9 歲戶外放電",
      whyItWins:
        "唔使入電芯、一踩即飛上幾層樓高！海綿頭安全唔怕撞親，週末去草地野餐成班細路搶住玩。",
      merchant: "Amazon（直寄香港）",
      affiliateUrl: "https://example.com/aff/hk/stomp-rocket",
    },
  },

  // ========================
  // 3. 生活／返工 3C 小物 (GADGETS)
  // ========================
  {
    id: "foldable-mag-charger",
    category: "gadgets",
    featuredRank: 8,
    image: "/images/mag-charger.svg",
    rating: 4.8,
    reviewsCount: "3,900+",
    priceUsd: 21,
    originalPriceUsd: 32,
    priceHkd: 165,
    originalPriceHkd: 238,
    en: {
      name: "3-in-1 Foldable Magnetic Travel Charger",
      tagline: "Charges phone, watch & earbuds · Folds flat for pockets",
      badge: "Travel Must",
      bestFor: "Tech Lovers / WFH",
      whyItWins:
        "Replaces three tangled charging cables on your nightstand or flight with one sleek matte silicone pad.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/foldable-mag-charger",
    },
    hk: {
      name: "三合一摺疊磁吸無線充電座",
      tagline: "同時充手機、手錶、耳機 · 摺埋細過銀包",
      badge: "旅行神器",
      bestFor: "返工／去日本必備",
      whyItWins:
        "一條線搞掂晒 iPhone、Apple Watch 同 AirPods！去旅行或放喺公司枱面即刻少咗三條雜亂充電線。",
      merchant: "友和 YOHO",
      affiliateUrl: "https://example.com/aff/hk/foldable-mag-charger",
    },
  },
  {
    id: "desk-mug-warmer",
    category: "gadgets",
    featuredRank: 9,
    image: "/images/mug-warmer.svg",
    rating: 4.8,
    reviewsCount: "4,600+",
    priceUsd: 17,
    originalPriceUsd: 24,
    priceHkd: 135,
    originalPriceHkd: 185,
    en: {
      name: "Smart Constant-Temp Coffee Mug Warmer",
      tagline: "3 heat settings + auto shut-off for busy desks",
      badge: "Cozy Desk",
      bestFor: "Office / Coffee Fans",
      whyItWins:
        "Never drink lukewarm coffee after a long Zoom call again — slim, quiet, and looks sharp on any desk.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/desk-mug-warmer",
    },
    hk: {
      name: "三段恆溫智能暖杯墊（自動斷電）",
      tagline: "55°C 恆溫保熱 · 冷氣房返工救星",
      badge: "枱面幸福感",
      bestFor: "上班族／咖啡控",
      whyItWins:
        "開完一個鐘會杯咖啡仲係暖笠笠！4 小時自動斷電夠安全，冷氣房返工自用定送同事都超實用。",
      merchant: "友和 YOHO",
      affiliateUrl: "https://example.com/aff/hk/desk-mug-warmer",
    },
  },
  {
    id: "tech-cleaning-kit",
    category: "gadgets",
    featuredRank: 10,
    image: "/images/tech-cleaner.svg",
    rating: 4.7,
    reviewsCount: "8,200+",
    priceUsd: 9,
    originalPriceUsd: 14,
    priceHkd: 68,
    originalPriceHkd: 108,
    en: {
      name: "7-in-1 Precision Keyboard & AirPods Cleaner",
      tagline: "Hidden brush, screen spray, keycap puller & earbud nib",
      badge: "Under $10 Steal",
      bestFor: "Anyone with a Phone",
      whyItWins:
        "A pocket-sized gadget that makes crusty keyboards, phone screens, and AirPods look brand-new in 60 seconds.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/tech-cleaning-kit",
    },
    hk: {
      name: "7 合 1 鍵盤、螢幕與 AirPods 精密清潔盒",
      tagline: "內藏伸縮掃、螢幕噴霧、拔鍵器與耳機清潔筆",
      badge: "HK$70 有找",
      bestFor: "湊免運／實用小物",
      whyItWins:
        "幾十蚊一個小方盒，清走電腦鍵盤塵埃、手機指紋同耳機窿污垢超療癒，極易順手落單！",
      merchant: "Amazon（直寄香港）",
      affiliateUrl: "https://example.com/aff/hk/tech-cleaning-kit",
    },
  },

  // ========================
  // 4. 派對與解酒好物 (PARTY)
  // ========================
  {
    id: "tipsy-deck-cards",
    category: "party",
    featuredRank: 11,
    image: "/images/party-cards.jpg",
    rating: 4.8,
    reviewsCount: "1,920+",
    priceUsd: 14,
    originalPriceUsd: 19,
    priceHkd: 108,
    originalPriceHkd: 148,
    en: {
      name: "Waterproof Party Icebreaker Card Deck (150 Cards)",
      tagline: "Spill-proof PVC cards in a sleek pocket metal tin",
      badge: "Party Starter",
      bestFor: "Game Night / Parties",
      whyItWins:
        "Kills awkward small talk in 3 minutes flat and wipes clean even when someone spills a drink.",
      merchant: "Amazon",
      affiliateUrl: "https://example.com/aff/us/party-cards",
    },
    hk: {
      name: "Tipsy Deck 防水微醺派對破冰卡牌（150張）",
      tagline: "PVC 防水卡面配口袋鐵盒 · 3 分鐘消除冷場",
      badge: "派對破冰王",
      bestFor: "Party Room／屋企開局",
      whyItWins:
        "新舊朋友混場最啱玩！卡面防水唔怕整濕，分微醺暖身同高潮兩段難度，去邊個局都炒熱全場。",
      merchant: "Pinkoi 香港",
      affiliateUrl: "https://example.com/aff/hk/party-cards",
    },
  },
  {
    id: "electrolyte-recovery-pack",
    category: "party",
    featuredRank: 12,
    image: "/images/electrolyte-pack.jpg",
    rating: 4.8,
    reviewsCount: "3,860+",
    priceUsd: 16,
    originalPriceUsd: 21,
    priceHkd: 128,
    originalPriceHkd: 165,
    en: {
      name: "Rapid Hydration Electrolyte Recovery Sticks (14-Pack)",
      tagline: "Crisp lemon-sea-salt formula for morning-after recovery",
      badge: "Morning Saver",
      bestFor: "After-Party / Travel",
      whyItWins:
        "Rehydrates 3x faster than plain water — mix one before bed after drinks and wake up feeling human.",
      merchant: "iHerb / Amazon",
      affiliateUrl: "https://example.com/aff/us/electrolyte-pack",
    },
    hk: {
      name: "速溶檸檬海鹽電解質補水粉（14 包裝）",
      tagline: "黃金滲透壓補水 · 飲酒後臨瞓沖一杯防宿醉",
      badge: "iHerb 回購王",
      bestFor: "Happy Hour／隔朝急救",
      whyItWins:
        "宿醉頭痛 80% 源自脫水！每包計返唔使 HK$10，返屋企飲完先瞓，第二朝起身照常清醒返工。",
      merchant: "iHerb 香港",
      affiliateUrl: "https://example.com/aff/hk/electrolyte-pack",
    },
  },
];

export const UI_COPY = {
  en: {
    brandSubtitle: "Curated finds strictly under $25",
    shareBtn: "Share List",
    copiedBtn: "Link Copied!",
    heroBadge: "Hand-picked · Zero junk · All 4.7★+ rated",
    heroTitle: "Great gifts & smart finds,",
    heroTitleAccent: "strictly under $25.",
    heroDesc:
      "Stop scrolling through thousands of mediocre listings. Filter by budget or category and grab a crowd-pleasing winner in 30 seconds.",
    budgetLabel: "Budget Ceiling",
    budgets: [
      { id: "all" as BudgetTierId, label: "All Under $25", maxPrice: 25 },
      { id: "tier1" as BudgetTierId, label: "Under $10", maxPrice: 10 },
      { id: "tier2" as BudgetTierId, label: "Under $15", maxPrice: 15 },
      { id: "tier3" as BudgetTierId, label: "Under $20", maxPrice: 20 },
      { id: "tier4" as BudgetTierId, label: "$20 – $25", maxPrice: 25, minPrice: 20 },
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
      { id: "price-asc" as SortMode, label: "Price: Low to High" },
      { id: "rating-desc" as SortMode, label: "Highest Rated" },
    ],
    showingCount: (n: number) => `Showing ${n} curated ${n === 1 ? "pick" : "picks"}`,
    resetFilters: "Reset filters",
    emptyState: "No picks match this exact filter combo yet.",
    ctaPrefix: "Check Price on",
    ctaSuffix: "",
    reviewsSuffix: "reviews",
    newsletterBadge: "Free Weekly Radar",
    newsletterTitle: "Get 3 viral gifts & smart finds under $25 every Friday",
    newsletterDesc:
      "One 60-second email a week with fresh birthday gift ideas, price drops, and zero spam.",
    emailPlaceholder: "you@example.com",
    subscribeBtn: "Join Free",
    subscribingBtn: "Joining...",
    subscribeDoneTitle: "You're on the list!",
    subscribeDoneDesc: "Look out for this Friday's curated under-$25 picks.",
    disclosureTitle: "Affiliate Disclosure",
    disclosureBody:
      "SmartUnder25.com is reader-supported. As an Amazon Associate I earn from qualifying purchases. When you buy through links on our site, we may earn a small affiliate commission at no extra cost to you. Prices and availability are accurate at the time of curation and subject to change.",
  },
  hk: {
    brandSubtitle: "HK$200 以下聰明送禮與好物清單",
    shareBtn: "分享清單",
    copiedBtn: "已複製連結！",
    heroBadge: "精選 4.7★+ 高好評 · 專治選擇困難症",
    heroTitle: "唔使諗、唔超支，",
    heroTitleAccent: "全場 HK$200 以下必買精選。",
    heroDesc:
      "唔使再喺網店睇幾百頁評價。直接按預算上限同送禮分類篩選，30 秒揀到高顏值、高回購、零伏位嘅送禮同生活好物。",
    budgetLabel: "按預算篩選",
    budgets: [
      { id: "all" as BudgetTierId, label: "全部 HK$200 以下", maxPrice: 200 },
      { id: "tier1" as BudgetTierId, label: "HK$80 以下", maxPrice: 80 },
      { id: "tier2" as BudgetTierId, label: "HK$120 以下", maxPrice: 120 },
      { id: "tier3" as BudgetTierId, label: "HK$160 以下", maxPrice: 160 },
      { id: "tier4" as BudgetTierId, label: "HK$160 – $200", maxPrice: 200, minPrice: 160 },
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
      { id: "price-asc" as SortMode, label: "價錢由低至高" },
      { id: "rating-desc" as SortMode, label: "最高評分優先" },
    ],
    showingCount: (n: number) => `共顯示 ${n} 款嚴選好物`,
    resetFilters: "重設篩選條件",
    emptyState: "呢個預算同分類組合暫時未有商品，可以試下切換其他條件。",
    ctaPrefix: "前往",
    ctaSuffix: "查看最新價錢",
    reviewsSuffix: "好評",
    newsletterBadge: "每週免費好物雷達",
    newsletterTitle: "每星期五放工前，收 3 件 HK$200 以下必買神器",
    newsletterDesc:
      "幫你整理香港人最實用嘅生日送禮清單、iHerb 減價好物、友和 YOHO 同 Amazon 免運精選，絕無 Spam。",
    emailPlaceholder: "輸入你嘅 Email",
    subscribeBtn: "免費訂閱",
    subscribingBtn: "提交中...",
    subscribeDoneTitle: "訂閱成功！",
    subscribeDoneDesc: "下個星期五放工前會寄最新精選清單俾你。",
    disclosureTitle: "聯盟行銷透明聲明（Affiliate Disclosure）",
    disclosureBody:
      "SmartUnder25.com 為讀者支持嘅精選導購目錄，部分商品連結為聯盟行銷分潤連結（涵蓋 Amazon Associates、iHerb Rewards 及 Affiliates.One 合作商家如友和 YOHO、Pinkoi）。當你透過本站連結完成購買時，我們可能會獲得少量佣金，但絕不會增加你嘅購買成本。商品即時價格（HK$）及運費條款以合作商戶頁面為準。",
  },
} as const;
