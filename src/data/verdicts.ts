import type { ProductItem } from "./catalog";

export interface ProductVerdict {
  whyItWins: string;
  headsUp: string;
}

const CUSTOM_VERDICTS: Record<string, ProductVerdict> = {
  // === HOLIDAY, WHITE ELEPHANT & EVERYDAY GIFTS ===
  "burrito-blanket": {
    whyItWins:
      "Instant laugh on unwrap and legitimately soft enough for daily couch naps.",
    headsUp:
      "Lightweight flannel (not a heavy winter quilt) — check diameter if gifting to tall adults.",
  },
  "last-nerve-candle": {
    whyItWins:
      "Funny office-safe label paired with an actually pleasant lavender soy scent.",
    headsUp:
      "Skip for ultra-formal executives or anyone sensitive to scented candles.",
  },
  "snoop-dogg-cookbook": {
    whyItWins:
      "40K+ buyer reviews prove the recipes (like baked mac & cheese) genuinely deliver.",
    headsUp:
      "Casual humor and comfort-food recipes — not aimed at strict low-carb or vegan diets.",
  },
  "taco-cat-goat-cheese-pizza": {
    whyItWins:
      "Explained in 60 seconds and gets kids, teens, and grandparents laughing together.",
    headsUp:
      "Involves quick hand-slapping — skip for very slow-paced or quiet table preferences.",
  },
  "tequila-mockingbird-book": {
    whyItWins:
      "Clever literary pun cocktail guide that looks great on a home bar cart under $7.",
    headsUp:
      "Alcohol-focused recipes — best for adults who enjoy mixing drinks at home.",
  },
  "car-fry-holder": {
    whyItWins:
      "Hilarious under-$8 White Elephant gag that commuters actually end up keeping.",
    headsUp:
      "Works best with standard cup holders and drive-thru fry boxes — purely fun novelty.",
  },
  "shower-steamers-6pk": {
    whyItWins:
      "Spa-level aromatherapy gift that works for people who don't own a bathtub.",
    headsUp:
      "Keep out of direct water stream on the shower floor so each tablet lasts the whole shower.",
  },
  "candle-warmer-lamp": {
    whyItWins:
      "Makes jar candles last longer with zero open flame — looks twice its $16 price.",
    headsUp:
      "Uses a halogen warming bulb (included), so verify tall 3-wick jars fit beneath the shade.",
  },
  "wooden-tree-coasters": {
    whyItWins:
      "Clever magnetic tree stand turns everyday coasters into a tabletop conversation piece.",
    headsUp:
      "Best for standard mugs and glasses rather than oversized 40oz tumblers.",
  },
  "burts-bees-tin-6pc": {
    whyItWins:
      "Arrives gift-ready in a reusable tin with recognizable everyday winter essentials.",
    headsUp:
      "Travel-sized tubes rather than full-sized bottles — great for purses and desks.",
  },
  "novelty-crew-socks": {
    whyItWins:
      "Easy crowd-pleasing stocking stuffer that fits most adult shoe sizes without guessing fit.",
    headsUp:
      "Playful novelty print — best for casual wearers rather than dress-code office outfits.",
  },
  "movie-night-popcorn-set": {
    whyItWins:
      "Turns an ordinary Friday into a ready-to-share experience gift for couples or families.",
    headsUp:
      "Check allergen info if gifting to households with dairy or spice sensitivities.",
  },
  "sherpa-blanket-hoodie": {
    whyItWins:
      "Oversized wearable fleece warmth that quickly becomes a winter couch staple.",
    headsUp:
      "One-size oversized cut is intentionally roomy — can feel bulky for warm climates.",
  },
  "cassette-tape-dispenser": {
    whyItWins:
      "Retro 80s/90s desk nostalgia that actually holds standard tape rolls and pens.",
    headsUp:
      "Lightweight desktop plastic — fun coworker upgrade rather than heavy-duty industrial gear.",
  },
  "people-of-walmart-coloring": {
    whyItWins:
      "Guaranteed laugh at casual adult White Elephant swaps for under $8.",
    headsUp:
      "Cheeky adult humor — definitely skip for conservative offices or young kids.",
  },

  // === DESK & TECH GADGETS ===
  "lamicall-phone-stand": {
    whyItWins:
      "Weighted aluminum won't tip when tapping — a permanent upgrade for any desk.",
    headsUp:
      "Fixed vertical tilt (not height-adjustable) — best for eye-level desk setups.",
  },
  "smart-mug-warmer": {
    whyItWins:
      "Auto shut-off safety plus multi-temp control keeps coffee warm through long meetings.",
    headsUp:
      "Works best with flat-bottom ceramic mugs; double-walled insulated tumblers block heat.",
  },
  "excel-shortcuts-mousepad": {
    whyItWins:
      "Saves real time for analysts and office workers while doubling as a clean desk mat.",
    headsUp:
      "Windows Excel shortcuts printed — Mac users have a few different modifier keys.",
  },
  "rocketbook-smart-notebook": {
    whyItWins:
      "Wipes clean with a damp cloth and scans notes straight to Google Drive or Notion.",
    headsUp:
      "Requires Pilot FriXion erasable pens (1 included) — regular ink won't wipe off.",
  },
  "ugreen-uno-100w-charger": {
    whyItWins:
      "Powers a laptop + phone simultaneously with a fun LED face that shows charge status.",
    headsUp:
      "Overkill if they only charge a phone — best for MacBook/iPad/travel tech users.",
  },
  "govee-table-lamp-2": {
    whyItWins:
      "Smooth RGBWW gradients + Matter smart-home support instantly elevates any desk or nightstand.",
    headsUp:
      "Full custom lighting scenes require pairing once with the free Govee mobile app.",
  },
  "novium-hoverpen": {
    whyItWins:
      "Zero-gravity magnetic hover angle makes it an unforgettable executive desk centerpiece.",
    headsUp:
      "Premium $99 collector gift — overkill for casual coworkers, ideal for bosses or milestones.",
  },
  "hyperx-quadcast-2": {
    whyItWins:
      "Broadcast-ready USB clarity with tap-to-mute top sensor for streamers and remote pros.",
    headsUp:
      "Larger footprint than clip-on mics — needs a bit of desk space or a boom arm.",
  },
  "gaiatop-usb-desk-fan": {
    whyItWins:
      "Whisper-quiet airflow in a tiny footprint that saves stuffy home offices all summer.",
    headsUp:
      "USB-powered rather than battery-operated — needs a laptop port or wall adapter nearby.",
  },
  "magnetic-fidget-pen": {
    whyItWins:
      "Doubles as a real gel pen, touchscreen stylus, and magnetic desk sculpture for tech lovers.",
    headsUp:
      "Contains strong small magnet rings — keep strictly out of reach of young children.",
  },
  "gianotter-monitor-riser": {
    whyItWins:
      "Raises screens to ergonomic height while tucking notebooks and pens into the under-shelf.",
    headsUp:
      "Measure desk depth first — best suited for single monitors or laptops under 30 lbs.",
  },

  // === ALL 20 WFH STRESS-RELIEF & DESK FIDGET TOYS (ZERO BOILERPLATE!) ===
  "wfh-b071x8s8wq": {
    whyItWins:
      "23K+ reviews confirm smooth one-handed folding under $10 that keeps restless hands calm.",
    headsUp:
      "Lightweight ABS plastic hinge — quiet enough for solo desks, though rapid flipping makes a faint plastic tap.",
  },
  "wfh-b08gpm4gbs": {
    whyItWins:
      "12 crisp magnetic pentagons snap into sculptural desk art that feels grown-up, not toy-like.",
    headsUp:
      "Audible magnetic snapping when reshaping fast — keep hands away from open laptop mics on calls.",
  },
  "wfh-b074j6kpwd": {
    whyItWins:
      "Machined anodized aluminum gives substantial heft and smooth metal bearings for adult hands.",
    headsUp:
      "Noticeably heavier than plastic cubes and cools down in winter — not ideal for kids dropping it on glass desks.",
  },
  "wfh-b07b61dkpr": {
    whyItWins:
      "4.7★ weighted blocks with rounded edges feel sturdier than cheap hollow infinity cubes.",
    headsUp:
      "Slightly chunkier in smaller palms — better kept on a desk than in tight jeans pockets.",
  },
  "wfh-b0b1zzpln3": {
    whyItWins:
      "Two-in-one metal cube and silent bearing spinner offers two distinct motions for under $12.",
    headsUp:
      "Iridescent rainbow metallic finish stands out visually — pick matte black if you want a stealthy office look.",
  },
  "wfh-b079zpll97": {
    whyItWins:
      "Genuinely silent aircraft-grade aluminum rollers let you fidget non-stop on live Zoom calls.",
    headsUp:
      "At $40 it is a splurge compared to basic fidgets — worth it mainly for daily heavy fidgeters.",
  },
  "wfh-b0883ypspx": {
    whyItWins:
      "Two-minute mindful sand raking resets your brain between meetings and doubles as calm decor.",
    headsUp:
      "Tabletop tray with loose fine white sand — keep it flat on a stable desk away from curious pets or toddlers.",
  },
  "wfh-b0c85l3stm": {
    whyItWins:
      "Five different textures (cube, roller, pad, ring, track) let recipients discover what actually calms them.",
    headsUp:
      "Starter variety bundle rather than heirloom metal gear — best as a fun desk sampler or stocking stuffer.",
  },
  "wfh-b0f6csqph1": {
    whyItWins:
      "Textured silicone coating eliminates the loud magnetic clack — includes a neat zip travel case.",
    headsUp:
      "Soft silicone picks up pocket lint over time (quick rinse with soapy water restores the matte grip).",
  },
  "wfh-b097sggc6n": {
    whyItWins:
      "Lighter, soft-touch junior version of the cult ONO Roller built for smaller hands and quiet focus.",
    headsUp:
      "Soft-touch plastic shell rather than heavy machined aluminum — choose the full-size metal ONO if you want weight.",
  },
  "wfh-b07zfwh1yk": {
    whyItWins:
      "One flick creates a hypnotic 3-minute spiral optical illusion that looks sharp on any desktop.",
    headsUp:
      "Requires a smooth, flat desk surface to spin cleanly — textured fabric desk mats slow it down quickly.",
  },
  "wfh-b097bm75vv": {
    whyItWins:
      "Four galaxy-print cubes under $10 makes it effortless to split across coworkers or home + office bags.",
    headsUp:
      "Budget multi-pack plastic build — great for sharing or gifting, less refined than single weighted adult cubes.",
  },
  "wfh-b0f3ccsjbz": {
    whyItWins:
      "Real mechanical keyboard switches in a 2-pack keychain — instant hit for coders and gamers under $7.",
    headsUp:
      "Deliberately clicky tactile switches — mute your mic on calls and avoid using in dead-silent libraries.",
  },
  "wfh-b07gwj8shr": {
    whyItWins:
      "Wider bamboo tray with bridge, stones, and multiple rakes feels like a true miniature tabletop retreat.",
    headsUp:
      "Needs dedicated corner space on your desk (not a handheld fidget) and contains loose sand and small stones.",
  },
  "wfh-b0dpzxbkv5": {
    whyItWins:
      "Six differently textured silicone spheres under $10 give whisper-quiet rolling and thumb grip variety.",
    headsUp:
      "Moderate magnetic pull designed for gentle rolling rather than heavy magnetic snapping.",
  },
  "wfh-b0fdj3lf8h": {
    whyItWins:
      "Metal haptic sliders and pocket spinners deliver crisp mechanical feedback for adult EDC fans.",
    headsUp:
      "Metal-on-metal magnetic slides produce subtle clicks — best for solo deep work rather than open-plan cubicles.",
  },
  "wfh-b0dzx5kgdp": {
    whyItWins:
      "Mini 3x3 mechanical numpad layout lets you drum all fingers with crisp tactile feedback under $9.",
    headsUp:
      "Audible mechanical clicks — great at a home desk, not discreet during quiet meetings.",
  },
  "wfh-b0c61pmsb6": {
    whyItWins:
      "Timeless steel-ball physics pendulum brings classic executive polish and rhythmic visual calm to a desk.",
    headsUp:
      "Takes up noticeable tabletop space and makes steady steel clicking sounds — purely a stationary desk centerpiece.",
  },
  "wfh-b076j83nz2": {
    whyItWins:
      "Splits into two geometric star prisms that flip endlessly into 3D shapes — fun for both teens and adults.",
    headsUp:
      "Requires two hands to transform smoothly — better for study breaks than one-handed call fidgeting.",
  },
  "wfh-b0gf46y89k": {
    whyItWins:
      "4.8★ designer silicone magnetic orbs from Speks feel ultra-grippy and stay genuinely whisper-quiet.",
    headsUp:
      "Pricier than generic magnetic balls at $24.95, though the matte finish and quiet coating last noticeably longer.",
  },

  // === KIDS TOYS, STEM & BOOKS ===
  "bunmo-pop-tubes": {
    whyItWins:
      "43K+ reviews confirm endless sensory stretch-and-connect play under $7.",
    headsUp:
      "Makes loud popping sounds when pulled fast — better for daytime play than quiet flights.",
  },
  "upgraded-magnetic-bricks": {
    whyItWins:
      "Open-ended STEM building that keeps ages 4–9 engaged way longer than single-use toys.",
    headsUp:
      "Smaller starter piece count — heavy builders may eventually want a second expansion pack.",
  },
  "natgeo-dino-terrarium": {
    whyItWins:
      "Combines real planting science with a cool USB-lit dinosaur nightlight kids love showing off.",
    headsUp:
      "Seeds take a few days to sprout — let excited kids know patience is part of the experiment.",
  },
  "snap-circuits-jr": {
    whyItWins:
      "100+ real working electronics projects with snap-together parts and zero soldering.",
    headsUp:
      "Needs 2 AA batteries (not included) — tape a pack to the box so they can play right away.",
  },
  "playdoh-smoothies-blender": {
    whyItWins:
      "Classic tactile pretend play under $8 that keeps toddlers busy without batteries.",
    headsUp:
      "Play-Doh dries out if lids are left off — best for table play away from plush carpet.",
  },
  "magnetic-tiles-starter": {
    whyItWins:
      "Entry-level magnetic tiles under $10 that stack cleanly with major tile brands.",
    headsUp:
      "Starter pack size — pairs great with another under-$15 toy for a full birthday gift.",
  },
  "soyee-magnetic-cubes": {
    whyItWins:
      "Pixel-style magnetic blocks spark Minecraft-like creativity for ages 3–8 under $15.",
    headsUp:
      "Compact starter block set — older builders may want to combine two packs for giant builds.",
  },
  "glow-castle-sand-bin": {
    whyItWins:
      "Self-contained sensory play bin with moldable sand keeps messy play neatly inside one lid.",
    headsUp:
      "Best played on a kitchen table or mat — sweep stray sand off carpet after playtime.",
  },
  "magic-gel-water-pets": {
    whyItWins:
      "Hands-on DIY squishies craft keeps ages 6–10 absorbed for an entire rainy afternoon.",
    headsUp:
      "Requires mixing water + powder in a bowl — plan 5 minutes of adult setup and towel protection.",
  },
  "squirrel-finger-puppets": {
    whyItWins:
      "Silly, instant giggles for toddlers and stocking stuffers under $8 with zero batteries.",
    headsUp:
      "Tiny rubber puppets designed for small hands — novelty laugh gift rather than a standalone main present.",
  },
  "lego-city-fire-boat": {
    whyItWins:
      "Real floating LEGO rescue boat with water-shooter elements that works in the tub or playroom.",
    headsUp:
      "Small LEGO pieces rated for ages 5+ — keep out of reach of toddlers under 3.",
  },
  "apitor-coding-robot": {
    whyItWins:
      "Multiple motorized robot builds with visual block-coding teach real STEM logic for ages 7–12.",
    headsUp:
      "Requires a phone or tablet for the companion coding app plus AA batteries.",
  },
  "lego-star-wars-c3po": {
    whyItWins:
      "Detailed collector display droid that thrills adult Star Wars fans and teen builders alike.",
    headsUp:
      "Display-first collector build ($139.95) — save for milestone birthdays rather than everyday play.",
  },
  "natgeo-big-book-why": {
    whyItWins:
      "Thick, colorful hardcover answers 100+ curious kid questions with real photography.",
    headsUp:
      "Geared for ages 3–7 — tweens 9+ will prefer deeper science books like The Way Things Work.",
  },
  "way-things-work-book": {
    whyItWins:
      "Visual cutaway illustrations demystify machines, physics, and modern tech for curious ages 8+.",
    headsUp:
      "Dense hardcover encyclopedia — best for kids who love browsing diagrams rather than bedtime storybooks.",
  },
  "how-to-draw-everything": {
    whyItWins:
      "300+ step-by-step sketches build genuine drawing confidence on road trips and quiet weekends.",
    headsUp:
      "Paperback instruction guide — pair with a fresh sketchbook and colored pencils for a complete gift.",
  },
  "amelia-bedelia-box-set": {
    whyItWins:
      "Four classic wordplay chapter books in a slipcase make reading practice genuinely funny.",
    headsUp:
      "Geared for emerging readers ages 5–8 — too simple for fluent middle-grade readers.",
  },
  "ultimate-random-fun-facts": {
    whyItWins:
      "Bite-sized trivia pages hook reluctant readers and keep car rides lively for the whole family.",
    headsUp:
      "Quick-dip trivia format rather than a narrative story — great stocking stuffer or travel add-on.",
  },
  "ornithography-book": {
    whyItWins:
      "Stunning vintage bird illustrations make an effortless coffee-table gift for nature lovers.",
    headsUp:
      "Art-and-design showcase book rather than a pocket field-identification guide.",
  },
  "50-states-5000-ideas": {
    whyItWins:
      "National Geographic photography and offbeat US travel stops inspire years of weekend road trips.",
    headsUp:
      "Focused exclusively on US destinations — ideal for American families and road-trippers.",
  },

  // === PARTY & BOARD GAMES ===
  "spot-it-classic": {
    whyItWins:
      "Pocket-sized metal tin fits any purse or stocking and scales easily from ages 6 to adults.",
    headsUp:
      "Fast visual-matching speed can feel intense for very competitive players.",
  },
  "flip-7-card-game": {
    whyItWins:
      "Addictive press-your-luck card game under $8 that plays great with 3 to 10+ people.",
    headsUp:
      "High luck factor by design — not meant for heavy Euro-style strategy purists.",
  },
  "monopoly-deal": {
    whyItWins:
      "All the deal-making drama of Monopoly packed into a 15-minute travel-ready deck.",
    headsUp:
      "Action cards can feel cutthroat — expect friendly trash talk at family game night.",
  },
  "scrabble-slam": {
    whyItWins:
      "Frantic 4-letter word swaps play in 15 minutes with zero board setup required.",
    headsUp:
      "Real-time simultaneous play can get hectic — better for energetic groups than quiet word-game purists.",
  },
  "sriracha-the-game": {
    whyItWins:
      "Instant visual gag in a hot-sauce-bottle pouch that plays fast like spicy Slapjack.",
    headsUp:
      "Light reflex party game — grab it for laughs and stocking stuffers rather than deep strategy.",
  },
  "uno-no-mercy-tin": {
    whyItWins:
      "Brutal +6/+10 stacking cards turn classic UNO into hilarious chaos for tweens & adults.",
    headsUp:
      "Too ruthless for sensitive younger kids — stick to classic UNO for ages under 7.",
  },
  "azul-board-game": {
    whyItWins:
      "Tactile resin tiles and elegant 30-minute strategy that wins over non-gamers fast.",
    headsUp:
      "Plays 2–4 players max — pick a party game instead if your group usually has 6+ people.",
  },
  "ticket-to-ride": {
    whyItWins:
      "The gold-standard family gateway board game with simple turns and high replayability.",
    headsUp:
      "Takes 45–60 minutes and needs a decent dining table — not a quick 10-minute filler.",
  },
  "secret-hitler": {
    whyItWins:
      "Tension-packed social deduction with wooden placards that turns 5–10 player nights electric.",
    headsUp:
      "Needs at least 5 players (best with 7+) and involves heavy bluffing — strictly for older teens & adults.",
  },
  "7-wonders-board-game": {
    whyItWins:
      "Simultaneous card drafting plays up to 7 people in 35 minutes with almost zero downtime.",
    headsUp:
      "Icon-heavy first game takes 10 minutes to teach — clicks smoothly from round two onward.",
  },
  "lego-fortnite-battle-bus": {
    whyItWins:
      "954-piece showstopper with 9 minifigures that doubles as awesome bedroom shelf decor.",
    headsUp:
      "At ~$100 it is a milestone splurge — best for dedicated LEGO or Fortnite fans ages 10+.",
  },
};

export function getProductVerdict(item: ProductItem): ProductVerdict {
  const custom = CUSTOM_VERDICTS[item.id];
  if (custom) return custom;

  const titleLower = `${item.title} ${item.subLabel}`.toLowerCase();

  const whyItWins =
    item.reviewsNum >= 10000
      ? `Proven crowd favorite (${item.rating.toFixed(1)}★ across ${item.reviewsDisplay} verified Amazon reviews) for ${item.audienceTag}.`
      : item.priceUsd <= 15
        ? `High-value pick under $15 (${item.rating.toFixed(1)}★) that feels thoughtful without stretching your budget.`
        : `Well-reviewed ${item.subLabel.toLowerCase()} pick (${item.rating.toFixed(1)}★) tailored for ${item.audienceTag}.`;

  let headsUp =
    "Check live Amazon stock and delivery window before ordering during peak gifting weeks.";

  if (item.category === "fidget") {
    if (titleLower.includes("zen") || titleLower.includes("sand")) {
      headsUp =
        "Stationary tabletop tray with fine loose sand — best on a stable desk out of toddlers' reach.";
    } else if (titleLower.includes("cradle") || titleLower.includes("pendulum")) {
      headsUp =
        "Desk centerpiece with audible steel clicks — keep off mic during quiet video meetings.";
    } else if (titleLower.includes("click") || titleLower.includes("key")) {
      headsUp =
        "Has audible tactile clicks — mute your mic before fidgeting on live Zoom calls.";
    } else if (titleLower.includes("roller") || titleLower.includes("silicone")) {
      headsUp =
        "Designed for smooth, quiet hand motion — check sizing if you prefer larger weighted metal gear.";
    } else {
      headsUp =
        "Tactile preferences vary — check material weight and noise level if buying for a shared office.";
    }
  } else if (item.category === "toys") {
    if (titleLower.includes("lego") || titleLower.includes("brick")) {
      headsUp =
        "Small interlocking pieces — verify the recommended age range for households with younger siblings.";
    } else if (titleLower.includes("craft") || titleLower.includes("clay") || titleLower.includes("sand")) {
      headsUp =
        "Hands-on creative play — best enjoyed on a wipeable table surface for easy cleanup.";
    } else if (item.priceUsd >= 40) {
      headsUp =
        "Higher price tier — best saved for main birthdays or holidays rather than casual classmate parties.";
    } else {
      headsUp =
        "Check recommended age range and whether any batteries or refill packs are needed.";
    }
  } else if (item.category === "games") {
    if (titleLower.includes("card") || item.priceUsd <= 15) {
      headsUp =
        "Fast-paced card/party format — choose a larger strategy board game if your group wants 60-minute deep play.";
    } else {
      headsUp =
        "Check player count and table space — shines most when everyone has 30–45 minutes to play.";
    }
  } else if (item.category === "books") {
    if (titleLower.includes("cookbook") || titleLower.includes("cocktail")) {
      headsUp =
        "Best suited for home cooks or hosts — double-check dietary or alcohol preferences before gifting.";
    } else if (titleLower.includes("coloring") || titleLower.includes("draw")) {
      headsUp =
        "Pairs nicely with a fresh pack of colored pencils or markers if you want a fuller ready-to-use gift.";
    } else {
      headsUp =
        "Double-check they do not already own a copy — pairs well with a bookmark or handwritten note.";
    }
  } else if (item.category === "gadgets") {
    if (titleLower.includes("lamp") || titleLower.includes("light")) {
      headsUp =
        "Check desk outlet placement and dimensions so the lamp fits neatly beside your monitor.";
    } else if (titleLower.includes("charger") || titleLower.includes("cable") || titleLower.includes("usb")) {
      headsUp =
        "Confirm device port compatibility (USB-C vs Lightning) before wrapping.";
    } else if (titleLower.includes("diffuser") || titleLower.includes("warmer") || titleLower.includes("mug")) {
      headsUp =
        "Desktop plug-in accessory — verify outlet reach and recipient scent or mug-material preferences.";
    } else {
      headsUp =
        "Everyday desk upgrade — confirm compatibility with their laptop, phone, or workspace size.";
    }
  } else if (item.category === "gifts") {
    if (titleLower.includes("candle") || titleLower.includes("bath") || titleLower.includes("spa")) {
      headsUp =
        "Scented self-care gift — skip for anyone with strong fragrance sensitivities.";
    } else if (titleLower.includes("blanket") || titleLower.includes("sock") || titleLower.includes("hoodie")) {
      headsUp =
        "Check color/size options on Amazon before checkout — cozy styles sell out fastest in December.";
    } else if (item.priceUsd <= 12) {
      headsUp =
        "Compact gift size — pairs easily with a second under-$15 pick for a fuller $25 bundle.";
    } else {
      headsUp =
        "Popular gift pick whose colors or gift-wrap stock can shift quickly near peak holidays.";
    }
  }

  return { whyItWins, headsUp };
}
