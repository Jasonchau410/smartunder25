import { EXTRA_PRODUCTS } from "./extraProducts";
import { WFH_FIDGET_PRODUCTS } from "./wfhFidgetProducts";

export type CategoryId =
  | "all"
  | "toys"
  | "games"
  | "books"
  | "fidget"
  | "gifts"
  | "gadgets";
export type BudgetFilterId =
  | "under25"
  | "under10"
  | "under50"
  | "upgrades"
  | "all";
export type SortMode =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "reviews-desc"
  | "rating-desc";

export const AMAZON_ASSOCIATE_TAG = "smartunder25-20";
export const PRICE_UPDATED_LABEL = "Dec 10, 2026";
export const LAST_UPDATED_ISO = "2026-12-10";

export function buildAmazonUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_ASSOCIATE_TAG}`;
}

export function buildAmazonCartUrl(asins: string[]): string {
  const unique = Array.from(new Set(asins)).slice(0, 10);
  const params = new URLSearchParams({ AssociateTag: AMAZON_ASSOCIATE_TAG });
  unique.forEach((asin, idx) => {
    params.set(`ASIN.${idx + 1}`, asin);
    params.set(`Quantity.${idx + 1}`, "1");
  });
  return `https://www.amazon.com/gp/aws/cart/add.html?${params.toString()}`;
}

export interface ProductItem {
  id: string;
  asin: string;
  category: Exclude<CategoryId, "all">;
  subLabel: string;
  title: string;
  audienceTag: string;
  priceUsd: number;
  rating: number;
  reviewsNum: number;
  reviewsDisplay: string;
  imageUrl: string;
  blurb: string;
  featuredRank: number;
}

/**
 * 150 verified real Amazon US products ($5.50 – $139.95) across 5 categories:
 * Kids Toys (30), Party & Board Games (30), Books (30), Birthday & Gifts (30), Desk & Gadgets (30).
 */
const BASE_PRODUCTS: ProductItem[] = [
  // =====================================
  // KIDS TOYS (15 items · $6.98 – $139.95)
  // =====================================
  {
    id: "bunmo-pop-tubes",
    asin: "B07MBW6JNL",
    category: "toys",
    subLabel: "Sensory Toy",
    title: "BUNMO Pop Tubes Sensory Toys (4-Pack Large)",
    audienceTag: "Ages 3–8",
    priceUsd: 6.98,
    rating: 4.7,
    reviewsNum: 43749,
    reviewsDisplay: "43.7K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61vH4zx4P9L._AC_SL600_.jpg",
    blurb: "Stretch, pop, connect, and twist — hugely popular screen-free sensory toy for car rides and birthdays.",
    featuredRank: 4,
  },
  {
    id: "playdoh-smoothies-blender",
    asin: "B0C3528VHM",
    category: "toys",
    subLabel: "Pretend Play",
    title: "Play-Doh Swirlin' Smoothies Toy Blender Playset",
    audienceTag: "Ages 3–6",
    priceUsd: 7.99,
    rating: 4.6,
    reviewsNum: 5314,
    reviewsDisplay: "5.3K",
    imageUrl:
      "https://m.media-amazon.com/images/I/712ZSe3sBsL._AC_SL600_.jpg",
    blurb: "Mold pretend fruit and swirl colorful Play-Doh smoothies — zero batteries and huge toddler appeal.",
    featuredRank: 24,
  },
  {
    id: "squirrel-finger-puppets",
    asin: "B08SBN1YJD",
    category: "toys",
    subLabel: "Storytelling",
    title: "Squirrel Finger Puppets Set for Kids",
    audienceTag: "Ages 2–6",
    priceUsd: 8.99,
    rating: 4.6,
    reviewsNum: 2836,
    reviewsDisplay: "2.8K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81KDPZ3GLxL._AC_SL600_.jpg",
    blurb: "Pocket-sized imaginative puppet set that sparks instant giggles at bedtime or preschool parties.",
    featuredRank: 45,
  },
  {
    id: "soyee-magnetic-cubes",
    asin: "B0CLTV2K7T",
    category: "toys",
    subLabel: "Building",
    title: "Soyee Magnetic Building Blocks Mine World Set",
    audienceTag: "Ages 3–8",
    priceUsd: 8.99,
    rating: 4.7,
    reviewsNum: 1755,
    reviewsDisplay: "1.8K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81TR-ajgFKL._AC_SL600_.jpg",
    blurb: "Pixel-style 1-inch magnetic cubes kids snap into miniature worlds without any screen time.",
    featuredRank: 28,
  },
  {
    id: "magnetic-tiles-starter",
    asin: "B0BKL6SW3B",
    category: "toys",
    subLabel: "STEM Toy",
    title: "Magnetic Building Tiles Construction Starter Set",
    audienceTag: "Ages 3–8",
    priceUsd: 9.99,
    rating: 4.8,
    reviewsNum: 1068,
    reviewsDisplay: "1.1K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81Ty8VsTSuL._AC_SL600_.jpg",
    blurb: "Budget-friendly translucent magnetic tiles that introduce 3D STEM building for under ten bucks.",
    featuredRank: 32,
  },
  {
    id: "upgraded-magnetic-bricks",
    asin: "B08R3TW6PD",
    category: "toys",
    subLabel: "STEM Building",
    title: "Upgraded Magnetic Building Blocks STEM Bricks",
    audienceTag: "Ages 4–9",
    priceUsd: 14.24,
    rating: 4.6,
    reviewsNum: 11149,
    reviewsDisplay: "11.1K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81ntQ2B0pxL._AC_SL600_.jpg",
    blurb: "Over 11,000 parent reviews — strong magnets and smooth edges keep young builders busy for hours.",
    featuredRank: 15,
  },
  {
    id: "natgeo-dino-terrarium",
    asin: "B0C9SK7ZBM",
    category: "toys",
    subLabel: "Science Kit",
    title: "National Geographic Glowing Dinosaur Terrarium Kit",
    audienceTag: "Ages 6–12",
    priceUsd: 16.99,
    rating: 4.7,
    reviewsNum: 815,
    reviewsDisplay: "815",
    imageUrl:
      "https://m.media-amazon.com/images/I/91KVeBCJP7L._AC_SL600_.jpg",
    blurb: "Grow real plants inside a glowing mini dinosaur habitat — part science experiment, part nightlight.",
    featuredRank: 20,
  },
  {
    id: "star-wars-boba-fett",
    asin: "B09H1TSKJN",
    category: "toys",
    subLabel: "Action Figure",
    title: "Star Wars Mission Fleet Boba Fett Starship & Figure",
    audienceTag: "Ages 4–10",
    priceUsd: 19.95,
    rating: 4.8,
    reviewsNum: 634,
    reviewsDisplay: "634",
    imageUrl:
      "https://m.media-amazon.com/images/I/61PA7yaLbZL._AC_SL600_.jpg",
    blurb: "Kid-sized Boba Fett starship with projectile launcher and poseable figure — guaranteed Star Wars hit.",
    featuredRank: 46,
  },
  {
    id: "glow-castle-sand-bin",
    asin: "B0D92HW77V",
    category: "toys",
    subLabel: "Sensory Bin",
    title: "Klever Kit Glow-in-the-Dark Castle Sensory Sand Bin",
    audienceTag: "Ages 3–8",
    priceUsd: 23.99,
    rating: 4.7,
    reviewsNum: 1068,
    reviewsDisplay: "1.1K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81C-K4VB-cL._AC_SL600_.jpg",
    blurb: "Self-contained play bin with moldable sand and glowing castle pieces for mess-controlled indoor play.",
    featuredRank: 48,
  },
  {
    id: "magic-gel-water-pets",
    asin: "B0DDLZV8YM",
    category: "toys",
    subLabel: "Craft Kit",
    title: "Magic Gel Water Pets Squishy Maker Craft Kit",
    audienceTag: "Ages 5–10",
    priceUsd: 24.98,
    rating: 4.7,
    reviewsNum: 3292,
    reviewsDisplay: "3.3K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71pPWtK7cCL._AC_SL600_.jpg",
    blurb: "Kids squeeze colored gel into molds and watch squishy 3D water elves form in minutes — huge party hit.",
    featuredRank: 29,
  },
  {
    id: "lego-city-fire-boat",
    asin: "B0BBWK83F2",
    category: "toys",
    subLabel: "LEGO Set",
    title: "LEGO City Fire Rescue Boat Building Set (60373)",
    audienceTag: "Ages 5+",
    priceUsd: 28.95,
    rating: 4.8,
    reviewsNum: 1610,
    reviewsDisplay: "1.6K",
    imageUrl:
      "https://m.media-amazon.com/images/I/91mzzPouV6L._AC_SL600_.jpg",
    blurb: "Floating LEGO fireboat with water-element cannon, speedboat, and 3 minifigures for imaginative play.",
    featuredRank: 11,
  },
  {
    id: "snap-circuits-jr",
    asin: "B00008BFZH",
    category: "toys",
    subLabel: "Electronics STEM",
    title: "Snap Circuits Jr. SC-100 Electronics Kit (100+ Projects)",
    audienceTag: "Ages 8+",
    priceUsd: 32.99,
    rating: 4.8,
    reviewsNum: 29181,
    reviewsDisplay: "29.2K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71wjLjOAVBL._AC_SL600_.jpg",
    blurb: "Nearly 30,000 glowing reviews — kids snap together real working sirens, fans, and light circuits safely.",
    featuredRank: 5,
  },
  {
    id: "apitor-coding-robot",
    asin: "B083B82JZ7",
    category: "toys",
    subLabel: "Coding Robot",
    title: "Apitor STEM 6-in-1 Programmable Coding Robot Kit (480 Pcs)",
    audienceTag: "Ages 7–12",
    priceUsd: 59.99,
    rating: 4.7,
    reviewsNum: 328,
    reviewsDisplay: "328",
    imageUrl:
      "https://m.media-amazon.com/images/I/71QZ6rXB4LL._AC_SL600_.jpg",
    blurb: "Build 6 motorized robot models and control them with beginner-friendly block coding via app.",
    featuredRank: 34,
  },
  {
    id: "lego-fortnite-battle-bus",
    asin: "B0DF81PBXK",
    category: "toys",
    subLabel: "LEGO Collectible",
    title: "LEGO Fortnite Battle Bus Building Set (77073)",
    audienceTag: "Ages 10+",
    priceUsd: 99.84,
    rating: 4.8,
    reviewsNum: 2137,
    reviewsDisplay: "2.1K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81HnyxCjtxL._AC_SL600_.jpg",
    blurb: "Show-stopping centerpiece build packed with 9 Fortnite minifigures, Slurp Juice, and removable roof.",
    featuredRank: 13,
  },
  {
    id: "lego-star-wars-c3po",
    asin: "B0CV236PM6",
    category: "toys",
    subLabel: "LEGO Collector",
    title: "LEGO Star Wars C-3PO Collectible Figure Set (75398)",
    audienceTag: "Teens & Adults",
    priceUsd: 139.95,
    rating: 4.9,
    reviewsNum: 1266,
    reviewsDisplay: "1.3K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81SN6Zq2BnL._AC_SL600_.jpg",
    blurb: "4.9★ display masterpiece with posable arms, golden brick details, and collector plaque.",
    featuredRank: 16,
  },

  // =====================================
  // PARTY & BOARD GAMES (14 items · $5.50 – $59.99)
  // =====================================
  {
    id: "spot-it-classic",
    asin: "B0D51F42SW",
    category: "games",
    subLabel: "Family Game",
    title: "Asmodee Spot It! Classic Card Game",
    audienceTag: "Ages 6+ / All",
    priceUsd: 5.5,
    rating: 4.8,
    reviewsNum: 1877,
    reviewsDisplay: "1.9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71Pb5-Ug8uL._AC_SL600_.jpg",
    blurb: "Spot the single matching symbol faster than everyone else — 5 mini-games in one travel-ready deck.",
    featuredRank: 25,
  },
  {
    id: "flip-7-card-game",
    asin: "B0DWGVM7RY",
    category: "games",
    subLabel: "Viral Card Game",
    title: "USAOPOLY Flip 7 Push-Your-Luck Card Game",
    audienceTag: "Ages 8+ / Groups",
    priceUsd: 7.97,
    rating: 4.9,
    reviewsNum: 6841,
    reviewsDisplay: "6.8K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81TDmzGR+NL._AC_SL600_.jpg",
    blurb: "Addictive 4.9★ push-your-luck card game — teaches in 60 seconds and works with any group size.",
    featuredRank: 2,
  },
  {
    id: "monopoly-deal",
    asin: "B00NQQTZCO",
    category: "games",
    subLabel: "Classic Card",
    title: "Monopoly Deal Fast-Playing Card Game",
    audienceTag: "Ages 8+ / 15 min",
    priceUsd: 7.99,
    rating: 4.8,
    reviewsNum: 36743,
    reviewsDisplay: "36.7K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81SQgE435+L._AC_SL600_.jpg",
    blurb: "All the sneaky thrills of Monopoly packed into a 15-minute card game nobody ever refuses to play.",
    featuredRank: 6,
  },
  {
    id: "scrabble-slam",
    asin: "B08F939PT9",
    category: "games",
    subLabel: "Word Game",
    title: "Winning Moves Scrabble Slam Card Game",
    audienceTag: "Ages 8+ / Travel",
    priceUsd: 8.07,
    rating: 4.6,
    reviewsNum: 1210,
    reviewsDisplay: "1.2K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71Yn1FnHnBL._AC_SL600_.jpg",
    blurb: "Fast-paced 4-letter word race where every card changes the word on the table in real time.",
    featuredRank: 50,
  },
  {
    id: "taco-cat-goat-cheese-pizza",
    asin: "B077Z1R28P",
    category: "games",
    subLabel: "Party Hit",
    title: "Taco Cat Goat Cheese Pizza Card Game",
    audienceTag: "Ages 8+ / Parties",
    priceUsd: 9.95,
    rating: 4.8,
    reviewsNum: 55168,
    reviewsDisplay: "55.2K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61L3JcwfsDL._AC_SL600_.jpg",
    blurb: "55,000+ rave reviews: takes 1 minute to teach and turns any quiet room into nonstop belly laughs.",
    featuredRank: 1,
  },
  {
    id: "sriracha-the-game",
    asin: "B08X69F5H5",
    category: "games",
    subLabel: "Party Game",
    title: "Sriracha: The Game Spicy Slap Card Game",
    audienceTag: "Teens & Adults",
    priceUsd: 9.99,
    rating: 4.6,
    reviewsNum: 2937,
    reviewsDisplay: "2.9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81hsQ2HK0mL._AC_SL600_.jpg",
    blurb: "Comes in a bright Sriracha-bottle pouch — fast reaction slap game that looks hilarious on gift tables.",
    featuredRank: 51,
  },
  {
    id: "uno-no-mercy-tin",
    asin: "B0CBT2N7N1",
    category: "games",
    subLabel: "Family Card",
    title: "UNO Show 'Em No Mercy Card Game in Storage Tin",
    audienceTag: "Ages 7+ / Groups",
    priceUsd: 14.28,
    rating: 4.8,
    reviewsNum: 9193,
    reviewsDisplay: "9.2K",
    imageUrl:
      "https://m.media-amazon.com/images/I/812kGA-waGL._AC_SL600_.jpg",
    blurb: "The ruthless edition with Draw 10 cards and stacking rules — comes in a sturdy metal collector tin.",
    featuredRank: 14,
  },
  {
    id: "mount-cleverest-trivia",
    asin: "B0B6B25BKW",
    category: "games",
    subLabel: "Trivia Game",
    title: "Mount Cleverest True or False Trivia Card Game",
    audienceTag: "Family / Adults",
    priceUsd: 16.99,
    rating: 4.8,
    reviewsNum: 2297,
    reviewsDisplay: "2.3K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61cB6Y33kDL._AC_SL600_.jpg",
    blurb: "Surprising true-or-false trivia everyone can guess even without memorizing obscure facts.",
    featuredRank: 42,
  },
  {
    id: "whos-most-likely-to",
    asin: "B086TYV3VD",
    category: "games",
    subLabel: "Icebreaker",
    title: "Who's Most Likely To... Kinda Clean Edition",
    audienceTag: "Teens / Game Night",
    priceUsd: 17.99,
    rating: 4.5,
    reviewsNum: 3960,
    reviewsDisplay: "4K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61eVZ9uoj-L._AC_SL600_.jpg",
    blurb: "Family-friendly voting party game that sparks hilarious stories across mixed friend groups.",
    featuredRank: 47,
  },
  {
    id: "moose-master-party",
    asin: "B07XGNSH8Y",
    category: "games",
    subLabel: "Party Hit",
    title: "Moose Master Silly Rules Party Card Game",
    audienceTag: "Ages 8+ / Parties",
    priceUsd: 21.99,
    rating: 4.6,
    reviewsNum: 5400,
    reviewsDisplay: "5.4K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71nJWOUlnoL._AC_SL600_.jpg",
    blurb: "Chaotic rule-stacking party game where forgetting one silly rule costs you the round.",
    featuredRank: 37,
  },
  {
    id: "azul-board-game",
    asin: "B077MZ2MPW",
    category: "games",
    subLabel: "Strategy Board",
    title: "Azul Mosaic Tile-Placement Strategy Board Game",
    audienceTag: "Ages 8+ / 2–4 Players",
    priceUsd: 31.99,
    rating: 4.8,
    reviewsNum: 16793,
    reviewsDisplay: "16.8K",
    imageUrl:
      "https://m.media-amazon.com/images/I/717gHLGDGzL._AC_SL600_.jpg",
    blurb: "Award-winning tactile tile-drafting board game — gorgeous components, easy to teach, endlessly replayable.",
    featuredRank: 8,
  },
  {
    id: "ticket-to-ride",
    asin: "B0F8PKN4B7",
    category: "games",
    subLabel: "Classic Board",
    title: "Asmodee Ticket to Ride Board Game (2025 Edition)",
    audienceTag: "Ages 8+ / Family",
    priceUsd: 38.99,
    rating: 4.8,
    reviewsNum: 912,
    reviewsDisplay: "912",
    imageUrl:
      "https://m.media-amazon.com/images/I/81be7iLdHiL._AC_SL600_.jpg",
    blurb: "The modern gateway board game every household loves — collect train cards and race across the map.",
    featuredRank: 21,
  },
  {
    id: "secret-hitler",
    asin: "B01JKD4HYC",
    category: "games",
    subLabel: "Social Deduction",
    title: "Secret Hitler Social Deduction Party Game",
    audienceTag: "Adults / 5–10 Players",
    priceUsd: 45.0,
    rating: 4.9,
    reviewsNum: 15280,
    reviewsDisplay: "15.3K",
    imageUrl:
      "https://m.media-amazon.com/images/I/51FQfTXB+HL._AC_SL600_.jpg",
    blurb: "4.9★ legend of adult game nights — wooden placards, hidden roles, and unforgettable bluffing drama.",
    featuredRank: 9,
  },
  {
    id: "7-wonders-board-game",
    asin: "B08F65MX4L",
    category: "games",
    subLabel: "Strategy Board",
    title: "7 Wonders Board Game (New Edition, Base Game)",
    audienceTag: "Ages 10+ / 3–7 Players",
    priceUsd: 59.99,
    rating: 4.8,
    reviewsNum: 3265,
    reviewsDisplay: "3.3K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81DF9OaRQiL._AC_SL600_.jpg",
    blurb: "Simultaneous card drafting lets up to 7 players build ancient civilizations in just 30 minutes.",
    featuredRank: 33,
  },

  // =====================================
  // BOOKS (10 items · $6.48 – $30.99)
  // =====================================
  {
    id: "tequila-mockingbird-book",
    asin: "076248263X",
    category: "books",
    subLabel: "Cocktail Book",
    title: "Tequila Mockingbird: Cocktails with a Literary Twist",
    audienceTag: "Book & Drink Lovers",
    priceUsd: 6.48,
    rating: 4.8,
    reviewsNum: 7314,
    reviewsDisplay: "7.3K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81bVk+YVhOL._AC_SL600_.jpg",
    blurb: "65 witty literary cocktail recipes with illustrations — one of the best under-$10 host gifts on Amazon.",
    featuredRank: 12,
  },
  {
    id: "ornithography-book",
    asin: "152488877X",
    category: "books",
    subLabel: "Illustrated Book",
    title: "Ornithography: An Illustrated Guide to Bird Lore & Symbolism",
    audienceTag: "Coffee Table / Nature",
    priceUsd: 9.09,
    rating: 4.8,
    reviewsNum: 893,
    reviewsDisplay: "893",
    imageUrl:
      "https://m.media-amazon.com/images/I/81zzjYEhbjL._AC_SL600_.jpg",
    blurb: "Lushly illustrated hardcover exploring bird folklore around the world — looks boutique on any shelf.",
    featuredRank: 44,
  },
  {
    id: "how-to-draw-everything",
    asin: "B0CNQ5X4Y1",
    category: "books",
    subLabel: "Kids Drawing",
    title: "How To Draw Everything: 300 Drawings of Cute Stuff & Animals",
    audienceTag: "Kids Ages 5–12",
    priceUsd: 10.9,
    rating: 4.7,
    reviewsNum: 9860,
    reviewsDisplay: "9.9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/613znXUaEWL._AC_SL600_.jpg",
    blurb: "Step-by-step screen-free drawing guide with 300 adorable animals, foods, and doodles kids actually finish.",
    featuredRank: 18,
  },
  {
    id: "people-of-walmart-coloring",
    asin: "1945056088",
    category: "books",
    subLabel: "Humor Gift Book",
    title: "People of Walmart Adult Coloring Book: Rolling Back Dignity",
    audienceTag: "White Elephant",
    priceUsd: 11.91,
    rating: 4.7,
    reviewsNum: 12713,
    reviewsDisplay: "12.7K",
    imageUrl:
      "https://m.media-amazon.com/images/I/819lHzOP-1L._AC_SL600_.jpg",
    blurb: "Over 12,000 hilarious reviews — a legendary laugh-out-loud White Elephant or Secret Santa pick.",
    featuredRank: 35,
  },
  {
    id: "snoop-dogg-cookbook",
    asin: "1452179611",
    category: "books",
    subLabel: "Cookbook",
    title: "From Crook to Cook: Platinum Recipes from Tha Boss Dogg's Kitchen",
    audienceTag: "Foodies / Adults",
    priceUsd: 14.4,
    rating: 4.8,
    reviewsNum: 40918,
    reviewsDisplay: "40.9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81oyKEjy-ML._AC_SL600_.jpg",
    blurb: "40,000+ five-star fans — legitimately delicious comfort-food recipes wrapped in Snoop's iconic humor.",
    featuredRank: 3,
  },
  {
    id: "natgeo-big-book-why",
    asin: "1426307934",
    category: "books",
    subLabel: "Kids Science Book",
    title: "National Geographic Little Kids First Big Book of Why",
    audienceTag: "Kids Ages 3–7",
    priceUsd: 15.27,
    rating: 4.8,
    reviewsNum: 20710,
    reviewsDisplay: "20.7K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71itaaDtCRL._AC_SL600_.jpg",
    blurb: "Bright hardcover answers to every 'Why?' question curious kids ask — over 20,000 parent reviews.",
    featuredRank: 7,
  },
  {
    id: "way-things-work-book",
    asin: "0544824385",
    category: "books",
    subLabel: "STEM Hardcover",
    title: "The Way Things Work: Newly Revised Edition",
    audienceTag: "Kids 8+ & Curious Minds",
    priceUsd: 16.85,
    rating: 4.8,
    reviewsNum: 2860,
    reviewsDisplay: "2.9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81gL4hdCOiL._AC_SL600_.jpg",
    blurb: "Beloved illustrated classic explaining everything from levers to smartphones with playful mammoths.",
    featuredRank: 27,
  },
  {
    id: "amelia-bedelia-box-set",
    asin: "0062334204",
    category: "books",
    subLabel: "Kids Box Set",
    title: "Amelia Bedelia Chapter Book 4-Book Box Set",
    audienceTag: "Early Readers 6–9",
    priceUsd: 18.27,
    rating: 4.8,
    reviewsNum: 9028,
    reviewsDisplay: "9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81Zs6JQzk1L._AC_SL600_.jpg",
    blurb: "Four laugh-out-loud chapter books in a giftable slipcase that turns reluctant readers into bookworms.",
    featuredRank: 30,
  },
  {
    id: "50-states-5000-ideas",
    asin: "1426216904",
    category: "books",
    subLabel: "Travel Guide",
    title: "National Geographic: 50 States, 5,000 Ideas",
    audienceTag: "Travelers / Couples",
    priceUsd: 25.95,
    rating: 4.6,
    reviewsNum: 19098,
    reviewsDisplay: "19.1K",
    imageUrl:
      "https://m.media-amazon.com/images/I/915CMFqDGdL._AC_SL600_.jpg",
    blurb: "Bucket-list road trips, hidden diners, and scenic wonders across every US state — 19,000+ reviews.",
    featuredRank: 19,
  },
  {
    id: "ultimate-random-fun-facts",
    asin: "1648451233",
    category: "books",
    subLabel: "Trivia Hardcover",
    title: "The Ultimate Book of Random Fun Facts (1,000+ Facts)",
    audienceTag: "Teens & Adults",
    priceUsd: 30.99,
    rating: 4.6,
    reviewsNum: 2559,
    reviewsDisplay: "2.6K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71tQRiI6MDL._AC_SL600_.jpg",
    blurb: "Packed with surprising history, science, and pop-culture trivia quizzes for coffee tables or road trips.",
    featuredRank: 41,
  },

  // =====================================
  // BIRTHDAY & GIFTS (12 items · $7.99 – $35.99)
  // =====================================
  {
    id: "car-fry-holder",
    asin: "B0BQTTQG81",
    category: "gifts",
    subLabel: "Funny Gift",
    title: "Car French Fry Holder Cup Stand",
    audienceTag: "White Elephant",
    priceUsd: 7.99,
    rating: 4.5,
    reviewsNum: 918,
    reviewsDisplay: "918",
    imageUrl:
      "https://m.media-amazon.com/images/I/61d6L9MOSHL._AC_SL600_.jpg",
    blurb: "Instant laugh at Secret Santa or road trips — fits standard cup holders and holds drive-thru fries upright.",
    featuredRank: 55,
  },
  {
    id: "last-nerve-candle",
    asin: "B09Z2HH4HF",
    category: "gifts",
    subLabel: "Candle Gift",
    title: "\"My Last Nerve\" Lavender Scented Candle",
    audienceTag: "Coworkers / Her",
    priceUsd: 8.99,
    rating: 4.7,
    reviewsNum: 4859,
    reviewsDisplay: "4.9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61X1oktFmFL._AC_SL600_.jpg",
    blurb: "Hilarious label meets a genuinely calming lavender soy candle — an easy office or friend favorite.",
    featuredRank: 23,
  },
  {
    id: "shower-steamers-6pk",
    asin: "B0BJYCRS51",
    category: "gifts",
    subLabel: "Self-Care",
    title: "BodyRestore Aromatherapy Shower Steamers (6-Pack)",
    audienceTag: "Spa Gift / Her",
    priceUsd: 9.99,
    rating: 4.5,
    reviewsNum: 5531,
    reviewsDisplay: "5.5K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71tsJE8r5BL._AC_SL600_.jpg",
    blurb: "Turns any weekday shower into a eucalyptus-and-lavender spa session — zero bathtub required.",
    featuredRank: 26,
  },
  {
    id: "telescoping-back-scratcher",
    asin: "B09232JHMY",
    category: "gifts",
    subLabel: "Everyday Gift",
    title: "Telescoping Back Scratcher with 5 Detachable Heads",
    audienceTag: "Dad / Stocking",
    priceUsd: 9.99,
    rating: 4.6,
    reviewsNum: 9811,
    reviewsDisplay: "9.8K",
    imageUrl:
      "https://m.media-amazon.com/images/I/81dPD2w4wSL._AC_SL600_.jpg",
    blurb: "Nearly 10,000 happy buyers — extends neatly for hard-to-reach spots and packs in a slick gift pouch.",
    featuredRank: 39,
  },
  {
    id: "novelty-crew-socks",
    asin: "B0DQJRSZL1",
    category: "gifts",
    subLabel: "Cozy Gift",
    title: "Novelty Crew Socks Gift Set for Men & Women",
    audienceTag: "Secret Santa",
    priceUsd: 11.99,
    rating: 4.7,
    reviewsNum: 2494,
    reviewsDisplay: "2.5K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71PXBU4OCEL._AC_SL600_.jpg",
    blurb: "Playful prints with soft everyday comfort — an effortless crowd-pleaser when you need a fun gift fast.",
    featuredRank: 54,
  },
  {
    id: "burrito-blanket",
    asin: "B082SHCSH6",
    category: "gifts",
    subLabel: "Viral Gift",
    title: "SeaRoomy Burrito Tortilla Throw Blanket (47-Inch)",
    audienceTag: "Teens / Friends",
    priceUsd: 13.98,
    rating: 4.5,
    reviewsNum: 9038,
    reviewsDisplay: "9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71Y-n6tMjgL._AC_SL600_.jpg",
    blurb: "Soft flannel tortilla throw that gets instant laughs at unboxing and actually gets used on movie nights.",
    featuredRank: 31,
  },
  {
    id: "candle-warmer-lamp",
    asin: "B0FRLWC6X9",
    category: "gifts",
    subLabel: "Home Decor",
    title: "Candle Warmer Lamp with Timer for Home Decor",
    audienceTag: "Housewarming",
    priceUsd: 16.19,
    rating: 4.7,
    reviewsNum: 2664,
    reviewsDisplay: "2.7K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71b0CiGx-wL._AC_SL600_.jpg",
    blurb: "Melts jar candles safely without an open flame and doubles as a warm ambient bedside lamp.",
    featuredRank: 17,
  },
  {
    id: "movie-night-popcorn-set",
    asin: "B07JN5467R",
    category: "gifts",
    subLabel: "Foodie Gift",
    title: "Urban Accents Movie Night Popcorn Gift Set (8-Piece)",
    audienceTag: "Families / Couples",
    priceUsd: 18.5,
    rating: 4.6,
    reviewsNum: 6789,
    reviewsDisplay: "6.8K",
    imageUrl:
      "https://m.media-amazon.com/images/I/818hCAEz0tL._AC_SL600_.jpg",
    blurb: "Three gourmet popcorn kernels plus five bold seasonings — ready-to-gift box for movie lovers.",
    featuredRank: 36,
  },
  {
    id: "burts-bees-tin-6pc",
    asin: "B00VK5SG46",
    category: "gifts",
    subLabel: "Skincare Set",
    title: "Burt's Bees Classic Gift Set, 6-Piece Tin",
    audienceTag: "Mom / Bestie",
    priceUsd: 21.75,
    rating: 4.7,
    reviewsNum: 19650,
    reviewsDisplay: "19.7K",
    imageUrl:
      "https://m.media-amazon.com/images/I/91dVhVxn+OL._AC_SL600_.jpg",
    blurb: "Six iconic natural beeswax skincare essentials neatly packed in a reusable keepsake tin.",
    featuredRank: 10,
  },
  {
    id: "sherpa-blanket-hoodie",
    asin: "B0BX92ZT75",
    category: "gifts",
    subLabel: "Cozy Hit",
    title: "Oversized Sherpa Wearable Blanket Hoodie (Grey)",
    audienceTag: "Anyone Cozy",
    priceUsd: 22.94,
    rating: 4.8,
    reviewsNum: 6598,
    reviewsDisplay: "6.6K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61BqtWA1DqL._AC_SL600_.jpg",
    blurb: "Ultra-plush oversized hoodie blanket with a giant front pocket — feels way pricier than its tag.",
    featuredRank: 22,
  },
  {
    id: "leaper-canvas-messenger",
    asin: "B09BR1581Z",
    category: "gifts",
    subLabel: "Everyday Bag",
    title: "Leaper Retro Canvas Messenger Crossbody Bag",
    audienceTag: "Students / Commuters",
    priceUsd: 34.99,
    rating: 4.6,
    reviewsNum: 15897,
    reviewsDisplay: "15.9K",
    imageUrl:
      "https://m.media-amazon.com/images/I/91M9E0tR9eL._AC_SL600_.jpg",
    blurb: "Nearly 16,000 reviews — vintage washed canvas with smart pockets that fits laptops, books, and daily gear.",
    featuredRank: 38,
  },
  {
    id: "heated-shoulder-pad",
    asin: "B0GZKJ9CJH",
    category: "gifts",
    subLabel: "Wellness Gift",
    title: "LisaCool Heated Neck, Shoulder & Back Heating Pad",
    audienceTag: "Parents / WFH",
    priceUsd: 35.99,
    rating: 4.5,
    reviewsNum: 625,
    reviewsDisplay: "625",
    imageUrl:
      "https://m.media-amazon.com/images/I/71+ZXrMQyFL._AC_SL600_.jpg",
    blurb: "Weighted plush wrap hugs shoulders and upper back with soothing heat after long desk days.",
    featuredRank: 52,
  },

  // =====================================
  // DESK & TECH GADGETS (15 items · $7.99 – $118.48)
  // =====================================
  {
    id: "excel-shortcuts-mousepad",
    asin: "B0F1LY8P8S",
    category: "gadgets",
    subLabel: "Office Hack",
    title: "Excel, Word & Windows Shortcuts Cheat Sheet Mouse Pad",
    audienceTag: "Coworkers / WFH",
    priceUsd: 7.99,
    rating: 4.7,
    reviewsNum: 1624,
    reviewsDisplay: "1.6K",
    imageUrl:
      "https://m.media-amazon.com/images/I/818li8gtmfL._AC_SL600_.jpg",
    blurb: "Clever desk upgrade that puts every Excel and Windows keyboard shortcut right beneath your wrist.",
    featuredRank: 43,
  },
  {
    id: "gaiatop-usb-desk-fan",
    asin: "B0BZCVD5G9",
    category: "gadgets",
    subLabel: "Desk Fan",
    title: "Gaiatop Quiet Portable USB Desk Fan",
    audienceTag: "Office / Dorm",
    priceUsd: 8.99,
    rating: 4.5,
    reviewsNum: 28535,
    reviewsDisplay: "28.5K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61O0JDXqtPL._AC_SL600_.jpg",
    blurb: "Whisper-quiet 3-speed breeze that plugs straight into your laptop or power bank — under $10 steal.",
    featuredRank: 40,
  },
  {
    id: "wooden-tree-coasters",
    asin: "B0F9W7WYKR",
    category: "gadgets",
    subLabel: "Desk Decor",
    title: "Wooden Tree-Shaped Folding Coaster Set",
    audienceTag: "Desk / Home",
    priceUsd: 9.99,
    rating: 4.5,
    reviewsNum: 874,
    reviewsDisplay: "874",
    imageUrl:
      "https://m.media-amazon.com/images/I/71D2J3fG2EL._AC_SL600_.jpg",
    blurb: "Stacks into a decorative mini wooden tree when not in use and unfolds automatically under your mug.",
    featuredRank: 57,
  },
  {
    id: "edc-multitool-gadget",
    asin: "B0CYT11248",
    category: "gadgets",
    subLabel: "EDC Tool",
    title: "Compact EDC Multitool Pocket Gadget",
    audienceTag: "Him / Dad",
    priceUsd: 9.99,
    rating: 4.7,
    reviewsNum: 750,
    reviewsDisplay: "750",
    imageUrl:
      "https://m.media-amazon.com/images/I/61wR6PSRA8L._AC_SL600_.jpg",
    blurb: "Pocket-sized everyday multitool packed with practical fix-it tools — easy gift for guys.",
    featuredRank: 56,
  },
  {
    id: "cassette-tape-dispenser",
    asin: "B075RYPNQS",
    category: "gadgets",
    subLabel: "Retro Desk",
    title: "Retro Cassette Tape Dispenser & Pen Holder",
    audienceTag: "Music / Office",
    priceUsd: 12.98,
    rating: 4.6,
    reviewsNum: 943,
    reviewsDisplay: "943",
    imageUrl:
      "https://m.media-amazon.com/images/I/61Zng33wALL._AC_SL600_.jpg",
    blurb: "Nostalgic mixtape organizer that holds pens and dispenses sticky tape — instant desk conversation starter.",
    featuredRank: 58,
  },
  {
    id: "lamicall-phone-stand",
    asin: "B0B2J37WQJ",
    category: "gadgets",
    subLabel: "Phone Stand",
    title: "Lamicall Adjustable Aluminum Desk Phone Stand",
    audienceTag: "WFH / Anyone",
    priceUsd: 12.99,
    rating: 4.8,
    reviewsNum: 39213,
    reviewsDisplay: "39.2K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61Pcu2ZvkUL._AC_SL600_.jpg",
    blurb: "Nearly 40,000 five-star fans — solid weighted base keeps your phone angled cleanly for video calls.",
    featuredRank: 4,
  },
  {
    id: "magnetic-fidget-pen",
    asin: "B0D52ZWZRC",
    category: "gadgets",
    subLabel: "Fidget Toy",
    title: "Magnetic Fidget Pen Stress-Relief Desk Toy",
    audienceTag: "Teens / Engineers",
    priceUsd: 13.59,
    rating: 4.5,
    reviewsNum: 1601,
    reviewsDisplay: "1.6K",
    imageUrl:
      "https://m.media-amazon.com/images/I/715ij8LcziL._AC_SL600_.jpg",
    blurb: "Writes like a real pen and snaps apart into magnetic sculptural shapes during long calls.",
    featuredRank: 53,
  },
  {
    id: "sweetfull-desk-fan",
    asin: "B09NQXM1BL",
    category: "gadgets",
    subLabel: "Desk Comfort",
    title: "SWEETFULL Small Quiet USB Desk Fan (White)",
    audienceTag: "Office / Bedside",
    priceUsd: 15.99,
    rating: 4.6,
    reviewsNum: 6356,
    reviewsDisplay: "6.4K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71WJqjPAtxL._AC_SL600_.jpg",
    blurb: "Minimalist matte-white tilt fan with strong airflow and low hum for stuffy workspaces.",
    featuredRank: 59,
  },
  {
    id: "gianotter-monitor-riser",
    asin: "B0CSFH1R36",
    category: "gadgets",
    subLabel: "Workspace",
    title: "gianotter Monitor Stand Riser with Drawer & Pen Holders",
    audienceTag: "WFH / Students",
    priceUsd: 19.99,
    rating: 4.6,
    reviewsNum: 4611,
    reviewsDisplay: "4.6K",
    imageUrl:
      "https://m.media-amazon.com/images/I/711rO4WnvOL._AC_SL600_.jpg",
    blurb: "Raises your screen to ergonomic eye level while hiding notebooks and pens in a built-in drawer.",
    featuredRank: 49,
  },
  {
    id: "smart-mug-warmer",
    asin: "B0DC5FZCTY",
    category: "gadgets",
    subLabel: "Coffee Gadget",
    title: "Smart Electric Coffee Mug Warmer (5 Temp Settings)",
    audienceTag: "Coffee Lovers",
    priceUsd: 21.99,
    rating: 4.5,
    reviewsNum: 559,
    reviewsDisplay: "559",
    imageUrl:
      "https://m.media-amazon.com/images/I/71L0uXKTcpL._AC_SL600_.jpg",
    blurb: "Five temperature presets plus auto shut-off timer keep morning coffee hot through back-to-back calls.",
    featuredRank: 60,
  },
  {
    id: "rocketbook-smart-notebook",
    asin: "B071Y3MSRK",
    category: "gadgets",
    subLabel: "Smart Notebook",
    title: "Rocketbook Reusable Smart Notebook (Executive Size)",
    audienceTag: "Students / Pros",
    priceUsd: 26.99,
    rating: 4.5,
    reviewsNum: 32137,
    reviewsDisplay: "32.1K",
    imageUrl:
      "https://m.media-amazon.com/images/I/71hJbizdW8L._AC_SL600_.jpg",
    blurb: "32,000+ fans — write naturally, scan pages straight to Google Drive or Notion, then wipe clean with water.",
    featuredRank: 18,
  },
  {
    id: "govee-table-lamp-2",
    asin: "B0D41XL87F",
    category: "gadgets",
    subLabel: "Smart Lighting",
    title: "Govee RGBIC Smart Table Lamp 2 (Touch Bedside Light)",
    audienceTag: "Desk / Bedroom",
    priceUsd: 53.99,
    rating: 4.7,
    reviewsNum: 2731,
    reviewsDisplay: "2.7K",
    imageUrl:
      "https://m.media-amazon.com/images/I/618yTEtHltL._AC_SL600_.jpg",
    blurb: "App & voice-controlled ambient desk lamp with 64+ smooth lighting scenes and warm reading mode.",
    featuredRank: 27,
  },
  {
    id: "ugreen-uno-100w-charger",
    asin: "B0D3XR6S47",
    category: "gadgets",
    subLabel: "GaN Charger",
    title: "UGREEN Uno 100W 4-Port USB-C GaN Fast Charger",
    audienceTag: "Tech Lovers",
    priceUsd: 59.84,
    rating: 4.7,
    reviewsNum: 1807,
    reviewsDisplay: "1.8K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61QZKB8QIRL._AC_SL600_.jpg",
    blurb: "Adorable mini-robot charger with expressive LED screen that fast-charges a MacBook Pro + 3 devices at once.",
    featuredRank: 14,
  },
  {
    id: "novium-hoverpen",
    asin: "B09DKXVWV4",
    category: "gadgets",
    subLabel: "Executive Gift",
    title: "novium Hoverpen Interstellar Magnetic Levitating Pen",
    audienceTag: "Boss / Designers",
    priceUsd: 99.0,
    rating: 4.6,
    reviewsNum: 2582,
    reviewsDisplay: "2.6K",
    imageUrl:
      "https://m.media-amazon.com/images/I/61KITCqU8BL._AC_SL600_.jpg",
    blurb: "Balances at a gravity-defying 23.5° angle in its magnetic pedestal — unforgettable luxury desk gift.",
    featuredRank: 22,
  },
  {
    id: "hyperx-quadcast-2",
    asin: "B0D9MCK4R8",
    category: "gadgets",
    subLabel: "Creator Gear",
    title: "HyperX QuadCast 2 USB Condenser Microphone (24-Bit)",
    audienceTag: "Gamers / Streamers",
    priceUsd: 118.48,
    rating: 4.7,
    reviewsNum: 998,
    reviewsDisplay: "998",
    imageUrl:
      "https://m.media-amazon.com/images/I/71qTtU45xSL._AC_SL600_.jpg",
    blurb: "Studio-grade tap-to-mute USB mic with built-in shock mount — massive upgrade for gaming, podcasts & Zoom.",
    featuredRank: 26,
  },
];

export const PRODUCTS: ProductItem[] = [
  ...BASE_PRODUCTS,
  ...WFH_FIDGET_PRODUCTS,
  ...EXTRA_PRODUCTS,
];

export const BUDGET_OPTIONS: {
  id: BudgetFilterId;
  label: string;
  minPrice?: number;
  maxPrice: number;
}[] = [
  { id: "under25", label: "Under $25 ★", maxPrice: 25 },
  { id: "under10", label: "Under $10", maxPrice: 10 },
  { id: "under50", label: "Under $50", maxPrice: 50 },
  { id: "upgrades", label: "Upgrades ($25–$150)", minPrice: 25.01, maxPrice: 150 },
  { id: "all", label: "All 170 ($5–$150)", maxPrice: 150 },
];

export const CATEGORIES: {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "all",
    label: "All Picks",
    shortLabel: "All",
    description: "Every curated find across all 6 categories, from $5.50 to $139.95.",
  },
  {
    id: "toys",
    label: "Kids Toys",
    shortLabel: "Kids Toys",
    description: "Screen-free STEM kits, LEGO builds, sensory toys & birthday favorites.",
  },
  {
    id: "games",
    label: "Party & Board Games",
    shortLabel: "Party Games",
    description: "Fast card games, family classics, and crowd-favorite strategy boards.",
  },
  {
    id: "books",
    label: "Books",
    shortLabel: "Books",
    description: "Bestselling kids hardcovers, cookbooks, travel guides & fun gift reads.",
  },
  {
    id: "fidget",
    label: "WFH Stress Relief",
    shortLabel: "WFH Relief",
    description: "Silent rollers, infinity cubes, magnetic sliders, clickers & mini Zen gardens for calm focus.",
  },
  {
    id: "gifts",
    label: "Birthday & Gifts",
    shortLabel: "Gifts",
    description: "Cozy throws, candles, skincare tins & Secret Santa crowd-pleasers.",
  },
  {
    id: "gadgets",
    label: "Desk & Gadgets",
    shortLabel: "Gadgets",
    description: "Clever workspace upgrades, GaN chargers, smart lamps & creator gear.",
  },
];
