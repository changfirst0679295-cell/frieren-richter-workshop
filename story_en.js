/**
 * ============================================================================
 * "Äußerst Night-Lantern Workshop" — English Localization Overlay (story_en.js)
 * ----------------------------------------------------------------------------
 * Overlaid in-place onto window.* story structures by i18n.js when lang === "en".
 * Never duplicates numeric balance values, IDs, SVG blueprints, or asset paths,
 * guaranteeing identical gameplay balance and zero broken asset references.
 * ============================================================================
 */

window.STORY_EN_PATCH = {
  RARITY_META: {
    n:         { badge: "N · ★ Basic",        category: "Corner Workshop Staple" },
    r:         { badge: "R · ★★ Fine",        category: "Precision Workshop Tool" },
    sr:        { badge: "SR · ★★★ Master",    category: "Artisan Specialty Tool" },
    ssr:       { badge: "SSR · ★★★★ Relic",   category: "Äußerst Heirloom Treasure" },
    common:    { badge: "★ Routine Order",    category: "Everyday Alley Repair" },
    rare:      { badge: "★★ Rush Order",      category: "High-Pressure Overload Risk" },
    epic:      { badge: "★★★ Northern Hazard", category: "Dual-Frost Northern Gear" },
    legendary: { badge: "★★★★ Grand Audit",   category: "Imperial / Association Relic" }
  },

  OPENING_POLICIES: {
    standard: {
      name: "Humble Alley Start",
      tag: "Balanced",
      summary: "60c Vault · Full 10-card starter deck",
      desc: "The classic Äußerst start: basic tools and sixty coppers in the tin. Build your workshop's name one repair at a time."
    },
    old_crate: {
      name: "Backroom Crate Find",
      tag: "Tool Start",
      summary: "1 random N tool equipped · Only 10c Vault",
      desc: "You dust off a serviceable old tool from the back storeroom before opening—leaving almost no coin for working capital."
    },
    patron_advance: {
      name: "Regular's Advance",
      tag: "Cash Start",
      summary: "1s 50c Vault · Start with 1 fewer 'Backflow Vent' (9 cards)",
      desc: "An old regular fronts you silver to get started, though your pressure valves haven't arrived yet. Mind the gauge early on."
    },
    alchemy_stash: {
      name: "Hidden Elixir Stash",
      tag: "Consumable Start",
      summary: "1 random high-grade elixir (2s–4s 80c value) + 40c Vault",
      desc: "A pricey arcane consumable sits tucked beneath the counter. Save it for a crisis night or uncork it early—your call."
    }
  },

  COMMISSION_MODS: {
    rush_pressure: {
      name: "Pressurized Rush",
      riskText: "Start Pressure +14",
      rewardText: "Repair Fee +35%"
    },
    tight_deadline: {
      name: "Tight Deadline",
      riskText: "Turns -1 (min 3)",
      rewardText: "Fee +20% + Free Elixir on finish"
    },
    artisan_request: {
      name: "Fine Finish Order",
      riskText: "Repair Target +12%",
      rewardText: "At ✦ Fine (80+): Fee +30% & Renown +1"
    },
    mana_surge_order: {
      name: "Mana Feedback",
      riskText: "Start Pressure +10 · Target +10%",
      rewardText: "Fee +20% & Restore +2 ◆ Mana on finish"
    }
  },

  WORKSHOP_ENDINGS: {
    ending_lone_lantern: {
      title: "Keeper of the Lone Storm Lantern",
      badge: "ENDING // LAST STAND",
      condition: "Clear Night 4's Grand Audit with only 1 street lantern still lit",
      epilogue: "The second brass lantern died in the storm, yet Richter gritted his teeth and delivered the final relic on time. Everyone down the alley remembered the lone flame that held until dawn."
    },
    ending_legendary: {
      title: "Atelier of Unrepeatable Miracles",
      badge: "ENDING // LIVING LEGEND",
      condition: "Forge at least 1 '✧ Masterwork' and clear Night 4",
      epilogue: "No flashy signboard—yet even Imperial Court mages began asking quietly for the earth mage down the rain-slick alley whose bench could awaken true Masterwork luster."
    },
    ending_rich_artisan: {
      title: "Master of Silver and Abacus",
      badge: "ENDING // FULL COFFERS",
      condition: "Clear Night 4 with at least 30s in the Vault (or earn 1 Gold)",
      epilogue: "Every copper and silver accounted for without a single leak. Once rent, oil, and caravan invoices were settled, the oak strongbox still sat heavy with shining Äußerst silver."
    },
    ending_sculpted_deck: {
      title: "Honed Minimalist Workbench",
      badge: "ENDING // PURE TECHNIQUE",
      condition: "Refine (Forge or Trim) your base deck 3+ times and clear Night 4",
      epilogue: "Not a spare motion nor wasted tool left on the bench. After four nights of hammering and paring down his methods, every strike landed exactly where the staff core needed it."
    },
    ending_steady_lantern: {
      title: "Unfading Corner Lanterns",
      badge: "ENDING // FLAWLESS RUN",
      condition: "Clear Night 4 with both lanterns intact and zero shatters",
      epilogue: "Four nights without a single burst core or broken contract. For mages passing through Äußerst, the workshop whose two lanterns never went dark became the surest refuge in town."
    },
    ending_contract_keeper: {
      title: "Honest Repairman of Äußerst",
      badge: "ENDING // CONTRACT KEPT",
      condition: "Pass Night 4's Continental Magic Association Audit",
      epilogue: "\"Mending magic tools isn't grand heroism. You just return what you promised in working order.\" Richter trims the wick, ready for the next rainy night."
    }
  },

  CLOSURE_ENDINGS: {
    closure_night4_fall: {
      title: "One Step Short of Dawn",
      badge: "BAD END // AUDIT FALL",
      condition: "Reach Night 4's Grand Audit, then lose both workshop lanterns",
      epilogue: "Recognition from the Court and Association stood just inches away. Rain hammered the shuttered gothic panes as Richter tucked his brass ruler back into its canvas roll and listened to the alley fall silent.",
      preludeLines: [
        "Storm winds rattled the bolted gothic shutters. Outside, the last brass lantern guttered twice and dissolved into a thin gray ribbon of smoke.",
        "\"...Just one step short, huh.\" Richter did not strike another match. He wiped each warm tool clean and rolled them neatly into his canvas wrap."
      ]
    },
    closure_shatter: {
      title: "Rainy Night of Shards and Ash",
      badge: "BAD END // CORE SHATTER",
      condition: "Extinguish the final lantern by overloading and shattering an item",
      epilogue: "Pushing half a beat too far on the pressure edge shattered more than a client's magic tool—it broke the neighborhood's faith in the light outside. The scent of scorched crystal lingered as the bolt slid shut.",
      preludeLines: [
        "The acrid bite of ruptured mana crystal still hung in the workshop air as the final brass lantern beneath the eaves winked out in the cold wind.",
        "\"Misread the pressure by half a beat. That's the bill.\" Richter blew out the workbench stub, swept the splinters into an iron pail, and quietly bolted the door."
      ]
    },
    closure_debt: {
      title: "Guild Seal and Empty Tin",
      badge: "BAD END // FORECLOSED",
      condition: "Extinguish the final lantern via closing debt seizure or missed quota",
      epilogue: "His hands never lost to the glossy rival shop across the street—only to the rent slips and guild notices wedged under the door. The empty copper tin shut with a hollow click in the rain.",
      preludeLines: [
        "No matter how he tallied the last page of the ledger, the red ink refused to balance. After the collector's bell faded down the lane, the final lantern burned through its last drop of oil.",
        "\"Can mend magic tools, just can't mend a ledger that won't close...\" Richter shut the worn account book and set his shop key flat on the empty counter."
      ]
    },
    closure_timeout: {
      title: "Unfinished Promise Before Dawn",
      badge: "BAD END // DEADLINE MISSED",
      condition: "Extinguish the final lantern by running out of turns on a contract",
      epilogue: "Pale gray crept past the window while the core still needed three passes. In a city built on contracts like Äußerst, an artisan who misses the deadline does not keep a light burning for the next night.",
      preludeLines: [
        "The distant bell tower tolled the pre-dawn hour before the hairline fracture on the bench could close. Outside, the final brass lantern went dark in the damp air.",
        "\"Miss the deadline and every excuse sounds the same.\" Richter folded the unfinished schematic into his coat and stepped out the back door into the rain."
      ]
    },
    closure_reputation: {
      title: "Cold Silence at the Counter",
      badge: "BAD END // RUINED NAME",
      condition: "Extinguish the final lantern by driving clients away with outrageous prices",
      epilogue: "Clacking the abacus too greedily drove every mage willing to step in from the rain straight to another lane. A repair shop without clients has no reason to keep its lanterns lit.",
      preludeLines: [
        "The slam of the wooden door echoed down the wet cobblestones. Not a single footstep paused outside for the rest of the night, until the last lantern finally faded out.",
        "\"...Got too greedy on the quote.\" Gazing at the empty counter, Richter stepped under the eaves and quietly lifted the wooden sign off its hooks."
      ]
    }
  },

  RICHTER_FAIL_LINES: {
    broken: {
      normal: "\"...Misread the pressure by half a beat. Sweep the bench clean—we'll have to earn that indemnity back on the next orders.\"",
      lone: "\"...Only one lantern left under the eaves. Blow one more core and we're shutting the doors tonight.\""
    },
    timeout: {
      normal: "\"Cut the schedule too fine... Break one promise in Äußerst and trust drains fast.\"",
      lone: "\"Just one lone lantern left outside. Play the next contracts safe—no more missed deadlines.\""
    },
    walkout_blackheart: {
      normal: "\"...Pushed the price too far. Pragmatic business is fine, burning through trust in one shot isn't.\"",
      lone: "\"Reputation's on the floor and only one lantern's still burning... Keep the next quotes grounded.\""
    },
    walkout_haggle: {
      normal: "\"Deal fell through... All that bench work with no silver to show for it. Don't gamble so hard on the next quote.\"",
      lone: "\"...Had to lose a haggle with only one lantern left. Can't afford another penalty like that.\""
    }
  },

  QUALITY_TIERS: {
    legendary:  { label: "✧ Masterwork", short: "Masterwork" },
    masterwork: { label: "✦ Fine",       short: "Fine" },
    standard:   { label: "Standard",     short: "Standard" }
  },

  ASSOCIATION_RANKS: {
    unranked: {
      shortLabel: "Corner Shop",
      fullName: "Unranked · Corner Repair Shop",
      perkBrief: "Starting tier | Caravan stocks N & entry R tools",
      perkList: [
        "No Association perks yet. Deliver ✦ Fine (+1) or ✧ Masterwork (+2) items to gain Renown and rank up."
      ],
      unlockNote: "N Tools, Card Rack & Mana Crystal Stand I"
    },
    rank_3: {
      shortLabel: "3rd-Class",
      fullName: "3rd-Class Registered Workshop",
      perkBrief: "High-Price deal +8% · 1st caravan restock free (0c)",
      perkList: [
        "Alley Trust: All clients gain +8% High-Price deal chance.",
        "Guild Trade Route: First caravan '🔍 Restock' each night is free (0c).",
        "Unlocks: Advanced R tools (Clamp / Varnish) & 4th Tool Slot expansion."
      ],
      unlockNote: "Adv. R Tools + 4th Tool Slot"
    },
    rank_2: {
      shortLabel: "2nd-Class",
      fullName: "2nd-Class Certified Artisan",
      perkBrief: "1st Richter spell each night costs -1 ◆ (keeps all 3rd-Class perks)",
      perkList: [
        "Seasoned Mana Control: First Richter spell each night costs -1 ◆ (Earth/Sight 2→1◆, Pitch free).",
        "Inherits 3rd-Class Perks: +8% High-Price deal rate & free first caravan restock.",
        "Unlocks: 4 SR Master tools in caravan & 'Mana Crystal Stand II' expansion."
      ],
      unlockNote: "SR Master Tools + Crystal Stand II"
    },
    rank_1: {
      shortLabel: "1st-Class",
      fullName: "1st-Class Chartered Hall",
      perkBrief: "50% nightly rent subsidy · 2 deck refines/night · +2% deal per Renown past ✦4",
      perkList: [
        "1st-Class Rent Subsidy: Association covers 50% of nightly fixed rent & lamp oil.",
        "Double Bench Quota: Refine your base deck twice per night (Forge / Trim).",
        "Hall Prestige Overflow: Every +1 Renown past ✦4 adds +2% High-Price deal rate (up to +20% total).",
        "Unlocks: SSR Relic tool in caravan & 'Äußerst Signboard Renovation'."
      ],
      unlockNote: "SSR Relic Tool + Grand Signboard"
    }
  },

  CARD_TYPE_META: {
    repair: { label: "Mend" },
    tune:   { label: "Vent" },
    forge:  { label: "Temper" }
  },

  NIGHT_AMBIANCES: {
    rain:  { name: "Äußerst Autumn Rain" },
    storm: { name: "Distant Thunder & Drizzle" },
    snow:  { name: "First Northern Snow" },
    fog:   { name: "Starlit Mist Midnight" }
  },

  ITEM_INTENTS: {
    mana_leak: {
      name: "Mana Leak",
      short: "End of turn: Quality -6",
      desc: "Luster escapes through hairline gaps: Quality -6 at end of turn."
    },
    overload_light: {
      name: "Faint Pulse",
      short: "End of turn: Pressure +14",
      desc: "The aged crystal core throbs lightly: Pressure +14 at end of turn."
    },
    overload_pulse: {
      name: "Overload Pulse",
      short: "End of turn: Pressure +24",
      desc: "Overcharged circuits strain outward: Pressure +24 at end of turn! Watch the cap."
    },
    overload_heavy: {
      name: "Runaway Surge",
      short: "End of turn: Pressure +32",
      desc: "An ancient core violently surges: Pressure +32 at end of turn! Vent or lock it fast."
    },
    frost_lock: {
      name: "Hoarfrost Chill",
      short: "Pressure +16 · Freeze 1 card next turn",
      desc: "Northern frost creeps across the bench: Pressure +16 and freezes 1 card next turn (+1⚡ cost)."
    },
    resonance_echo: {
      name: "Arcane Resonance",
      short: "Same-color combo: Pres +18 · End +12",
      desc: "Imperial dual-band echo: playing 2 same-type cards in a row (Mend/Vent/Temper) triggers Pressure +18 backlash; end of turn Pressure +12."
    },
    surge_drain: {
      name: "Ancient Siphon",
      short: "End of turn: Pres +22 · Quality -10",
      desc: "Centuries-old pressure eddies backward: Pressure +22 and Quality -10 at end of turn."
    }
  },

  CRAFT_CARDS: {
    resin_patch: {
      name: "Rough Resin",
      tag: "Mend",
      desc: "Quickly patches cracks and drops Pressure, but rough seams cost Quality -6."
    },
    resin_patch_p: {
      name: "Rough Resin+",
      tag: "Mend",
      desc: "Forged: Patches for +18 Repair, drops Pressure -14, and trims Quality loss to -2."
    },
    brass_band: {
      name: "Brass Clasp",
      tag: "Mend",
      desc: "Locks the frame solid while pushing Pressure +16 toward the High-Pressure Zone."
    },
    brass_band_p: {
      name: "Brass Clasp+",
      tag: "Mend",
      desc: "Forged: Precision fit for +21 Repair and +8 Quality with controlled Pressure +12."
    },
    mana_tune: {
      name: "Backflow Vent",
      tag: "Vent",
      desc: "Vents Pressure -28 and smooths Quality, but loosening joints costs Repair -4."
    },
    mana_tune_p: {
      name: "Backflow Vent+",
      tag: "Vent",
      desc: "Forged: Cleanly vents Pressure -34 with zero Repair loss and +12 Quality!"
    },
    heavy_forge: {
      name: "Bedrock Strike",
      tag: "Temper",
      desc: "2⚡ full-force strike: huge Repair and Quality leap, spiking Pressure +22."
    },
    heavy_forge_p: {
      name: "Bedrock Strike+",
      tag: "Temper",
      desc: "Forged: Master blow for +32 Repair and +22 Quality with tempered Pressure +18."
    },
    pressure_spark: {
      name: "Pressure Spark",
      tag: "Temper",
      desc: "0⚡ surge pushing Pressure +18 for +10 Quality and Draw 1."
    },
    pressure_spark_p: {
      name: "Pressure Spark+",
      tag: "Temper",
      desc: "Forged: 0⚡ nimble surge for Pressure +14, Quality +16, and Draw 2!"
    },
    card_wax_lamp: {
      name: "Lamplit Patch",
      tag: "Mend",
      desc: "0⚡ quick night patch with Pressure -8; hasty seam costs Quality -3."
    },
    card_oilstone: {
      name: "Fine Honing",
      tag: "Temper",
      desc: "Polishes joints for warm luster; gains +4 extra Quality per card already played this turn."
    },
    card_brass_abacus: {
      name: "Sharp Appraisal",
      tag: "Vent",
      desc: "0⚡ takes Pressure +6 to size up the market: Draw 1, Quality +6, Client Budget +8%."
    },
    card_monocle: {
      name: "Spot Flaw",
      tag: "Temper",
      desc: "Takes Pressure +10 to trace hairline cracks: Draw 2 and next card deals ×1.5 Repair."
    },
    card_wholesale: {
      name: "Stock Resupply",
      tag: "Mend",
      desc: "Rushed parts grab (Pressure +12): gain +1⚡ Energy this turn and Draw 1."
    },
    card_earth_clamp: {
      name: "Vise Anchor",
      tag: "Vent",
      desc: "Locks the shaft down: prevents all Pressure increases for the rest of this turn."
    },
    card_amber_varnish: {
      name: "Amber Glaze",
      tag: "Temper",
      desc: "Quality +11, and converts 30% of current Quality directly into Repair progress."
    },
    card_grounding: {
      name: "Ground Discharge",
      tag: "Vent",
      desc: "Drains all Pressure to 0 and converts 50% of vented Pressure into Repair."
    },
    card_tea: {
      name: "Tea Breather",
      tag: "Vent",
      desc: "Pressure -18, Draw 2, and raises the client's order budget by +10%."
    },
    card_tuning_fork: {
      name: "Harmonic Tune",
      tag: "Vent",
      desc: "Completely nullifies this turn's item backlash and adds Quality +12."
    },
    card_bellows: {
      name: "Blaze Draft",
      tag: "Temper",
      desc: "Stoke the draft: the next craft card you play this turn triggers twice."
    },
    card_engraver: {
      name: "Gilt Hallmark",
      tag: "Temper",
      desc: "Repair +28, Quality +14; if in the High-Pressure Zone (65+), gains an extra +24 Quality."
    }
  },

  SHOP_UPGRADES: {
    wax_lamp: {
      name: "Beeswax Bench Lamp",
      passiveShort: "Prevents 1st shatter/order (resets Pres to 75)",
      desc: "Passive: Prevents your first pressure shatter each order (resets Pressure to 75). Adds '🕯️ Lamplit Patch (0⚡)'.",
      artisanNote: "A steady late-night companion that lights every hairline fracture before pressure tips over.",
      shortLore: "\"A steady, glare-free beeswax lamp—the truest friend on a midnight shift.\"",
      lore: "An ordinary brass beeswax stand from Äußerst's market fitted with a thick etched chimney. Its warm, unwavering glow lets an artisan catch a hairline seam a heartbeat before an overcharge blows."
    },
    oilstone: {
      name: "Northern Honing Stone",
      passiveShort: "High-Pressure Quality bonus +40% → +50%",
      desc: "Passive: Raises High-Pressure Zone (65+) Quality bonus from +40% to +50%. Adds '🪨 Fine Honing (1⚡)'.",
      artisanNote: "True down every brass-and-wood seam to the millimeter, and the luster surfaces on its own.",
      shortLore: "\"Blue-gray northern slate worn smooth by a thousand brass ferrules.\"",
      lore: "Fine river slate quarried in the Northern Plateau, paired with pale amber honing oil. Nothing flashy about it—just honest fit and finish where Fine craftsmanship begins."
    },
    brass_abacus: {
      name: "Guild Brass Abacus",
      passiveShort: "Order pay +10% · Caravan restocks +1/night",
      desc: "Passive: +10% fee on every completed order, and +1 caravan restock per night (max 2). Adds '🧮 Sharp Appraisal (0⚡)'.",
      artisanNote: "Grit alone won't keep a shop alive—a crisp abacus leaves the silver you need to expand.",
      shortLore: "\"Richter's crisp walnut-and-brass abacus for tallying honest rates.\"",
      lore: "A walnut-framed brass abacus out of a Central Lands counting house. Resting it beside the counter sends a quiet message: every copper and silver here is reckoned to the last coin."
    },
    monocle: {
      name: "Precision Loupe Monocle",
      passiveShort: "Doubles High-Pressure Masterwork Spark chance",
      desc: "Passive: Doubles High-Pressure Zone Masterwork Spark chance. Adds '🔍 Spot Flaw (0⚡)'.",
      artisanNote: "Spot the faintest echo inside an old core, and serendipity meets you on the razor's edge.",
      shortLore: "\"A brass refractive monocle that exposes hair-thin mana fractures.\"",
      lore: "Hand-ground dual mana lenses set in a micro-graduated brass rim from Äußerst's northern opticians. Held to the lamp, dormant runes and hidden fissures have nowhere to hide."
    },
    wholesale: {
      name: "Wholesale Parts Crate",
      passiveShort: "First 0⚡ card each order draws +1 card",
      desc: "Passive: First 0⚡ card played each order draws +1 extra card. Adds '📦 Stock Resupply (0⚡)'.",
      artisanNote: "Reach for parts without looking and you buy back precious seconds on a tight contract.",
      shortLore: "\"A merchant-direct oak crate packed to save every copper.\"",
      lore: "An oak supply chest kept topped up by northern caravan contract with amber pitch, annealed brass rings, and measured mana dust. Richter says grand spells look nice, but ready stock keeps the door open."
    },
    earth_clamp: {
      name: "Earth-Rune Bench Vise",
      passiveShort: "Max Mana +1 ◆ starting next night",
      desc: "Passive: Permanently grants +1 ◆ Max Mana starting next night. Adds '🗜️ Vise Anchor (1⚡)'.",
      artisanNote: "Caravans only part with this heavy earth-inscribed iron vise once your name carries weight.",
      shortLore: "\"Forged iron etched with earth runes, gripping a staff like bedrock.\"",
      lore: "A heavy workbench vise Richter reinforced with earth-binding glyphs. It shoulders half the strain of holding a thrashing wand still, sparing the mage's own mana pool."
    },
    amber_varnish: {
      name: "Amber Seal Varnish Pot",
      passiveShort: "3rd card played each turn grants Quality +10",
      desc: "Passive: Playing your 3rd card each turn grants +10 bonus Quality. Adds '🍯 Amber Glaze (1⚡)'.",
      artisanNote: "Southern resin varnish offered only once peddlers hear talk of your Fine craftsmanship.",
      shortLore: "\"One thin coat restores an aged staff's warm amber glow.\"",
      lore: "Slow-simmered southern pine resin and luminous mana dust. Brushed over a fresh joint, it locks built-up sheen into a durable, warm finish."
    },
    grounding: {
      name: "Grounding Copper Plate",
      passiveShort: "Max Pressure cap raised 100 → 115",
      desc: "Passive: Raises Max Pressure cap to 115 (wider High-Pressure Zone). Adds '⚡ Ground Discharge (1⚡)'.",
      artisanNote: "Master caravan stock (Renown ✦2): channels wild surges straight into the floorboards.",
      shortLore: "\"A hammered copper grounding mat carved with earth channels.\"",
      lore: "Thick red copper etched by hand with earth-magic grounding arrays. When an overcharged wand threatens to burst, it bleeds the fury straight into the foundation and turns it into repair force."
    },
    tea: {
      name: "Äußerst Black Tea Set",
      passiveShort: "Client budget +15% · High-Price deal +18%",
      desc: "Passive: Raises client budgets +15% and High-Price deal rate +18%. Adds '🍵 Tea Breather (1⚡)'.",
      artisanNote: "Master caravan stock (Renown ✦2): a hot cup on a rainy night softens the stingiest mage.",
      shortLore: "\"A steaming cup on a cold rainy night loosens any picky mage's purse.\"",
      lore: "Glazed porcelain pot and gilt-rimmed cups steeped with imported southern bergamot. Pouring a warm cup while a client waits convinces even the stiffest academy mage to part with a few more silvers."
    },
    tuning_fork: {
      name: "Silver Harmonic Fork",
      passiveShort: "Immune to 'Arcane Resonance' combo backlash",
      desc: "Passive: Completely immune to Arcane Resonance same-color backlash. Adds '🔔 Harmonic Tune (1⚡)'.",
      artisanNote: "Master caravan stock (Renown ✦2): one tap reveals the nodal break in Imperial dual-band cores.",
      shortLore: "\"Pure silver tines that sing out the break point of dual-band crystals.\"",
      lore: "Forged to counter new resonant crystals drifting in from the Empire. One light tap against a staff head reads its harmonic overtone, neutralizing backlash while lifting its finish."
    },
    bellows: {
      name: "Red-Crystal Forge Bellows",
      passiveShort: "Hand immune to 'Hoarfrost Chill' freeze",
      desc: "Passive: Your hand is completely immune to Hoarfrost freezing. Adds '🔥 Blaze Draft (2⚡)'.",
      artisanNote: "Master caravan stock (Renown ✦2): Dwarven red-crystal blast melts perennial plateau frost.",
      shortLore: "\"High-draft forge bellows built to thaw perennial northern hoarfrost.\"",
      lore: "Pressurized bellows fitted with dwarven brass valves and fire-red mana crystal. One pump clears bitter frost from the bench and doubles the heat of the very next technique."
    },
    engraver: {
      name: "Chartered Gilt Engraver",
      passiveShort: "First Fine / Masterwork each order restores +1 ◆",
      desc: "Passive: Restores +1 ◆ Mana the first time an order reaches Fine or Masterwork. Adds '✨ Gilt Hallmark (2⚡)'.",
      artisanNote: "Reserved for 1st-Class Chartered Halls (Renown ✦4). One mark at peak heat can birth a Masterwork.",
      shortLore: "\"Gold-ink burins reserved for 1st-Class Chartered workshops.\"",
      lore: "A velvet-lined box holding mithril burins, stardust gold ink, and an Association wax seal. Setting a glowing hallmark onto a tempered shaft lifts fine craft into true Masterwork."
    }
  },

  WORKSHOP_INVESTMENTS: {
    desk_rack: {
      name: "Wider Bench Card Rack",
      short: "Turn 1 opening draw 5 → 6 cards",
      desc: "Widen the tool rack: draw 1 extra card on Turn 1 of every order for smoother openings."
    },
    mana_crystal_1: {
      name: "Mana Crystal Stand I",
      short: "Nightly Max Mana 3 → 4 ◆",
      desc: "Mount a stabilizing mana crystal beside the bench: raises nightly Max Mana to 4 ◆."
    },
    mana_crystal_2: {
      name: "Mana Crystal Stand II",
      short: "Nightly Max Mana 4 → 5 ◆",
      desc: "Upgrade to a dual high-purity conduit (needs Stand I & 2nd-Class ✦2): raises Max Mana to 5 ◆."
    },
    extra_slot: {
      name: "Expanded Tool Pegboard",
      short: "Equipped Tool Slots 3 → 4",
      desc: "Refit the solid oak pegboard (needs 3rd-Class ✦1): equip 4 workshop tools and 4 signature cards at once!"
    },
    grand_signboard: {
      name: "Äußerst Signboard Refit",
      short: "All base fees & client budgets +20%",
      desc: "Repaint the storefront and hang a 1st-Class Chartered plaque (needs 1st-Class ✦4): +20% base fee and client budget on all orders."
    }
  },

  RICHTER_ACTIONS: {
    earth: {
      name: "Shape Earth",
      short: "Pres -40 · Rep +14 · No Backlash",
      desc: "2 ◆ (0⚡): Immediately vents Pressure -40, adds Repair +14, and blocks all pressure rises & backlash this turn!"
    },
    gaze: {
      name: "Mana Sight",
      short: "Draw 2 · +50% Quality this turn",
      desc: "2 ◆ (0⚡): Immediately draw 2 cards and boost all Quality gained from cards this turn by +50%!"
    },
    bargain: {
      name: "Pragmatic Pitch",
      short: "Budget +18% · High-Price +28%",
      desc: "1 ◆ (0⚡ · 1/order): Raises client budget +18% and adds +28% High-Price deal chance for this order!"
    }
  },

  WORKSHOP_CONSUMABLES: {
    pine_resin_pack: {
      name: "Pine Resin",
      short: "0⚡ | Pressure -32 · Lock Pressure this turn",
      desc: "Free instant use: drops Pressure by 32 and locks Pressure from rising for the rest of this turn."
    },
    mint_snuff: {
      name: "Mint Snuff",
      short: "0⚡ | Mana +1 ◆ · Draw 2",
      desc: "Free instant use: restores +1 ◆ Mana (up to max) and immediately draws 2 cards."
    },
    guild_seal_wax: {
      name: "Assay Wax",
      short: "0⚡ | Order Budget +15% · High-Price +15%",
      desc: "Free instant use: raises this order's client budget +15% and High-Price deal chance +15%."
    },
    mana_vial: {
      name: "Mana Vial",
      short: "0⚡ | Mana +2 ◆ · +1⚡ Energy this turn",
      desc: "Free instant use: restores +2 ◆ Mana (up to max) and grants +1⚡ Energy this turn."
    },
    earth_anchor: {
      name: "Core Anchor",
      short: "0⚡ | Pres → 0 · Thaw All · 2t No Backlash",
      desc: "Free instant use: resets Pressure to 0, thaws all frozen cards, and blocks backlash & resonance for 2 turns."
    },
    stardust_powder: {
      name: "Stardust Polish",
      short: "0⚡ | +50% Quality on all cards this turn",
      desc: "Free instant use: all craft cards gain +50% Quality this turn (stacks additively with High-Pressure)."
    },
    imperial_brandy: {
      name: "Imperial Brandy",
      short: "0⚡ | Order Budget +22% · High-Price +22%",
      desc: "Free instant use: raises this order's client budget +22% and High-Price deal chance +22%."
    },
    bottled_lightning: {
      name: "Bottled Bolt",
      short: "0⚡ | Repair +30 · Quality +16 · 0 Pressure",
      desc: "Free instant use: injects +30 Repair and +16 Quality with zero Pressure added."
    }
  },

  RANDOM_EVENTS: {
    dwarf_peddler: {
      badge: "ALLEY ENCOUNTER // RAINY VISITOR",
      title: "Dwarven Peddler Out of the Rain",
      story:
        "Before opening, a dwarven peddler hauling a heavy copper pack ducks beneath your eaves. Hurrying to beat curfew out of town, he offers a bottom-of-the-pack workshop tool at 40% off—or an elixir if you polish his brass clasps.",
      choices: {
        buy_half_equip: {
          label: "💰 Buy bottom-pack tool at 40% off",
          hint: "Buy 1 unowned workshop tool at 40% off (bypasses Renown rank gates!).",
          tag: "Bargain Tool"
        },
        trade_consumables: {
          label: "🔧 Polish his clasps for an elixir",
          hint: "Costs 0 coin; receive 1 random belt elixir (Resin / Snuff / Wax).",
          tag: "Work Trade"
        },
        ask_news: {
          label: "☕ Pour hot tea & trade northern rumors",
          hint: "Earn a safe tea tip and learn tonight's market (+10% High-Price deal rate).",
          tag: "Tip / Market"
        }
      }
    },
    association_notes: {
      badge: "ARCANE FRAGMENT // DISCARDED DRAFT",
      title: "Glow of Discarded Formula Pages",
      story:
        "A passing apprentice drops off a rain-spotted stack of lab discards from the Association alley. Faint stabilizer pulses still shimmer between the lines—worth dissecting if you're willing to risk a jolt.",
      choices: {
        study_gamble: {
          label: "👁️ Force-decode the draft (70% Breakthrough / 30% Backlash)",
          hint: "70%: Start orders with Quality +16 & Spark +6% tonight; 30%: Residual jolt drains -1 ◆ Mana tonight.",
          tag: "Risky Gamble"
        },
        pragmatic_sort: {
          label: "📐 Salvage practical stabilizing diagrams",
          hint: "Zero risk: Start Pressure -10 on every order tonight, plus a small copying fee.",
          tag: "Safe Buff"
        }
      }
    },
    nameless_chest: {
      badge: "FORTUNE GAMBLE // ALLEY LOCKBOX",
      title: "Unclaimed Bronze Lockbox",
      story:
        "A caravan left behind a rusted bronze lockbox. Pressing an ear to the lid reveals the crisp chime of an artisan tool inside—sealed by an unstable anti-theft ward. Pry it with earth magic or strip the brass?",
      choices: {
        force_open: {
          label: "🪨 Crack the ward with Earth Magic (65% Free Tool / 35% Jolt)",
          hint: "65%: Gain 1 unowned workshop tool free; 35%: Tool damage fee, but you still salvage 1 '🌲 Refined Pine Resin'.",
          tag: "All or Nothing"
        },
        salvage_safe: {
          label: "🔩 Pragmatically strip the brass fittings",
          hint: "Safely salvage brass coins and gain +10% High-Price deal rate tonight.",
          tag: "Zero Risk"
        }
      }
    },
    denken_gift: {
      badge: "OLD FRIEND // COURT PARCEL",
      title: "Denken's Tin of Bracing Tea",
      story:
        "An Imperial retainer arrives through the drizzle with a stamped tin of tea and a short note: \"Nights in Äußerst keep growing longer. Don't ruin your hands pushing through.\" Brew it yourself or display it in the window?",
      choices: {
        drink_tea: {
          label: "🍵 Steep a strong pot for yourself",
          hint: "Max Mana +1 ◆ tonight and immediately refill your Mana pool to full.",
          tag: "Full Mana+"
        },
        display_window: {
          label: "🏮 Set the tin in the window to draw regulars",
          hint: "Receive a silver tip plus +15% client budgets and +10% High-Price deal rate tonight (does not relight lanterns).",
          tag: "Tip / Budget"
        }
      }
    },
    klug_scraps: {
      badge: "RIVAL CHALLENGE // WHITE TOWER TEST",
      title: "Klug's Basket of Scrap Cores",
      story:
        "An apprentice from the sleek White Tower shop across the lane drops off a basket of fractured cores flagged 'beyond standard repair.' \"Master Klug says if an old hand can make anything of these, they're yours.\"",
      choices: {
        refine_cores: {
          label: "✨ Refine the scraps by old-school methods",
          hint: "Yields 1 '🧪 Stardust Polish' plus Starting Quality +10 & Spark chance +10% tonight!",
          tag: "Polish + Spark"
        },
        send_critique: {
          label: "💬 Send back a 2nd-Class margin critique",
          hint: "Win alley respect: earn consulting silver, Renown +1, and +15% High-Price deal rate tonight!",
          tag: "Renown + Deal"
        }
      }
    },
    blackmarket_collector: {
      badge: "NIGHT BROKER // ALLEY COLLECTOR",
      title: "Gray-Cloaked Arcane Collector",
      story:
        "A sharp-eyed northern collector taps at your back door out of the rain, eyeing the work on your bench. He offers a rare high-grade elixir at 40% off—or a referral pact sending generous clients your way tonight.",
      choices: {
        buy_bundle: {
          label: "🧪 Buy a rare high-grade elixir at 40% off",
          hint: "Purchase 1 scarce high-tier consumable for your belt at 40% off (requires silver).",
          tag: "Rare Discount"
        },
        sell_reputation: {
          label: "💰 Sign tonight's alley referral pact",
          hint: "Costs 0 coin: gain +15% referral bonus on every completed order tonight!",
          tag: "Tonight Bonus"
        }
      }
    }
  },

  NIGHT_CONFIGS: {
    1: {
      title: "Night 1 | Autumn Rain Warm-Up",
      subtitle: "★ Everyday Alley Orders (50c–90c · 3 Turns · Closing Rent 40c)",
      openingLine: "Autumn rain begins to fall as two warm lanterns glow outside your Äußerst corner shop. Start steady with pocket watches, brooches, compasses, and practice staves—meet the 1s 50c goal and hold back 40c for closing rent."
    },
    2: {
      title: "Night 2 | Eve of the Guild Symposium",
      subtitle: "★★ Guild Rush Orders (1s 20c–2s · Overload & Resonance · Rent 1s)",
      openingLine: "The Continental Magic Association holds its symposium at dawn, bringing gilded staves, wind bangles, and court watches straight to your door. Heavy overloads and resonance kick in—hit 3s 50c and reserve 1s for rent!"
    },
    3: {
      title: "Night 3 | Northern Plateau Blizzard",
      subtitle: "★★★ Northern Hazards (2s 50c–3s 80c · Frost & Surge · Rent 2s 20c)",
      openingLine: "A sudden northern blizzard drives caravan guards and surveyors into town with frost-sealed heaters and mithril grimoire cases. Hoarfrost freezes your hand while surges threaten to burst—break the 7s mark!"
    },
    4: {
      title: "Night 4 | Association Grand Audit (BOSS)",
      subtitle: "★★★★ Grand Relics (5s–8s · Full Hazards · Goal 16s · Rent 4s 50c)",
      openingLine: "First-Class mages and Imperial Court circles have heard of this night-lantern bench. Three weighty relics arrive tonight—bring every tool, refined card, and expansion to pass the 16s Grand Audit!"
    }
  },

  CUSTOMERS_DB: {
    lukas_1: {
      guestName: "Apprentice Mage · Lukas",
      itemName: "Cracked Alder Practice Staff",
      itemLore: "\"Wrapped in twine and wax drips—a humble starter staff from the northern trade roads.\"",
      itemCodexLore: "Carved from common Central Lands alder, its grip polished dark by nervous palms and practice sparks. No costly crystal here, only the quiet marks of someone who tends what little he owns.",
      introLine: "\"Master Richter! My caravan heads north at dawn and my practice staff split—please patch it up!\"",
      reactHappy: "\"Solid as oak! I'll feel a whole lot safer marching north now!\"",
      reactTense: "\"Oof, a little steep... still, getting it mended saves my skin!\"",
      reactAngry: "\"That's way too much... I honestly can't afford it!\"",
      reactBroken: "\"Whoa—the staff snapped clean in two!? What am I supposed to do tomorrow...\""
    },
    marcus_1: {
      guestName: "Caravan Guard · Marcus",
      itemName: "Dented Brass Storm Lantern",
      itemLore: "\"A heavy guard lantern battered by a dozen mountain rainstorms and gravel slides.\"",
      itemCodexLore: "Standard-issue caravan lantern riveted in thick brass around a low-draw amber core. So long as the crystal stays intact, it burns steady for three wild nights straight.",
      introLine: "\"Boss, northern gusts dented the brass cage and the core's flickering wild. Need it before sunrise.\"",
      reactHappy: "\"Clean work! Burns steady as the day it left the forge!\"",
      reactTense: "\"Sharp hands, sharp price. Fair enough—here's your coin.\"",
      reactAngry: "\"That much for an old lantern? I'll try the next lane!\"",
      reactBroken: "\"Hey now, you blew the crystal inside! I'm not paying a copper for ash!\""
    },
    clara_1: {
      guestName: "Apprentice Mage · Clara",
      itemName: "Chipped Crystal Reading Wand",
      itemLore: "\"A slender wand tipped with ice-blue prism crystal for late-night spell copying.\"",
      itemCodexLore: "Carried by nearly every student at the Äußerst academy. Light in the hand with a gentle cool glow for midnight notes, though notoriously fragile when dropped.",
      introLine: "\"S-sorry to come so late! I dropped my reading wand right before tomorrow's written exam...\"",
      reactHappy: "\"The mana flows so smoothly now! I'm sure I'll pass tomorrow!\"",
      reactTense: "\"So pricey... goodbye snack money this week, but thank you...\"",
      reactAngry: "\"At that price I'll just borrow a spare from a classmate...\"",
      reactBroken: "\"Eek!? The crystal crumbled to dust... I'm doomed...\""
    },
    lukas_pocket: {
      guestName: "Apprentice Mage · Lukas",
      itemName: "Stalled Copper Mana Watch",
      itemLore: "\"A scratched red-copper pocket watch used to track night watch shifts and mana tides.\"",
      itemCodexLore: "An inexpensive ticking charm favored by peddlers and apprentices alike. Worth only a handful of coppers, yet indispensable when a caravan leaves before sunup.",
      introLine: "\"Master Richter! My cheap copper watch stopped after a fall—could you nudge it running before roll call?\"",
      reactHappy: "\"Ticking smooth again! Worth every single copper!\"",
      reactTense: "\"Ugh, almost costs as much as a new one... keeps great time though!\"",
      reactAngry: "\"That much for an old copper watch? I'll just read the sun!\"",
      reactBroken: "\"Ah—the mainspring shot right out!? I'm definitely oversleeping now...\""
    },
    clara_brooch: {
      guestName: "Apprentice Mage · Clara",
      itemName: "Dim Academy Cloak Brooch",
      itemLore: "\"A bronze Äußerst laurel clasp whose pale blue warming crystal barely flickers.\"",
      itemCodexLore: "Issued to incoming academy novices, set with a modest warming stone meant to take the bite out of autumn rain on thin student robes.",
      introLine: "\"Master Richter, my academy warming brooch went cold after the rain, and the pin's gone loose...\"",
      reactHappy: "\"Oh, it's toasty right away! No more shivering back to the dorm!\"",
      reactTense: "\"Over my allowance a bit... still, thank you so much!\"",
      reactAngry: "\"For that much I'll ask a senior at school to swap the stone...\"",
      reactBroken: "\"Huh!? The warming stone split right down the middle...\""
    },
    marcus_compass: {
      guestName: "Caravan Guard · Marcus",
      itemName: "Drifting Northern Compass",
      itemLore: "\"A battered brass mountain compass whose needle sits frozen from damp and drift.\"",
      itemCodexLore: "A rugged anti-interference compass sealed against plateau snow in steady mana oil. Scrub the rust and true the needle, and it will guide caravans for winters to come.",
      introLine: "\"Boss, damp locked up my old pass compass and the needle's spinning nonsense. Mind truing it up?\"",
      reactHappy: "\"Locks dead north! Best coppers I've spent all week!\"",
      reactTense: "\"Can't fault the craft, even if you pinched a few extra coppers.\"",
      reactAngry: "\"I can buy a fresh one at the square for that rate!\"",
      reactBroken: "\"Whoa, the needle snapped clean off inside, boss!\""
    },
    laufen_cloakpin: {
      guestName: "High-Speed Mage · Laufen",
      itemName: "Bent Jilwer Cloak Clasp",
      itemLore: "\"A light bronze pin enchanted to keep a cloak from whipping blind during high-speed leaps.\"",
      itemCodexLore: "Commissioned by Laufen so her cloak wouldn't blind her while darting across rooftops with Jilwer. Everyday hardware, yet battered by chimney corners almost daily.",
      introLine: "\"Hehe, sorry to barge in! A chimney snagged my cloak clasp coming off the bell tower—quick fix before dinner?\"",
      reactHappy: "\"Yay! Clicks shut super tight! Keep the change~\"",
      reactTense: "\"Mmm, smaller pastry budget today, though you fixed it fast!\"",
      reactAngry: "\"Whaaat—for one little clasp? Grandpa would scold me for paying that!\"",
      reactBroken: "\"Whoa—it snapped in half! My cloak's gonna fly off all the way home!\""
    },
    albrecht_inkpen: {
      guestName: "Academy Mage · Albrecht",
      itemName: "Leaking Rune-Scribe Quill",
      itemLore: "\"Snow-owl plume with a gilt nib whose cracked feed leaks pale blue mana ink.\"",
      itemCodexLore: "A mana-conducting quill favored in Äußerst for drafting intricate spell arrays. Hairline channels along its gold nib lay diluted mana ink evenly across parchment.",
      introLine: "\"Ahem... no questions. My drafting quill started blotting my manuscript—fix it quick before anyone sees me in here.\"",
      reactHappy: "\"Hmph. Flows smoother than new. This alley shop has some bite after all.\"",
      reactTense: "\"Audacious fee for a single quill... fine, take it!\"",
      reactAngry: "\"Absurd! I could buy a brand-new quill on the grand avenue for that!\"",
      reactBroken: "\"You splayed my gilded nib apart!? What a waste of time!\""
    },
    albrecht_1: {
      guestName: "Academy Mage · Albrecht",
      itemName: "Scorched Gilded Crest Staff",
      itemLore: "\"A noble house's deep-blue ceremonial staff, its dark crystal scalding from forced casts.\"",
      itemCodexLore: "Chased in gold wire with family heraldry, built for rapid output with zero surge buffer. Once its crown crystal overcharges, hammering before venting detonates the entire circuit.",
      introLine: "\"Hey! My gilded staff's crown is scalding hot and the symposium's at dawn. Vent it, mend it—just don't ruin it!\"",
      reactHappy: "\"Hmph—flawlessly stabilized! Take this purse of silver.\"",
      reactTense: "\"Tch, nerve to ask that much... lucky for you the symposium's tomorrow!\"",
      reactAngry: "\"Take me for a gullible noble!? Keep your hands off it!\"",
      reactBroken: "\"You actually blew up my family crest staff!? Pay the indemnity right now!\""
    },
    marcus_2: {
      guestName: "Caravan Captain · Marcus",
      itemName: "Overcharged Watch Lantern",
      itemLore: "\"A reinforced fog-piercing ward lantern whose core hums with dangerous sparks.\"",
      itemCodexLore: "High-output captain's lantern packed with double mana crystal to cut mountain mist. Its core sits permanently near critical overload and must be calmed before bodywork.",
      introLine: "\"Boss, this watch lantern's spitting sparks—one knock on the cage before settling the core and she'll blow!\"",
      reactHappy: "\"Knew you were the steadiest hand in town! Bringing the whole caravan here!\"",
      reactTense: "\"Steep silver, sure—but staying alive on the pass costs more.\"",
      reactAngry: "\"Gouging a regular like that? I'm out!\"",
      reactBroken: "\"Boom—nothing left but soot... Guild rules say we settle damages, boss.\""
    },
    clara_2: {
      guestName: "3rd-Class Mage · Clara",
      itemName: "Overloaded Research Prism Wand",
      itemLore: "\"A high-purity academy lab wand still crackling with runaway experiment arcs.\"",
      itemCodexLore: "Precision analysis wand issued to 3rd-Class Association researchers. Its prism tip reacts violently to stray vibration unless residual high pressure is bled off first.",
      introLine: "\"Master Richter, help! The lab wand my mentor lent me is humming from an overload—I'm terrified to even touch it!\"",
      reactHappy: "\"Phew—completely quiet again! Here's the lab's silver voucher in full!\"",
      reactTense: "\"Half my stipend gone... still better than facing my mentor!\"",
      reactAngry: "\"I really can't scrape together that much silver...\"",
      reactBroken: "\"Aaaah—my mentor's lab wand shattered!! Association rules require damage compensation...\""
    },
    laufen_bangle: {
      guestName: "High-Speed Mage · Laufen",
      itemName: "Overcharged Gale Bangle",
      itemLore: "\"Gold-and-silver wrist circlet inset with sea-blue wind crystals snapping with static.\"",
      itemCodexLore: "A precision stabilizer worn to steady balance and wind shear during Jilwer dashes. Striking the clasp before bleeding built-up gale pressure shatters every crystal.",
      introLine: "\"Ow ow ow! I chained five Jilwer leaps dodging rain and my wind bangle overheated! Please calm it down!\"",
      reactHappy: "\"Ooh, cool as an evening breeze again! Here's your silver!\"",
      reactTense: "\"Mmm, pricey silver this time—still beats having it blow up!\"",
      reactAngry: "\"Way too steep! Asking Grandpa for a new one would be cheaper!\"",
      reactBroken: "\"Waaah—the sea-blue crystals turned to powder... gotta tally the parts fee...\""
    },
    lukas_compass2: {
      guestName: "Northern Apprentice · Lukas",
      itemName: "Overloaded Monster-Ward Compass",
      itemLore: "\"A caravan-issue threat compass spinning wild and hot after brushing a dense mana zone.\"",
      itemCodexLore: "A step above standard brass compasses, fitted with a sensitive monster-sensing crystal that builds severe pressure when tracking multiple threats.",
      introLine: "\"Master Richter! The caravan's monster compass went haywire outside the walls—the guild pays silver if you save it!\"",
      reactHappy: "\"The ward needle's dead calm again! Thank you—here's the caravan silver!\"",
      reactTense: "\"I'll cover the extra silver myself... saving company gear comes first!\"",
      reactAngry: "\"The caravan quartermaster will never sign off on that fee...\"",
      reactBroken: "\"Oh no—the caravan's ward compass blew! By contract I have to claim the penalty...\""
    },
    denken_watch: {
      guestName: "Imperial Court Mage · Denken",
      itemName: "Stalled Court Astrolabe Watch",
      itemLore: "\"An old silver Imperial timepiece whose reversing hands hum with trapped pressure.\"",
      itemCodexLore: "Carried by Denken for thirty years to read northern mana currents. Decades of hard battles packed overload into its core gears—few watchmakers dare pry the case.",
      introLine: "\"Good evening, Richter. My thirty-year astrolabe watch began running backward under load, and the Court bench is booked solid. Care to try your hand?\"",
      reactHappy: "\"Heh, that crisp tick sounds just like thirty years ago. Well earned silver!\"",
      reactTense: "\"No mercy on pricing even for an old acquaintance, eh? Still, the craft earns its silver.\"",
      reactAngry: "\"Come now—trying to fleece an old man over a pocket watch goes a bit far.\"",
      reactBroken: "\"Pity... even this old timepiece couldn't take the surge. Court rules require the damage fee.\""
    },
    lukas_3: {
      guestName: "Northern Guard · Lukas",
      itemName: "Frost-Bitten Northern Warstaff",
      itemLore: "\"A reinforced hardwood guard staff caked in two stubborn shells of pale plateau frost.\"",
      itemCodexLore: "Lukas's old alder staff reinforced after seasons on the northern road. Plateau blizzards drove magic frost deep into the grain, locking circuits tight until thawed.",
      introLine: "\"Master Richter! A blizzard sealed my warstaff in double hoarfrost and jammed the core—the caravan gave me a real silver stipend!\"",
      reactHappy: "\"Every bit of chill gone! Incredible work—every silver from the caravan is yours!\"",
      reactTense: "\"Past my stipend a bit... still worth it to save this staff!\"",
      reactAngry: "\"The caravan allowance honestly doesn't go that high...\"",
      reactBroken: "\"Snapped brittle in the frost... the caravan contract will dock the loss...\""
    },
    marcus_3: {
      guestName: "Northern Captain · Marcus",
      itemName: "Rime-Locked Caravan Brazier",
      itemLore: "\"A heavy heating lantern keeping an entire convoy warm—frozen outside, boiling within.\"",
      itemCodexLore: "An oversized brass heating lantern with an internal thermal array. Freezing rain encased the frame in ice while trapped heat pushed its core to the brink of detonation.",
      introLine: "\"The blizzard iced our main heater solid while the thermal core's surging! Whole convoy needs it tonight—silver's no issue!\"",
      reactHappy: "\"Warm as a hearth! You just saved the whole convoy—take the silver!\"",
      reactTense: "\"Whew, steep silver... but we freeze without it in this storm.\"",
      reactAngry: "\"Profiteering in a blizzard has its limits, boss!\"",
      reactBroken: "\"Done for—the thermal core blew... Heavy-gear damages aren't going to be cheap.\""
    },
    laufen_2: {
      guestName: "High-Speed Mage · Laufen",
      itemName: "Frost-Surged Night-Watch Lantern",
      itemLore: "\"A featherweight copper lamp frosted razor-sharp from dashing straight through snow squalls.\"",
      itemCodexLore: "Custom-ordered by Denken for Laufen's rooftop runs. Slamming into freezing gusts at Jilwer speed iced the ring solid while sending the core into violent oscillation.",
      introLine: "\"Brrr, freezing! My patrol lantern iced over and surged on the rooftops—Grandpa handed me a heavy silver pouch for you!\"",
      reactHappy: "\"Bright and toasty! Grandpa really picked the right workshop!\"",
      reactTense: "\"Aww, there goes all of Grandpa's silver allowance—still, amazing work!\"",
      reactAngry: "\"Ehh—even Grandpa's pouch won't cover that!? Better take it back first!\"",
      reactBroken: "\"Waaah—the custom Court core cracked... gotta settle the material indemnity...\""
    },
    albrecht_3: {
      guestName: "Academy Mage · Albrecht",
      itemName: "Frost-Sealed Mithril Grimoire Case",
      itemLore: "\"A family heirloom black-leather and mithril codex box frosted at the corners with an overcharged ward lock.\"",
      itemCodexLore: "Carried north by Albrecht to recover ancestral spell manuscripts. Blizzard frost sealed its mithril corners while the anti-theft lock surged into volatile overload.",
      introLine: "\"Richter! This mithril grimoire case picked up double frost and an overloaded ward lock up north—save the manuscript inside and I'll pay handsomely!\"",
      reactHappy: "\"Ward disarmed to perfection and the pages untouched! You've earned every silver!\"",
      reactTense: "\"Tch, ruthless timing on that fee... fine, for saving the codex!\"",
      reactAngry: "\"Even in a pinch that quote is outrageous! I'll try the Association head bench!\"",
      reactBroken: "\"The ward lock blew the entire mithril case apart!? By noble contract you owe indemnity!\""
    },
    clara_3: {
      guestName: "3rd-Class Mage · Clara",
      itemName: "Frosted Survey Star-Quill Kit",
      itemLore: "\"Association northern-barrier mapping quill and ink case, crusted in frost with a trembling ink bladder.\"",
      itemCodexLore: "Mithril survey kit issued to plateau barrier mappers to transcribe blizzard ley lines directly to vellum. Sub-zero gales sealed it twice over.",
      introLine: "\"Master Richter! Back from northern barrier mapping—my Association star-quill froze shut and the ink core's surging. The guild approved a full silver budget!\"",
      reactHappy: "\"The starlight ink's glowing again! Here's the full Association silver budget!\"",
      reactTense: "\"Right down to the last copper of my budget... way better than missing my report!\"",
      reactAngry: "\"Th-that's way over the Association voucher ceiling—I can't sign for it!\"",
      reactBroken: "\"The star-ink bladder burst across the whole case... the Association will deduct damages...\""
    },
    albrecht_boss: {
      guestName: "Guild Envoy · Albrecht",
      itemName: "[Audit] Dual-Core Trial Staff",
      itemLore: "\"A secret Association prototype linking two high-pressure amplifier cores in fierce conflict.\"",
      itemCodexLore: "Experimental dual-crystal staff forged by the Continental Magic Association. Plagued by cross-core interference and plateau frost, it serves as the opening test of Äußerst's Grand Audit.",
      introLine: "\"The Continental Magic Association selected your shop for audit! This dual-core trial staff carries twin surges and frost—master it and the guild pays rich silver!\"",
      reactHappy: "\"Unbelievable... Even the chief guild artisans couldn't tame that dual circuit! Take the full silver purse!\"",
      reactTense: "\"Hmph, driving a hard bargain as expected... yet craftsmanship like this earns its silver.\"",
      reactAngry: "\"Even on an Association tab I won't sign off on robbery! Audit aborted!\"",
      reactBroken: "\"Chain-detonation across both cores... Penalty on a guild prototype is no joke!\""
    },
    clara_boss: {
      guestName: "Examiner's Aide · Clara",
      itemName: "[Audit] Mythic Array Analysis Wand",
      itemLore: "\"An examiner's private relic holding a fragment of a Mythical Era analysis array under extreme crystal pressure.\"",
      itemCodexLore: "Used by a First-Class Mage Exam proctor to dissect ancient northern labyrinths. Encased in deep ancient hoarfrost while its core pulses near rupture.",
      introLine: "\"Master Richter! The examiner set aside over five silver to ask you to stabilize this frost-bound Mythic analysis wand!\"",
      reactHappy: "\"The examiner's going to be floored by this stability! Here's the full Association silver grant!\"",
      reactTense: "\"Bottom of the audit grant... but it's flawless—thank you so much!\"",
      reactAngry: "\"Th-that blows past the Association ceiling—I'm not allowed to sign!\"",
      reactBroken: "\"The ancient crystal shattered... How do we settle the Association liability clause...\""
    },
    laufen_boss: {
      guestName: "High-Speed Mage · Laufen",
      itemName: "[Audit] Imperial Jilwer Relic Case",
      itemLore: "\"A heavy mithril vault sealing lost Imperial notes on Jilwer, torn by twin gale surges and century frost.\"",
      itemCodexLore: "Acquired by Denken from the old Imperial capital, said to hold an archmage's original annotations on high-speed movement. Twin gale overloads and deep frost make it treacherous—and lucrative.",
      introLine: "\"Uncle Richter! Grandpa heard tonight's your Grand Audit and sent me over with this heavy Imperial Jilwer case—six full silver in the budget!\"",
      reactHappy: "\"Whoa—a warm breeze drifted right out when it clicked open! Grandpa says every silver's yours!\"",
      reactTense: "\"Whew, driving a tough bargain, Uncle... still, spotless work—Grandpa won't mind!\"",
      reactAngry: "\"Ehh—that's even more than Grandpa's whole pouch! Let me run back and ask him first!\"",
      reactBroken: "\"Waaah—the Imperial ward lock exploded... Court-grade indemnity is going to hurt!\""
    },
    denken_boss: {
      guestName: "Imperial Court Mage · Denken",
      itemName: "[Relic] Imperial Crescent Staff",
      itemLore: "\"An heirloom crimson-ebony court staff crowned in gold, cradling a breathing violet star-crystal.\"",
      itemCodexLore: "Passed through generations of Imperial Court archmages. Beneath its gilded crescent crown sleeps a century of pressure and frost—stabilizing it writes an artisan's name into Äußerst lore.",
      introLine: "\"Leave the finale to this old man, Richter. Decades of surge and frost weigh on this Imperial relic—tame it and eight silver of Court reward is yours. Show me what this workshop is made of!\"",
      reactHappy: "\"Hahaha! Magnificent! This century-old staff has never felt steadier—take this Court silver with pride!\"",
      reactTense: "\"Heh, not even an old friend gets a discount, eh? Still, hands like yours are worth every silver.\"",
      reactAngry: "\"Easy now—even an Imperial Court purse has limits against a quote that wild.\"",
      reactBroken: "\"A shame... a century's mana load is truly unforgiving. Court indemnity stands—regroup and try another night.\""
    },
    marcus_charm_n1: {
      guestName: "Caravan Guard · Marcus",
      itemName: "Old Brass Caravan Warming Clasp",
      itemLore: "\"A faint caravan serial sits inside the pin—its warming stone barely big enough for one pair of cold apprentice hands.\"",
      itemCodexLore: "An old-issue bronze cloak clasp handed to greenhorn caravan guards. The front crest is worn smooth by pass gravel, yet the pin was filed dull so it wouldn't snag a thin novice robe.",
      introLine: "\"Boss, coax a little warmth back into this old clasp... Don't ask who it's for. Got a greenhorn on his first run north whose fingers shake before dawn.\"",
      reactHappy: "\"Just warm enough—won't scald his fingers or snag a collar. Steady craft, boss. Keep the coppers!\"",
      reactTense: "\"Tch, fixing a hand-me-down clasp for the kid cost more than I figured... fair enough, take it.\"",
      reactAngry: "\"That much for an old bronze pin from the bottom of a crate? I'll sort it back at camp!\"",
      reactBroken: "\"Hey now, the warming stone burst right in two!? What am I supposed to toss the kid tomorrow...\""
    },
    clara_quill_n1: {
      guestName: "Apprentice Mage · Clara",
      itemName: "Borrowed Silver-Inlaid Quill",
      itemLore: "\"Snow-owl plume banded in tarnished silver, carrying the sharp scent of rare Prussian-blue exam ink.\"",
      itemCodexLore: "Originally a noble scholar's drafting quill from the Äußerst academy. The crest on the butt looks deliberately filed down, leaving only crisp traces of expensive Prussian-blue ink in the channel.",
      introLine: "\"Master Richter, this quill turned up on my study desk this morning with no note—it writes like a dream, and I went and bent the nib! Please help me fix it before I return it!\"",
      reactHappy: "\"Even finer ink flow than when I found it! Now I can set it right back on the desk in good conscience!\"",
      reactTense: "\"Ooh, a little steep... but it's someone's precious quill, so I can't cut corners!\"",
      reactAngry: "\"I really can't scrape that together... guess I'll have to find the owner and apologize in person...\"",
      reactBroken: "\"Eek!? The silver nib snapped clean off... This belongs to some senior I don't even know...\""
    },
    lukas_lantern_n2: {
      guestName: "Northern Apprentice · Lukas",
      itemName: "Captain's Spare Watch Lantern",
      itemLore: "\"A heavy brass watch lantern with hemp-wrapped bail and a captain's double-riveted baffle.\"",
      itemCodexLore: "Once Marcus's personal spare storm lamp, now pressed into an apprentice's hands. The base still smells of mountain pine resin, though its crystal hums hot after months locked in a wagon chest.",
      introLine: "\"Master Richter! Captain Marcus grumbled all week that I'm clumsy, then shoved his spare watch lantern at me for my first night shift—and the crystal surged the moment I lit it!\"",
      reactHappy: "\"Steady as daylight! I won't let the captain down on my watch tonight!\"",
      reactTense: "\"Oof, ate most of my silver... still better than ruining the captain's spare lamp!\"",
      reactAngry: "\"I honestly can't pay that much—Captain Marcus is going to chew my ear off...\"",
      reactBroken: "\"Whoa—Captain Marcus's spare core exploded!? Caravan rules say I have to tally the damages...\""
    },
    albrecht_wand_n2: {
      guestName: "Academy Mage · Albrecht",
      itemName: "\"Unclaimed\" Academy Reading Wand",
      itemLore: "\"A slim ice-blue reading wand smelling faintly of lavender oil, smudged with Prussian-blue ink.\"",
      itemCodexLore: "An ordinary student prism wand pushed into overload by an ambitious analysis array. Half a wrap of fine linen around the grip betrays a younger mage's smaller hands.",
      introLine: "\"Ahem... I picked up some clumsy underclassman's reading wand in the academy hall. Left surging like this it's a hazard—stabilize it on my tab and keep quiet about it.\"",
      reactHappy: "\"Hmph—passably regulated. Take the silver, and don't breathe a word about who brought it in.\"",
      reactTense: "\"Charging that much for a plain student wand... fine, take it!\"",
      reactAngry: "\"You want that much silver for a wand I picked off the floor? Serves me right for bothering!\"",
      reactBroken: "\"You shattered the prism!? How am I supposed to set this back on her desk now... pay the indemnity!\""
    },
    klug_watch_n2: {
      guestName: "White Tower Artisan · Klug",
      itemName: "White Tower's Rejected Regulator Watch",
      itemLore: "\"An antique regulator watch flagged 'non-standard, uncalibratable' by White Tower's modern jig.\"",
      itemCodexLore: "Brought across the lane after White Tower's standardized tuning array failed to read its hand-cut tolerances. Every tooth carries an older watchmaker's deliberate quirks.",
      introLine: "\"Don't misunderstand, Senior Richter. This old regulator's gear tolerances are entirely hand-cut—hardly worth re-indexing White Tower's rigs. If old-school feel is your pride, the silver is yours.\"",
      reactHappy: "\"...You actually steadied an off-spec hairspring entirely by hand. Fair silver—your bench earns a measure of respect.\"",
      reactTense: "\"Old-school pricing hits steeper than White Tower's, I see. Still, the beat is true—take your silver.\"",
      reactAngry: "\"That fee drastically overvalues nostalgia. I'll reclaim the piece and settle it elsewhere.\"",
      reactBroken: "\"So even a veteran's touch couldn't tame the off-spec surge. By street custom, I'll log the damage indemnity.\""
    },
    laufen_watchlid_n2: {
      guestName: "High-Speed Mage · Laufen",
      itemName: "Borrowed Old Silver Watch Casing",
      itemLore: "\"A spare silver watch shell engraved inside with a worn Weise crest, humming with faint Court pressure.\"",
      itemCodexLore: "Kept deep in Denken's desk drawer, its rim worn glossy by decades of thumbprints. Whenever the north wind turns cold, the old man sits staring silently at its engraving.",
      introLine: "\"Shh—keep your voice down! I swiped Grandpa's spare silver watch case while he napped. He's been staring north all week and he'd never bother fixing a crack himself—please mend it quick!\"",
      reactHappy: "\"Clicks shut like magic! I'll Jilwer it right back into his drawer before he wakes up—thanks, Uncle!\"",
      reactTense: "\"Aww, there goes my secret pastry stash... totally worth it if Grandpa never notices!\"",
      reactAngry: "\"Whaaat—my secret savings don't stretch that far! Better slip it back before he wakes!\"",
      reactBroken: "\"Waaah—the silver shell split wide open!? Grandpa's definitely going to notice now... dock the damages...\""
    },
    marcus_alder_n3: {
      guestName: "Northern Captain · Marcus",
      itemName: "Rescued Frost-Split Alder Staff",
      itemLore: "\"A twine-wrapped alder staff split deep by valley hoarfrost, an old brass clasp still knotted to its grip.\"",
      itemCodexLore: "The apprentice who owns this staff is currently laid up at the infirmary after blocking a winter beast's strike to save a supply wagon. Marcus rode straight through the gale to save the wood before dawn.",
      introLine: "\"Forget the snow on my coat, boss—Lukas took a frost-blast guarding the rear axle and keeps muttering about his stupid wooden staff from his cot. Name your silver; don't let it die tonight!\"",
      reactHappy: "\"Tougher than before! I'll set it by his cot before sunup—keep every silver, don't argue!\"",
      reactTense: "\"Whew, steep silver... still worth it if the kid wakes up grinning.\"",
      reactAngry: "\"Gouging me over a wounded kid's alder stick in a snowstorm? Low blow, boss!\"",
      reactBroken: "\"Frozen too deep to save after all... Fine, take the damages by custom. I'll figure out what to tell him at dawn.\""
    },
    klug_grimoire_n3: {
      guestName: "White Tower Artisan · Klug",
      itemName: "White Tower's Jammed Dual-Band Codex",
      itemLore: "\"An Imperial dual-band codex whose frost-locked clasp only jammed tighter under White Tower's modern rigs.\"",
      itemCodexLore: "White Tower boasted it could clear any high-tier order overnight—until this northern blizzard proved otherwise. Past midnight, Klug crossed the empty snowy lane alone with a heavy pouch of silver.",
      introLine: "\"...Nobody saw me cross the lane. Three standardized White Tower arrays only locked this dual-band codex tighter. It's due at the Association by dawn—the extra silver pays for your silence.\"",
      reactHappy: "\"...Not even a hair's dent on the antique vellum. Every silver is yours, Senior Richter—I owe you tonight.\"",
      reactTense: "\"Steep enough to earn your silence, alright. The codex survived—here's every coin.\"",
      reactAngry: "\"Swallowing my pride doesn't mean paying ransom. Good night!\"",
      reactBroken: "\"...Even this old oak bench couldn't tame a dual-band backlash. We settle by Association indemnity terms.\""
    },
    denken_compass_n3: {
      guestName: "Imperial Court Mage · Denken",
      itemName: "Northern Weise-Road Arcane Compass",
      itemLore: "\"An old Imperial bearing compass calibrated not to true north, but straight toward the golden-sealed city of Weise.\"",
      itemCodexLore: "Cast by the same Imperial watchmaker who built Denken's silver astrolabe. After decades asleep in a trunk, its frost-seized bearings are being awakened for one long journey north.",
      introLine: "\"Snow's getting deeper, Richter. This old compass tuned to the Weise road sat too long in my trunk—frosted spindle, surging core. True its needle for an old man before I head north.\"",
      reactHappy: "\"Heh, locks straight toward my old home up north again. Gladly paid silver.\"",
      reactTense: "\"Not even a parting discount for an old compass, eh? Still, accuracy like that earns its silver.\"",
      reactAngry: "\"Come now—even an old man preparing for the north won't swallow a quote that wild.\"",
      reactBroken: "\"A pity—even brass grows brittle in a northern gale... Court damages stand by custom.\""
    },
    klug_boss: {
      guestName: "White Tower Artisan · Klug",
      itemName: "[Audit] Imperial Twin-Ring Resonator",
      itemLore: "\"An Imperial twin-ring resonator assigned to White Tower, counter-wound wind crystals locked against century frost.\"",
      itemCodexLore: "Listed on White Tower's own Grand Audit roster—yet Klug carried it straight across the lane in full lamplight, trusting the scarred earth-mage bench that preserves old grain instead of wiping it clean.",
      introLine: "\"Came through the front door this time, Senior Richter. The Association assigned this twin-ring Imperial relic to White Tower—but we both know whose bench on this lane can stabilize it without erasing its original grain.\"",
      reactHappy: "\"...Both harmonic rings sit calm as still water. I'm not keeping a single copper of the guild bounty—every silver belongs to this night-lantern shop!\"",
      reactTense: "\"Not even a neighbor's discount for a fellow craftsman... Fair enough—those hands earned an audit fee.\"",
      reactAngry: "\"Much as I respect your bench, that quote shoots well past the Association audit cap.\"",
      reactBroken: "\"The twin resonance shattered anyway... Some Imperial relics refuse to bend. By Association rule, we tally damages.\""
    }
  },

  CUSTOMER_REACTIONS_BY_GUEST: {
    rough: {
      lukas: "\"Well, it definitely works again... seams feel a little rough, though. Maybe less rush next time? Full contract fee as agreed!\"",
      clara: "\"Phew, ready in time... the joints look a bit hasty, though a deal's a deal—here's the full pay!\"",
      marcus: "\"Hah, bold patch job, boss—a bit coarse to the touch, but tough enough for the road. Coin as agreed!\"",
      albrecht: "\"Tch... what an eyesore of a rough seam. Still, it functions per contract—I won't short you a copper.\"",
      laufen: "\"Hmm, looks a tiny bit rushed, though the mana flows fine~ Contract kept, here's your pay!\"",
      denken: "\"Heh, hurried hands today, Richter—a shade rough around the edges. Yet the contract holds, and so does my silver.\"",
      klug: "\"...The seam tolerances are nowhere near White Tower's gauges, Senior. Still, the core holds per contract—I won't short you a single copper.\""
    },
    masterwork: {
      lukas: "\"Whoa... the balance and sheen feel even better than brand new! Please take this keepsake from my pack!\"",
      clara: "\"Th-this is Fine artisan work, isn't it!? I'm telling everyone at the Association about this shop—please accept this gift!\"",
      marcus: "\"Well I'll be! That steady mana hum screams master craft! Rare sight on any road—keep this for a tight spot!\"",
      albrecht: "\"...Such warm Fine luster from an alley bench? I misjudged you. You've earned your name in Äußerst.\"",
      laufen: "\"Amazing! Feels warm and silky smooth—Grandpa's going to be shocked! Here's a little extra thank-you~\"",
      denken: "\"Oh? Fine craftsmanship with real temper... Richter, your hands carry the weight of a true veteran now.\"",
      klug: "\"Wait... without erasing a single original rune, you pulled Fine-grade resonance purely by earth-regulation and hand chamfering? Senior, tonight is yours.\""
    },
    legend: {
      lukas: "\"Good heavens... it's humming like the staff came alive!? I've never seen a true Masterwork in my life—let me tell the whole road!\"",
      clara: "\"Th-that crystal-clear resonance... Is this a real 'Masterwork' from the textbooks!? Tonight is unbelievable!\"",
      marcus: "\"Mercy... thirty winters on the northern roads and this is the first Masterwork I've seen born in front of my eyes! Worthy of city legend!\"",
      albrecht: "\"...Speechless. This goes far beyond a repair contract—it's a true Masterwork rarely glimpsed in our era. I'll record tonight in the Association minutes.\"",
      laufen: "\"Whoa—was that spark just now real!? Felt like time froze for a heartbeat! Uncle, you just forged a Masterwork!!\"",
      denken: "\"...A glow I haven't seen in years. To witness an unrepeatable Masterwork born in a rainy Äußerst alley—Richter, this piece deserves to be remembered.\"",
      klug: "\"...Impossible... Three White Tower rigs missed that hidden harmonic, and it came alive on a scarred oak bench? So a true Masterwork can't be calculated from a manual after all...\""
    }
  },

  ORDER_LINKS: {
    marcus_charm_n1: {
      from_lukas_fine: {
        introLine: "\"Boss, a greenhorn in my convoy walked back to camp grinning like a fool over how smooth his patched gear feels... Save the questions—coax some warmth into this old clasp for me.\"",
        richterNote: "\"...'A greenhorn in the convoy,' huh. Pin filed dull so it won't tear a thin robe—looks like that alder staff's owner has someone quietly watching his back.\""
      },
      from_lukas_bad: {
        introLine: "\"Boss, a greenhorn from our squad came back from this alley pale as chalk earlier... Don't botch this old warming clasp too—keep your hands steady.\"",
        richterNote: "\"...Botched the rookie's gear, yet the captain still brings an old clasp to test my hands. Best keep them steady.\""
      },
      from_lukas_any: {
        introLine: "\"Boss, coax a little warmth back into this old brass clasp... Don't ask who it's for. Got a greenhorn on his first run north whose fingers shake before dawn.\"",
        richterNote: "\"...'Fingers shake before dawn,' huh. That alder practice staff earlier still had nervous cold sweat on the grip.\""
      }
    },
    lukas_1: {
      from_marcus_charm: {
        introLine: "\"Master Richter! Captain Marcus just tossed me this toasty old bronze clasp calling it 'wagon clutter'... Oh, and my alder practice staff cracked—could you patch it up too?\"",
        richterNote: "\"...The pine resin on that collar clasp isn't even dry yet. Loudest grumbler in the caravan, quickest hands to help.\""
      }
    },
    lukas_lantern_n2: {
      from_marcus_fine: {
        introLine: "\"Master Richter! Captain Marcus actually muttered by the campfire that your brass work is 'rock-solid'—then shoved his spare watch lantern at me for my first night shift, and the core surged!\"",
        richterNote: "\"...Same double-riveted baffle marks as Marcus's storm lantern. Guess the kid made the squad after all.\""
      },
      from_marcus_bad: {
        introLine: "\"Um... Master Richter, Captain Marcus gave me his spare watch lantern, though he told me to stand right at the counter so the crystal doesn't blow like last time... Please hold it steady!\""
      },
      from_n1_any: {
        introLine: "\"Master Richter! The gear you patched held up so well past the pass that Captain Marcus handed me his spare watch lantern for night shift—except it started humming hot right away!\"",
        richterNote: "\"...Base still smells of northern pass resin. A caravan veteran doesn't lend his spare lamp to anyone he hasn't accepted.\""
      }
    },
    marcus_2: {
      from_lukas_fine: {
        introLine: "\"Hah, boss! The kid wouldn't shut up about your bench all down the ridge, and handled his first night watch without flinching. My watch lantern's spitting sparks—work your same magic!\""
      },
      from_lukas_bad: {
        introLine: "\"Boss, Lukas trudged back to camp pale and empty-handed last night, so I had to loan him spare kit... My watch lantern's sparking—hoping your hands are steadier tonight.\""
      },
      from_lukas_any: {
        introLine: "\"Boss, the kid's patched alder gear didn't even creak through last night's hail—now my own watch lantern's spitting sparks. Settle her down the usual way!\""
      }
    },
    lukas_compass2: {
      from_marcus_compass_fine: {
        introLine: "\"Master Richter! Captain Marcus said his old pass compass swings truer than brand new now, so the moment our threat compass went haywire he sent me straight here—the guild's paying silver!\""
      },
      from_marcus_n1: {
        introLine: "\"Master Richter! Captain Marcus warned me never to let flashy avenue shops touch a caravan compass—bring it straight under the two night lanterns. This threat needle's spinning wild!\""
      }
    },
    marcus_alder_n3: {
      from_lukas_fine: {
        introLine: "\"Forget the snow on my coat, boss—Lukas blocked a winter beast's frost-strike for the wagon, and that brass hoop you hammered tight kept it from splintering in his face! He's in the infirmary asking for his stick—save it before dawn!\"",
        richterNote: "\"...Plain alder shouldn't survive a plateau beast, and it wasn't just my brass hoop that held. The kid didn't let go in the snow—this staff doesn't die tonight.\""
      },
      from_lukas_any: {
        introLine: "\"Forget the snow on my coat, boss—Lukas took a frost-blast guarding the rear axle and the first thing he asked on his cot was whether the alder staff you mended survived. Name your silver—keep it whole!\"",
        richterNote: "\"...That worn-smooth warming clasp is still knotted to the grip, faintly warm. Come morning, this stick has more northern miles to walk.\""
      }
    },
    lukas_3: {
      from_marcus_rescue: {
        introLine: "\"Master Richter! I woke up in the infirmary and found my alder staff propped right beside my cot while Captain Marcus pretended he knew nothing... Then the blizzard frosted it twice over on the walk back—please help one more time!\"",
        richterNote: "\"...Same alder stick back on my bench twice in one week, feeling heavier in the hand each time. That old guard captain won't have much left to teach him soon.\""
      },
      from_marcus_lamps: {
        introLine: "\"Master Richter! Thanks to the storm lamps and brazier you fixed, our whole convoy made it through the snow squall—Captain Marcus handed me silver to get my frosted warstaff sorted right here!\""
      }
    },
    clara_quill_n1: {
      from_albrecht_ink: {
        introLine: "\"Master Richter, this silver-banded quill showed up quietly on my study desk—the ink flows fine as a senior's noble stock, and I went and bent the nib! Please help me fix it fast!\"",
        richterNote: "\"...Exact same rare Prussian-blue ink in the channel, and the crest on the barrel filed smooth. Looks like this city has one more sharp-tongued noble with a soft streak.\""
      }
    },
    albrecht_inkpen: {
      from_clara_quill: {
        introLine: "\"Ahem... no questions! My usual silver-banded quill 'mysteriously went missing,' forcing me to dig out this leaking spare for my manuscript—fix it quick before anyone sees me here.\"",
        richterNote: "\"...'Mysteriously went missing,' right. Just fixed a crest-filed Prussian-blue quill for a frantic novice ten minutes ago. Better kept to myself.\""
      }
    },
    albrecht_wand_n2: {
      from_clara_fine: {
        introLine: "\"Ahem... Word reached me a clumsy underclassman got her prism stabilized smoother than new here. I 'happened to find' her overloaded reading wand in the hall—put it on my tab and say nothing.\"",
        richterNote: "\"...Lavender hand oil on the shaft, plus the exact fine twine wrap I knotted for that novice two nights ago. Even he doesn't believe he 'found it in the hall.'\""
      },
      from_clara_bad: {
        introLine: "\"Hmph... Heard an academy junior ran back to the dorm in tears from this alley. I picked up this overloaded reading wand in the corridor—mind your pressure this time and don't repeat that blunder.\""
      },
      from_clara_any: {
        introLine: "\"Ahem... I picked up some careless underclassman's reading wand in the academy corridor, analysis array surging wild. Stabilize it on my tab—no questions asked.\"",
        richterNote: "\"...Fine linen wrap and lavender oil on the grip—plainly that apprentice girl's wand. Sharp tongue, remarkably prompt with silver.\""
      }
    },
    clara_2: {
      from_albrecht_wand: {
        introLine: "\"Master Richter! My lost reading wand mysteriously appeared back on my desk this morning—already fixed, and smelling faintly of your pine resin! So when my mentor's lab wand surged, I ran straight here!\"",
        richterNote: "\"...Recognized my workbench resin, still has no clue who paid the silver. Some kindnesses travel farther left unnamed.\""
      },
      from_albrecht_staff_fine: {
        introLine: "\"Master Richter! Even Senior Albrecht—who never praises anyone—was muttering in the corridor that his gilded staff never felt steadier! My mentor's lab wand just surged—please save it!\""
      }
    },
    albrecht_1: {
      from_inkpen_fine: {
        introLine: "\"Hmph—that drafting quill hasn't skipped a line since leaving your bench. Since an alley shop has some actual merit, let's see how you handle my scalding family crest staff before tomorrow's symposium!\""
      },
      from_clara_exam_fine: {
        introLine: "\"Hey! That academy novice hasn't stopped singing this dingy shop's praises since passing her exam—my gilded staff's crown is overcharged for tomorrow's symposium. Show me if the hype is real!\""
      }
    },
    klug_watch_n2: {
      from_academy_fine: {
        introLine: "\"Several academy mages walked straight past White Tower's window into your lane tonight, Senior Richter. Here's an off-spec hand-cut regulator not worth re-indexing our rigs for—let's see what earned the talk.\"",
        richterNote: "\"...Claims White Tower's queue was busy, yet the balance staff carries three fresh jam marks from a modern resonance tester. Young pride runs thin.\""
      },
      from_n1_academy: {
        introLine: "\"Don't misunderstand, Senior Richter. I hear academy quills and wands have been drifting down this alley—this antique regulator's tolerances are entirely hand-cut, hardly worth White Tower's time. Care to try?\"",
        richterNote: "\"...Hand-cut gear teeth never fit standardized dies. White Tower moves fast, sure—but this city is full of stubborn fifty-year quirks.\""
      }
    },
    klug_grimoire_n3: {
      from_watch_fine: {
        introLine: "\"...Nobody saw me cross the lane. I inspected that regulator watch under White Tower's highest lens—not a single tool scar. My arrays only locked this Imperial dual-band codex tighter; double silver if you save it by dawn.\"",
        richterNote: "\"...White Tower's cold signboard still glares through the snow, while its owner slips alone through my back door. Fair enough—silver taken, nothing seen.\""
      },
      from_watch_bad: {
        introLine: "\"...Forget the regulator watch. This Imperial dual-band codex is due at the Association by dawn and three White Tower rigs jammed it solid—yours is the last lamp burning on this street. Keep steady.\""
      },
      from_watch_any: {
        introLine: "\"...Nobody saw me cross the lane. After seeing how you tamed that old regulator watch, I knew only one bench could crack this frost-locked dual-band codex before dawn. The extra silver buys your silence.\"",
        richterNote: "\"...Willing to swallow his pride in a blizzard just to keep a client's antique codex whole—maybe the kid across the street isn't purely a merchant after all.\""
      }
    },
    albrecht_3: {
      from_klug_grimoire: {
        introLine: "\"Richter... The Association's other dual-band codex came back from White Tower this morning smelling unmistakably of your northern pine resin. Spare the act—save my frosted family mithril case too!\"",
        richterNote: "\"...Guess the pine resin on this bench carries farther than I thought. Still, if the noble boy didn't expose him, neither will I.\""
      },
      from_clara_survey: {
        introLine: "\"Richter! Clara returned from northern barrier mapping with her star-quill gleaming like new—my ancestral mithril grimoire case picked up double frost in the same gale. Save the pages and name your silver!\""
      }
    },
    clara_3: {
      from_albrecht_help: {
        introLine: "\"Master Richter! Before I left for the northern survey, Senior Albrecht unexpectedly tucked a warm scarf and your workshop's address card into my pack—my star-quill froze solid, and the Association funded silver!\"",
        richterNote: "\"...Looks like that proud academy senior finally learned when quiet help matters more than grand talk.\""
      }
    },
    albrecht_boss: {
      from_klug_scent: {
        introLine: "\"The Association selected your shop for audit—truth be told, the codex White Tower returned this morning bore your unmistakable earth-rune chamfering, and the proctors spotted it at once. Tame this dual-core trial staff!\""
      },
      from_clara_report: {
        introLine: "\"Clara's northern survey passed the examiners without a single revision, and she insisted your bench belonged on tonight's Grand Audit roster! Don't embarrass me on this twin-surge trial staff!\""
      }
    },
    clara_boss: {
      from_albrecht_cosign: {
        introLine: "\"Master Richter! Senior Albrecht and I co-signed the examiner's recommendation in the exact same Prussian-blue ink—the proctor approved over five silver for you to stabilize this Mythic analysis wand!\"",
        richterNote: "\"...That Prussian-blue ink again. One sharp-tongued, one meticulous—and together they pushed this corner shop onto the Grand Audit roster.\""
      }
    },
    klug_boss: {
      from_grimoire_fine: {
        introLine: "\"Came through the front door this time, Senior Richter. The guild proctors called that blizzard codex the cleanest stabilization of the year—I won't steal credit that belongs on this oak bench. Take this Imperial twin-ring audit relic.\"",
        richterNote: "\"...Handing Grand Audit credit straight across the lane—White Tower's signboard will probably last a good long while under him. These two lanterns earned their oil tonight.\""
      },
      from_klug_prev: {
        introLine: "\"Walked right through the front door in full lamplight, Senior Richter. Let the lane gossip all it likes—this Imperial twin-ring audit relic belongs on the one bench that won't erase its original grain.\"",
        richterNote: "\"...From slipping through snow at the back door to walking in the front—only took two nights. Times turn, yet honest craft holds.\""
      }
    },
    denken_watch: {
      from_laufen_lid_fine: {
        introLine: "\"Good evening, Richter. Opened my desk drawer this morning to find my old Weise silver casing snapping shut like new, smelling of pine resin and earth-rune solder—Laufen never could hide a secret, so I brought the real movement to her accomplice.\"",
        richterNote: "\"...So the old man spotted the mended watch shell right away. One sneaking around out of worry, the other smiling and playing blind—ordinary evenings in this city.\""
      },
      from_laufen_lid_any: {
        introLine: "\"Good evening, Richter. Funny thing—my spare silver watch shell smelled distinctly of your pine resin this morning. Since you already patched Laufen's contraband, care to steady the reversing movement itself?\"",
        richterNote: "\"...Didn't call the girl out once—just brought the actual watch over instead. Old fox stays an old fox.\""
      },
      from_laufen_pin_fine: {
        introLine: "\"Good evening, Richter. Laufen hasn't lost her cloak on a chimney all week thanks to your clasp work—steady enough to entrust my thirty-year astrolabe watch tonight.\""
      }
    },
    laufen_watchlid_n2: {
      from_denken_watch: {
        introLine: "\"Shh—keep your voice down! Grandpa's been smiling at his fixed astrolabe watch all day, yet the spare Weise silver casing in his drawer is cracked... I snuck it out while he napped—please patch it quick!\"",
        richterNote: "\"...An old Weise crest worn glossy by thumbprints inside the lid. The old man's already thinking of heading north—and even this girl sensed it.\""
      }
    },
    denken_compass_n3: {
      from_watch_and_lid_fine: {
        introLine: "\"Snow's getting deeper, Richter. My watch ticks like thirty years ago and even the spare casing Laufen snuck out fits like new—this Weise-road compass was cast by the same hand, and I trust no other bench before heading north.\"",
        richterNote: "\"...Needle ignores true north and locks dead onto that golden-sealed city. Truing this spindle is the least an old acquaintance can do.\""
      },
      from_laufen_worry: {
        introLine: "\"Snow's getting deeper, Richter. Laufen's been darting across rooftops twice as hard pretending she hasn't noticed me packing for the north... True this old Weise compass for me quietly before dawn.\"",
        richterNote: "\"...Calls it a routine calibration, yet the brass bezel is polished spotless. The old man's mind is set on that northern road.\""
      },
      from_watch_any: {
        introLine: "\"Snow's getting deeper, Richter. That astrolabe watch hasn't missed a beat since leaving your bench—time to wake up its matching Weise-road compass from the bottom of my trunk.\""
      }
    },
    laufen_2: {
      from_denken_compass: {
        introLine: "\"...Brrr, freezing out there. I saw that old Weise compass freshly polished on Grandpa's desk, so he really is leaving north... Uncle, make this night-watch lamp shine extra steady—I want to walk beside him a little longer.\"",
        richterNote: "\"...Breezy as a rooftop gust every other day, yet goes quiet the moment the north comes up. Better tune this core extra steady—don't let the wind take it tonight.\""
      },
      from_watchlid_secret: {
        introLine: "\"Hehe, Grandpa never mentioned the silver watch shell—just left an extra plate of sweet pastries outside my door and handed me silver to get my frosted patrol lamp fixed here!\""
      }
    },
    laufen_boss: {
      from_weise_prep: {
        introLine: "\"Uncle Richter... Grandpa said before he walks north to Weise, he wants my Jilwer sharp enough to cross any snowstorm on my own—and only your night-lantern bench should open this Imperial case.\""
      }
    },
    denken_boss: {
      from_full_weise_kit: {
        introLine: "\"Leave the finale to this old man, Richter. Watch ticking true, Weise compass pointing dead north—only this century-old Court staff remains before my road begins. Eight full silver to send me off steady!\"",
        richterNote: "\"...Watch, compass, and now the heirloom Court staff—the old man put his last three pieces before the road across this corner bench. Fine then. Let's light the last mile.\""
      },
      from_klug_respect: {
        introLine: "\"Heh, even that proud young master from White Tower tipped his hat to your lanterns tonight. Leave the finale to an old man, Richter—let this century-old Court staff seal your Grand Audit!\""
      },
      from_weise_any: {
        introLine: "\"Heh—between Laufen's smuggled silver casing, my watch, and that Weise compass, half my northern pack passed across this bench. Let my heirloom Court staff test your true mettle for the finale!\""
      }
    }
  },

  MILESTONE_VIGNETTES: {
    night1Clear: [
      {
        speaker: "Laufen",
        text: "\"Congrats on clearing Night 1~! Grandpa says the Association symposium tomorrow brings tons of overcharged staves paying real silver—save coin for rent before picking tools or expansions!\""
      },
      {
        speaker: "Denken",
        text: "\"Call these sixty coppers an old man's tea investment. Still, Richter—a sleek White Tower workshop just opened across the lane. The younger generation has its eyes on this street.\""
      },
      {
        speaker: "White Tower Artisan · Klug",
        text: "\"Pardon the intrusion, Senior Richter. I'm Klug, newly opened across the street. Your old-school feel is admirable, though Äußerst prefers modern standardized speed now. May the nights ahead treat us well.\""
      },
      {
        speaker: "Richter",
        text: "\"...I've kept these two lanterns burning for years. Takes more than a fresh signboard to snuff them out. We'll see.\""
      }
    ],
    night2Clear: [
      {
        speaker: "White Tower Artisan · Klug",
        text: "\"You held every single overcharged symposium rush steady... Perhaps I underestimated what an older artisan's bench can weather.\""
      },
      {
        speaker: "White Tower Artisan · Klug",
        text: "\"Still, a northern cold snap hits tomorrow—hoarfrost and Imperial resonant cores all at once. Don't let those practiced hands freeze up.\""
      },
      {
        speaker: "Richter",
        text: "\"...Human magic was made to be analyzed and rewritten. Frost or resonance—take it apart and mend it.\""
      }
    ],
    bossClear: [
      {
        speaker: "Denken",
        text: "\"Sixteen silver on the Grand Audit without flinching... Richter, you didn't just hold your signboard—you gave this night-lantern shop a craftsman's pride rare in Äußerst.\""
      },
      {
        speaker: "White Tower Artisan · Klug",
        text: "\"...I misread you. Staying calm and measured against Court relics of that weight—so long as this lantern burns, Äußerst will always hold a place for your bench.\""
      },
      {
        speaker: "Richter",
        text: "\"Save the speeches. Still a long way from stacking a full Gold coin—so long as clients push that door open tomorrow, I'll keep mending their staves.\""
      }
    ],
    shopClosed: [
      {
        speaker: "White Tower Artisan · Klug",
        text: "\"...Even the last lantern under your eaves went out, Senior Richter. Äußerst's winter nights show no mercy.\""
      },
      {
        speaker: "Richter",
        text: "\"...Spare the lecture, kid. Shut one storefront and you hang a sign on another lane—my feel for the bench and the regulars come with me. Next time I light the lamps, don't expect an easy night.\""
      }
    ]
  },

  GUEST_CHRONICLES: {
    lukas: {
      name: "Lukas",
      role: "Promise of Northern Alder",
      epicTitle: "The Northern Road That Began in Alder",
      bondNote: "Regular's Trust: Lukas grants +10% budget leeway and a +10% northern tea tip on every finish.",
      epilogue: "The alder practice staff that once split down the middle carried a trembling boy through three northern winters, becoming the steadying silhouette every new road apprentice looked up to.",
      acts: [
        {
          title: "Act I · Trembling Before Departure",
          note: "Lukas confesses he's terrified of marching north; his alder staff was whittled from the last alder tree at his village gate.",
          lines: [
            { speaker: "Richter", text: "\"Your alder grip's worn glassy with sweat. Been drilling late before the march?\"" },
            { speaker: "Lukas",   text: "\"Honestly... northern monsters scare me stiff. The village carpenter carved this from our last alder tree—if it snaps, feels like my way home snaps with it.\"" },
            { speaker: "Richter", text: "\"Split wood can be mended; shaking hands settle once you hold firm. Come back alive and I'll fit a fresh brass clasp.\"" }
          ]
        },
        {
          title: "Act II · Glow in the Blizzard",
          note: "When an avalanche hit in the passes, pricey modern staves cracked brittle while his patched alder staff held the ward; he also warns of Imperial resonant crystals entering trade.",
          lines: [
            { speaker: "Lukas",   text: "\"Master Richter! Monsters ambushed us in a snow gorge—the fancy new staves snapped in the cold, while the old alder you clasped held our barrier!\"" },
            { speaker: "Lukas",   text: "\"Oh, caravans are whispering about new Imperial 'dual-band crystal staves' drifting in—strike them the old way and the whole shaft kicks back. Watch out!\"" },
            { speaker: "Richter", text: "\"...Nothing magical about the wood surviving—you just didn't let go. Noted on those crystals.\"" }
          ]
        },
        {
          title: "Finale · Full-Fledged Escort",
          note: "Once trembling, Lukas now leads rookies across the snowfields—still treasuring his much-mended alder staff above any gilded replacement.",
          lines: [
            { speaker: "Lukas",   text: "\"Uncle Marcus says I'm ready to lead rookies up the northern road this year. I used to think saving for an expensive staff made you a real mage...\"" },
            { speaker: "Lukas",   text: "\"Now I know the staff that sees you through the coldest night is the finest one you'll ever hold. Thank you for keeping it whole.\"" },
            { speaker: "Richter", text: "\"...Don't talk like I'm closing up. Bring it back for fresh oil after your next northern run.\"" }
          ]
        }
      ]
    },
    clara: {
      name: "Clara",
      role: "Notebook Beneath the Lamp",
      epicTitle: "Cool Blue Prism Through the Exam Night",
      bondNote: "Regular's Trust: Clara grants +10% budget leeway and a +10% Association thank-you bonus on finish.",
      epilogue: "From a novice ready to quit after failed exams to an examiner's aide guiding nervous candidates, that gentle blue prism light never strayed far from Äußerst's quietest corner lamp.",
      acts: [
        {
          title: "Act I · Midnight Near Surrender",
          note: "After failing twice, Clara refuses to trade her study wand for a cheap glare-bright model from across the street.",
          lines: [
            { speaker: "Clara",   text: "\"I've failed twice already... my dorm mates told me to just buy a cheap standard wand across the street, but I can't bear to throw this one away...\"" },
            { speaker: "Richter", text: "\"Mass-made wands glare too stark white—ruins your eyes copying arrays all night. Your old prism's soft cool tint is right where it should be.\"" },
            { speaker: "Clara",   text: "\"...Thank you! I'll memorize the whole last chapter on mana circuits tonight!\"" }
          ]
        },
        {
          title: "Act II · Weight of the 3rd-Class Badge",
          note: "Passing 3rd-Class, Clara explains how mended seams taught her to feel mana flow—and notes how harshly Association peers now judge older workshops.",
          lines: [
            { speaker: "Clara",   text: "\"Master Richter! I passed 3rd-Class! The proctor asked why I still used a patched wand—I said every mended seam reminds me where the mana wants to flow.\"" },
            { speaker: "Clara",   text: "\"Though lately folks at the Association keep comparing everything to White Tower's glossy finish... standards got weirdly picky. Please take care.\"" },
            { speaker: "Richter", text: "\"Picky eyes are fine—they sharpen real craft. Congratulations on passing, Clara.\"" }
          ]
        },
        {
          title: "Finale · Pointing the Way for Newcomers",
          note: "Now an examiner's aide for the 1st-Class tests, Clara quietly sends frantic candidates with cracked staves straight down Richter's lane.",
          lines: [
            { speaker: "Clara",   text: "\"Now I'm the one inspecting gear in the exam hall. Whenever a nervous rookie tears up over a cracked staff, I point them toward this alley...\"" },
            { speaker: "Clara",   text: "\"I tell them: so long as that corner lantern is lit, there's always a way to turn a crack into strength.\"" },
            { speaker: "Richter", text: "\"...Quit sending me weeping clients at midnight. Still—well done.\"" }
          ]
        }
      ]
    },
    marcus: {
      name: "Marcus",
      role: "Lantern-Bearer on the Snowline",
      epicTitle: "Thirty-Seventh Lamp on the Northern Road",
      bondNote: "Regular's Trust: Marcus grants +10% budget leeway and a +10% caravan bounty on finish.",
      epilogue: "Across blizzards and mountain passes, one much-soldered brass storm lantern linked a retiring captain to the young escort taking his place.",
      acts: [
        {
          title: "Act I · Iron Rule of the Pass",
          note: "Marcus explains the northern caravan creed: cargo wagons can be left behind, never the lead brass lantern.",
          lines: [
            { speaker: "Richter", text: "\"The base plate on this brass lamp's been soldered three times already. Your caravan can afford a new one.\"" },
            { speaker: "Marcus",  text: "\"Hah, northern road rule—you can dump freight, never let the lead lamp go dark. Thirty-seven snowy passes with this beauty; she's the whole convoy's sign of home.\"" }
          ]
        },
        {
          title: "Act II · Old Brass White Tower Refused",
          note: "Marcus laughs that White Tower turned away his non-standard lantern to push new stock, urging Richter never to fold to budget speed-shops.",
          lines: [
            { speaker: "Marcus",  text: "\"Dropped by White Tower last week 'cause it was closer—kid took one look, called my brass frame non-standard, and tried selling me a promo lamp!\"" },
            { speaker: "Marcus",  text: "\"Heard they've been undercutting half the street with cookie-cutter quick arrays. Hold steady, boss—where else do roughnecks like us mend real gear?\"" },
            { speaker: "Richter", text: "\"Relax. What standardized arrays can't fix is what keeps my rent paid.\"" }
          ]
        },
        {
          title: "Finale · Passing the Torch",
          note: "After one last winter run, Marcus plans to hand his storied storm lantern down to young Lukas.",
          lines: [
            { speaker: "Marcus",  text: "\"Getting on in years—after this winter run I'm stepping inside to keep the caravan ledgers. Polished this old lamp bright to pass down to young Lukas.\"" },
            { speaker: "Marcus",  text: "\"Next time the kid bangs it up and hauls it through your door, keep it burning for the next generation, eh?\"" },
            { speaker: "Richter", text: "\"So long as you pay fair coin, there's always a brass clasp waiting for the northern caravan.\"" }
          ]
        }
      ]
    },
    albrecht: {
      name: "Albrecht",
      role: "Truth Beneath Faded Gilding",
      epicTitle: "True Mettle Below the Gold Leaf",
      bondNote: "Regular's Trust: Albrecht grants +10% budget leeway and a +10% noble retainer bonus on finish.",
      epilogue: "Shedding the prickly pride of a fallen noble house, the young mage who once hid behind gold paint finally saw true weight in the sparks of an alley workbench.",
      acts: [
        {
          title: "Act I · Noble Bravado",
          note: "Albrecht scoffs at the narrow lane, yet his white-knuckled grip betrays his dread of failing at the symposium.",
          lines: [
            { speaker: "Albrecht", text: "\"Hmph—don't imagine I enjoy cramped alleys. If the symposium weren't at dawn, no family crest staff would enter a nameless shop.\"" },
            { speaker: "Richter",  text: "\"Your knuckles are pale white. Noble name or not, an overcharged dark crystal doesn't care—hand it over.\"" }
          ]
        },
        {
          title: "Act II · Peeling Gold Leaf",
          note: "Albrecht quietly admits his family fell after the northern campaigns a decade ago, leaving this tarnished staff as his last shred of pride.",
          lines: [
            { speaker: "Albrecht", text: "\"...Truth be told, my house fell a decade back after the northern wars. This crest staff is the last shred of dignity letting me stand in the Association hall.\"" },
            { speaker: "Albrecht", text: "\"Even peers fawning over White Tower's flashy toys whisper behind my back that I cling to outdated relics.\"" },
            { speaker: "Richter",  text: "\"A sound circuit doesn't fail just because the gilt wears thin. Straighten your back and carry it.\"" }
          ]
        },
        {
          title: "Finale · Unseen Inner Stability",
          note: "Earning his Guild Envoy post on his own merit, Albrecht sets aside every barb and offers Richter an earnest craftsman's salute.",
          lines: [
            { speaker: "Albrecht", text: "\"I earned this Association envoy assignment on my own skill now—no longer hiding behind a family crest.\"" },
            { speaker: "Albrecht", text: "\"I used to stare only at surface gold leaf. Standing at this old bench taught me what truly upholds a mage: steady regulation within. My thanks, Master Richter.\"" },
            { speaker: "Richter",  text: "\"...Rare to hear sensible words out of you. Next time the guild sends a nasty prototype, bring a real budget.\"" }
          ]
        }
      ]
    },
    laufen: {
      name: "Laufen",
      role: "Rooftop Wind and Tea Steam",
      epicTitle: "Years Faster Than Jilwer",
      bondNote: "Regular's Trust: Laufen grants +10% budget leeway and a +10% pastry-and-tea tip on finish.",
      epilogue: "Swifter than the wind across Äußerst's eaves, the young mage still kept the warm amber glow of this quiet lane as her favorite bearing home.",
      acts: [
        {
          title: "Act I · Secret Reason for Errands",
          note: "Laufen giggles that Grandpa could easily send Court servants, yet always slips her silver to visit this quiet alley instead.",
          lines: [
            { speaker: "Laufen",  text: "\"Hehe, Grandpa has plenty of Court retainers to run errands, yet he always hands me a silver pouch to visit you instead!\"" },
            { speaker: "Richter", text: "\"Old man probably just wants a cup of bergamot tea and feels too lazy to walk down a narrow lane.\"" },
            { speaker: "Laufen",  text: "\"No way! Grandpa says the lantern light in here smells just like evenings back home~\"" }
          ]
        },
        {
          title: "Act II · Time Swifter Than Magic",
          note: "Usually breezy, Laufen softens for a moment, confessing that even mastering Jilwer can't outrun the passing years on Denken's shoulders.",
          lines: [
            { speaker: "Laufen",  text: "\"I practiced Jilwer so hard to move faster than the northern wind... yet whenever I watch Grandpa's back, human time feels even faster than my magic.\"" },
            { speaker: "Richter", text: "\"...No spell stops time. All you can do is mend what's in front of you solid while the lamp's still lit.\"" }
          ]
        },
        {
          title: "Finale · Promised Return",
          note: "Laufen leaves a packet of southern flower tea, swearing that no matter how far north or into the Empire she travels, this lantern is her first stop back.",
          lines: [
            { speaker: "Laufen",  text: "\"Southern blossom tea for you! Whether I travel with Grandpa or dash off on my own, the moment I return to Äußerst I'm racing here first to check your lanterns!\"" },
            { speaker: "Richter", text: "\"...Then quit denting your lantern mid-Jilwer before showing up.\"" }
          ]
        }
      ]
    },
    denken: {
      name: "Denken",
      role: "Court Relic and the Unfinished Road",
      epicTitle: "Dusk Toast of Veteran and Artisan",
      bondNote: "Regular's Trust: Denken grants +10% budget leeway and a +10% Imperial bonus on finish.",
      epilogue: "Before setting out north toward the golden-sealed city of Weise, the weathered Court archmage and the pragmatic alley repairman shared a quiet smile across the lantern—an unspoken farewell between two eras of mages.",
      acts: [
        {
          title: "Act I · Hands That Know the Soil",
          note: "Denken reveals why he passes up royal craftsmen for this alley bench: only an earth mage truly appreciates sealing every crack solid first.",
          lines: [
            { speaker: "Richter", text: "\"The Imperial Court isn't short on master artificers, old man. Why haul relics down to my tiny shop?\"" },
            { speaker: "Denken",  text: "\"Heh, the Court overflows with dazzling spells. Yet an artisan who knows real earth—who seals every fracture solid rather than gambling on miracles—is one in a city.\"" }
          ]
        },
        {
          title: "Act II · Turning of the Era",
          note: "Glancing at White Tower's cold glare across the street, Denken reminds Richter that surviving craft belongs to masters humble enough to dissect the new age.",
          lines: [
            { speaker: "Denken",  text: "\"In my long life I've watched once-unbeatable secret spells dissected into textbook basics within decades.\"" },
            { speaker: "Denken",  text: "\"Don't fear the bright youngsters across the lane, Richter. In the turning wheel of human magic, survival belongs not to stubbornness, but to old hands willing to take the new age apart.\"" },
            { speaker: "Richter", text: "\"...Didn't need telling. Any new array that puts more silver in my box, I'll take apart and learn.\"" }
          ]
        },
        {
          title: "Finale · Before the Road to Weise",
          note: "On the eve of marching north to his golden-sealed hometown of Weise, Denken entrusts his century-old staff for one quiet parting tune-up.",
          lines: [
            { speaker: "Denken",  text: "\"Before long, this old man must head north to my homeland of Weise—sealed away in gold. That road won't be gentle.\"" },
            { speaker: "Denken",  text: "\"Seeing your uncompromising night lantern still glowing at the mouth of this Äußerst alley before I depart... there is no steadier parting gift.\"" },
            { speaker: "Richter", text: "\"...Quit talking like it's a will, old man. I left ten years of pressure margin in that staff—come back alive for your next tune-up.\"" }
          ]
        }
      ]
    },
    klug: {
      name: "Klug",
      role: "White Tower and Corner Lanterns",
      epicTitle: "Craftsman's Respect Across the Lane",
      bondNote: "Regular's Trust: Klug grants +10% budget leeway and a +10% White Tower tuning fee on finish.",
      epilogue: "The cool white mana-lamp across the street and the two warm oil lanterns at the corner no longer fought for pride—whenever an Äußerst mage brought in a stubborn antique, the young White Tower artisan simply smiled and pointed across the lane.",
      acts: [
        {
          title: "Act I · Blind Spot of Standard Gauges",
          note: "Klug admits he spent five years compiling Imperial tolerance manuals, convinced hand-crafted benches were obsolete—until one hand-cut regulator stalled three White Tower rigs.",
          lines: [
            { speaker: "Richter", text: "\"White Tower's standardized arrays are fast enough, sure—just not many old tools in this city grew up to textbook tolerances.\"" },
            { speaker: "Klug",    text: "\"...I spent five years writing tolerance tables at the Imperial bureau, convinced anything off-spec should simply be replaced. Until that hand-cut watch jammed three of my testers dead.\"" },
            { speaker: "Richter", text: "\"Magic tools live long enough and they grow tempers like people. Stop forcing them against a gauge—follow the grain and they'll tell you what hurts.\"" }
          ]
        },
        {
          title: "Act II · Unextinguished Lanterns in the Snow",
          note: "Watching the blizzard outside, Klug asks why Richter keeps two dim oil lamps instead of bright white mana-lights; Richter explains harsh glare flattens hairline stress cracks.",
          lines: [
            { speaker: "Klug",    text: "\"Senior, I've wondered—White Tower's cold mana-lamps burn brighter and use zero oil. Why keep two warm oil lanterns outside?\"" },
            { speaker: "Richter", text: "\"Harsh white glare wipes out every shadow—you can't read depth in a hairline crystal fracture. Dim amber oil shows where the crack hides.\"" },
            { speaker: "Klug",    text: "\"...I see. Tonight's lesson is worth more than three new arrays across the lane.\"" }
          ]
        },
        {
          title: "Finale · Two Signboards on One Street",
          note: "Setting aside rivalry for good, Klug proposes an unspoken truce: standardized rush work goes to White Tower, while scarred antiques belong on Richter's oak bench.",
          lines: [
            { speaker: "Klug",    text: "\"I talked too big the night we opened, Senior Richter. This street has room for White Tower's speed—and it can't do without your scarred oak bench.\"" },
            { speaker: "Klug",    text: "\"I'll take the guild's standard rush jobs off your hands. Anything carrying decades of stubborn grain that can't be wiped clean, I'll send straight across the lane.\"" },
            { speaker: "Richter", text: "\"...Took you long enough to see sense. Just remind anyone you send over to bring proper silver.\"" }
          ]
        }
      ]
    }
  }
};
