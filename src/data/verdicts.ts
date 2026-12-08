import type { ProductItem } from "./catalog";

export interface ProductVerdict {
  whyItWins: string;
  headsUp: string;
}

const CUSTOM_VERDICTS: Record<string, ProductVerdict> = {
  "burrito-blanket": {
    whyItWins: "Instant laugh on unwrap and legitimately soft enough for daily couch naps.",
    headsUp: "Lightweight flannel (not a heavy winter quilt) — check diameter if gifting to tall adults.",
  },
  "last-nerve-candle": {
    whyItWins: "Funny office-safe label paired with an actually pleasant lavender soy scent.",
    headsUp: "Skip for ultra-formal executives or anyone sensitive to scented candles.",
  },
  "snoop-dogg-cookbook": {
    whyItWins: "40K+ buyer reviews prove the recipes (like baked mac & cheese) genuinely deliver.",
    headsUp: "Casual humor and comfort-food recipes — not aimed at strict low-carb or vegan diets.",
  },
  "taco-cat-goat-cheese-pizza": {
    whyItWins: "Explained in 60 seconds and gets kids, teens, and grandparents laughing together.",
    headsUp: "Involves quick hand-slapping — skip for very slow-paced or quiet table preferences.",
  },
  "tequila-mockingbird-book": {
    whyItWins: "Clever literary pun cocktail guide that looks great on a home bar cart under $7.",
    headsUp: "Alcohol-focused recipes — best for adults who enjoy mixing drinks at home.",
  },
  "car-fry-holder": {
    whyItWins: "Hilarious under-$8 White Elephant gag that commuters actually end up keeping.",
    headsUp: "Works best with standard cup holders and drive-thru fry boxes — purely fun novelty.",
  },
  "shower-steamers-6pk": {
    whyItWins: "Spa-level aromatherapy gift that works for people who don't own a bathtub.",
    headsUp: "Keep out of direct water stream on the shower floor so each tablet lasts the whole shower.",
  },
  "candle-warmer-lamp": {
    whyItWins: "Makes jar candles last longer with zero open flame — looks twice its $16 price.",
    headsUp: "Uses a halogen warming bulb (included), so verify tall 3-wick jars fit beneath the shade.",
  },
  "wooden-tree-coasters": {
    whyItWins: "Clever magnetic tree stand turns everyday coasters into a tabletop conversation piece.",
    headsUp: "Best for standard mugs and glasses rather than oversized 40oz tumblers.",
  },
  "burts-bees-tin-6pc": {
    whyItWins: "Arrives gift-ready in a reusable tin with recognizable everyday winter essentials.",
    headsUp: "Travel-sized tubes rather than full-sized bottles — great for purses and desks.",
  },
  "lamicall-phone-stand": {
    whyItWins: "Weighted aluminum won't tip when tapping — a permanent upgrade for any desk.",
    headsUp: "Fixed vertical tilt (not height-adjustable) — best for eye-level desk setups.",
  },
  "smart-mug-warmer": {
    whyItWins: "Auto shut-off safety plus multi-temp control keeps coffee warm through long meetings.",
    headsUp: "Works best with flat-bottom ceramic mugs; double-walled insulated tumblers block heat.",
  },
  "excel-shortcuts-mousepad": {
    whyItWins: "Saves real time for analysts and office workers while doubling as a clean desk mat.",
    headsUp: "Windows Excel shortcuts printed — Mac users have a few different modifier keys.",
  },
  "rocketbook-smart-notebook": {
    whyItWins: "Wipes clean with a damp cloth and scans notes straight to Google Drive or Notion.",
    headsUp: "Requires Pilot FriXion erasable pens (1 included) — regular ink won't wipe off.",
  },
  "ugreen-uno-100w-charger": {
    whyItWins: "Powers a laptop + phone simultaneously with a fun LED face that shows charge status.",
    headsUp: "Overkill if they only charge a phone — best for MacBook/iPad/travel tech users.",
  },
  "govee-table-lamp-2": {
    whyItWins: "Smooth RGBWW gradients + Matter smart-home support instantly elevates any desk or nightstand.",
    headsUp: "Full custom lighting scenes require pairing once with the free Govee mobile app.",
  },
  "novium-hoverpen": {
    whyItWins: "Zero-gravity magnetic hover angle makes it an unforgettable executive desk centerpiece.",
    headsUp: "Premium $99 collector gift — overkill for casual coworkers, ideal for bosses or milestones.",
  },
  "hyperx-quadcast-2": {
    whyItWins: "Broadcast-ready USB clarity with tap-to-mute top sensor for streamers and remote pros.",
    headsUp: "Larger footprint than clip-on mics — needs a bit of desk space or a boom arm.",
  },
  "bunmo-pop-tubes": {
    whyItWins: "43K+ reviews confirm endless sensory stretch-and-connect play under $7.",
    headsUp: "Makes loud popping sounds when pulled fast — better for daytime play than quiet flights.",
  },
  "upgraded-magnetic-bricks": {
    whyItWins: "Open-ended STEM building that keeps ages 4–9 engaged way longer than single-use toys.",
    headsUp: "Smaller starter piece count — heavy builders may eventually want a second expansion pack.",
  },
  "natgeo-dino-terrarium": {
    whyItWins: "Combines real planting science with a cool USB-lit dinosaur nightlight kids love showing off.",
    headsUp: "Seeds take a few days to sprout — let excited kids know patience is part of the experiment.",
  },
  "snap-circuits-jr": {
    whyItWins: "100+ real working electronics projects with snap-together parts and zero soldering.",
    headsUp: "Needs 2 AA batteries (not included) — tape a pack to the box so they can play right away.",
  },
  "playdoh-smoothies-blender": {
    whyItWins: "Classic tactile pretend play under $8 that keeps toddlers busy without batteries.",
    headsUp: "Play-Doh dries out if lids are left off — best for table play away from plush carpet.",
  },
  "magnetic-tiles-starter": {
    whyItWins: "Entry-level magnetic tiles under $10 that stack cleanly with major tile brands.",
    headsUp: "Starter pack size — pairs great with another under-$15 toy for a full birthday gift.",
  },
  "natgeo-big-book-why": {
    whyItWins: "Thick, colorful hardcover answers 100+ curious kid questions with real photography.",
    headsUp: "Geared for ages 3–7 — tweens 9+ will prefer deeper science books like The Way Things Work.",
  },
  "spot-it-classic": {
    whyItWins: "Pocket-sized metal tin fits any purse or stocking and scales easily from ages 6 to adults.",
    headsUp: "Fast visual-matching speed can feel intense for very competitive players.",
  },
  "flip-7-card-game": {
    whyItWins: "Addictive press-your-luck card game under $8 that plays great with 3 to 10+ people.",
    headsUp: "High luck factor by design — not meant for heavy Euro-style strategy purists.",
  },
  "monopoly-deal": {
    whyItWins: "All the deal-making drama of Monopoly packed into a 15-minute travel-ready deck.",
    headsUp: "Action cards can feel cutthroat — expect friendly trash talk at family game night.",
  },
  "uno-no-mercy-tin": {
    whyItWins: "Brutal +6/+10 stacking cards turn classic UNO into hilarious chaos for tweens & adults.",
    headsUp: "Too ruthless for sensitive younger kids — stick to classic UNO for ages under 7.",
  },
  "azul-board-game": {
    whyItWins: "Tactile resin tiles and elegant 30-minute strategy that wins over non-gamers fast.",
    headsUp: "Plays 2–4 players max — pick a party game instead if your group usually has 6+ people.",
  },
  "ticket-to-ride": {
    whyItWins: "The gold-standard family gateway board game with simple turns and high replayability.",
    headsUp: "Takes 45–60 minutes and needs a decent dining table — not a quick 10-minute filler.",
  },
  "lego-fortnite-battle-bus": {
    whyItWins: "954-piece showstopper with 9 minifigures that doubles as awesome bedroom shelf decor.",
    headsUp: "At ~$100 it is a milestone splurge — best for dedicated LEGO or Fortnite fans ages 10+.",
  },
};

export function getProductVerdict(item: ProductItem): ProductVerdict {
  const custom = CUSTOM_VERDICTS[item.id];
  if (custom) return custom;

  const whyItWins =
    item.reviewsNum >= 10000
      ? `Proven crowd favorite (${item.rating.toFixed(1)}★ across ${item.reviewsDisplay} verified Amazon reviews) for ${item.audienceTag}.`
      : item.priceUsd <= 15
        ? `High-value pick under $15 (${item.rating.toFixed(1)}★) that feels thoughtful without stretching your budget.`
        : `Well-reviewed ${item.subLabel.toLowerCase()} pick (${item.rating.toFixed(1)}★) tailored for ${item.audienceTag}.`;

  let headsUp =
    "Amazon prices shift during holiday sales — double-check delivery dates before checkout.";

  if (item.category === "fidget") {
    headsUp =
      item.title.toLowerCase().includes("click") ||
      item.title.toLowerCase().includes("key")
        ? "Has audible tactile clicks — mute your mic before fidgeting on live Zoom calls."
        : "Compact pocket size — check dimensions if you prefer heavier weighted desk gear.";
  } else if (item.category === "toys") {
    headsUp =
      item.priceUsd >= 40
        ? "Higher price tier — best saved for main birthdays or holidays rather than classmate parties."
        : "Contains small play parts or pieces — confirm age suitability for households with toddlers.";
  } else if (item.category === "games") {
    headsUp =
      item.priceUsd <= 15
        ? "Lightweight party/card format — pick a strategy board game if you want 60-minute deep play."
        : "Best enjoyed with 2–5 players and 30+ minutes of table time.";
  } else if (item.category === "books") {
    headsUp =
      "Check whether they already own a copy — pairs nicely with a fun bookmark or gift card.";
  } else if (item.category === "gadgets") {
    headsUp =
      item.priceUsd >= 45
        ? "Check device/port compatibility (USB-C vs Lightning) before wrapping."
        : "Simple plug-and-play desk accessory — keep expectations practical rather than luxury tech.";
  } else if (item.category === "gifts") {
    headsUp =
      item.priceUsd <= 12
        ? "Compact gift size — pairs great with a second under-$15 item for a fuller $25 bundle."
        : "Popular gift item that can fluctuate in price or color availability near peak holidays.";
  }

  return { whyItWins, headsUp };
}
