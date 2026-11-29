(function () {
  "use strict";

  const ASSETS = window.STORY_ASSETS || {};
  const RARITY_META = window.RARITY_META || {};
  const RARITY_ECO = window.RARITY_ECONOMY || {
    common: { tierMult: 1, priceStep: 10, matMult: 10, appraisalMult: 1.85, breakIndemnityRate: 0 },
    rare: { tierMult: 10, priceStep: 100, matMult: 50, appraisalMult: 1.9, breakIndemnityRate: 0.15 },
    epic: { tierMult: 150, priceStep: 1000, matMult: 400, appraisalMult: 2.0, breakIndemnityRate: 0.15 },
    legendary: { tierMult: 2500, priceStep: 10000, matMult: 4000, appraisalMult: 1.85, breakIndemnityRate: 0.15 }
  };
  const NIGHT_SCALE = window.NIGHT_ECONOMY_SCALE || {
    prepByNextNight: { 1: 4, 2: 16, 3: 250, 4: 2500, 5: 8000 },
    eventByNight: { 1: 1, 2: 8, 3: 120, 4: 1600, 5: 4000 }
  };
  const CONFIG = window.WORKSHOP_CONFIG || {
    startingVault: 80,
    copperPerSilver: 100,
    copperPerGold: 10000,
    maxEquippedSlots: 3,
    maxLanterns: 3,
    maxConsumables: 3,
    shopOfferCount: 3,
    shopRerollBaseCost: 3,
    baseTurnEnergy: 3,
    handSize: 4,
    baseMaxPressure: 100,
    forgeZoneMin: 60,
    storageKey: "frieren_richter_deck_v5"
  };
  const PROB = window.PROB_CONFIG || {
    baseAppraisalChance: 15,
    monocleAppraisalBoost: 25,
    haggleTenseRate: 80,
    haggleGambleRate: 45,
    teaHaggleBoost: 20,
    caravanDiscountRate: 0.8
  };
  const QUALITY_TIERS = window.QUALITY_TIERS || [
    { id: "legendary", minPurity: 125, label: "✦ 傳世奇蹟", short: "傳世", multiplier: 2.5, haggleBoost: 20 },
    { id: "masterwork", minPurity: 75, label: "✦ 逸品", short: "逸品", multiplier: 1.85, haggleBoost: 14 },
    { id: "fine", minPurity: 35, label: "✦ 良作", short: "良作", multiplier: 1.35, haggleBoost: 8 },
    { id: "standard", minPurity: 0, label: "完修", short: "完修", multiplier: 1.0, haggleBoost: 0 }
  ];
  const AMBIANCES = window.NIGHT_AMBIANCES || {
    rain: { id: "rain", icon: "🌧️", name: "奧伊薩斯特秋雨夜", particleMode: "rain" }
  };
  const INTENTS = window.ITEM_INTENTS || {};
  const STARTER_DECK = window.STARTER_DECK_IDS || [];
  const CARDS = window.CRAFT_CARDS || {};
  const CONSUMABLES = window.WORKSHOP_CONSUMABLES || [];
  const RANDOM_EVENTS = window.RANDOM_EVENTS || [];
  const RICHTER_ACTIONS = window.RICHTER_ACTIONS || [];
  const UPGRADES = window.SHOP_UPGRADES || [];
  const SYNERGIES = window.SYNERGY_COMBOS || [];
  const RANKS = window.WORKSHOP_RANKS || [];
  const BLUEPRINTS = window.ITEM_BLUEPRINTS || {};
  const NIGHT_CONFIGS = window.NIGHT_CONFIGS || {};
  const ENDLESS_POOL = window.ENDLESS_HIGH_POOL || [];
  const CUSTOMERS = window.CUSTOMERS_DB || {};
  const VIGNETTES = window.MILESTONE_VIGNETTES || {};
  const GUEST_CHRONICLES = window.GUEST_CHRONICLES || {};

  // DOM Elements
  const stage = document.getElementById("stage");
  const fxCanvas = document.getElementById("fxCanvas");
  const runeOverlay = document.getElementById("runeOverlay");
  const earthMagicFlash = document.getElementById("earthMagicFlash");

  const leftPortraitSlot = document.getElementById("leftPortraitSlot");
  const leftPortraitImg = document.getElementById("leftPortraitImg");
  const rightPortraitSlot = document.getElementById("rightPortraitSlot");
  const rightPortraitImg = document.getElementById("rightPortraitImg");

  const hudBar = document.getElementById("hudBar");
  const nightLabel = document.getElementById("nightLabel");
  const ambianceHudPill = document.getElementById("ambianceHudPill");
  const quotaLabel = document.getElementById("quotaLabel");
  const quotaFill = document.getElementById("quotaFill");
  const vaultLabel = document.getElementById("vaultLabel");
  const lanternHudPill = document.getElementById("lanternHudPill");
  const lanternDots = document.getElementById("lanternDots");
  const rankLabel = document.getElementById("rankLabel");
  const manaHudPill = document.getElementById("manaHudPill");
  const cashToast = document.getElementById("cashToast");
  const epicBanner = document.getElementById("epicBanner");
  const epicBannerSub = document.getElementById("epicBannerSub");
  const epicBannerText = document.getElementById("epicBannerText");

  const btnLog = document.getElementById("btnLog");
  const btnSound = document.getElementById("btnSound");
  const btnHome = document.getElementById("btnHome");

  const sectionBanner = document.getElementById("sectionBanner");
  const sectionBannerSub = document.getElementById("sectionBannerSub");
  const sectionBannerText = document.getElementById("sectionBannerText");

  // Workbench Elements (Engine 1 Deckbuilder × Pressure)
  const workbenchOverlay = document.getElementById("workbenchOverlay");
  const workbenchPanel = document.getElementById("workbenchPanel");
  const wbItemThumbBtn = document.getElementById("wbItemThumbBtn");
  const wbItemThumbImg = document.getElementById("wbItemThumbImg");
  const wbRarityBadge = document.getElementById("wbRarityBadge");
  const wbGuestTag = document.getElementById("wbGuestTag");
  const wbItemName = document.getElementById("wbItemName");
  const wbItemLore = document.getElementById("wbItemLore");
  const wbTurnBadge = document.getElementById("wbTurnBadge");
  const wbDeckBadge = document.getElementById("wbDeckBadge");
  const wbMatCostBadge = document.getElementById("wbMatCostBadge");
  const wbSynergyStrip = document.getElementById("wbSynergyStrip");
  const wbIntentBanner = document.getElementById("wbIntentBanner");
  const wbIntentText = document.getElementById("wbIntentText");
  const wbSvgMount = document.getElementById("wbSvgMount");
  const wbRepairVal = document.getElementById("wbRepairVal");
  const wbRepairFill = document.getElementById("wbRepairFill");
  const wbForgeZoneTag = document.getElementById("wbForgeZoneTag");
  const wbForgeBand = document.getElementById("wbForgeBand");
  const wbPressureVal = document.getElementById("wbPressureVal");
  const wbPressureFill = document.getElementById("wbPressureFill");
  const wbQualityTag = document.getElementById("wbQualityTag");
  const wbPurityVal = document.getElementById("wbPurityVal");
  const wbPurityFill = document.getElementById("wbPurityFill");
  const wbAlertLine = document.getElementById("wbAlertLine");
  const wbConsumableRow = document.getElementById("wbConsumableRow");
  const wbRichterMana = document.getElementById("wbRichterMana");
  const wbManaDelta = document.getElementById("wbManaDelta");
  const wbRichterActions = document.getElementById("wbRichterActions");
  const wbEnergyPill = document.getElementById("wbEnergyPill");
  const btnEndTurn = document.getElementById("btnEndTurn");
  const wbHandRow = document.getElementById("wbHandRow");
  const wbMoodRow = document.getElementById("wbMoodRow");
  const wbMoodEmoji = document.getElementById("wbMoodEmoji");
  const wbMoodText = document.getElementById("wbMoodText");
  const wbDealRate = document.getElementById("wbDealRate");
  const btnPriceDown = document.getElementById("btnPriceDown");
  const btnPriceUp = document.getElementById("btnPriceUp");
  const wbPriceValue = document.getElementById("wbPriceValue");
  const wbProfitLine = document.getElementById("wbProfitLine");
  const wbSummaryText = document.getElementById("wbSummaryText");
  const btnConfirmWork = document.getElementById("btnConfirmWork");

  // Night End & Loadout Elements
  const nightEndOverlay = document.getElementById("nightEndOverlay");
  const nightEndBadge = document.getElementById("nightEndBadge");
  const nightEndTitle = document.getElementById("nightEndTitle");
  const neNightQuota = document.getElementById("neNightQuota");
  const neVaultTotal = document.getElementById("neVaultTotal");
  const neRepairedTotal = document.getElementById("neRepairedTotal");
  const neLanternStatus = document.getElementById("neLanternStatus");
  const neTabPrep = document.getElementById("neTabPrep");
  const neTabShop = document.getElementById("neTabShop");
  const neTabChronicles = document.getElementById("neTabChronicles");
  const neTabPrepStatus = document.getElementById("neTabPrepStatus");
  const neTabShopStatus = document.getElementById("neTabShopStatus");
  const neTabChronStatus = document.getElementById("neTabChronStatus");
  const nePanePrep = document.getElementById("nePanePrep");
  const nePaneShop = document.getElementById("nePaneShop");
  const nePaneChronicles = document.getElementById("nePaneChronicles");
  const nnAmbianceBadge = document.getElementById("nnAmbianceBadge");
  const nnTitle = document.getElementById("nnTitle");
  const nnQuotaTag = document.getElementById("nnQuotaTag");
  const nnSubtitle = document.getElementById("nnSubtitle");
  const nnDeckSummary = document.getElementById("nnDeckSummary");
  const rankPerkBadge = document.getElementById("rankPerkBadge");
  const neSkillCardsGrid = document.getElementById("neSkillCardsGrid");
  const neChroniclesMount = document.getElementById("neChroniclesMount");
  const loadoutSlotsLabel = document.getElementById("loadoutSlotsLabel");
  const equippedSlotsRow = document.getElementById("equippedSlotsRow");
  const activeSynergiesBox = document.getElementById("activeSynergiesBox");
  const neSynergyHint = document.getElementById("neSynergyHint");
  const btnRerollShop = document.getElementById("btnRerollShop");
  const upgradeGrid = document.getElementById("upgradeGrid");
  const ownedCountBadge = document.getElementById("ownedCountBadge");
  const ownedShelfRow = document.getElementById("ownedShelfRow");
  const neBeltCount = document.getElementById("neBeltCount");
  const consumableShopRow = document.getElementById("consumableShopRow");
  const neBeltPreview = document.getElementById("neBeltPreview");
  const btnQuickGoShop = document.getElementById("btnQuickGoShop");
  const btnNextNight = document.getElementById("btnNextNight");
  const btnBackToTitle = document.getElementById("btnBackToTitle");

  // Modals
  const itemCardModal = document.getElementById("itemCardModal");
  const icCardFrame = document.getElementById("icCardFrame");
  const icRarityPill = document.getElementById("icRarityPill");
  const btnCloseItemCard = document.getElementById("btnCloseItemCard");
  const icArtImg = document.getElementById("icArtImg");
  const icTitle = document.getElementById("icTitle");
  const icMeta = document.getElementById("icMeta");
  const icEffectBox = document.getElementById("icEffectBox");
  const icLoreBox = document.getElementById("icLoreBox");

  const closureModal = document.getElementById("closureModal");
  const closureSummary = document.getElementById("closureSummary");
  const btnReopenShop = document.getElementById("btnReopenShop");
  const btnClosureTitle = document.getElementById("btnClosureTitle");

  const eventModal = document.getElementById("eventModal");
  const evBadge = document.getElementById("evBadge");
  const evTitle = document.getElementById("evTitle");
  const evStory = document.getElementById("evStory");
  const evChoices = document.getElementById("evChoices");

  // Dialogue & Title & Log Elements
  const dialogueWrap = document.getElementById("dialogueWrap");
  const speakerTag = document.getElementById("speakerTag");
  const btnChatGuest = document.getElementById("btnChatGuest");
  const dialogueText = document.getElementById("dialogueText");
  const nextIndicator = document.getElementById("nextIndicator");

  const titleScreen = document.getElementById("titleScreen");
  const titleSaveSummary = document.getElementById("titleSaveSummary");
  const btnContinueSound = document.getElementById("btnContinueSound");
  const btnStartSound = document.getElementById("btnStartSound");
  const btnStartMute = document.getElementById("btnStartMute");
  const btnResetSave = document.getElementById("btnResetSave");

  const logModal = document.getElementById("logModal");
  const tabLogLedger = document.getElementById("tabLogLedger");
  const tabLogChronicles = document.getElementById("tabLogChronicles");
  const logBody = document.getElementById("logBody");
  const chroniclesBody = document.getElementById("chroniclesBody");
  const btnCloseLog = document.getElementById("btnCloseLog");

  // Persistent Progression State
  let gameState = {
    night: 1,
    vault: CONFIG.startingVault,
    repairedCount: 0,
    lanterns: CONFIG.maxLanterns || 3,
    ownedUpgrades: [],
    equippedUpgrades: [],
    seenMilestones: [],
    guestChronicles: {},
    consumables: [],
    seenEventIds: [],
    legacyRuns: 1,
    skillUses: { earth: 0, gaze: 0, bargain: 0 }
  };

  // Runtime Session State
  let started = false;
  let phase = "idle"; // 'nightIntro' | 'event' | 'intro' | 'workbench' | 'reaction' | 'chat' | 'vignette' | 'closure' | 'nightEnd'
  let currentNightCfg = null;
  let activeAmbiance = AMBIANCES.rain;
  let nightQueue = [];
  let customerIdx = 0;
  let nightNet = 0;
  let nextNightToPlay = 1;
  let vignetteQueue = [];
  let vignetteIdx = 0;
  let chattedThisVisit = false;
  let lastOrderSucceeded = false;
  let chatQueue = [];
  let chatIdx = 0;
  let chatReturnPhase = null;
  let activeChatMeta = null;
  let nightMasterworks = 0;
  let nightBrokenCount = 0;
  let pendingClosure = false;
  let nightEventPending = false;
  let nightEventBuff = null; // { label, startPurity, costMod, haggleMod, budgetPct, appraisalMod, orderBonusPct }
  let nightShopOfferIds = [];
  let nightConsumableOffers = [];
  let shopRerollUsed = false;
  let nightDiscountId = null;
  let nightDiscountRate = PROB.caravanDiscountRate;

  let isTyping = false;
  let fullText = "";
  let charPos = 0;
  let typeTimer = null;
  let bannerTimer = null;
  let epicTimer = null;
  let toastTimer = null;
  let soundEnabled = false;
  let historyLog = [];

  // Richter Nightly Mana State
  let richterMana = 3;
  let richterMaxMana = 3;
  let nightBonusMaxMana = 0;
  let manaDeltaTimer = null;
  let freeFirstActionUsed = false;

  // Per-Order Deckbuilder × Pressure Crafting State
  let activeCustomer = null;
  let activeRarity = "common";
  let hiddenAppraisal = false;
  let appraisalJumpSilver = 0;
  let currentPrice = 60;
  let activeSuggestPrice = 60;
  let activeMaxBudget = 80;
  let activeMinPrice = 30;
  let activeMaxPrice = 160;
  let activePriceStep = 10;
  let materialSpent = 0;

  let repairTarget = 30;
  let itemRepair = 0;
  let maxPressure = 100;
  let itemPressure = 15;
  let itemPurity = 0;
  let reachedQualityId = "standard";
  let turnNumber = 1;
  let maxTurns = 3;
  let turnEnergy = 3;
  let maxTurnEnergy = 3;
  let currentIntentId = "overload_light";
  let pendingFreezeNextTurn = 0;

  let drawPile = [];
  let handCards = []; // [{ cardId, frozen }]
  let discardPile = [];

  // Per-Turn & Per-Order Modifiers
  let cardsPlayedThisTurn = 0;
  let lastCardTypeThisTurn = null;
  let turnPurityBonus = 0;
  let stardustTurnMult = false;
  let pressureLockedThisTurn = false;
  let intentNullified = false;
  let freeCardPlaysLeft = 0;
  let freeNextMatCard = false;
  let doubleNextCard = false;
  let nextRepairMult = 1;
  let dwarfRefundUsedThisTurn = false;
  let streetCraftTriggeredThisTurn = false;

  let earthUsedThisTurn = false;
  let gazeUsedThisTurn = false;
  let bargainUsed = false;
  let bargainLevelUsed = 0;
  let manaRefluxAwarded = false;
  let earthResManaRefunded = false;
  let waxLampShieldUsed = false;
  let teaCardBudgetPct = 0;
  let zeroCostBonusPct = 0;

  let pineResinActive = false;
  let sealWaxActive = false;
  let anchorTurnsLeft = 0;
  let brandyActive = false;

  // ==========================================================================
  // Gold / Silver / Copper Tri-Currency (1 金 = 100 銀 = 10,000 銅) Helpers
  // ==========================================================================
  const SILVER_UNIT = CONFIG.copperPerSilver || 100;
  const GOLD_UNIT = CONFIG.copperPerGold || 10000;

  function formatMoney(copper, opts) {
    const o = opts || {};
    const abs = Math.max(0, Math.round(Math.abs(copper || 0)));
    const sign = copper < 0 ? "-" : "";
    const g = Math.floor(abs / GOLD_UNIT);
    const remAfterG = abs % GOLD_UNIT;
    const s = Math.floor(remAfterG / SILVER_UNIT);
    const c = remAfterG % SILVER_UNIT;

    if (o.compact) {
      if (g > 0) return s > 0 ? `${sign}${g}金${s}銀` : `${sign}${g}金`;
      if (s > 0) return c > 0 ? `${sign}${s}銀${c}銅` : `${sign}${s}銀`;
      return `${sign}${c}銅`;
    }
    if (g > 0) {
      if (s > 0) return `${sign}${g} 金 ${s} 銀`;
      return o.full ? `${sign}${g} 金幣` : `${sign}${g} 金`;
    }
    if (s > 0) {
      if (c > 0) return `${sign}${s} 銀 ${c} 銅`;
      return o.full ? `${sign}${s} 銀幣` : `${sign}${s} 銀`;
    }
    return o.full ? `${sign}${c} 銅幣` : `${sign}${c} 銅`;
  }

  function formatMoneyShort(copper) {
    return formatMoney(copper, { compact: true });
  }

  function formatSignedMoney(copper, compact) {
    const val = Math.round(copper || 0);
    const prefix = val >= 0 ? "+" : "";
    return prefix + formatMoney(val, { compact: Boolean(compact) });
  }

  function getMoneyTier(copper) {
    const abs = Math.abs(copper || 0);
    if (abs >= GOLD_UNIT) return "gold";
    if (abs >= SILVER_UNIT) return "silver";
    return "copper";
  }

  function applyMoneyTierClass(el, copper) {
    if (!el) return;
    const isDebt = (copper || 0) < 0;
    const tier = getMoneyTier(copper);
    el.classList.toggle("is-debt", isDebt);
    el.classList.toggle("is-gold", !isDebt && tier === "gold");
    el.classList.toggle("is-silver", !isDebt && tier === "silver");
    el.classList.toggle("is-copper", !isDebt && tier === "copper");
  }

  function formatVaultDisplay(copper) {
    const val = Math.round(copper || 0);
    return val < 0 ? `欠款 ${formatMoney(val)}` : formatMoney(val);
  }

  function getRarityEco(rarity) {
    return RARITY_ECO[rarity || "common"] || RARITY_ECO.common;
  }

  function getPriceStep(suggestVal) {
    if (suggestVal >= 100000) return 10000; // ±1 金
    if (suggestVal >= 10000) return 1000;   // ±10 銀
    if (suggestVal >= 500) return 100;      // ±1 銀
    return 10;                              // ±10 銅
  }

  function snapToStep(val, step) {
    const st = Math.max(10, step || 10);
    return Math.max(st, Math.round(val / st) * st);
  }

  function calcPctValue(pct, minCopper) {
    const base = activeSuggestPrice || 100;
    return Math.max(minCopper || 0, Math.round((base * pct) / 100));
  }

  function getPrepScale(nightNum) {
    const map = NIGHT_SCALE.prepByNextNight || {};
    if (nightNum <= 1) return map[1] || 4;
    if (nightNum === 2) return map[2] || 16;
    if (nightNum === 3) return map[3] || 250;
    if (nightNum === 4) return map[4] || 2500;
    return Math.round((map[5] || 8000) * Math.pow(1.4, Math.max(0, nightNum - 5)));
  }

  function getEventScale(nightNum) {
    const map = NIGHT_SCALE.eventByNight || {};
    if (nightNum <= 1) return map[1] || 1;
    if (nightNum === 2) return map[2] || 8;
    if (nightNum === 3) return map[3] || 120;
    if (nightNum === 4) return map[4] || 1600;
    return Math.round((map[5] || 4000) * Math.pow(1.4, Math.max(0, nightNum - 5)));
  }

  function getConsumableScale(nightNum) {
    const map = NIGHT_SCALE.consumableByNextNight || {};
    if (nightNum <= 1) return map[1] || 20;
    if (nightNum === 2) return map[2] || 55;
    if (nightNum === 3) return map[3] || 650;
    if (nightNum === 4) return map[4] || 8000;
    return Math.round((map[5] || 22000) * Math.pow(1.4, Math.max(0, nightNum - 5)));
  }

  function getConsumableCost(item, nightNum) {
    const scale = getConsumableScale(nightNum || nextNightToPlay || gameState.night || 1);
    const raw = (item.baseCost || 4) * scale;
    const step = raw >= 10000 ? 1000 : raw >= 500 ? 50 : 10;
    return Math.max(20, Math.round(raw / step) * step);
  }

  function getShopRerollCost(nightNum) {
    const scale = getPrepScale(nightNum || nextNightToPlay || gameState.night || 1);
    const raw = (CONFIG.shopRerollBaseCost || 3) * scale;
    const step = raw >= 10000 ? 1000 : raw >= 500 ? 50 : 10;
    const base = Math.max(10, Math.round(raw / step) * step);
    return hasEquipped("brass_abacus") ? Math.max(10, Math.round(base / 2 / 10) * 10) : base;
  }

  // ==========================================================================
  // Equipment, Traditions, Quality, Mana & Skill Mastery Helpers
  // ==========================================================================
  function hasOwned(id) {
    return gameState.ownedUpgrades.includes(id);
  }

  function hasEquipped(id) {
    return gameState.equippedUpgrades.includes(id);
  }

  function getUpgradeById(id) {
    return UPGRADES.find((u) => u.id === id);
  }

  function getCardById(id) {
    return CARDS[id] || null;
  }

  function getConsumableById(id) {
    return CONSUMABLES.find((c) => c.id === id) || null;
  }

  function addConsumable(id, overflowToCash) {
    const maxC = CONFIG.maxConsumables || 3;
    if (!Array.isArray(gameState.consumables)) gameState.consumables = [];
    if (gameState.consumables.length >= maxC) {
      if (overflowToCash) {
        const item = getConsumableById(id);
        const refund = item ? Math.round(getConsumableCost(item, gameState.night) * 0.6) : 100;
        gameState.vault += refund;
        return { overflowCash: refund };
      }
      return false;
    }
    gameState.consumables.push(id);
    return true;
  }

  function pickRandomConsumableId(excludeIds) {
    const pool = CONSUMABLES.filter((c) => !(excludeIds || []).includes(c.id));
    const src = pool.length ? pool : CONSUMABLES;
    return src[Math.floor(Math.random() * src.length)].id;
  }

  function grantEquipmentById(upgId) {
    const upg = getUpgradeById(upgId);
    if (!upg || hasOwned(upgId)) return null;
    gameState.ownedUpgrades.push(upgId);
    if (gameState.equippedUpgrades.length < CONFIG.maxEquippedSlots) {
      gameState.equippedUpgrades.push(upgId);
    }
    return upg;
  }

  function rollSerendipitousShopOffers(excludeIds) {
    const unowned = UPGRADES.filter((u) => !hasOwned(u.id));
    const maxOffers = CONFIG.shopOfferCount || 3;
    const chosen = [];
    const pickFrom = (list) => {
      if (!list.length) return null;
      return list[Math.floor(Math.random() * list.length)];
    };

    let pool = unowned.filter((u) => !(excludeIds || []).includes(u.id));
    if (pool.length < Math.min(maxOffers, unowned.length)) pool = [...unowned];

    // Night 1 End: guarantee at least 1 affordable N/R starter item
    if (nextNightToPlay <= 2) {
      const starterPool = pool.filter((u) => (u.rarity === "n" || u.rarity === "r") && !chosen.includes(u.id));
      if (starterPool.length > 0 && chosen.length < maxOffers) {
        const starterPick = pickFrom(starterPool);
        if (starterPick) chosen.push(starterPick.id);
      }
    }

    // Gentle synergy companion bias
    if (chosen.length < maxOffers && gameState.ownedUpgrades.length > 0) {
      const synPartners = [];
      SYNERGIES.forEach((s) => {
        const hasA = hasOwned(s.requires[0]);
        const hasB = hasOwned(s.requires[1]);
        if (hasA && !hasB) synPartners.push(s.requires[1]);
        if (hasB && !hasA) synPartners.push(s.requires[0]);
      });
      const partnerCandidates = pool.filter((u) => synPartners.includes(u.id) && !chosen.includes(u.id));
      if (partnerCandidates.length > 0 && Math.random() < 0.72) {
        const picked = pickFrom(partnerCandidates);
        if (picked) chosen.push(picked.id);
      }
    }

    const rest = pool.filter((u) => !chosen.includes(u.id));
    while (chosen.length < Math.min(maxOffers, unowned.length) && rest.length > 0) {
      const idx = Math.floor(Math.random() * rest.length);
      chosen.push(rest.splice(idx, 1)[0].id);
    }

    nightShopOfferIds = chosen;
    nightDiscountId = chosen.length > 0 ? chosen[Math.floor(Math.random() * chosen.length)] : null;

    const c1 = pickRandomConsumableId();
    const c2 = pickRandomConsumableId([c1]);
    nightConsumableOffers = [
      { id: c1, bought: false },
      { id: c2, bought: false }
    ];
  }

  function getActiveSynergies() {
    return SYNERGIES.filter((s) => s.requires.every((id) => hasEquipped(id)));
  }

  function hasSynergy(synergyId) {
    return getActiveSynergies().some((s) => s.id === synergyId);
  }

  function getQualityTier(purity) {
    const val = purity || 0;
    for (const t of QUALITY_TIERS) {
      if (val >= t.minPurity) return t;
    }
    return QUALITY_TIERS[QUALITY_TIERS.length - 1];
  }

  function getRarityMeta(rarity) {
    return RARITY_META[rarity] || { code: "★", stars: "★", badge: "★ 一般", category: "魔導具" };
  }

  function promoteRarity(rarity) {
    if (rarity === "common") return "rare";
    if (rarity === "rare") return "epic";
    if (rarity === "epic") return "legendary";
    return "legendary";
  }

  function getUpgradeEffectiveCost(upg) {
    if (!upg) return 0;
    if (nightDiscountId === upg.id && !hasOwned(upg.id)) {
      const raw = upg.cost * (nightDiscountRate || PROB.caravanDiscountRate);
      const step = upg.cost >= 10000 ? 1000 : upg.cost >= 1000 ? 100 : 10;
      return Math.max(10, Math.round(raw / step) * step);
    }
    return upg.cost;
  }

  function getGuestChronicle(guestKey) {
    return GUEST_CHRONICLES[guestKey] || null;
  }

  function getGuestProgress(guestKey) {
    if (!gameState.guestChronicles) gameState.guestChronicles = {};
    return Number(gameState.guestChronicles[guestKey] || 0);
  }

  function isGuestEpicComplete(guestKey) {
    const chr = getGuestChronicle(guestKey);
    return Boolean(chr && getGuestProgress(guestKey) >= chr.acts.length);
  }

  function getTotalChronicleProgress() {
    let unlocked = 0;
    let total = 0;
    Object.values(GUEST_CHRONICLES).forEach((chr) => {
      total += chr.acts.length;
      unlocked += Math.min(chr.acts.length, getGuestProgress(chr.guestKey));
    });
    return { unlocked, total };
  }

  function updateChatButtonVisibility() {
    if (!btnChatGuest) return;
    if (!activeCustomer || chattedThisVisit || !(phase === "intro" || (phase === "reaction" && lastOrderSucceeded))) {
      btnChatGuest.classList.add("hidden");
      return;
    }
    const chr = getGuestChronicle(activeCustomer.guestKey);
    if (!chr) {
      btnChatGuest.classList.add("hidden");
      return;
    }
    const prog = getGuestProgress(activeCustomer.guestKey);
    if (prog >= chr.acts.length) {
      btnChatGuest.classList.add("hidden");
      return;
    }
    const actNum = prog + 1;
    btnChatGuest.textContent =
      phase === "reaction"
        ? `🍵 沏茶攀談（${chr.name} ‧ 第 ${actNum}/${chr.acts.length} 幕）`
        : `💬 順口攀談（${chr.name} ‧ 第 ${actNum}/${chr.acts.length} 幕）`;
    btnChatGuest.classList.remove("hidden");
  }

  function renderLanternOrbs(container, count) {
    if (!container) return;
    const max = CONFIG.maxLanterns || 3;
    const safe = Math.max(0, Math.min(max, Number(count || 0)));
    container.innerHTML = "";
    for (let i = 0; i < max; i++) {
      const orb = document.createElement("span");
      orb.className = "lantern-orb" + (i < safe ? " lit" : " out");
      container.appendChild(orb);
    }
  }

  function changeLanterns(delta, reason) {
    const max = CONFIG.maxLanterns || 3;
    const before = typeof gameState.lanterns === "number" ? gameState.lanterns : max;
    const after = Math.max(0, Math.min(max, before + delta));
    gameState.lanterns = after;
    saveState();
    refreshHud();
    if (after !== before) {
      historyLog.push({
        type: "choice",
        speaker: delta < 0 ? "門前夜燈動搖" : "門前夜燈重燃",
        text: `${reason}（目前夜燈：${after} / ${max}）`
      });
    }
    return after;
  }

  function getAmbianceById(id) {
    return AMBIANCES[id] || AMBIANCES.rain;
  }

  function getRankData(count) {
    let current = RANKS[0] || {
      level: 1,
      minRepaired: 0,
      label: "Lv.1 街角店主",
      maxMana: 3,
      perkShort: "魔力上限 3 格",
      perkDesc: "基礎魔力上限 3 格；整夜 3 單共用、不會自動回復。"
    };
    for (const r of RANKS) {
      if (count >= r.minRepaired) current = r;
    }
    return current;
  }

  function getEffectiveMaxMana() {
    const rank = getRankData(gameState.repairedCount);
    return rank.maxMana + (hasEquipped("earth_clamp") ? 1 : 0) + nightBonusMaxMana;
  }

  function formatManaPips(cur, max) {
    const safeMax = Math.max(1, max);
    const filled = Math.max(0, Math.min(safeMax, cur));
    return `魔力 ${"◆".repeat(filled)}${"◇".repeat(safeMax - filled)} ${filled}/${safeMax}`;
  }

  function clearManaDeltaTag() {
    if (manaDeltaTimer) {
      window.clearTimeout(manaDeltaTimer);
      manaDeltaTimer = null;
    }
    if (wbManaDelta) {
      wbManaDelta.textContent = "";
      wbManaDelta.className = "mana-delta-tag";
    }
    if (manaHudPill) manaHudPill.classList.remove("mana-pulse-gain", "mana-pulse-spend");
    if (wbRichterMana) wbRichterMana.classList.remove("mana-pulse-gain", "mana-pulse-spend");
  }

  function flashManaDelta(text, mode) {
    [manaHudPill, wbRichterMana].forEach((el) => {
      if (!el) return;
      el.classList.remove("mana-pulse-gain", "mana-pulse-spend");
      void el.offsetWidth;
      if (mode === "gain") el.classList.add("mana-pulse-gain");
      else if (mode === "spend") el.classList.add("mana-pulse-spend");
    });
    if (wbManaDelta) {
      wbManaDelta.textContent = text;
      wbManaDelta.className = `mana-delta-tag show ${mode || "gain"}`;
      if (manaDeltaTimer) window.clearTimeout(manaDeltaTimer);
      manaDeltaTimer = window.setTimeout(() => {
        clearManaDeltaTag();
      }, 2800);
    }
  }

  function spendRichterMana(cost) {
    const c = Math.max(0, Math.floor(cost || 0));
    if (c === 0) return true;
    if (richterMana < c) return false;
    richterMana = Math.max(0, richterMana - c);
    flashManaDelta(`-${c} ◆`, "spend");
    return true;
  }

  function gainRichterMana(amount, sourceTag, { showToastOnGain = false, toastPrefix = "" } = {}) {
    const amt = Math.max(0, Math.floor(amount || 0));
    if (amt === 0) return { gained: 0, overflow: 0 };
    const before = richterMana;
    const target = before + amt;
    const clamped = Math.min(richterMaxMana, target);
    const gained = Math.max(0, clamped - before);
    const overflow = Math.max(0, target - richterMaxMana);
    richterMana = clamped;

    const tag = sourceTag || "回魔";
    if (gained > 0 && overflow > 0) {
      flashManaDelta(`+${gained} ◆ ${tag}(溢${overflow})`, "gain");
    } else if (gained > 0) {
      flashManaDelta(`+${gained} ◆ ${tag}`, "gain");
    } else {
      flashManaDelta(`滿魔 溢${overflow}◆(${tag})`, "overflow");
    }

    refreshHud();
    renderRichterActions();
    renderWorkbenchConsumables();

    if (showToastOnGain) {
      const label = toastPrefix || tag;
      if (gained > 0 && overflow > 0) {
        showToast(`✦ ${label}：回魔 +${gained} ◆（溢出 ${overflow} ◆ 流失）`, "synergy");
      } else if (gained > 0) {
        showToast(`✦ ${label}：回魔 +${gained} ◆（${richterMana}/${richterMaxMana}）`, "synergy");
      } else {
        showToast(`✦ ${label}：魔力已滿（${richterMana}/${richterMaxMana}），溢出 ${overflow} ◆ 流失`, "");
      }
    }
    return { gained, overflow };
  }

  function ensureSkillUses() {
    if (!gameState.skillUses || typeof gameState.skillUses !== "object") {
      gameState.skillUses = { earth: 0, gaze: 0, bargain: 0 };
    }
    ["earth", "gaze", "bargain"].forEach((k) => {
      if (typeof gameState.skillUses[k] !== "number" || gameState.skillUses[k] < 0) {
        gameState.skillUses[k] = 0;
      }
    });
    return gameState.skillUses;
  }

  function getSkillMastery(actionId) {
    const usesMap = ensureSkillUses();
    const uses = usesMap[actionId] || 0;
    const act = RICHTER_ACTIONS.find((a) => a.id === actionId);
    const tiers =
      act && Array.isArray(act.tiers) && act.tiers.length
        ? act.tiers
        : [{ level: 1, minUses: 0, title: "初階", short: act ? act.short : "", desc: act ? act.desc : "" }];
    let curIdx = 0;
    for (let i = 0; i < tiers.length; i++) {
      if (uses >= tiers[i].minUses) curIdx = i;
    }
    const tier = tiers[curIdx];
    const nextTier = curIdx + 1 < tiers.length ? tiers[curIdx + 1] : null;
    return { uses, level: tier.level, tier, nextTier, isMax: !nextTier };
  }

  function recordSkillUse(actionId) {
    const before = getSkillMastery(actionId);
    const usesMap = ensureSkillUses();
    usesMap[actionId] = (usesMap[actionId] || 0) + 1;
    saveState();
    const after = getSkillMastery(actionId);
    return {
      prevLevel: before.level,
      newLevel: after.level,
      leveledUp: after.level > before.level,
      tier: after.tier,
      nextTier: after.nextTier,
      uses: after.uses,
      isMax: after.isMax
    };
  }

  function getAppraisalChance() {
    let pct = PROB.baseAppraisalChance;
    if (hasEquipped("monocle")) pct += PROB.monocleAppraisalBoost;
    if (nightEventBuff && nightEventBuff.appraisalMod) pct += nightEventBuff.appraisalMod;
    return Math.min(85, pct);
  }

  function pickDistinctGuestOrders(poolIds, count, lockedGuests) {
    const shuffled = [...poolIds].sort(() => Math.random() - 0.5);
    const picked = [];
    const usedGuests = new Set(lockedGuests || []);
    for (const id of shuffled) {
      if (picked.length >= count) break;
      const c = CUSTOMERS[id];
      if (!c) continue;
      if (usedGuests.has(c.guestKey)) continue;
      usedGuests.add(c.guestKey);
      picked.push(id);
    }
    for (const id of shuffled) {
      if (picked.length >= count) break;
      if (!picked.includes(id)) picked.push(id);
    }
    return picked;
  }

  function buildNightOrders(cfg, nightNum) {
    if (cfg.orders && cfg.orders.length) return [...cfg.orders];
    const pool = Array.isArray(cfg.orderPool) ? cfg.orderPool : [];
    if (cfg.finaleOrder) {
      const finaleGuest = CUSTOMERS[cfg.finaleOrder] ? CUSTOMERS[cfg.finaleOrder].guestKey : null;
      const firstTwo = pickDistinctGuestOrders(
        pool.filter((id) => id !== cfg.finaleOrder),
        2,
        finaleGuest ? [finaleGuest] : []
      );
      return [...firstTwo, cfg.finaleOrder];
    }
    if (nightNum === 1 && pool.length >= 3) {
      const lowBand = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice <= 70);
      const midBand = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice > 70 && CUSTOMERS[id].suggestPrice <= 100);
      const highBand = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice > 100);
      const picked = [];
      const usedG = new Set();
      [lowBand, midBand, highBand].forEach((band) => {
        const cands = band.filter((id) => !usedG.has(CUSTOMERS[id].guestKey)).sort(() => Math.random() - 0.5);
        if (cands.length > 0) {
          picked.push(cands[0]);
          usedG.add(CUSTOMERS[cands[0]].guestKey);
        }
      });
      if (picked.length === 3) return picked;
    }
    return pickDistinctGuestOrders(pool, 3, []);
  }

  function getNightConfig(nightNum) {
    if (NIGHT_CONFIGS[nightNum]) {
      const base = NIGHT_CONFIGS[nightNum];
      return { ...base, orders: buildNightOrders(base, nightNum) };
    }
    const extra = nightNum - 4;
    const orders = pickDistinctGuestOrders(ENDLESS_POOL, 3, []);
    const quota = Math.round((1300000 + extra * 300000) / 10000) * 10000;
    const ambIds = ["rain", "storm", "snow", "fog"];
    const ambId = ambIds[(nightNum - 1) % ambIds.length];
    return {
      title: `第 ${nightNum} 夜｜傳奇工坊無盡營業`,
      subtitle: `★★★★ 無盡傳奇（高危重件與宮廷古物隨機輪替・目標 ${formatMoney(quota)}）`,
      ambiance: ambId,
      quota,
      openingLine: `奧伊薩斯特的寒夜依舊漫長。今晚的高難度委託已排滿門外——整理好案頭器具牌組與古法傳承，衝刺 ${formatMoney(quota)}！`,
      orders
    };
  }

  // ==========================================================================
  // LocalStorage Persistence
  // ==========================================================================
  function saveState() {
    try {
      window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(gameState));
    } catch {
      // Ignore restricted storage errors
    }
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(CONFIG.storageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.vault !== "number") return null;
      if (!Array.isArray(parsed.ownedUpgrades)) parsed.ownedUpgrades = [];
      if (!Array.isArray(parsed.equippedUpgrades)) parsed.equippedUpgrades = [];
      if (!Array.isArray(parsed.seenMilestones)) parsed.seenMilestones = [];
      if (!Array.isArray(parsed.consumables)) parsed.consumables = [];
      if (!Array.isArray(parsed.seenEventIds)) parsed.seenEventIds = [];
      if (!parsed.guestChronicles || typeof parsed.guestChronicles !== "object") parsed.guestChronicles = {};
      const maxL = CONFIG.maxLanterns || 2;
      if (typeof parsed.lanterns !== "number") parsed.lanterns = maxL;
      else parsed.lanterns = Math.max(0, Math.min(maxL, parsed.lanterns));
      if (typeof parsed.legacyRuns !== "number") parsed.legacyRuns = 1;
      if (!parsed.skillUses || typeof parsed.skillUses !== "object") {
        parsed.skillUses = { earth: 0, gaze: 0, bargain: 0 };
      } else {
        ["earth", "gaze", "bargain"].forEach((k) => {
          if (typeof parsed.skillUses[k] !== "number") parsed.skillUses[k] = 0;
        });
      }
      return parsed;
    } catch {
      return null;
    }
  }

  function clearSavedState() {
    try {
      window.localStorage.removeItem(CONFIG.storageKey);
    } catch {
      // Ignore
    }
  }

  function refreshTitleScreenSave() {
    const saved = loadState();
    const hasProgress =
      saved &&
      (saved.night > 1 || saved.repairedCount > 0 || saved.ownedUpgrades.length > 0);
    if (hasProgress) {
      const maxL = CONFIG.maxLanterns || 2;
      const lanterns = typeof saved.lanterns === "number" ? Math.min(maxL, saved.lanterns) : maxL;
      const chrSum = Object.values(saved.guestChronicles || {}).reduce((a, b) => a + Number(b || 0), 0);
      const chrNote = chrSum > 0 ? ` ｜ 客史 ${chrSum} 幕` : "";
      titleSaveSummary.textContent = `存檔進度：第 ${saved.night} 夜 ｜ 夜燈 ${lanterns}/${maxL} ｜ 金庫 ${formatVaultDisplay(saved.vault)} ｜ 已修 ${saved.repairedCount} 件 ｜ 器具 ${saved.ownedUpgrades.length}/${UPGRADES.length}${chrNote}`;
      titleSaveSummary.classList.remove("hidden");
      btnContinueSound.classList.remove("hidden");
      btnResetSave.classList.remove("hidden");
    } else {
      titleSaveSummary.classList.add("hidden");
      btnContinueSound.classList.add("hidden");
      btnResetSave.classList.add("hidden");
    }
  }

  // ==========================================================================
  // Web Audio API + Adaptive Daily BGM Sound Engine
  // ==========================================================================
  const BGM_MOOD_CONFIG = {
    daily: { vol: 0.36, rain: 0.022 },
    workbench: { vol: 0.22, rain: 0.03 },
    title: { vol: 0.18, rain: 0.032 },
    ambient: { vol: 0, rain: 0.048 }
  };

  const SoundEngine = {
    ctx: null,
    masterGain: null,
    rainGain: null,
    bgmTimer: null,
    noteStep: 0,
    dailyAudio: document.getElementById("bgmDailyAudio"),
    dailyBound: false,
    dailyFailed: false,
    bgmMood: "title",
    fadeTimer: null,

    bindDailyAudio() {
      if (this.dailyBound) return;
      this.dailyBound = true;
      if (!this.dailyAudio) {
        this.dailyAudio = new Audio("assets/bgm_daily_workshop.mp3");
        this.dailyAudio.loop = true;
        this.dailyAudio.preload = "auto";
      }
      this.dailyAudio.volume = 0;
      this.dailyAudio.addEventListener("error", () => {
        this.dailyFailed = true;
      });
    },

    init() {
      this.bindDailyAudio();
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = soundEnabled ? 0.85 : 0;
      this.masterGain.connect(this.ctx.destination);
      this.setupRainAmbience();
      this.startBgmLoop();
    },

    shouldPlayAmbientChime() {
      return this.bgmMood === "ambient" || this.dailyFailed || !this.dailyAudio;
    },

    fadeDailyVolume(targetVol, durationMs = 550, pauseAtZero = false) {
      if (!this.dailyAudio) return;
      if (this.fadeTimer) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
      const clamped = Math.max(0, Math.min(1, targetVol));
      const startVol = Number.isFinite(this.dailyAudio.volume) ? this.dailyAudio.volume : 0;
      if (durationMs <= 0 || Math.abs(clamped - startVol) < 0.004) {
        this.dailyAudio.volume = clamped;
        if (pauseAtZero && clamped <= 0.001 && !this.dailyAudio.paused) {
          this.dailyAudio.pause();
        }
        return;
      }
      const stepMs = 30;
      const totalSteps = Math.max(1, Math.round(durationMs / stepMs));
      let step = 0;
      this.fadeTimer = setInterval(() => {
        step += 1;
        const t = Math.min(1, step / totalSteps);
        const nextVol = Math.max(0, Math.min(1, startVol + (clamped - startVol) * t));
        this.dailyAudio.volume = nextVol;
        if (t >= 1) {
          clearInterval(this.fadeTimer);
          this.fadeTimer = null;
          this.dailyAudio.volume = clamped;
          if (pauseAtZero && clamped <= 0.001 && !this.dailyAudio.paused) {
            this.dailyAudio.pause();
          }
        }
      }, stepMs);
    },

    applyBgmState({ restart = false, fast = false } = {}) {
      this.bindDailyAudio();
      const cfg = BGM_MOOD_CONFIG[this.bgmMood] || BGM_MOOD_CONFIG.ambient;
      if (this.dailyAudio) {
        this.dailyAudio.dataset.mood = this.bgmMood;
        this.dailyAudio.dataset.targetVol = String(soundEnabled ? cfg.vol : 0);
      }

      if (this.rainGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.rainGain.gain.cancelScheduledValues(now);
        this.rainGain.gain.linearRampToValueAtTime(cfg.rain, now + (fast ? 0.18 : 0.45));
      }

      if (!this.dailyAudio || this.dailyFailed) return;

      if (!soundEnabled || cfg.vol <= 0) {
        this.fadeDailyVolume(0, fast ? 160 : 520, true);
        return;
      }

      if (restart) {
        try {
          this.dailyAudio.currentTime = 0;
        } catch {
          // Ignore seek errors before audio metadata is ready
        }
      }

      if (this.dailyAudio.paused) {
        this.dailyAudio.volume = Math.min(this.dailyAudio.volume || 0, 0.01);
        const playPromise = this.dailyAudio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
      this.fadeDailyVolume(cfg.vol, fast ? 220 : 580, false);
    },

    setBgmMood(mood, opts = {}) {
      this.bgmMood = BGM_MOOD_CONFIG[mood] ? mood : "ambient";
      this.applyBgmState(opts);
    },

    setEnabled(enabled) {
      soundEnabled = enabled;
      if (enabled && !this.ctx) this.init();
      if (this.ctx && this.ctx.state === "suspended" && enabled) this.ctx.resume();
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.linearRampToValueAtTime(enabled ? 0.85 : 0, now + 0.15);
      }
      this.applyBgmState({ fast: true });
      btnSound.textContent = enabled ? "音效：開" : "音效：關";
      btnSound.title = enabled ? "背景音樂與工坊音效已開啟（按 M 或點擊切換）" : "背景音樂與工坊音效已靜音（按 M 或點擊切換）";
      btnSound.classList.toggle("active", enabled);
    },

    setupRainAmbience() {
      if (!this.ctx) return;
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.04 * white) / 1.04;
        data[i] = lastOut * 2.4;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 320;
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1150;
      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.value = 0.045;
      noise.connect(hp);
      hp.connect(lp);
      lp.connect(this.rainGain);
      this.rainGain.connect(this.masterGain);
      noise.start();
    },

    startBgmLoop() {
      if (this.bgmTimer) clearInterval(this.bgmTimer);
      const notes = [293.66, 349.23, 440.0, 523.25, 440.0, 329.63, 293.66, 392.0];
      this.bgmTimer = setInterval(() => {
        if (!this.ctx || !soundEnabled || this.ctx.state !== "running" || !this.shouldPlayAmbientChime()) return;
        const freq = notes[this.noteStep % notes.length];
        this.noteStep++;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.028, now + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 2.5);
      }, 1750);
    },

    playSfx(type) {
      if (!this.ctx || !soundEnabled || this.ctx.state !== "running") return;
      const now = this.ctx.currentTime;
      if (type === "tick") {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(640, now);
        g.gain.setValueAtTime(0.014, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "tap") {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (type === "error") {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(62, now + 0.25);
        g.gain.setValueAtTime(0.11, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "bell") {
        [1318.5, 1975.5].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);
          g.gain.setValueAtTime(0.0001, now + idx * 0.06);
          g.gain.linearRampToValueAtTime(0.055, now + idx * 0.06 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 1.0);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 1.1);
        });
      } else if (type === "rune") {
        [587.33, 880.0, 1174.66].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          g.gain.setValueAtTime(0.0001, now + idx * 0.07);
          g.gain.linearRampToValueAtTime(0.04, now + idx * 0.07 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.7);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.8);
        });
      } else if (type === "coin") {
        [1567.98, 2093.0].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          g.gain.setValueAtTime(0.0001, now + idx * 0.07);
          g.gain.linearRampToValueAtTime(0.055, now + idx * 0.07 + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.35);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.4);
        });
      } else if (type === "thunder") {
        const bufLen = Math.floor(this.ctx.sampleRate * 0.75);
        const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          const env = Math.exp(-i / (this.ctx.sampleRate * 0.24));
          ch[i] = (Math.random() * 2 - 1) * env;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(980, now);
        lp.frequency.exponentialRampToValueAtTime(110, now + 0.65);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
        src.connect(lp);
        lp.connect(g);
        g.connect(this.masterGain);
        src.start(now);
        [523.25, 783.99, 1046.5, 1567.98].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const og = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.045);
          og.gain.setValueAtTime(0.0001, now + idx * 0.045);
          og.gain.linearRampToValueAtTime(0.04, now + idx * 0.045 + 0.02);
          og.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.6);
          osc.connect(og);
          og.connect(this.masterGain);
          osc.start(now + idx * 0.045);
          osc.stop(now + idx * 0.045 + 0.65);
        });
      } else if (type === "earth") {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(118, now);
        osc.frequency.exponentialRampToValueAtTime(54, now + 0.45);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.16, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.58);
        [220.0, 329.63].forEach((freq, idx) => {
          const o2 = this.ctx.createOscillator();
          const g2 = this.ctx.createGain();
          o2.type = "sine";
          o2.frequency.setValueAtTime(freq, now + idx * 0.08);
          g2.gain.setValueAtTime(0.0001, now + idx * 0.08);
          g2.gain.linearRampToValueAtTime(0.04, now + idx * 0.08 + 0.04);
          g2.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.6);
          o2.connect(g2);
          g2.connect(this.masterGain);
          o2.start(now + idx * 0.08);
          o2.stop(now + idx * 0.08 + 0.65);
        });
      }
    }
  };

  // ==========================================================================
  // Ambient Particles & Procedural Lightning Canvas
  // ==========================================================================
  const Particles = {
    ctx: fxCanvas.getContext("2d"),
    items: [],
    bolts: [],
    mode: "rain",
    width: 0,
    height: 0,
    resize() {
      const rect = stage.getBoundingClientRect();
      this.width = fxCanvas.width = Math.max(1, Math.floor(rect.width));
      this.height = fxCanvas.height = Math.max(1, Math.floor(rect.height));
      if (this.items.length === 0) this.seed();
    },
    setMode(newMode) {
      this.mode = newMode || "rain";
      this.seed();
    },
    seed() {
      this.items = [];
      const count = this.mode === "storm" ? 56 : this.mode === "snow" ? 44 : this.mode === "fog" ? 26 : 36;
      for (let i = 0; i < count; i++) {
        this.items.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          len: this.mode === "storm" ? 16 + Math.random() * 18 : 10 + Math.random() * 14,
          radius: this.mode === "fog" ? 16 + Math.random() * 26 : 1.5 + Math.random() * 2.5,
          speed:
            this.mode === "storm"
              ? 6.5 + Math.random() * 5.2
              : this.mode === "snow"
                ? 0.9 + Math.random() * 1.4
                : this.mode === "fog"
                  ? 0.35 + Math.random() * 0.5
                  : 3.2 + Math.random() * 4.2,
          alpha: 0.1 + Math.random() * 0.24
        });
      }
    },
    triggerLightning() {
      const makeBolt = (startX, segments) => {
        const pts = [{ x: startX, y: 0 }];
        let x = startX;
        let y = 0;
        const stepY = this.height / segments;
        for (let i = 1; i <= segments; i++) {
          x += (Math.random() - 0.5) * 90;
          y += stepY * (0.85 + Math.random() * 0.3);
          pts.push({ x, y });
        }
        return pts;
      };
      const cx = this.width * (0.28 + Math.random() * 0.44);
      const mainPts = makeBolt(cx, 10);
      const branchIdx = 3 + Math.floor(Math.random() * 3);
      const branchStart = mainPts[branchIdx] || { x: cx, y: this.height * 0.3 };
      const branchPts = [branchStart];
      let bx = branchStart.x;
      let by = branchStart.y;
      for (let i = 0; i < 4; i++) {
        bx += (Math.random() > 0.5 ? 1 : -1) * (25 + Math.random() * 40);
        by += 35 + Math.random() * 35;
        branchPts.push({ x: bx, y: by });
      }
      this.bolts.push({ pts: mainPts, branch: branchPts, life: 1.0 });
      fxCanvas.classList.add("bolt-active");
    },
    loop() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);
      for (const p of this.items) {
        if (this.mode === "snow") {
          p.y += p.speed;
          p.x += Math.sin(p.y * 0.02) * 0.65;
          if (p.y > this.height + 10) {
            p.y = -10;
            p.x = Math.random() * this.width;
          }
          ctx.fillStyle = `rgba(218, 242, 255, ${p.alpha * 0.72})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (this.mode === "fog") {
          p.x += p.speed;
          if (p.x > this.width + 60) p.x = -60;
          ctx.fillStyle = `rgba(182, 166, 224, ${p.alpha * 0.14})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.y += p.speed * (this.mode === "storm" ? 0.85 : 0.55);
          p.x -= p.speed * (this.mode === "storm" ? 0.34 : 0.12);
          if (p.y > this.height + 24) {
            p.y = -24;
            p.x = Math.random() * (this.width + 120);
          }
          ctx.strokeStyle =
            this.mode === "storm"
              ? `rgba(176, 224, 255, ${p.alpha * 0.62})`
              : `rgba(195, 215, 240, ${p.alpha * 0.42})`;
          ctx.lineWidth = this.mode === "storm" ? 1.3 : 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - (this.mode === "storm" ? 5.2 : 2.2), p.y + p.len);
          ctx.stroke();
        }
      }
      if (this.bolts.length > 0) {
        for (let i = this.bolts.length - 1; i >= 0; i--) {
          const b = this.bolts[i];
          const drawChain = (pts, width) => {
            ctx.save();
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = `rgba(120, 220, 255, ${b.life * 0.55})`;
            ctx.lineWidth = width * 4;
            ctx.beginPath();
            pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
            ctx.stroke();
            ctx.strokeStyle = `rgba(244, 252, 255, ${b.life})`;
            ctx.lineWidth = width;
            ctx.beginPath();
            pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
            ctx.stroke();
            ctx.restore();
          };
          drawChain(b.pts, 3);
          if (b.branch) drawChain(b.branch, 1.8);
          b.life -= 0.045;
          if (b.life <= 0) this.bolts.splice(i, 1);
        }
        if (this.bolts.length === 0) fxCanvas.classList.remove("bolt-active");
      }
      requestAnimationFrame(() => this.loop());
    }
  };

  window.addEventListener("resize", () => Particles.resize());
  Particles.resize();
  Particles.loop();

  // ==========================================================================
  // HUD & Stage Visual Helpers
  // ==========================================================================
  function refreshHud() {
    const total = Math.max(1, nightQueue.length);
    const cur = Math.min(total, customerIdx + 1);
    const quota = currentNightCfg ? currentNightCfg.quota : 200;
    nightLabel.textContent = `第 ${gameState.night} 夜 ‧ 客人 ${cur} / ${total}`;
    quotaLabel.textContent = `${formatMoneyShort(nightNet)} / ${formatMoneyShort(quota)}`;
    const pct = Math.max(0, Math.min(100, Math.round((nightNet / quota) * 100)));
    quotaFill.style.width = `${pct}%`;
    quotaFill.classList.toggle("met", nightNet >= quota);
    const rank = getRankData(gameState.repairedCount);
    vaultLabel.textContent = formatVaultDisplay(gameState.vault);
    applyMoneyTierClass(vaultLabel, gameState.vault);
    const maxL = CONFIG.maxLanterns || 2;
    const curLanterns = typeof gameState.lanterns === "number" ? gameState.lanterns : maxL;
    renderLanternOrbs(lanternDots, curLanterns);
    if (lanternHudPill) {
      lanternHudPill.classList.toggle("danger", curLanterns <= 1);
      lanternHudPill.title =
        curLanterns <= 1
          ? "⚠️ 門前夜燈僅剩最後 1 盞（本輪永不免費重燃）！再爆杖、逾時、黑心棄單、未達標或負債打烊將直接歇業！"
          : `門前夜燈（${curLanterns} / ${maxL}）：本輪永不免費重燃；全數熄滅即暫歇重來`;
    }
    rankLabel.textContent = rank.label;
    rankLabel.title = `${rank.label}：${rank.perkDesc}`;
    manaHudPill.textContent = formatManaPips(richterMana, richterMaxMana);
    if (ambianceHudPill && activeAmbiance) {
      ambianceHudPill.textContent = `${activeAmbiance.icon} ${activeAmbiance.name}`;
      ambianceHudPill.className = "weather-hud-pill";
    }
  }

  function showToast(text, mode) {
    if (toastTimer) clearTimeout(toastTimer);
    cashToast.textContent = text;
    cashToast.className = "cash-toast show" + (mode ? ` ${mode}` : "");
    toastTimer = setTimeout(() => {
      cashToast.classList.remove("show");
    }, 1850);
  }

  function hideEpicBanner() {
    if (epicTimer) {
      clearTimeout(epicTimer);
      epicTimer = null;
    }
    if (epicBanner) epicBanner.classList.add("hidden");
  }

  function showEpicBanner(sub, title, variant) {
    if (!epicBanner) return;
    if (epicTimer) clearTimeout(epicTimer);
    epicBannerSub.textContent = sub;
    epicBannerText.textContent = title;
    epicBanner.className = "epic-banner" + (variant ? ` ${variant}` : "");
    epicTimer = setTimeout(() => {
      epicBanner.classList.add("hidden");
    }, 2200);
  }

  function showBanner(sub, title) {
    if (bannerTimer) clearTimeout(bannerTimer);
    sectionBannerSub.textContent = sub;
    sectionBannerText.textContent = title;
    sectionBanner.classList.remove("hidden");
    bannerTimer = setTimeout(() => {
      sectionBanner.classList.add("hidden");
    }, 2000);
  }

  function flashRune(variant) {
    runeOverlay.className = "rune-overlay" + (variant ? ` ${variant}` : "");
    void runeOverlay.offsetWidth;
    runeOverlay.classList.add("flash");
  }

  function flashEarthMagic() {
    if (!earthMagicFlash) return;
    earthMagicFlash.classList.remove("active");
    void earthMagicFlash.offsetWidth;
    earthMagicFlash.classList.add("active");
  }

  function triggerShake() {
    stage.classList.remove("shake");
    void stage.offsetWidth;
    stage.classList.add("shake");
  }

  function applyPortraits(leftSpec, rightSpec) {
    const updateSlot = (slot, img, spec) => {
      if (!spec || spec === "none") {
        slot.classList.add("hidden");
        slot.classList.remove("dim");
        return;
      }
      const isDim = spec.endsWith("_dim");
      const key = isDim ? spec.replace("_dim", "") : spec;
      if (ASSETS[key]) img.src = ASSETS[key];
      slot.classList.remove("hidden");
      slot.classList.toggle("dim", isDim);
    };
    updateSlot(leftPortraitSlot, leftPortraitImg, leftSpec);
    updateSlot(rightPortraitSlot, rightPortraitImg, rightSpec);
  }

  function showDialogueLine(speaker, text) {
    if (typeTimer) clearInterval(typeTimer);
    speakerTag.textContent = speaker || "旁白";
    fullText = text || "";
    charPos = 0;
    isTyping = true;
    dialogueText.textContent = "";
    nextIndicator.classList.remove("visible");

    historyLog.push({ type: "dialogue", speaker: speaker || "旁白", text: fullText });

    typeTimer = setInterval(() => {
      charPos += 2;
      if (charPos >= fullText.length) {
        finishTypingNow();
      } else {
        dialogueText.textContent = fullText.slice(0, charPos);
      }
    }, 18);
  }

  function finishTypingNow() {
    if (typeTimer) clearInterval(typeTimer);
    isTyping = false;
    dialogueText.textContent = fullText;
    nextIndicator.classList.add("visible");
  }

  // ==========================================================================
  // Engine 1: Turn-Based Deckbuilder × Pressure Crafting Workbench
  // ==========================================================================
  function getCardEffectiveMatCost(card) {
    if (!card || !card.matUnits) return 0;
    if (hasSynergy("mass_profit") || pineResinActive || freeNextMatCard) return 0;
    const eco = getRarityEco(activeCustomer ? activeCustomer.rarity : "common");
    let units = card.matUnits;
    if (hasEquipped("wholesale")) units = Math.max(0, units - 1);
    if (nightEventBuff && nightEventBuff.costMod) units = Math.max(0, units + nightEventBuff.costMod);
    return units * (eco.matMult || 1);
  }

  function getCardEffectiveEnergy(card, entry) {
    if (!card) return 0;
    if (freeCardPlaysLeft > 0) return 0;
    return Math.max(0, (card.energy || 0) + (entry && entry.frozen ? 1 : 0));
  }

  function getMaxPurity() {
    return CONFIG.maxPurity || 160;
  }

  function addItemRepair(amount) {
    const before = itemRepair;
    itemRepair = Math.max(0, Math.min(repairTarget, itemRepair + Math.round(amount || 0)));
    return itemRepair - before;
  }

  function addItemPurity(amount) {
    const before = itemPurity;
    itemPurity = Math.max(0, Math.min(getMaxPurity(), itemPurity + Math.round(amount || 0)));
    return itemPurity - before;
  }

  function isAnchorProtected() {
    return anchorTurnsLeft > 0;
  }

  function isInForgeZone() {
    return itemPressure >= (CONFIG.forgeZoneMin || 65) && itemPressure < maxPressure;
  }

  function getPurityGainMultiplier() {
    let bonus = 0;
    if (isInForgeZone()) bonus += 0.4;
    if (turnPurityBonus > 0) bonus += turnPurityBonus;
    if (stardustTurnMult) bonus += 0.5;
    return 1 + bonus;
  }

  function setWorkbenchAlert(text, mode) {
    wbAlertLine.textContent = text || "";
    wbAlertLine.className = "wb-alert-line" + (mode ? ` ${mode}` : "");
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildOrderDeck() {
    const ids = [...STARTER_DECK];
    gameState.equippedUpgrades.forEach((upgId) => {
      const upg = getUpgradeById(upgId);
      if (upg && upg.grantCard && CARDS[upg.grantCard]) {
        ids.push(upg.grantCard);
      }
    });
    drawPile = shuffleArray(ids);
    handCards = [];
    discardPile = [];
  }

  function drawCards(count) {
    let drawn = 0;
    const maxHand = 6;
    for (let i = 0; i < count; i++) {
      if (handCards.length >= maxHand) break;
      if (drawPile.length === 0) {
        if (discardPile.length === 0) break;
        drawPile = shuffleArray(discardPile);
        discardPile = [];
      }
      const nextId = drawPile.pop();
      if (nextId) {
        handCards.push({ cardId: nextId, frozen: false });
        drawn += 1;
      }
    }
    return drawn;
  }

  function checkQualityMilestone(silentBanner) {
    const tier = getQualityTier(itemPurity);
    const order = ["standard", "fine", "masterwork", "legendary"];
    const prevIdx = order.indexOf(reachedQualityId);
    const curIdx = order.indexOf(tier.id);
    if (curIdx > prevIdx) {
      reachedQualityId = tier.id;
      const rank = getRankData(gameState.repairedCount);
      let refluxNote = "";
      if (curIdx >= 2 && !manaRefluxAwarded && rank.level >= 3) {
        manaRefluxAwarded = true;
        const mRes = gainRichterMana(2, "被動・逸品回流", {
          showToastOnGain: true,
          toastPrefix: "被動【Lv.3 逸品回流】"
        });
        refluxNote =
          mRes.gained > 0
            ? mRes.overflow > 0
              ? `｜⚡被動回魔 +${mRes.gained} ◆（溢${mRes.overflow}流失）`
              : `｜⚡被動回魔 +${mRes.gained} ◆`
            : "｜⚡逸品回流（滿魔流失）";
      }
      if (!silentBanner) {
        if (tier.id === "legendary") {
          Particles.triggerLightning();
          flashRune("lightning");
          SoundEngine.playSfx("thunder");
          triggerShake();
          showEpicBanner(
            "AÜSSERST MIRACLE // 傳世淬成",
            `✦ 傳世奇蹟達成（整單身價 ×${tier.multiplier}！）${refluxNote}`,
            "storm"
          );
        } else if (tier.id === "masterwork") {
          flashRune("icefire");
          SoundEngine.playSfx("rune");
          showEpicBanner(
            "MASTERWORK // 逸品昇華",
            `✦ 逸品達成（整單身價 ×${tier.multiplier}！）${refluxNote}`,
            "storm"
          );
        } else if (tier.id === "fine") {
          flashRune();
          SoundEngine.playSfx("rune");
        }
      }
    }
  }

  let waxLampRescuedNow = false;

  function checkPressureExplosion() {
    if (itemPressure < maxPressure) return false;
    if (hasEquipped("wax_lamp") && !waxLampShieldUsed) {
      waxLampShieldUsed = true;
      waxLampRescuedNow = true;
      itemPressure = Math.min(maxPressure - 15, 75);
      SoundEngine.playSfx("bell");
      flashRune();
      setWorkbenchAlert("🕯️ 蜂蠟暖燈座護持：及時收手穩住爆裂徵兆，魔壓回落至 75（本單限 1 次）！", "synergy");
      showToast("🕯️ 暖燈護持！免爆回落至 75 魔壓", "synergy");
      return false;
    }
    handleItemBroken();
    return true;
  }

  function handleItemBroken() {
    const brokenItem = activeCustomer;
    workbenchOverlay.classList.add("hidden");
    phase = "reaction";
    lastOrderSucceeded = false;

    const eco = getRarityEco(brokenItem.rarity);
    const indRate = eco.breakIndemnityRate || 0.5;
    const indemnity = Math.max(10, Math.round((brokenItem.suggestPrice * indRate) / 10) * 10);
    const totalLoss = materialSpent + indemnity;
    const net = -totalLoss;
    gameState.vault += net; // 真實扣款（可陷入負債赤字！）
    nightNet += net;
    nightBrokenCount += 1;

    const remLanterns = changeLanterns(-1, `魔壓爆裂損毀「${brokenItem.itemName}」`);
    saveState();
    refreshHud();
    if (remLanterns <= 0 || gameState.night === 4) {
      SoundEngine.setBgmMood("ambient");
    } else {
      SoundEngine.setBgmMood("daily");
    }

    SoundEngine.playSfx("error");
    triggerShake();
    const lanternMsg = remLanterns <= 0 ? "｜最後一盞夜燈熄滅！" : `｜夜燈 -1（剩 ${remLanterns}/${CONFIG.maxLanterns || 2}）`;
    const debtMsg = gameState.vault < 0 ? `｜⚠️ 金庫赤字 ${formatMoney(gameState.vault)}` : "";
    showToast(
      `💥 魔核爆裂！耗材 ${formatMoneyShort(materialSpent)} + 重賠 ${formatMoneyShort(indemnity)}${lanternMsg}${debtMsg}`,
      "negative"
    );
    historyLog.push({
      type: "choice",
      speaker: `修繕爆裂｜${brokenItem.guestName}`,
      text: `${brokenItem.itemName} 魔壓突破上限損毀（賠償 ${Math.round(indRate * 100)}%＋耗材，淨損 ${formatSignedMoney(net)}，金庫 ${formatVaultDisplay(gameState.vault)}，夜燈剩 ${remLanterns}）`
    });
    applyPortraits("richter_dim", brokenItem.guestKey);
    showDialogueLine(brokenItem.guestName, brokenItem.reactBroken);
    updateChatButtonVisibility();
  }

  function handleOrderTimeout() {
    const timedOutItem = activeCustomer;
    if (!timedOutItem) return;
    workbenchOverlay.classList.add("hidden");
    phase = "reaction";
    lastOrderSucceeded = false;

    const breachFee = Math.max(10, Math.round((timedOutItem.suggestPrice * 0.35) / 10) * 10);
    const totalLoss = materialSpent + breachFee;
    const net = -totalLoss;
    gameState.vault += net; // 真實扣款（可陷入負債赤字！）
    nightNet += net;
    nightBrokenCount += 1;

    const remLanterns = changeLanterns(-1, `工期逾時未能完修「${timedOutItem.itemName}」`);
    saveState();
    refreshHud();
    if (remLanterns <= 0 || gameState.night === 4) {
      SoundEngine.setBgmMood("ambient");
    } else {
      SoundEngine.setBgmMood("daily");
    }

    SoundEngine.playSfx("error");
    triggerShake();
    const lanternMsg = remLanterns <= 0 ? "｜最後一盞夜燈熄滅！" : `｜夜燈 -1（剩 ${remLanterns}/${CONFIG.maxLanterns || 2}）`;
    const debtMsg = gameState.vault < 0 ? `｜⚠️ 金庫赤字 ${formatMoney(gameState.vault)}` : "";
    showToast(
      `⌛ 工期逾時退單！耗材 ${formatMoneyShort(materialSpent)} + 誤工賠償 ${formatMoneyShort(breachFee)}${lanternMsg}${debtMsg}`,
      "negative"
    );
    historyLog.push({
      type: "choice",
      speaker: `逾時退單｜${timedOutItem.guestName}`,
      text: `${timedOutItem.itemName} 未能在 ${maxTurns} 回合工期內完修遭退單（誤工賠 35%＋耗材，淨損 ${formatSignedMoney(net)}，金庫 ${formatVaultDisplay(gameState.vault)}，夜燈剩 ${remLanterns}）`
    });
    applyPortraits("richter_dim", timedOutItem.guestKey);
    showDialogueLine(
      timedOutItem.guestName,
      "「太慢了，利希塔……天都快亮了卻連基本結構都沒修好，誤工賠償我就直接扣下了！」"
    );
    updateChatButtonVisibility();
  }

  function evaluateMoodAndProfit() {
    const isRepaired = itemRepair >= repairTarget;
    const qTier = getQualityTier(itemPurity);
    const isOldFriend = Boolean(activeCustomer && isGuestEpicComplete(activeCustomer.guestKey));

    let budgetPctMod = 0;
    if (hasEquipped("wax_lamp")) budgetPctMod += 6;
    if (hasEquipped("tea")) budgetPctMod += 18;
    if (teaCardBudgetPct > 0) budgetPctMod += teaCardBudgetPct;
    if (isOldFriend) budgetPctMod += 10;
    if (nightEventBuff && nightEventBuff.budgetPct) budgetPctMod += nightEventBuff.budgetPct;
    if (brandyActive) budgetPctMod += 22;
    if (sealWaxActive) budgetPctMod += 15;
    if (bargainLevelUsed > 0) {
      budgetPctMod += bargainLevelUsed >= 3 ? 28 : bargainLevelUsed === 2 ? 18 : 10;
    }
    if (qTier.id === "fine") budgetPctMod += 8;
    else if (qTier.id === "masterwork") budgetPctMod += 16;
    else if (qTier.id === "legendary") budgetPctMod += 26;

    const effMax = Math.max(
      activeMinPrice,
      Math.round(activeMaxBudget * Math.max(0.5, 1 + budgetPctMod / 100))
    );

    let mood = "happy";
    let emoji = "😊";
    let msg = "這價錢很公道！";
    let dealChance = 100;
    const happyCutoff = hasEquipped("tea")
      ? effMax
      : Math.max(activeMinPrice, effMax - Math.max(1, Math.round(activePriceStep * 0.5)));
    const over = currentPrice - happyCutoff;
    const tenseBand = Math.max(activePriceStep, Math.round(effMax * 0.12));
    const gambleBand = Math.max(activePriceStep * 2, Math.round(effMax * 0.24));

    const bargainBoost =
      bargainLevelUsed >= 3 ? 38 : bargainLevelUsed === 2 ? 30 : bargainLevelUsed === 1 ? 22 : 0;
    const haggleBoostTotal =
      (hasEquipped("tea") ? PROB.teaHaggleBoost : 0) +
      (qTier.haggleBoost || 0) +
      bargainBoost +
      (nightEventBuff && nightEventBuff.haggleMod ? nightEventBuff.haggleMod : 0) +
      (brandyActive ? 22 : 0) +
      (sealWaxActive ? 15 : 0) +
      (hasSynergy("frugal_broker") ? 15 : 0);

    if (over > gambleBand) {
      mood = "angry";
      emoji = "😠";
      msg = "太黑心了，鐵定翻臉走人！";
      dealChance = 0;
    } else if (over > tenseBand) {
      mood = "gamble";
      emoji = "😰";
      const gambleCap = bargainLevelUsed >= 3 ? 95 : 92;
      dealChance = Math.max(10, Math.min(gambleCap, PROB.haggleGambleRate + haggleBoostTotal));
      msg = bargainLevelUsed >= 3 ? "獅子大開口！（奧義保底：談崩改原價成交）" : "獅子大開口！成交看運氣！";
    } else if (over > 0) {
      mood = "tense";
      emoji = "😐";
      const cap = bargainLevelUsed >= 3 ? 98 : bargainUsed ? 95 : 100;
      dealChance = Math.max(15, Math.min(cap, PROB.haggleTenseRate + haggleBoostTotal));
      msg =
        dealChance === 100
          ? "茶香與手藝折服客人，爽快接受！"
          : bargainLevelUsed >= 3
            ? "有點貴……但奧義保底不怕棄單！"
            : "有點貴……有風險嫌貴棄單。";
    }

    const isHighQuality = qTier.id === "masterwork" || qTier.id === "legendary";
    const qualityMultBonus = Math.round(currentPrice * Math.max(0, qTier.multiplier - 1));
    const royalBonus =
      hasSynergy("royal_atelier") && isHighQuality && mood === "happy"
        ? Math.round((currentPrice + qualityMultBonus) * 0.25)
        : 0;
    const engraverBonus = hasEquipped("engraver") && isHighQuality ? calcPctValue(15, 10) : 0;
    const varnishBonus = hasEquipped("amber_varnish") ? calcPctValue(10, 6) : 0;
    const abacusBonus = hasEquipped("brass_abacus") ? calcPctValue(6, 4) : 0;
    const brokerBonus =
      hasSynergy("frugal_broker") && zeroCostBonusPct > 0 ? calcPctValue(zeroCostBonusPct, 6) : 0;
    const bargainHighPct =
      bargainLevelUsed >= 3 ? 32 : bargainLevelUsed === 2 ? 22 : bargainLevelUsed === 1 ? 15 : 0;
    const bargainSafePct = bargainLevelUsed >= 3 ? 15 : bargainLevelUsed === 2 ? 10 : 0;
    const bargainFee =
      dealChance > 0 && dealChance < 100
        ? bargainHighPct > 0
          ? calcPctValue(bargainHighPct, 8)
          : 0
        : dealChance === 100 && bargainSafePct > 0
          ? calcPctValue(bargainSafePct, 6)
          : 0;
    const bondBonus = isOldFriend ? calcPctValue(10, 6) : 0;
    const eventPctBonus =
      nightEventBuff && nightEventBuff.orderBonusPct
        ? calcPctValue(nightEventBuff.orderBonusPct, 10)
        : 0;
    const brandyHighFee = brandyActive && dealChance > 0 && dealChance < 100 ? calcPctValue(18, 15) : 0;
    const sealWaxFee = sealWaxActive ? calcPctValue(10, 6) : 0;

    const totalBonus =
      qualityMultBonus +
      royalBonus +
      engraverBonus +
      varnishBonus +
      abacusBonus +
      brokerBonus +
      bargainFee +
      bondBonus +
      eventPctBonus +
      brandyHighFee +
      sealWaxFee;

    const estNet = currentPrice + totalBonus - materialSpent;
    return {
      isRepaired,
      qTier,
      effMax,
      mood,
      emoji,
      msg,
      dealChance,
      qualityMultBonus,
      equipAndTradBonus: royalBonus + engraverBonus + varnishBonus + abacusBonus + brokerBonus,
      bargainFee,
      otherBonus: bondBonus + eventPctBonus + brandyHighFee + sealWaxFee,
      totalBonus,
      estNet
    };
  }

  function applyHiddenAppraisalToActiveOrder(sourceLabel, silentBanner) {
    if (!activeCustomer || hiddenAppraisal) return false;
    const baseRarity = activeCustomer.rarity || "common";
    const baseEco = getRarityEco(baseRarity);
    hiddenAppraisal = true;
    activeRarity = promoteRarity(baseRarity);
    const appraisalFactor = baseEco.appraisalMult || 1.85;

    const rawSuggest = activeCustomer.suggestPrice * appraisalFactor;
    activePriceStep = getPriceStep(rawSuggest);
    activeSuggestPrice = snapToStep(rawSuggest, activePriceStep);
    activeMaxBudget = snapToStep(activeCustomer.maxBudget * appraisalFactor, activePriceStep);
    activeMinPrice = snapToStep(activeCustomer.minPrice * appraisalFactor, activePriceStep);
    activeMaxPrice = snapToStep(activeCustomer.maxPrice * appraisalFactor, activePriceStep);
    appraisalJumpSilver = Math.max(0, activeSuggestPrice - activeCustomer.suggestPrice);
    currentPrice = Math.max(currentPrice, activeSuggestPrice);

    const stepStr = formatMoneyShort(activePriceStep);
    btnPriceDown.textContent = `−${stepStr}`;
    btnPriceUp.textContent = `＋${stepStr}`;
    btnPriceDown.setAttribute("aria-label", `降價 ${formatMoney(activePriceStep)}`);
    btnPriceUp.setAttribute("aria-label", `漲價 ${formatMoney(activePriceStep)}`);

    const rMeta = getRarityMeta(activeRarity);
    workbenchPanel.className = `workbench-panel rarity-${activeRarity}`;
    wbItemThumbBtn.className = `item-thumb-frame rarity-${activeRarity}`;
    wbRarityBadge.className = `rarity-pill rarity-${activeRarity}`;
    wbRarityBadge.textContent =
      baseRarity === "legendary" ? "★★★★+ 傳說真品" : `${rMeta.badge} ‧ 鑑定升階`;

    addItemPurity(12);
    checkQualityMilestone(silentBanner);
    flashRune("icefire");
    SoundEngine.playSfx("rune");
    if (!silentBanner) {
      showEpicBanner(
        sourceLabel || "APPRAISAL // 古紋析出",
        `💎 隱藏古紋升階！估價躍升至 ${formatMoney(activeSuggestPrice)}（靈韻 +12）`,
        "storm"
      );
    }
    return true;
  }

  function describeCardLive(card, entry) {
    const parts = [];
    const pMult = getPurityGainMultiplier();
    const rMult = nextRepairMult || 1;
    const isDoubled = doubleNextCard;

    if (card.ventPressureToRepairPct) {
      const rep = Math.round(itemPressure * card.ventPressureToRepairPct * rMult);
      parts.push(`清空魔壓 → 修復 +${rep}`);
    } else if (card.repair) {
      if (card.repair > 0) {
        const rep = Math.round(card.repair * rMult);
        parts.push(`修復 +${rep}${rMult > 1 ? "▲" : ""}`);
      } else {
        parts.push(`修復 ${card.repair}`);
      }
    }
    if (card.purityToRepairPct) {
      const projectedPurity = Math.min(getMaxPurity(), itemPurity + Math.round((card.purity || 0) * pMult));
      const rep = Math.round(projectedPurity * card.purityToRepairPct * rMult);
      parts.push(`靈韻轉修 +${rep}`);
    }
    if (card.pressure) {
      if (card.pressure > 0 && (pressureLockedThisTurn || isAnchorProtected())) {
        parts.push("魔壓鎖定(0)");
      } else {
        parts.push(`魔壓 ${card.pressure > 0 ? `+${card.pressure}` : card.pressure}`);
      }
    }
    if (card.purity) {
      if (card.purity > 0) {
        const pur = Math.round(card.purity * pMult);
        parts.push(`靈韻 +${pur}${pMult > 1 ? "▲" : ""}`);
      } else {
        parts.push(`靈韻 ${card.purity}`);
      }
    }
    if (card.purityPerPlayed) {
      const extra = Math.round(card.purityPerPlayed * cardsPlayedThisTurn * pMult);
      parts.push(`連牌靈韻 +${extra}`);
    }
    if (card.comboPurity) {
      parts.push(
        cardsPlayedThisTurn > 0
          ? `靈韻 +${Math.round(card.comboPurity * pMult)}`
          : `連牌靈韻+${card.comboPurity}`
      );
    }
    if (card.forgeBonusPurity) {
      const bonus = Math.round(card.forgeBonusPurity * pMult);
      parts.push(isInForgeZone() ? `臨界再 +${bonus}★` : `臨界區再+${card.forgeBonusPurity}韻`);
    }
    if (card.draw) parts.push(`抽 ${card.draw} 牌`);
    if (card.energyGain) parts.push(`精力 +${card.energyGain}`);
    if (card.freeNextMat) parts.push("下牌免耗材");
    if (card.nextRepairMult) parts.push(`下修 ×${card.nextRepairMult}`);
    if (card.lockPressureTurn) parts.push("本回鎖壓");
    if (card.nullifyIntent) parts.push("抵消本回反動");
    if (card.doubleNextCard) parts.push("下牌連發×2");
    if (card.budgetBoostPct) parts.push(`預算 +${card.budgetBoostPct}%`);

    const text = parts.join(" ‧ ");
    return isDoubled && !card.doubleNextCard ? `【×2】${text}` : text;
  }

  function renderWorkbenchSynergies() {
    const active = getActiveSynergies();
    const parts = [];
    if (hiddenAppraisal) {
      const jumpTxt = appraisalJumpSilver > 0 ? ` +${formatMoneyShort(appraisalJumpSilver)}` : "";
      parts.push(`<span class="appraisal-pill" title="鑑定出隱藏古紋！估價與預算跨階暴漲">💎 古紋升階${jumpTxt}</span>`);
    }
    active.forEach((s) => {
      parts.push(`<span class="syn-pill" title="古法傳承【${s.name}】：${s.short}">✦ ${s.name}</span>`);
    });
    if (hasEquipped("wax_lamp") && !waxLampShieldUsed) {
      parts.push(`<span class="buff-pill" title="蜂蠟暖燈座：本單首次超壓免爆回落至 75">🕯️ 暖燈防爆×1</span>`);
    }
    if (doubleNextCard) parts.push(`<span class="buff-pill">🔥 下牌連發 ×2</span>`);
    if (nextRepairMult > 1) parts.push(`<span class="buff-pill">🔍 下修 ×${nextRepairMult}</span>`);
    if (freeCardPlaysLeft > 0) parts.push(`<span class="buff-pill">👁️ 下 ${freeCardPlaysLeft} 牌 0 精力</span>`);
    if (turnPurityBonus > 0 || stardustTurnMult) {
      const bonusPct = Math.round(((turnPurityBonus || 0) + (stardustTurnMult ? 0.5 : 0)) * 100);
      parts.push(`<span class="buff-pill">✨ 本回靈韻 +${bonusPct}%</span>`);
    }
    if (pressureLockedThisTurn) parts.push(`<span class="buff-pill">🗜️ 本回魔壓鎖定</span>`);
    if (anchorTurnsLeft > 0) parts.push(`<span class="buff-pill">🪨 岩心免反動（剩 ${anchorTurnsLeft} 回）</span>`);
    if (pineResinActive) parts.push(`<span class="buff-pill">🌲 本單免耗材</span>`);
    if (brandyActive) parts.push(`<span class="buff-pill">🥂 陳釀議價 +22%</span>`);
    if (sealWaxActive) parts.push(`<span class="buff-pill">🕯️ 封蠟 +15%預算</span>`);
    if (bargainLevelUsed >= 3) parts.push(`<span class="buff-pill">💬 談判奧義保底</span>`);
    if (nightEventBuff && nightEventBuff.label) {
      parts.push(`<span class="buff-pill">🌟 ${nightEventBuff.label}</span>`);
    }

    if (parts.length === 0) {
      wbSynergyStrip.classList.add("hidden");
    } else {
      wbSynergyStrip.classList.remove("hidden");
      wbSynergyStrip.innerHTML = parts.join("");
    }
  }

  function renderWorkbenchMetersAndBlueprint() {
    const isLastTurn = turnNumber >= maxTurns;
    wbTurnBadge.textContent = isLastTurn
      ? `⏳ 末回（${turnNumber} / ${maxTurns}）`
      : `第 ${turnNumber} / ${maxTurns} 回合`;
    wbTurnBadge.classList.toggle("last-turn", isLastTurn);
    wbDeckBadge.textContent = `牌庫 ${drawPile.length} / 棄 ${discardPile.length}`;
    wbMatCostBadge.textContent = `耗材：${formatMoneyShort(materialSpent)}`;

    // Intent banner
    const intent = INTENTS[currentIntentId] || INTENTS.overload_light;
    if (isLastTurn) {
      wbIntentBanner.className = "wb-intent-banner kind-overload";
      wbIntentText.textContent =
        itemRepair >= repairTarget
          ? `⏳ 工期最後回合：可打完剩餘手牌後「💰 敲定收銀」交件！`
          : `⏳ 工期最後回合：務必在本回合推滿修復進度，否則將逾時退單！`;
      wbIntentBanner.title = "此為本筆委託最後回合，無法再延展工期！";
    } else if (intentNullified || isAnchorProtected()) {
      wbIntentBanner.className = "wb-intent-banner nullified";
      wbIntentText.textContent = `✅ 本回合反動已化解（原：${intent.icon} ${intent.name}）`;
      wbIntentBanner.title = "本回合結束不會觸發魔導具反動！";
    } else {
      wbIntentBanner.className = `wb-intent-banner kind-${intent.kind || "overload"}`;
      wbIntentText.textContent = `${intent.icon} ${intent.name}：${intent.short}`;
      wbIntentBanner.title = intent.desc;
    }

    // Blueprint glow state
    const inForge = isInForgeZone();
    const inDanger = itemPressure >= maxPressure - 15;
    wbSvgMount.className =
      "wb-svg-mount deck-svg-mount" +
      (inDanger ? " in-danger" : inForge ? " in-forge" : itemRepair >= repairTarget ? " repaired" : "");

    // 1. Repair Meter (Strictly capped at repairTarget)
    const repPct = Math.min(100, Math.round((itemRepair / Math.max(1, repairTarget)) * 100));
    wbRepairVal.textContent =
      itemRepair >= repairTarget
        ? `${repairTarget} / ${repairTarget}（已完修）`
        : `${itemRepair} / ${repairTarget}（${repPct}%）`;
    wbRepairFill.style.width = `${repPct}%`;
    wbRepairFill.classList.toggle("done", itemRepair >= repairTarget);

    // 2. Pressure Meter + Forge Zone Band (forgeZoneMin .. maxPressure - 1)
    const fMin = CONFIG.forgeZoneMin || 65;
    const pPct = Math.min(100, Math.round((itemPressure / Math.max(1, maxPressure)) * 100));
    wbPressureVal.textContent = `${itemPressure} / ${maxPressure}`;
    wbPressureFill.style.width = `${pPct}%`;
    wbPressureFill.className =
      "meter-fill pressure" + (inDanger ? " danger" : inForge ? " in-forge" : "");
    const fStartPct = Math.round((fMin / maxPressure) * 100);
    const fWidthPct = Math.max(8, Math.round(((maxPressure - 1 - fMin) / maxPressure) * 100));
    if (wbForgeBand) {
      wbForgeBand.style.left = `${fStartPct}%`;
      wbForgeBand.style.width = `${fWidthPct}%`;
    }
    if (wbForgeZoneTag) {
      wbForgeZoneTag.classList.toggle("active", inForge);
      wbForgeZoneTag.textContent = inForge
        ? "★ 臨界淬鍊中：靈韻 +40%！"
        : `${fMin}～${maxPressure - 1} 臨界靈韻+40%`;
    }

    // 3. Purity Meter + Quality Tier (Strictly capped at maxPurity = 160)
    const maxPur = getMaxPurity();
    const qTier = getQualityTier(itemPurity);
    const purPct = Math.min(100, Math.round((itemPurity / maxPur) * 100));
    wbQualityTag.textContent = `${qTier.label} ×${qTier.multiplier}`;
    wbQualityTag.className = `quality-tier-tag tier-${qTier.id}`;
    wbPurityVal.textContent = `${itemPurity} / ${maxPur}（良40 / 逸95 / 傳${maxPur}）`;
    wbPurityFill.style.width = `${purPct}%`;
  }

  function renderWorkbenchHand() {
    wbEnergyPill.textContent = `⚡ 精力 ${"◆".repeat(Math.min(6, turnEnergy))}${"◇".repeat(Math.max(0, maxTurnEnergy - turnEnergy))} ${turnEnergy}/${maxTurnEnergy}`;
    wbEnergyPill.classList.toggle("empty", turnEnergy <= 0);

    const isLastTurn = turnNumber >= maxTurns;
    const isRepaired = itemRepair >= repairTarget;
    if (isLastTurn) {
      if (isRepaired) {
        btnEndTurn.disabled = true;
        btnEndTurn.textContent = "⏳ 末回・請收銀";
        btnEndTurn.classList.remove("timeout-btn", "pulse-suggest");
        btnEndTurn.title = "已達最後回合且完成修復，請於下方點擊「敲定收銀」交件！";
      } else {
        btnEndTurn.disabled = false;
        btnEndTurn.textContent = "⌛ 逾時放棄退單";
        btnEndTurn.classList.add("timeout-btn");
        btnEndTurn.title = "無法於工期內修完：點擊將賠付已用耗材並熄滅 1 盞夜燈。";
      }
    } else {
      btnEndTurn.disabled = false;
      btnEndTurn.textContent = "結束回合 →";
      btnEndTurn.classList.remove("timeout-btn");
      btnEndTurn.title = "棄掉剩餘手牌、結算魔導具反動並進入下一回合";
    }

    wbHandRow.innerHTML = "";
    wbHandRow.classList.toggle("many", handCards.length >= 5);

    if (handCards.length === 0) {
      wbHandRow.innerHTML = isLastTurn
        ? `<div class="hand-empty-note">${isRepaired ? "末回手牌已出盡，請點擊下方「💰 敲定收銀」交付成品！" : "末回手牌已出盡且尚未完修（可施展法術／秘藥補救，或點擊右上角逾時退單）"}</div>`
        : `<div class="hand-empty-note">本回合手牌已出盡，請點擊右上角「結束回合 →」抽取新牌（或施展法術／秘藥過牌）</div>`;
      btnEndTurn.classList.toggle("pulse-suggest", !isLastTurn || !isRepaired);
      return;
    }

    let anyPlayable = false;
    handCards.forEach((entry, idx) => {
      const card = getCardById(entry.cardId);
      if (!card) return;
      const effEnergy = getCardEffectiveEnergy(card, entry);
      const effMat = getCardEffectiveMatCost(card);
      const canPlay = turnEnergy >= effEnergy;
      if (canPlay) anyPlayable = true;

      const isBoosted =
        doubleNextCard ||
        freeCardPlaysLeft > 0 ||
        (nextRepairMult > 1 && (card.repair || card.ventPressureToRepairPct || card.purityToRepairPct));

      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.handIdx = String(idx);
      btn.dataset.cardId = card.id;
      btn.className =
        `craft-card-btn type-${card.type || "stabilize"}` +
        (card.fromEquip ? " is-equip-card" : "") +
        (entry.frozen ? " is-frozen" : "") +
        (isBoosted && canPlay ? " is-boosted" : "");
      btn.disabled = !canPlay;
      btn.title = `${card.icon} ${card.name}（${card.tag}）\n${card.desc}${entry.frozen ? "\n❄️ 受寒霜凍結：本回合耗能 +1" : ""}`;

      const energyCls = entry.frozen && freeCardPlaysLeft <= 0 ? "frozen" : effEnergy === 0 ? "free" : "";
      const energyLabel = entry.frozen ? `❄️ ${effEnergy}⚡` : `${effEnergy}⚡`;
      const matLabel = effMat === 0 ? "免費" : `-${formatMoneyShort(effMat)}`;
      const liveDesc = describeCardLive(card, entry);
      const equipNote = card.fromEquip ? "✦ 案頭專屬" : "";

      btn.innerHTML = `
        <div class="cc-top">
          <span class="cc-name">${card.icon} ${card.name}</span>
          <span class="cc-badges">
            <span class="cc-tag">${card.tag}</span>
            <span class="cc-energy ${energyCls}">${energyLabel}</span>
          </span>
        </div>
        <div class="cc-effect">${liveDesc}</div>
        <div class="cc-foot">
          <span class="cc-mat ${effMat === 0 ? "free" : ""}">耗材 ${matLabel}</span>
          <span class="cc-boost-note">${equipNote}</span>
        </div>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        playHandCard(idx);
      });
      wbHandRow.appendChild(btn);
    });

    btnEndTurn.classList.toggle("pulse-suggest", !anyPlayable && (!isLastTurn || !isRepaired));
  }

  function playHandCard(handIdx) {
    if (!activeCustomer || phase !== "workbench") return;
    const entry = handCards[handIdx];
    if (!entry) return;
    const card = getCardById(entry.cardId);
    if (!card) return;

    const effEnergy = getCardEffectiveEnergy(card, entry);
    if (turnEnergy < effEnergy) return;
    const effMat = getCardEffectiveMatCost(card);

    // Commit cost & move card to discard
    turnEnergy -= effEnergy;
    if (freeCardPlaysLeft > 0) freeCardPlaysLeft -= 1;
    materialSpent += effMat;
    if (freeNextMatCard && card.matUnits > 0) freeNextMatCard = false;

    handCards.splice(handIdx, 1);
    discardPile.push(card.id);

    const logNotes = [];

    // 矮人古爐鍛法: first 2-energy heavy card each turn refunds +1 energy
    if (hasSynergy("mass_profit") && (card.energy || 0) >= 2 && !dwarfRefundUsedThisTurn) {
      dwarfRefundUsedThisTurn = true;
      turnEnergy += 1;
      logNotes.push("矮人古爐返能 +1⚡");
    }

    // 中央商會衡法: playing 0-energy cards stacks completion bonus (+6% up to +30%)
    if (hasSynergy("frugal_broker") && effEnergy === 0) {
      zeroCostBonusPct = Math.min(30, zeroCostBonusPct + 6);
      logNotes.push(`商會衡法賞金 +${zeroCostBonusPct}%`);
    }

    // Resonance Echo Backlash Check (applied together with card pressure before explosion check)
    const curIntent = INTENTS[currentIntentId];
    let resonanceBacklash = 0;
    if (
      curIntent &&
      curIntent.sameTypeBacklash &&
      !intentNullified &&
      !isAnchorProtected() &&
      !pressureLockedThisTurn &&
      !hasEquipped("tuning_fork") &&
      lastCardTypeThisTurn &&
      lastCardTypeThisTurn === card.type
    ) {
      resonanceBacklash = curIntent.sameTypeBacklash;
      triggerShake();
      SoundEngine.playSfx("error");
      logNotes.push(`🌀 同類連出共振反彈 +${resonanceBacklash} 壓！`);
    }

    const playedBeforeThis = cardsPlayedThisTurn;
    cardsPlayedThisTurn += 1;
    lastCardTypeThisTurn = card.type;

    const castTimes = doubleNextCard && !card.doubleNextCard ? 2 : 1;
    if (castTimes === 2) {
      doubleNextCard = false;
      logNotes.push("🔥 雙倍連發");
    }

    let totalRep = 0;
    let totalPur = 0;
    let totalDraw = 0;
    let ventedFromHigh = false;
    const fMin = CONFIG.forgeZoneMin || 65;

    for (let t = 0; t < castTimes; t++) {
      const pMult = getPurityGainMultiplier();
      const rMult = nextRepairMult || 1;
      const pressureBefore = itemPressure;
      const wasInForge = isInForgeZone();
      let didRepair = false;

      if (card.ventPressureToRepairPct) {
        const vented = itemPressure;
        itemPressure = 0;
        const rep = addItemRepair(vented * card.ventPressureToRepairPct * rMult);
        totalRep += rep;
        didRepair = vented > 0;
        if (pressureBefore >= fMin) ventedFromHigh = true;
      }

      if (card.repair) {
        if (card.repair > 0) {
          const rep = addItemRepair(card.repair * rMult);
          totalRep += rep;
          didRepair = true;
        } else {
          const rep = addItemRepair(card.repair);
          totalRep += rep;
        }
      }

      if (card.pressure) {
        if (card.pressure > 0) {
          if (!pressureLockedThisTurn && !isAnchorProtected()) {
            itemPressure += card.pressure;
          }
        } else {
          itemPressure = Math.max(0, itemPressure + card.pressure);
        }
      }
      if (t === 0 && resonanceBacklash > 0) {
        itemPressure += resonanceBacklash;
      }
      if ((card.pressure || 0) < 0 && pressureBefore >= fMin && itemPressure < 30) {
        ventedFromHigh = true;
      }

      if (card.purity) {
        if (card.purity > 0) {
          totalPur += addItemPurity(card.purity * pMult);
        } else {
          totalPur += addItemPurity(card.purity);
        }
      }

      if (card.purityPerPlayed && playedBeforeThis > 0) {
        totalPur += addItemPurity(card.purityPerPlayed * playedBeforeThis * pMult);
      }

      if (card.comboPurity && playedBeforeThis > 0) {
        totalPur += addItemPurity(card.comboPurity * pMult);
      }

      if (card.forgeBonusPurity && wasInForge) {
        totalPur += addItemPurity(card.forgeBonusPurity * pMult);
        logNotes.push("金墨臨界淬成★");
      }

      if (card.purityToRepairPct) {
        const rep = addItemRepair(itemPurity * card.purityToRepairPct * rMult);
        totalRep += rep;
        didRepair = rep > 0;
      }

      if (didRepair && nextRepairMult > 1) {
        nextRepairMult = 1;
      }

      if (card.draw) totalDraw += drawCards(card.draw);
      if (card.energyGain) {
        turnEnergy += card.energyGain;
        logNotes.push(`精力 +${card.energyGain}⚡`);
      }
      if (card.freeNextMat) freeNextMatCard = true;
      if (card.nextRepairMult) nextRepairMult = Math.max(nextRepairMult, card.nextRepairMult);
      if (card.lockPressureTurn) pressureLockedThisTurn = true;
      if (card.doubleNextCard) doubleNextCard = true;
      if (card.budgetBoostPct) teaCardBudgetPct += card.budgetBoostPct;

      if (card.nullifyIntent) {
        const wasDangerous = curIntent && (curIntent.kind === "overload" || curIntent.kind === "resonance") && !intentNullified;
        intentNullified = true;
        if (wasDangerous && hasSynergy("earth_resonance") && !earthResManaRefunded) {
          earthResManaRefunded = true;
          const mRes = gainRichterMana(1, "被動・地脈聽頻", {
            showToastOnGain: true,
            toastPrefix: "被動【地脈聽頻術式】汲取殘壓"
          });
          const extraDrawn = drawCards(2);
          totalDraw += extraDrawn;
          logNotes.push(
            mRes.gained > 0
              ? `地脈聽頻被動回魔 +${mRes.gained} ◆ 並抽 ${extraDrawn} 牌`
              : `地脈聽頻抽 ${extraDrawn} 牌（滿魔溢出流失）`
          );
        }
      }

      // 二級匠師秘印: playing pressure-reducing / venting card adds +8 repair & +6 purity
      if (hasSynergy("arcane_alchemy") && ((card.pressure || 0) < 0 || card.ventPressureToRepairPct)) {
        totalRep += addItemRepair(8);
        totalPur += addItemPurity(6);
        logNotes.push("二級秘印 +8修/+6韻");
      }

      if (checkPressureExplosion()) return;
    }

    // 奧伊薩斯特靜脈式: dropping pressure from >=65 to <30 grants +1 energy & draw 1!
    if (ventedFromHigh && hasSynergy("zero_loss")) {
      turnEnergy += 1;
      totalDraw += drawCards(1);
      flashRune();
      logNotes.push("靜脈式卸壓循環 +1⚡ 抽1牌！");
    }

    // 北街舊匠工約: 3rd card played each turn draws 1 & adds +8 purity
    if (hasSynergy("street_craft") && cardsPlayedThisTurn === 3 && !streetCraftTriggeredThisTurn) {
      streetCraftTriggeredThisTurn = true;
      totalDraw += drawCards(1);
      totalPur += addItemPurity(8);
      logNotes.push("北街舊匠工約 抽1牌・靈韻+8");
    }

    checkQualityMilestone(false);

    if (card.ventPressureToRepairPct || card.doubleNextCard || card.forgeBonusPurity) {
      SoundEngine.playSfx("rune");
      flashRune();
    } else {
      SoundEngine.playSfx("tap");
    }

    const resBits = [];
    if (totalRep !== 0) resBits.push(`修復 ${totalRep > 0 ? `+${totalRep}` : totalRep}`);
    if (totalPur !== 0) resBits.push(`靈韻 ${totalPur > 0 ? `+${totalPur}` : totalPur}`);
    if (totalDraw > 0) resBits.push(`抽 ${totalDraw} 牌`);
    if (logNotes.length) resBits.push(logNotes.join("、"));
    if (waxLampRescuedNow) {
      waxLampRescuedNow = false;
      setWorkbenchAlert("🕯️ 蜂蠟暖燈座護持：及時收手穩住爆裂徵兆，魔壓回落至 75（本單限 1 次）！", "synergy");
    } else {
      setWorkbenchAlert(
        `${card.icon} 打出【${card.name}】${resBits.length ? `：${resBits.join("｜")}` : "！"}`,
        logNotes.length || totalPur >= 20 ? "synergy" : ""
      );
    }

    renderWorkbenchAll();
  }

  function endWorkbenchTurn() {
    if (!activeCustomer || phase !== "workbench") return;
    // Turn limit enforcement: cannot stall past maxTurns!
    if (turnNumber >= maxTurns) {
      if (itemRepair >= repairTarget) {
        setWorkbenchAlert("⏳ 已達工期最後回合且已完修，請點擊下方「💰 敲定收銀」交件！", "synergy");
        return;
      }
      handleOrderTimeout();
      return;
    }
    const intent = INTENTS[currentIntentId] || INTENTS.overload_light;

    let endMsg = "";
    let endMode = "";
    if (!intentNullified && !isAnchorProtected()) {
      const notes = [];
      if (intent.pressureDelta > 0 && !pressureLockedThisTurn) {
        itemPressure += intent.pressureDelta;
        notes.push(`魔壓 +${intent.pressureDelta}`);
      }
      if (intent.purityDelta) {
        itemPurity = Math.max(0, itemPurity + intent.purityDelta);
        notes.push(`靈韻 ${intent.purityDelta}`);
      }
      if (intent.freezeCards > 0 && !hasEquipped("bellows")) {
        pendingFreezeNextTurn = intent.freezeCards;
        notes.push(`下回凍結 ${intent.freezeCards} 張手牌`);
      } else if (intent.freezeCards > 0 && hasEquipped("bellows")) {
        notes.push("鼓風機驅散寒霜！");
      }
      if (notes.length) {
        endMsg = `${intent.icon} 魔導具反動【${intent.name}】：${notes.join("、")}！`;
        endMode = intent.pressureDelta >= 20 ? "danger" : "";
      }
      if (checkPressureExplosion()) return;
      SoundEngine.playSfx(intent.pressureDelta >= 20 ? "earth" : "tick");
    } else {
      endMsg = "✅ 本回合安穩化解魔導具反動，重新整理手牌！";
      endMode = "synergy";
      SoundEngine.playSfx("tick");
    }

    if (anchorTurnsLeft > 0) anchorTurnsLeft -= 1;

    // Advance turn & draw fresh hand
    turnNumber += 1;
    const intentList = Array.isArray(activeCustomer.intents) && activeCustomer.intents.length
      ? activeCustomer.intents
      : ["overload_light"];
    currentIntentId = intentList[(turnNumber - 1) % intentList.length];

    handCards.forEach((entry) => discardPile.push(entry.cardId));
    handCards = [];

    turnEnergy = maxTurnEnergy;
    cardsPlayedThisTurn = 0;
    lastCardTypeThisTurn = null;
    turnPurityBonus = 0;
    stardustTurnMult = false;
    pressureLockedThisTurn = false;
    intentNullified = false;
    freeCardPlaysLeft = 0;
    freeNextMatCard = false;
    doubleNextCard = false;
    nextRepairMult = 1;
    dwarfRefundUsedThisTurn = false;
    streetCraftTriggeredThisTurn = false;
    earthUsedThisTurn = false;
    gazeUsedThisTurn = false;

    drawCards(CONFIG.handSize || 5);
    if (pendingFreezeNextTurn > 0 && handCards.length > 0) {
      const fIdx = Math.floor(Math.random() * handCards.length);
      handCards[fIdx].frozen = true;
      pendingFreezeNextTurn = 0;
    }

    if (waxLampRescuedNow) {
      waxLampRescuedNow = false;
      setWorkbenchAlert("🕯️ 蜂蠟暖燈座護持：反動瞬間穩住爆裂徵兆，魔壓回落至 75（本單限 1 次）！", "synergy");
    } else if (turnNumber >= maxTurns) {
      setWorkbenchAlert(
        `${endMsg ? `${endMsg}｜` : ""}⏳ 已進入最後第 ${turnNumber}/${maxTurns} 回合，務必收尾完修並敲定收銀！`,
        "danger"
      );
    } else {
      setWorkbenchAlert(endMsg || `第 ${turnNumber} / ${maxTurns} 回合開始，已補滿精力並抽取 ${handCards.length} 張工法手牌。`, endMode);
    }
    renderWorkbenchAll();
  }

  function renderWorkbenchConsumables() {
    if (!wbConsumableRow) return;
    const maxC = CONFIG.maxConsumables || 3;
    const belt = Array.isArray(gameState.consumables) ? gameState.consumables : [];

    wbConsumableRow.innerHTML = "";
    for (let i = 0; i < maxC; i++) {
      const cid = belt[i];
      const btn = document.createElement("button");
      btn.type = "button";
      if (!cid) {
        btn.className = "wb-cons-btn empty";
        btn.disabled = true;
        btn.textContent = `空槽 ${i + 1}`;
      } else {
        const item = getConsumableById(cid);
        const alreadyActive =
          (cid === "stardust_powder" && stardustTurnMult) ||
          (cid === "earth_anchor" && isAnchorProtected()) ||
          (cid === "imperial_brandy" && brandyActive) ||
          (cid === "pine_resin_pack" && pineResinActive) ||
          (cid === "guild_seal_wax" && sealWaxActive);
        btn.className = "wb-cons-btn";
        btn.dataset.consSlot = String(i);
        btn.dataset.consId = cid;
        btn.disabled = alreadyActive;
        btn.title = item ? `${item.name}（${item.tag}）：${item.desc}` : "";
        btn.textContent = item ? `${item.icon} ${item.name}` : cid;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          useConsumable(i);
        });
      }
      wbConsumableRow.appendChild(btn);
    }
  }

  function useConsumable(slotIdx) {
    if (!activeCustomer || phase !== "workbench") return;
    if (!Array.isArray(gameState.consumables)) return;
    const cid = gameState.consumables[slotIdx];
    const item = getConsumableById(cid);
    if (!item) return;

    if (cid === "stardust_powder" && stardustTurnMult) return;
    if (cid === "earth_anchor" && isAnchorProtected()) return;
    if (cid === "imperial_brandy" && brandyActive) return;
    if (cid === "pine_resin_pack" && pineResinActive) return;
    if (cid === "guild_seal_wax" && sealWaxActive) return;

    gameState.consumables.splice(slotIdx, 1);
    saveState();

    if (cid === "pine_resin_pack") {
      pineResinActive = true;
      itemPressure = Math.max(0, itemPressure - 24);
      SoundEngine.playSfx("tap");
      setWorkbenchAlert("🌲 拆開北境松脂急救包：本單全牌免耗材，並立刻壓降魔壓 -24！", "synergy");
      showToast("🌲 松脂急救包！全免耗材・魔壓 -24", "synergy");
    } else if (cid === "mint_snuff") {
      const mRes = gainRichterMana(1, "薄荷鼻煙");
      const drawn = drawCards(2);
      flashRune();
      SoundEngine.playSfx("rune");
      const manaNote =
        mRes.gained > 0
          ? `回魔 +${mRes.gained} ◆（${richterMana}/${richterMaxMana}）`
          : `魔力已滿（溢出 ${mRes.overflow} ◆ 流失）`;
      setWorkbenchAlert(`🌿 輕吸薄荷醒神鼻煙：${manaNote}，並補抽 ${drawn} 張手牌！`, "synergy");
      showToast(`🌿 薄荷鼻煙！${mRes.gained > 0 ? `回魔 +${mRes.gained} ◆` : "滿魔流失"}・抽 ${drawn} 牌`, "synergy");
    } else if (cid === "guild_seal_wax") {
      sealWaxActive = true;
      SoundEngine.playSfx("bell");
      setWorkbenchAlert("🕯️ 蓋上協會檢定封蠟：本單預算 +15%、議價率 +15%，完修再 +10% 檢定費！", "synergy");
      showToast("🕯️ 協會封蠟生效！預算與議價雙升", "synergy");
    } else if (cid === "stardust_powder") {
      stardustTurnMult = true;
      flashRune();
      SoundEngine.playSfx("rune");
      setWorkbenchAlert("🧪 灑上星塵濃縮魔粉：本回合所有工法牌獲得的靈韻純度額外 +50%（加算）！", "synergy");
      showToast("🧪 星塵魔粉！本回合靈韻 +50%", "synergy");
    } else if (cid === "earth_anchor") {
      anchorTurnsLeft = 2;
      itemPressure = 0;
      intentNullified = true;
      handCards.forEach((h) => (h.frozen = false));
      flashEarthMagic();
      SoundEngine.playSfx("earth");
      triggerShake();
      setWorkbenchAlert("🪨 矮人岩心定錨啟動：魔壓歸零、解凍全手牌，連續 2 回合免疫反動與共振！", "synergy");
      showToast("🪨 岩心定錨！魔壓歸零・連 2 回免反動", "synergy");
    } else if (cid === "imperial_brandy") {
      brandyActive = true;
      SoundEngine.playSfx("bell");
      setWorkbenchAlert("🥂 斟上帝國陳釀白蘭地：本單預算 +22%、議價 +22%，高價談成再 +18% 賞金！", "synergy");
      showToast("🥂 帝國陳釀生效！開價上限與議價大增", "synergy");
    } else if (cid === "mana_vial") {
      const mRes = gainRichterMana(2, "魔力晶瓶");
      turnEnergy += 1;
      flashRune();
      SoundEngine.playSfx("rune");
      const overNote = mRes.overflow > 0 ? `（溢出 ${mRes.overflow} ◆ 流失）` : "";
      setWorkbenchAlert(`🔮 飲下濃縮魔力晶瓶：回魔 +${mRes.gained} ◆${overNote}，且本回合額外 +1 精力！`, "synergy");
      showToast(`🔮 魔力晶瓶！回魔 +${mRes.gained} ◆・本回 +1⚡`, "synergy");
    } else if (cid === "bottled_lightning") {
      const repGain = addItemRepair(30);
      const purGain = addItemPurity(16);
      Particles.triggerLightning();
      flashRune("lightning");
      SoundEngine.playSfx("thunder");
      triggerShake();
      checkQualityMilestone(false);
      setWorkbenchAlert(`⚡ 拔開北境封雷瓶：天雷直灌修復 +${repGain}、靈韻 +${purGain}（零魔壓增幅）！`, "synergy");
      showToast(`⚡ 北境封雷瓶！修復 +${repGain}・靈韻 +${purGain}`, "synergy");
    }

    historyLog.push({
      type: "choice",
      speaker: "使用臨場秘藥",
      text: `於「${activeCustomer.itemName}」發動【${item.icon} ${item.name}】— ${item.short}`
    });

    renderWorkbenchAll();
  }

  function getRichterActionCostInfo(act) {
    const rank = getRankData(gameState.repairedCount);
    const isLv4Discount =
      rank.level >= 4 && !freeFirstActionUsed && (act.id === "gaze" || act.id === "bargain");
    let effCost = act.cost;
    if (isLv4Discount) effCost = Math.max(0, effCost - 1);
    return { effCost, isLv4Discount };
  }

  function renderRichterActions() {
    if (!wbRichterActions || !wbRichterMana) return;
    wbRichterMana.textContent = formatManaPips(richterMana, richterMaxMana);

    wbRichterActions.innerHTML = "";
    RICHTER_ACTIONS.forEach((act) => {
      const { effCost, isLv4Discount } = getRichterActionCostInfo(act);
      const mastery = getSkillMastery(act.id);
      const isArmed =
        (act.id === "earth" && earthUsedThisTurn) ||
        (act.id === "gaze" && gazeUsedThisTurn) ||
        (act.id === "bargain" && bargainUsed);
      const disabled = richterMana < effCost || isArmed;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.richterAction = act.id;
      btn.className =
        "richter-act-btn" +
        (mastery.level >= 2 ? ` skill-lv-${mastery.level}` : "") +
        (isArmed ? " armed" : "");
      btn.disabled = disabled;

      const nextPreview = mastery.nextTier
        ? `\n▶ 鍛鍊進度 ${mastery.uses}/${mastery.nextTier.minUses}（再施展 ${Math.max(1, mastery.nextTier.minUses - mastery.uses)} 次突破 Lv.${mastery.nextTier.level}【${mastery.nextTier.title}】：${mastery.nextTier.desc}）`
        : `\n✦ 已修煉至最高奧義（累計施展 ${mastery.uses} 次）`;
      btn.title = `${act.icon} ${act.name} Lv.${mastery.level}【${mastery.tier.title}】（不耗回合精力）\n${mastery.tier.desc}${nextPreview}`;

      const costBase = isArmed
        ? "已施展"
        : isLv4Discount
          ? effCost === 0
            ? "免費(名匠)"
            : `耗 ${effCost} 魔(名匠)`
          : `耗 ${effCost} 魔`;
      const progTag = mastery.nextTier ? ` ‧ ${mastery.uses}/${mastery.nextTier.minUses}` : " ‧ 奧義";
      btn.innerHTML = `
        <span class="ra-top">${act.icon} ${act.name} <span class="ra-lv lv-${mastery.level}">Lv.${mastery.level}</span></span>
        <span class="ra-sub">${mastery.tier.short}</span>
        <span class="ra-cost ${isLv4Discount || isArmed ? "free" : ""}">${costBase}${progTag}</span>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        useRichterAction(act.id);
      });
      wbRichterActions.appendChild(btn);
    });
  }

  function useRichterAction(actionId) {
    if (!activeCustomer || phase !== "workbench") return;
    const act = RICHTER_ACTIONS.find((a) => a.id === actionId);
    if (!act) return;

    const rank = getRankData(gameState.repairedCount);
    const { effCost, isLv4Discount } = getRichterActionCostInfo(act);
    if (richterMana < effCost) return;

    if (actionId === "earth") {
      if (earthUsedThisTurn) return;
      if (!spendRichterMana(effCost)) return;
      earthUsedThisTurn = true;
      const prog = recordSkillUse("earth");
      const lv = prog.newLevel;

      const curIntent = INTENTS[currentIntentId];
      const wasDangerous = curIntent && (curIntent.kind === "overload" || curIntent.kind === "resonance") && !intentNullified;
      const drop = lv >= 3 ? 55 : lv === 2 ? 45 : 35;
      const repRaw = (lv >= 3 ? 22 : lv === 2 ? 16 : 10) + (rank.level >= 5 ? 10 : 0);
      const pressureBefore = itemPressure;
      itemPressure = Math.max(0, itemPressure - drop);
      const rep = addItemRepair(repRaw);
      intentNullified = true;
      pressureLockedThisTurn = true;

      const extras = [`壓 -${drop}`, `修復 +${rep}`, "本回免反動"];
      if (lv >= 2) {
        const d = drawCards(2);
        const purGain = addItemPurity(10);
        extras.push(`抽 ${d} 牌`, `靈韻 +${purGain}`);
      }
      if (lv >= 3) {
        turnEnergy += 2;
        doubleNextCard = true;
        extras.push("+2⚡ 精力", "下牌連發×2");
      }
      if (pressureBefore >= (CONFIG.forgeZoneMin || 65) && itemPressure < 30 && hasSynergy("zero_loss")) {
        turnEnergy += 1;
        drawCards(1);
        extras.push("靜脈式 +1⚡抽1牌");
      }
      if (wasDangerous && hasSynergy("earth_resonance") && !earthResManaRefunded) {
        earthResManaRefunded = true;
        const mRes = gainRichterMana(1, "被動・地脈聽頻", {
          showToastOnGain: !prog.leveledUp,
          toastPrefix: "被動【地脈聽頻術式】汲取殘壓"
        });
        drawCards(2);
        extras.push(mRes.gained > 0 ? `地脈聽頻回魔 +${mRes.gained} ◆ 抽2牌` : "地脈聽頻抽2牌");
      }

      checkQualityMilestone(prog.leveledUp);
      flashEarthMagic();
      SoundEngine.playSfx("earth");
      triggerShake();
      const lvUpTag = prog.leveledUp ? `【突破 Lv.${lv} ${prog.tier.title}！】` : "";
      setWorkbenchAlert(`🪨 ${lvUpTag}操縱大地 Lv.${lv}（-${effCost} ◆）：${extras.join("・")}！`, "synergy");
      if (prog.leveledUp) {
        showEpicBanner(`SKILL MASTERY // 技法突破 Lv.${lv}`, `🪨 操縱大地 晉升【${prog.tier.title}】！${prog.tier.short}`, "storm");
        historyLog.push({ type: "choice", speaker: "技能鍛鍊突破", text: `「🪨 操縱大地」突破至 Lv.${lv}【${prog.tier.title}】` });
      }
      showToast(
        prog.leveledUp ? `✦ 技法突破！操縱大地 Lv.${lv}` : `🪨 操縱大地 Lv.${lv}（-${effCost} ◆）！壓 -${drop}・本回免反動`,
        "synergy"
      );
    } else if (actionId === "gaze") {
      if (gazeUsedThisTurn) return;
      if (!spendRichterMana(effCost)) return;
      if (isLv4Discount) freeFirstActionUsed = true;
      gazeUsedThisTurn = true;
      const prog = recordSkillUse("gaze");
      const lv = prog.newLevel;

      const drawCnt = lv >= 3 ? 3 : 2;
      const drawn = drawCards(drawCnt);
      const gazeBonus = lv >= 3 ? 0.65 : lv === 2 ? 0.5 : 0.35;
      turnPurityBonus = Math.max(turnPurityBonus, gazeBonus);
      if (lv >= 2) freeCardPlaysLeft += lv >= 3 ? 2 : 1;

      const extras = [`抽 ${drawn} 牌`, `本回靈韻 +${Math.round(turnPurityBonus * 100)}%`];
      if (lv >= 2) extras.push(`下 ${lv >= 3 ? 2 : 1} 牌 0 精力`);

      if (lv >= 2) {
        if (!hiddenAppraisal) {
          const chance = lv >= 3 ? 45 : 25;
          if (Math.random() * 100 < chance) {
            applyHiddenAppraisalToActiveOrder("💎 魔力凝視析出古紋", prog.leveledUp);
            extras.push(`💎 現場古紋升階（${formatMoney(activeSuggestPrice)}）`);
          }
        } else if (lv >= 3) {
          const purGain = addItemPurity(16);
          checkQualityMilestone(prog.leveledUp);
          extras.push(`真視析脈靈韻 +${purGain}`);
        }
      }

      flashRune();
      SoundEngine.playSfx("rune");
      const costTag = effCost > 0 ? `-${effCost} ◆` : "名匠免費";
      const lvUpTag = prog.leveledUp ? `【突破 Lv.${lv} ${prog.tier.title}！】` : "";
      setWorkbenchAlert(`👁️ ${lvUpTag}魔力凝視 Lv.${lv}（${costTag}）：${extras.join("・")}！`, "synergy");
      if (prog.leveledUp) {
        showEpicBanner(`SKILL MASTERY // 技法突破 Lv.${lv}`, `👁️ 魔力凝視 晉升【${prog.tier.title}】！${prog.tier.short}`, "storm");
        historyLog.push({ type: "choice", speaker: "技能鍛鍊突破", text: `「👁️ 魔力凝視」突破至 Lv.${lv}【${prog.tier.title}】` });
      }
      showToast(
        prog.leveledUp ? `✦ 技法突破！魔力凝視 Lv.${lv}` : `👁️ 魔力凝視 Lv.${lv}（${costTag}）！抽 ${drawn} 牌・靈韻大增`,
        "synergy"
      );
    } else if (actionId === "bargain") {
      if (bargainUsed) return;
      if (!spendRichterMana(effCost)) return;
      if (isLv4Discount) freeFirstActionUsed = true;
      const prog = recordSkillUse("bargain");
      const lv = prog.newLevel;

      bargainUsed = true;
      bargainLevelUsed = lv;
      let drawn = 0;
      if (lv >= 2) drawn = drawCards(1);

      SoundEngine.playSfx("tick");
      const costTag = effCost > 0 ? `-${effCost} ◆` : "名匠免費";
      const budPct = lv >= 3 ? 28 : lv === 2 ? 18 : 10;
      const hagPct = lv >= 3 ? 38 : lv === 2 ? 30 : 22;
      const extraTxt = [
        drawn > 0 ? `抽 ${drawn} 牌` : "",
        `預算 +${budPct}%`,
        `議價 +${hagPct}%`,
        lv >= 3 ? "高價談崩保底改原價" : lv === 2 ? "平價亦享 +10% 口碑費" : "高價 +15%"
      ]
        .filter(Boolean)
        .join("・");
      const lvUpTag = prog.leveledUp ? `【突破 Lv.${lv} ${prog.tier.title}！】` : "";
      setWorkbenchAlert(`💬 ${lvUpTag}務實周旋 Lv.${lv}（${costTag}）：${extraTxt}！`, "synergy");
      if (prog.leveledUp) {
        showEpicBanner(`SKILL MASTERY // 技法突破 Lv.${lv}`, `💬 務實周旋 晉升【${prog.tier.title}】！${prog.tier.short}`, "storm");
        historyLog.push({ type: "choice", speaker: "技能鍛鍊突破", text: `「💬 務實周旋」突破至 Lv.${lv}【${prog.tier.title}】` });
      }
      showToast(
        prog.leveledUp ? `✦ 技法突破！務實周旋 Lv.${lv}` : `💬 務實周旋 Lv.${lv}（${costTag}）！預算與議價大幅提升`,
        "synergy"
      );
    }

    renderWorkbenchAll();
  }

  function refreshWorkbenchStatus() {
    const ev = evaluateMoodAndProfit();

    wbMoodEmoji.textContent = ev.emoji;
    wbMoodText.textContent = ev.msg;
    wbMoodRow.className = `wb-mood-row ${ev.mood}`;
    wbDealRate.textContent = ev.dealChance === 0 ? "必棄單 0%" : `成交率 ${ev.dealChance}%`;
    wbDealRate.className =
      "deal-rate-pill " +
      (ev.dealChance === 100
        ? "rate-safe"
        : ev.dealChance >= 65
          ? "rate-tense"
          : ev.dealChance > 0
            ? "rate-gamble"
            : "rate-angry");

    wbPriceValue.textContent = formatMoney(currentPrice);
    applyMoneyTierClass(wbPriceValue, currentPrice);

    if (ev.dealChance === 0) {
      const walkoutPenalty = Math.max(10, Math.round((activeCustomer.suggestPrice * 0.25) / 10) * 10);
      wbProfitLine.textContent = `必遭翻臉棄單！（損耗材 ${formatMoneyShort(materialSpent)}＋口碑罰金 ${formatMoneyShort(walkoutPenalty)}＋夜燈 -1！）`;
      wbProfitLine.className = "wb-profit-line negative";
    } else {
      const parts = [];
      if (ev.qualityMultBonus > 0) parts.push(`${ev.qTier.short}×${ev.qTier.multiplier} +${formatMoneyShort(ev.qualityMultBonus)}`);
      if (ev.equipAndTradBonus > 0) parts.push(`器具/傳承 +${formatMoneyShort(ev.equipAndTradBonus)}`);
      if (ev.bargainFee > 0) parts.push(`周旋 +${formatMoneyShort(ev.bargainFee)}`);
      if (ev.otherBonus > 0) parts.push(`額外 +${formatMoneyShort(ev.otherBonus)}`);
      const bonusStr = parts.length ? `（${parts.join("、")}）` : "";
      const prefix = ev.dealChance < 100 ? "成交淨利：" : "預估淨利：";
      const failWarn =
        ev.dealChance < 100 && bargainLevelUsed < 3
          ? `｜談崩賠 ${formatMoneyShort(materialSpent + Math.max(10, Math.round((activeCustomer.suggestPrice * 0.25) / 10) * 10))}`
          : "";
      wbProfitLine.textContent = `${prefix}${formatSignedMoney(ev.estNet)}${bonusStr}${failWarn}`;
      wbProfitLine.className = "wb-profit-line" + (ev.estNet < 0 ? " negative" : "");
    }

    btnConfirmWork.disabled = !ev.isRepaired;
    const fMin = CONFIG.forgeZoneMin || 65;
    if (!ev.isRepaired) {
      const remain = Math.max(0, repairTarget - itemRepair);
      const turnsRem = Math.max(0, maxTurns - turnNumber);
      wbSummaryText.textContent =
        turnsRem === 0
          ? `⏳ 最後回合！尚差 ${remain} 修復進度，未完修將逾時退單扣夜燈！`
          : `尚差 ${remain} 修復進度（剩餘 ${turnsRem} 回合交件｜${fMin}～${maxPressure - 1} 臨界靈韻 +40%）`;
      btnConfirmWork.textContent = "💰 敲定收銀";
    } else {
      wbSummaryText.textContent =
        turnNumber >= maxTurns
          ? `✓ 已完修（${ev.qTier.label} ×${ev.qTier.multiplier}）！已至工期最後回合，打完餘牌即可收銀！`
          : `✓ 已完修（${ev.qTier.label} ×${ev.qTier.multiplier}）！可直接收銀，或趁剩餘工期衝高靈韻！`;
      btnConfirmWork.textContent =
        ev.dealChance === 100
          ? "💰 敲定收銀（100%）"
          : ev.dealChance > 0
            ? `🎲 敲定議價（${ev.dealChance}%）`
            : "⚠️ 放棄收銀（必拒）";
    }
  }

  function renderWorkbenchAll() {
    refreshHud();
    renderWorkbenchSynergies();
    renderWorkbenchMetersAndBlueprint();
    renderRichterActions();
    renderWorkbenchHand();
    renderWorkbenchConsumables();
    refreshWorkbenchStatus();
  }

  function openWorkbench(customer) {
    hideEpicBanner();
    phase = "workbench";
    updateChatButtonVisibility();
    SoundEngine.setBgmMood(gameState.night === 4 ? "ambient" : "workbench");
    activeCustomer = customer;
    materialSpent = 0;

    repairTarget = customer.repairTarget || 40;
    maxTurns = customer.maxTurns || 4;
    itemRepair = 0;
    maxPressure = (CONFIG.baseMaxPressure || 100) + (hasEquipped("grounding") ? 15 : 0);
    itemPressure = Math.min(maxPressure - 20, customer.startPressure || 18);
    const rank = getRankData(gameState.repairedCount);
    itemPurity = 0;
    addItemPurity((rank.level >= 5 ? 10 : 0) + (nightEventBuff && nightEventBuff.startPurity ? nightEventBuff.startPurity : 0));
    reachedQualityId = getQualityTier(itemPurity).id;

    turnNumber = 1;
    maxTurnEnergy = CONFIG.baseTurnEnergy || 3;
    turnEnergy = maxTurnEnergy;
    const intentList = Array.isArray(customer.intents) && customer.intents.length ? customer.intents : ["overload_light"];
    currentIntentId = intentList[0];
    pendingFreezeNextTurn = 0;

    cardsPlayedThisTurn = 0;
    lastCardTypeThisTurn = null;
    turnPurityBonus = 0;
    stardustTurnMult = false;
    pressureLockedThisTurn = false;
    intentNullified = false;
    freeCardPlaysLeft = 0;
    freeNextMatCard = false;
    doubleNextCard = false;
    nextRepairMult = 1;
    dwarfRefundUsedThisTurn = false;
    streetCraftTriggeredThisTurn = false;

    earthUsedThisTurn = false;
    gazeUsedThisTurn = false;
    bargainUsed = false;
    bargainLevelUsed = 0;
    manaRefluxAwarded = false;
    earthResManaRefunded = false;
    waxLampShieldUsed = false;
    teaCardBudgetPct = 0;
    zeroCostBonusPct = 0;
    pineResinActive = false;
    sealWaxActive = false;
    anchorTurnsLeft = 0;
    brandyActive = false;
    clearManaDeltaTag();

    // Hidden Appraisal Roll on order open
    const baseRarity = customer.rarity || "common";
    const baseEco = getRarityEco(baseRarity);
    const appChance = getAppraisalChance();
    hiddenAppraisal = appChance > 0 && Math.random() * 100 < appChance;
    activeRarity = hiddenAppraisal ? promoteRarity(baseRarity) : baseRarity;
    const appraisalFactor = hiddenAppraisal ? baseEco.appraisalMult || 1.85 : 1;

    const rawSuggest = customer.suggestPrice * appraisalFactor;
    activePriceStep = getPriceStep(rawSuggest);
    activeSuggestPrice = hiddenAppraisal ? snapToStep(rawSuggest, activePriceStep) : customer.suggestPrice;
    activeMaxBudget = hiddenAppraisal
      ? snapToStep(customer.maxBudget * appraisalFactor, activePriceStep)
      : customer.maxBudget;
    activeMinPrice = snapToStep(customer.minPrice * appraisalFactor, activePriceStep);
    activeMaxPrice = snapToStep(customer.maxPrice * appraisalFactor, activePriceStep);
    appraisalJumpSilver = hiddenAppraisal ? Math.max(0, activeSuggestPrice - customer.suggestPrice) : 0;
    currentPrice = activeSuggestPrice;

    const stepStr = formatMoneyShort(activePriceStep);
    btnPriceDown.textContent = `−${stepStr}`;
    btnPriceUp.textContent = `＋${stepStr}`;
    btnPriceDown.setAttribute("aria-label", `降價 ${formatMoney(activePriceStep)}`);
    btnPriceUp.setAttribute("aria-label", `漲價 ${formatMoney(activePriceStep)}`);

    const rMeta = getRarityMeta(activeRarity);
    workbenchPanel.className = `workbench-panel rarity-${activeRarity}`;
    wbItemThumbBtn.className = `item-thumb-frame rarity-${activeRarity}`;
    wbItemThumbImg.src = customer.itemArt || ASSETS.item_wood_staff || "";
    wbItemThumbImg.alt = customer.itemName;
    wbRarityBadge.className = `rarity-pill rarity-${activeRarity}`;
    wbRarityBadge.textContent = hiddenAppraisal
      ? baseRarity === "legendary"
        ? "★★★★+ 傳說真品"
        : `${rMeta.badge} ‧ 鑑定升階`
      : rMeta.badge;

    wbGuestTag.textContent = `委託人：${customer.guestName}`;
    wbItemName.textContent = customer.itemName;
    wbItemLore.textContent = customer.itemLore || "";
    wbSvgMount.innerHTML = BLUEPRINTS[customer.blueprint] || BLUEPRINTS.wood_staff || "";

    buildOrderDeck();
    const startDraw = (CONFIG.handSize || 5) + (rank.level >= 2 ? 1 : 0);
    drawCards(startDraw);

    if (hiddenAppraisal) {
      addItemPurity(12);
      reachedQualityId = getQualityTier(itemPurity).id;
      SoundEngine.playSfx("rune");
      flashRune();
      showToast(`💎 隱藏古紋升階！估價躍升 ${formatMoney(customer.suggestPrice)} → ${formatMoney(activeSuggestPrice)}`, "synergy");
      setWorkbenchAlert(
        `💎 隱藏古紋鑑定成功（${appChance}%）！品質升階且自帶靈韻 +12，估值躍升至 ${formatMoney(activeSuggestPrice)}（工期 ${maxTurns} 回合）！`,
        "synergy"
      );
    } else {
      setWorkbenchAlert(
        `第 1 / ${maxTurns} 回合開工（起手 ${handCards.length} 張牌）！須於 ${maxTurns} 回合內完修，將魔壓控在 ${CONFIG.forgeZoneMin || 65}～${maxPressure - 1} 享靈韻 +40%！`
      );
    }

    renderWorkbenchAll();
    workbenchOverlay.classList.remove("hidden");
  }

  // ==========================================================================
  // Item Codex Inspection Modal
  // ==========================================================================
  function openItemCardModal({ rarity, art, title, meta, effectHtml, lore }) {
    const rKey = rarity || "common";
    const rMeta = getRarityMeta(rKey);
    icCardFrame.className = `ic-card rarity-${rKey}`;
    icRarityPill.className = `rarity-pill rarity-${rKey}`;
    icRarityPill.textContent = rMeta.badge;
    icArtImg.src = art || "";
    icArtImg.alt = title || "";
    icTitle.textContent = title || "";
    icMeta.textContent = meta || "";
    icEffectBox.innerHTML = effectHtml || "";
    icLoreBox.textContent = lore || "";
    itemCardModal.classList.remove("hidden");
    SoundEngine.playSfx("tick");
  }

  function closeItemCardModal() {
    itemCardModal.classList.add("hidden");
  }

  function inspectUpgradeCard(upg) {
    if (!upg) return;
    const rMeta = getRarityMeta(upg.rarity || "r");
    const owned = hasOwned(upg.id);
    const equipped = hasEquipped(upg.id);
    const effCost = getUpgradeEffectiveCost(upg);
    const isOnSale = !owned && effCost < upg.cost;
    const fold = Math.round(nightDiscountRate * 10);
    const priceLabel = isOnSale
      ? `今夜 ${fold} 折特惠 ${formatMoney(effCost)}（原價 ${formatMoney(upg.cost)}）`
      : `售價 ${formatMoney(upg.cost, { full: true })}`;
    const statusText = equipped ? "已裝備於案頭" : owned ? "已收藏（未上陣）" : "未收藏";
    const card = upg.grantCard ? getCardById(upg.grantCard) : null;
    const cardLine = card
      ? `<div style="margin-top:4px;"><strong>注入工法牌：</strong>${card.icon} ${card.name}（${card.energy}⚡）— ${card.desc}</div>`
      : "";
    openItemCardModal({
      rarity: upg.rarity || "r",
      art: upg.art,
      title: upg.name,
      meta: `${rMeta.category} ｜ ${priceLabel} ｜ ${statusText}`,
      effectHtml: `<div><strong>工坊效用：</strong>${upg.desc}</div>${cardLine}${upg.artisanNote ? `<div class="ic-effect-syn">📜 匠師札記：${upg.artisanNote}</div>` : ""}`,
      lore: upg.lore || upg.shortLore || ""
    });
  }

  function inspectCustomerItem(customer) {
    const rarity = activeRarity || customer.rarity || "common";
    const rMeta = getRarityMeta(rarity);
    const eco = getRarityEco(customer.rarity || "common");
    const intentsStr = (customer.intents || [])
      .map((id) => (INTENTS[id] ? `${INTENTS[id].icon}${INTENTS[id].name}` : ""))
      .filter(Boolean)
      .join(" → ");
    const indNote = ` ｜ 爆裂重賠 ${Math.round((eco.breakIndemnityRate || 0.5) * 100)}%`;
    openItemCardModal({
      rarity,
      art: customer.itemArt || ASSETS.item_wood_staff,
      title: customer.itemName,
      meta: `委託人：${customer.guestName} ｜ 基準價 ${formatMoney(activeSuggestPrice || customer.suggestPrice, { full: true })} ｜ 修復目標 ${customer.repairTarget}（工期 ${customer.maxTurns || 4} 回合）${indNote}`,
      effectHtml: `<div><strong>初始魔壓：</strong>${customer.startPressure} / ${maxPressure}</div><div><strong>反動循環：</strong>${intentsStr}</div>`,
      lore: customer.itemCodexLore || customer.itemLore || ""
    });
    if (hiddenAppraisal) {
      icRarityPill.textContent =
        customer.rarity === "legendary" ? "★★★★+ 傳說真品" : `${rMeta.badge} ‧ 鑑定升階`;
    }
  }

  wbItemThumbBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (activeCustomer) inspectCustomerItem(activeCustomer);
  });

  btnEndTurn.addEventListener("click", (e) => {
    e.stopPropagation();
    endWorkbenchTurn();
  });

  btnPriceDown.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!activeCustomer) return;
    SoundEngine.playSfx("tick");
    currentPrice = Math.max(activeMinPrice, currentPrice - activePriceStep);
    refreshWorkbenchStatus();
  });

  btnPriceUp.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!activeCustomer) return;
    SoundEngine.playSfx("tick");
    const ev = evaluateMoodAndProfit();
    const dynamicMaxPrice = Math.max(activeMaxPrice, snapToStep(ev.effMax * 1.4, activePriceStep));
    currentPrice = Math.min(dynamicMaxPrice, currentPrice + activePriceStep);
    refreshWorkbenchStatus();
  });

  btnConfirmWork.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!activeCustomer) return;
    let ev = evaluateMoodAndProfit();
    if (!ev.isRepaired) return;

    workbenchOverlay.classList.add("hidden");
    phase = "reaction";

    let net = 0;
    let reactionLine = activeCustomer.reactHappy;

    let dealSuccess =
      ev.dealChance === 100
        ? true
        : ev.dealChance === 0
          ? false
          : Math.random() * 100 < ev.dealChance;
    let bargainFallbackSaved = false;

    if (!dealSuccess && bargainLevelUsed >= 3 && ev.dealChance > 0) {
      bargainFallbackSaved = true;
      dealSuccess = true;
      currentPrice = activeSuggestPrice;
      ev = evaluateMoodAndProfit();
    }

    if (!dealSuccess) {
      const walkoutPenalty = Math.max(10, Math.round((activeCustomer.suggestPrice * 0.25) / 10) * 10);
      net = -(materialSpent + walkoutPenalty);
      reactionLine = activeCustomer.reactAngry;
      SoundEngine.playSfx("error");
      triggerShake();
      let blackheartNote = "";
      if (ev.dealChance === 0) {
        const remL = changeLanterns(-1, `漫天黑心開價激怒「${activeCustomer.guestName}」`);
        blackheartNote = remL <= 0 ? "｜最後一盞夜燈熄滅！" : `｜口碑受損夜燈 -1（剩 ${remL}）`;
      }
      showToast(
        ev.dealChance > 0
          ? `🎲 議價失手（${ev.dealChance}% 未中）！損耗材 ${formatMoneyShort(materialSpent)} + 退賠 ${formatMoneyShort(walkoutPenalty)}`
          : `😠 惡意黑心價棄單！賠 ${formatMoneyShort(materialSpent + walkoutPenalty)}${blackheartNote}`,
        "negative"
      );
      historyLog.push({
        type: "choice",
        speaker: `交易破局｜${activeCustomer.guestName}`,
        text: `開價 ${formatMoney(currentPrice)}（成交率 ${ev.dealChance}%）遭拒，損失耗材 ${formatMoneyShort(materialSpent)} 與退賠 ${formatMoneyShort(walkoutPenalty)}${blackheartNote}`
      });
    } else {
      const isHighPriceWin = !bargainFallbackSaved && ev.dealChance < 100;
      net = ev.estNet;
      if (ev.qTier.id === "masterwork" || ev.qTier.id === "legendary") nightMasterworks += 1;

      reactionLine = bargainFallbackSaved
        ? `「唔……本來覺得開得太高差點走人，既然老闆退回公道的 ${formatMoney(activeSuggestPrice)}，看在這門好手藝份上我就買單吧！」`
        : ev.mood === "happy"
          ? activeCustomer.reactHappy
          : activeCustomer.reactTense;

      const prevRank = getRankData(gameState.repairedCount);
      gameState.repairedCount += 1;
      const nextRank = getRankData(gameState.repairedCount);
      richterMaxMana = getEffectiveMaxMana();
      richterMana = Math.min(richterMana, richterMaxMana);

      SoundEngine.playSfx("coin");
      const tierStr = ev.qTier.id !== "standard" ? `｜${ev.qTier.label} ×${ev.qTier.multiplier}` : "";
      const rankUpNote = nextRank.level > prevRank.level ? `｜晉升 ${nextRank.label}！` : "";
      const toastMsg = bargainFallbackSaved
        ? `💬 奧義保底！改以建議價成交 ${formatSignedMoney(net)}${rankUpNote}`
        : isHighPriceWin
          ? `高價成交（${ev.dealChance}%）！${formatSignedMoney(net)}${tierStr}${rankUpNote}`
          : ev.totalBonus > 0
            ? `${formatSignedMoney(net)}（加成 +${formatMoneyShort(ev.totalBonus)}${tierStr}）${rankUpNote}`
            : `${formatSignedMoney(net)}${rankUpNote}`;
      showToast(toastMsg, ev.totalBonus > 0 || isHighPriceWin || bargainFallbackSaved || rankUpNote ? "synergy" : "");
      historyLog.push({
        type: "choice",
        speaker: `收銀完成｜${activeCustomer.guestName}`,
        text: `${activeCustomer.itemName}（${ev.qTier.label} ‧ 收 ${formatMoneyShort(currentPrice)} + 加成 ${formatMoneyShort(ev.totalBonus)} - 耗材 ${formatMoneyShort(materialSpent)} → 淨利 ${formatSignedMoney(net)}）`
      });
    }

    lastOrderSucceeded = dealSuccess;
    gameState.vault += net; // 真實加減（棄單罰金可導致負債！）
    nightNet += net;
    saveState();
    refreshHud();
    if ((gameState.lanterns || 0) <= 0 || gameState.night === 4) {
      SoundEngine.setBgmMood("ambient");
    } else {
      SoundEngine.setBgmMood("daily");
    }

    const bondTag = isGuestEpicComplete(activeCustomer.guestKey) ? " ‧ ✦舊識" : "";
    applyPortraits("richter_dim", activeCustomer.guestKey);
    showDialogueLine(`${activeCustomer.guestName}${bondTag}`, reactionLine);
    updateChatButtonVisibility();
  });

  // ==========================================================================
  // Night Loop, Alley Events, Guest Chronicles & Streamlined 3-Tab Closing
  // ==========================================================================
  function startNight(nightNum) {
    gameState.night = nightNum;
    currentNightCfg = getNightConfig(nightNum);
    nightQueue = [...currentNightCfg.orders];
    customerIdx = 0;
    nightNet = 0;
    nightMasterworks = 0;
    nightBrokenCount = 0;
    pendingClosure = false;
    nightEventBuff = null;
    nightEventPending = nightNum >= 2 && RANDOM_EVENTS.length > 0;

    nightBonusMaxMana = 0;
    richterMaxMana = getEffectiveMaxMana();
    richterMana = richterMaxMana;
    freeFirstActionUsed = false;
    clearManaDeltaTag();

    activeAmbiance = getAmbianceById(currentNightCfg.ambiance || "rain");
    Particles.setMode(activeAmbiance.particleMode || "rain");
    SoundEngine.setBgmMood(nightNum === 4 ? "ambient" : "daily", {
      restart: nightNum === 1 && SoundEngine.bgmMood !== "daily"
    });

    saveState();
    refreshHud();

    nightEndOverlay.classList.remove("active");
    closureModal.classList.add("hidden");
    if (eventModal) eventModal.classList.add("hidden");
    hudBar.classList.remove("hidden");
    dialogueWrap.classList.remove("hidden");

    showBanner(
      `NIGHT ${String(nightNum).padStart(2, "0")} // 目標 ${formatMoney(currentNightCfg.quota, { full: true })}`,
      currentNightCfg.title
    );

    phase = "nightIntro";
    updateChatButtonVisibility();
    applyPortraits("richter", "none");
    showDialogueLine("旁白", currentNightCfg.openingLine);
  }

  function openNightEventModal() {
    if (!eventModal || !RANDOM_EVENTS.length) {
      presentCurrentCustomer();
      return;
    }
    nightEventPending = false;
    phase = "event";
    hideEpicBanner();
    updateChatButtonVisibility();

    if (!Array.isArray(gameState.seenEventIds)) gameState.seenEventIds = [];
    let unseen = RANDOM_EVENTS.filter((ev) => !gameState.seenEventIds.includes(ev.id));
    if (unseen.length === 0) {
      gameState.seenEventIds = [];
      unseen = [...RANDOM_EVENTS];
    }
    const evObj = unseen[Math.floor(Math.random() * unseen.length)];
    gameState.seenEventIds.push(evObj.id);
    saveState();

    const evScale = getEventScale(gameState.night);
    const consScale = getConsumableScale(gameState.night);
    const evMoney = {
      small: 25 * evScale,
      med: 45 * evScale,
      bundle: Math.max(100, Math.round((9 * consScale) / 10) * 10),
      penalty: 25 * evScale,
      jackpot: 150 * evScale
    };
    const unownedList = UPGRADES.filter((u) => !hasOwned(u.id));
    const peddlerItem =
      evObj.id === "dwarf_peddler" && unownedList.length > 0
        ? unownedList[Math.floor(Math.random() * unownedList.length)]
        : null;
    const peddlerHalfCost = peddlerItem
      ? Math.max(10, Math.round((peddlerItem.cost * 0.5) / 10) * 10)
      : evMoney.bundle;

    evBadge.textContent = evObj.badge || "ALLEY ENCOUNTER // 夜間機緣";
    evTitle.textContent = `${evObj.icon || "🌙"} ${evObj.title}`;
    evStory.textContent = evObj.story;
    evChoices.innerHTML = "";

    evObj.choices.forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "decode-choice-btn";
      btn.dataset.eventChoice = ch.id;

      let labelText = ch.label;
      let hintText = ch.hint;
      let disabled = false;

      if (evObj.id === "dwarf_peddler") {
        if (ch.id === "buy_half_equip") {
          if (peddlerItem) {
            const rMeta = getRarityMeta(peddlerItem.rarity);
            labelText = `💰 半價收購【${rMeta.code} ‧ ${peddlerItem.name}】（${formatMoney(peddlerHalfCost)}）`;
            hintText = `原價 ${formatMoney(peddlerItem.cost)}！機緣 5 折直接入手並納入牌庫收藏（${peddlerItem.desc}）。`;
            if (gameState.vault < peddlerHalfCost) {
              disabled = true;
              hintText += "（目前金庫不足）";
            }
          } else {
            labelText = `💰 ${formatMoney(evMoney.bundle)} 收購商隊秘藏組`;
            hintText = `工坊器具已全數收藏！花 ${formatMoney(evMoney.bundle)} 換 2 件隨機秘藥＋今夜開局靈韻 +10。`;
            if (gameState.vault < evMoney.bundle) disabled = true;
          }
        } else if (ch.id === "ask_news") {
          hintText = `穩妥獲得 +${formatMoney(evMoney.small)} 茶資，並獲贈 1 份『🌿 薄荷醒神鼻煙』留待急用。`;
        }
      } else if (evObj.id === "association_notes" && ch.id === "study_gamble") {
        hintText = `70% 領悟「今夜開局自帶靈韻 +10」並獲贈『🧪 星塵濃縮魔粉』；30% 遭殘壓震傷令今夜魔力 -1 ◆（仍得 +${formatMoney(evMoney.small)} 廢紙回收費）。`;
      } else if (evObj.id === "nameless_chest") {
        if (ch.id === "force_open") {
          hintText = `65% 直接免費開出 1 件未持有工坊器具（含 SR／SSR！全滿則得 +${formatMoney(evMoney.jackpot)}＋⚡封雷瓶）；35% 震損工具虧 ${formatMoney(evMoney.penalty)}，仍撿出『🪨 矮人岩心定錨』。`;
        } else {
          hintText = `安全穩妥獲得 +${formatMoney(evMoney.med)}，並順手裝入 1 件隨機臨場秘藥。`;
        }
      } else if (evObj.id === "denken_gift" && ch.id === "display_window") {
        hintText = `直接獲贈 +${formatMoney(evMoney.med)} 茶資，並令今夜全體客人預算 +15%、偏高價議價率 +10%（已熄滅的夜燈永不免費重燃）。`;
      } else if (evObj.id === "klug_scraps" && ch.id === "send_critique") {
        hintText = `贏得街頭敬意：直接獲得 +${formatMoney(evMoney.med)} 顧問費，且今夜所有偏高價議價成交率額外 +15%！`;
      } else if (evObj.id === "blackmarket_collector" && ch.id === "buy_bundle") {
        labelText = `🧪 花 ${formatMoney(evMoney.bundle)} 收下兩件高階秘藥`;
        hintText = `花費 ${formatMoney(evMoney.bundle)}（不足則免費賒帳 1 件）立刻入手『⚡ 北境封雷瓶』與『🧪 星塵濃縮魔粉』！`;
      }

      btn.disabled = disabled;
      btn.innerHTML = `
        <div class="dc-top">
          <span class="dc-name">${labelText}</span>
          <span class="dc-badge">${ch.tag || "抉擇"}</span>
        </div>
        <div class="dc-desc">${hintText}</div>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        resolveRandomEvent(evObj, ch.id, peddlerItem, peddlerHalfCost, evMoney);
      });
      evChoices.appendChild(btn);
    });

    SoundEngine.playSfx("bell");
    eventModal.classList.remove("hidden");
  }

  function resolveRandomEvent(evObj, choiceId, peddlerItem, peddlerHalfCost, evMoney) {
    let summary = "";
    let toastMode = "synergy";
    const m = evMoney || { small: 200, med: 360, bundle: 240, penalty: 200, jackpot: 1200 };

    const addConsWithFeedback = (cid) => {
      const c = getConsumableById(cid);
      const res = addConsumable(cid, true);
      if (res === true && c) return `${c.icon}${c.name}`;
      if (res && typeof res === "object" && res.overflowCash) {
        return `+${formatMoney(res.overflowCash)}(腰帶已滿折現)`;
      }
      return "";
    };

    if (evObj.id === "dwarf_peddler") {
      if (choiceId === "buy_half_equip") {
        if (peddlerItem && gameState.vault >= peddlerHalfCost) {
          gameState.vault -= peddlerHalfCost;
          grantEquipmentById(peddlerItem.id);
          richterMaxMana = getEffectiveMaxMana();
          SoundEngine.playSfx("coin");
          summary = `機緣 5 折收下【${peddlerItem.name}】（-${formatMoney(peddlerHalfCost)}）！`;
        } else if (gameState.vault >= m.bundle) {
          gameState.vault -= m.bundle;
          const c1 = addConsWithFeedback(pickRandomConsumableId());
          const c2 = addConsWithFeedback(pickRandomConsumableId());
          nightEventBuff = { label: "行商秘訣：開局靈韻+15", startPurity: 15 };
          SoundEngine.playSfx("coin");
          summary = `換得 ${c1}、${c2} 與今夜開局靈韻 +15！`;
        }
      } else if (choiceId === "trade_consumables") {
        const id1 = pickRandomConsumableId();
        const id2 = pickRandomConsumableId([id1]);
        const r1 = addConsWithFeedback(id1);
        const r2 = addConsWithFeedback(id2);
        SoundEngine.playSfx("rune");
        summary = `換得臨場秘藥：${r1}、${r2}！`;
      } else {
        gameState.vault += m.small;
        const r1 = addConsWithFeedback("mint_snuff");
        SoundEngine.playSfx("coin");
        summary = `獲得 +${formatMoney(m.small)} 茶資與 ${r1}！`;
      }
    } else if (evObj.id === "association_notes") {
      if (choiceId === "study_gamble") {
        if (Math.random() < 0.7) {
          nightEventBuff = { label: "殘頁領悟：開局靈韻+10", startPurity: 10 };
          const r1 = addConsWithFeedback("stardust_powder");
          SoundEngine.playSfx("rune");
          flashRune();
          summary = `解析成功！今夜每單開局靈韻 +10，並獲贈 ${r1}！`;
        } else {
          richterMana = Math.max(0, richterMana - 1);
          gameState.vault += m.small;
          SoundEngine.playSfx("error");
          toastMode = "negative";
          summary = `殘餘魔壓反震（今夜魔力 -1 ◆），但回收廢紙獲得 +${formatMoney(m.small)}。`;
        }
      } else {
        nightEventBuff = { label: "省料圖樣：耗材降1階", costMod: -1 };
        const r1 = addConsWithFeedback("mana_vial");
        SoundEngine.playSfx("rune");
        summary = `今夜全牌耗材降 1 階，並獲贈 ${r1}！`;
      }
    } else if (evObj.id === "nameless_chest") {
      if (choiceId === "force_open") {
        if (Math.random() < 0.65) {
          const unowned = UPGRADES.filter((u) => !hasOwned(u.id));
          if (unowned.length > 0) {
            const pick = unowned[Math.floor(Math.random() * unowned.length)];
            grantEquipmentById(pick.id);
            richterMaxMana = getEffectiveMaxMana();
            SoundEngine.playSfx("rune");
            flashEarthMagic();
            summary = `土系開鎖大成功！免費開出【${pick.name}】（市價 ${formatMoney(pick.cost)}）！`;
          } else {
            gameState.vault += m.jackpot;
            const r1 = addConsWithFeedback("bottled_lightning");
            SoundEngine.playSfx("coin");
            summary = `開出滿箱珍財 +${formatMoney(m.jackpot)} 與 ${r1}！`;
          }
        } else {
          gameState.vault -= m.penalty;
          const r1 = addConsWithFeedback("earth_anchor");
          SoundEngine.playSfx("error");
          triggerShake();
          toastMode = "negative";
          summary = `防盜魔壓震損工具（-${formatMoney(m.penalty)}），但從箱角撿出 ${r1}！`;
        }
      } else {
        gameState.vault += m.med;
        const r1 = addConsWithFeedback(pickRandomConsumableId());
        SoundEngine.playSfx("coin");
        summary = `拆解黃銅零件獲得 +${formatMoney(m.med)} 與 ${r1}！`;
      }
    } else if (evObj.id === "denken_gift") {
      if (choiceId === "drink_tea") {
        nightBonusMaxMana += 1;
        richterMaxMana = getEffectiveMaxMana();
        richterMana = Math.min(richterMaxMana, richterMana + 1);
        const r1 = addConsWithFeedback("mana_vial");
        SoundEngine.playSfx("rune");
        summary = `喝下老友醒神茶：今夜魔限 +1 ◆（${richterMana}/${richterMaxMana}），並收下 ${r1}！`;
      } else {
        gameState.vault += m.med;
        nightEventBuff = { label: "故人茶香：預算+15%・議價+10%", budgetPct: 15, haggleMod: 10 };
        summary = `宮廷茶罐招客生輝！獲贈 +${formatMoney(m.med)} 且今夜客人預算 +15%、議價率 +10%！`;
        SoundEngine.playSfx("bell");
      }
    } else if (evObj.id === "klug_scraps") {
      if (choiceId === "refine_cores") {
        const r1 = addConsWithFeedback("bottled_lightning");
        const r2 = addConsWithFeedback("mana_vial");
        nightEventBuff = { label: "晶核解析：古紋鑑定+20%", appraisalMod: 20 };
        SoundEngine.playSfx("rune");
        flashRune("icefire");
        summary = `煉出 ${r1}、${r2}，且今夜隱藏古紋鑑定率 +20%！`;
      } else {
        gameState.vault += m.med;
        nightEventBuff = { label: "匠師批註：高價議價+15%", haggleMod: 15 };
        SoundEngine.playSfx("coin");
        summary = `獲得 +${formatMoney(m.med)} 技術顧問費，且今夜高價議價成交率 +15%！`;
      }
    } else if (evObj.id === "blackmarket_collector") {
      if (choiceId === "buy_bundle") {
        if (gameState.vault >= m.bundle) {
          gameState.vault -= m.bundle;
          const r1 = addConsWithFeedback("bottled_lightning");
          const r2 = addConsWithFeedback("stardust_powder");
          SoundEngine.playSfx("coin");
          summary = `以 ${formatMoney(m.bundle)} 入手雙王牌秘藥：${r1}、${r2}！`;
        } else {
          const r1 = addConsWithFeedback("stardust_powder");
          SoundEngine.playSfx("rune");
          summary = `金庫不足，收集家賒帳贈你 1 件 ${r1}！`;
        }
      } else {
        nightEventBuff = { label: "餘料收購約：每單+15%", orderBonusPct: 15 };
        SoundEngine.playSfx("coin");
        summary = "簽下餘料收購約：今夜每完修 1 件委託額外 +15% 估值賞金！";
      }
    }

    historyLog.push({ type: "choice", speaker: `夜間機緣｜${evObj.title}`, text: summary });
    saveState();
    refreshHud();
    eventModal.classList.add("hidden");
    showToast(`${evObj.icon || "🌙"} ${summary}`, toastMode);
    presentCurrentCustomer();
  }

  function presentCurrentCustomer() {
    hideEpicBanner();
    const custId = nightQueue[customerIdx];
    const customer = CUSTOMERS[custId];
    if (!customer) {
      checkEndOfNightVignette();
      return;
    }

    activeCustomer = customer;
    chattedThisVisit = false;
    lastOrderSucceeded = false;
    phase = "intro";
    refreshHud();
    SoundEngine.playSfx("bell");
    const bondTag = isGuestEpicComplete(customer.guestKey) ? " ‧ ✦舊識" : "";
    applyPortraits("richter_dim", customer.guestKey);
    showDialogueLine(`${customer.guestName}${bondTag}`, customer.introLine);
    updateChatButtonVisibility();
  }

  function startGuestChat() {
    if (!activeCustomer || chattedThisVisit) return;
    if (!(phase === "intro" || (phase === "reaction" && lastOrderSucceeded))) return;
    const guestKey = activeCustomer.guestKey;
    const chr = getGuestChronicle(guestKey);
    if (!chr) return;
    const prog = getGuestProgress(guestKey);
    if (prog >= chr.acts.length) return;

    const act = chr.acts[prog];
    chatReturnPhase = phase;
    chattedThisVisit = true;
    phase = "chat";
    updateChatButtonVisibility();

    if (!gameState.guestChronicles) gameState.guestChronicles = {};
    gameState.guestChronicles[guestKey] = prog + 1;
    saveState();

    activeChatMeta = { guestKey, nextProg: prog + 1, chronicle: chr, act };
    chatQueue = act.lines || [];
    chatIdx = 0;

    historyLog.push({
      type: "choice",
      speaker: `客史攀談｜${chr.name}〈${act.title}〉`,
      text: act.note
    });

    SoundEngine.playSfx("bell");
    playChatLine();
  }

  function playChatLine() {
    const item = chatQueue[chatIdx];
    if (!item) {
      finishGuestChat();
      return;
    }
    applyPortraits(item.left || "richter_dim", item.right || activeCustomer.guestKey);
    showDialogueLine(item.speaker, item.text);
  }

  function finishGuestChat() {
    if (activeChatMeta) {
      const { nextProg, chronicle, act } = activeChatMeta;
      if (nextProg >= chronicle.acts.length) {
        flashRune();
        SoundEngine.playSfx("rune");
        showToast(`✦ 客史終幕完成｜【${chronicle.epicTitle}】`, "synergy");
      } else {
        showToast(`📖 客史手札＋1｜${chronicle.name}〈${act.title}〉`, "synergy");
      }
      activeChatMeta = null;
    }

    const ret = chatReturnPhase;
    chatReturnPhase = null;
    if (ret === "intro" && activeCustomer) {
      openWorkbench(activeCustomer);
    } else if (ret === "reaction") {
      if ((gameState.lanterns || 0) <= 0) {
        triggerShopClosure();
        return;
      }
      customerIdx += 1;
      if (customerIdx < nightQueue.length) {
        presentCurrentCustomer();
      } else {
        checkEndOfNightVignette();
      }
    }
  }

  function triggerShopClosure() {
    pendingClosure = true;
    SoundEngine.setBgmMood("ambient");
    if (VIGNETTES.shopClosed) {
      startVignette(VIGNETTES.shopClosed);
    } else {
      openClosureModal();
    }
  }

  function finishPostVignetteFlow() {
    if (pendingClosure) {
      pendingClosure = false;
      openClosureModal();
      return;
    }
    openNightEndOverlay();
  }

  function checkEndOfNightVignette() {
    if ((gameState.lanterns || 0) <= 0) {
      triggerShopClosure();
      return;
    }

    const passed = nightNet >= currentNightCfg.quota;
    if (!passed) {
      // 未達標懲罰：熄滅 1 盞夜燈 ＋ 扣除當夜目標額 40% 店租與滯納罰款（杜絕輸夜農錢！）
      const rentFine = Math.max(20, Math.round((currentNightCfg.quota * 0.4) / 10) * 10);
      gameState.vault -= rentFine;
      const remaining = changeLanterns(-1, `第 ${gameState.night} 夜未達目標（罰付店租 ${formatMoneyShort(rentFine)}）`);
      saveState();
      refreshHud();
      showToast(
        remaining <= 0
          ? `🕯️ 未達標罰扣 ${formatMoneyShort(rentFine)}，最後一盞夜燈熄滅……`
          : `🕯️ 未達目標！罰扣店租 ${formatMoneyShort(rentFine)}，夜燈熄滅 1 盞（剩 ${remaining} 盞）`,
        "negative"
      );
      if (remaining <= 0) {
        triggerShopClosure();
        return;
      }
    }

    // 破產結算：若打烊時金庫仍處赤字負債（vault < 0），商會查封強制額外熄滅 1 盞夜燈！
    if (gameState.vault < 0) {
      const debtAmt = Math.abs(gameState.vault);
      const remaining = changeLanterns(-1, `打烊無力償清欠款 ${formatMoneyShort(debtAmt)}（商會查封）`);
      showToast(
        remaining <= 0
          ? `💸 金庫赤字 ${formatMoneyShort(debtAmt)} 破產查封！最後一盞夜燈熄滅……`
          : `💸 金庫赤字 ${formatMoneyShort(debtAmt)} 違約！額外熄滅 1 盞夜燈（剩 ${remaining} 盞）`,
        "negative"
      );
      if (remaining <= 0) {
        triggerShopClosure();
        return;
      }
    }

    if (passed && gameState.night === 1 && !gameState.seenMilestones.includes("night1Clear") && VIGNETTES.night1Clear) {
      gameState.seenMilestones.push("night1Clear");
      saveState();
      startVignette(VIGNETTES.night1Clear);
      return;
    }
    if (passed && gameState.night === 2 && !gameState.seenMilestones.includes("night2Clear") && VIGNETTES.night2Clear) {
      gameState.seenMilestones.push("night2Clear");
      saveState();
      startVignette(VIGNETTES.night2Clear);
      return;
    }
    if (passed && gameState.night === 4 && !gameState.seenMilestones.includes("bossClear") && VIGNETTES.bossClear) {
      gameState.seenMilestones.push("bossClear");
      saveState();
      SoundEngine.setBgmMood("daily");
      startVignette(VIGNETTES.bossClear);
      return;
    }
    finishPostVignetteFlow();
  }

  function startVignette(lines) {
    hideEpicBanner();
    phase = "vignette";
    updateChatButtonVisibility();
    vignetteQueue = lines;
    vignetteIdx = 0;
    playVignetteLine();
  }

  function playVignetteLine() {
    const item = vignetteQueue[vignetteIdx];
    if (!item) {
      finishPostVignetteFlow();
      return;
    }
    if (item.sfx) SoundEngine.playSfx(item.sfx);
    if (item.bonusCash) {
      gameState.vault += item.bonusCash;
      nightNet += item.bonusCash;
      saveState();
      refreshHud();
      SoundEngine.playSfx("coin");
      showToast(`+${formatMoney(item.bonusCash)}（老友茶資）`, "");
    }
    applyPortraits(item.left || "richter_dim", item.right || "none");
    showDialogueLine(item.speaker, item.text);
  }

  function openClosureModal() {
    phase = "closure";
    hideEpicBanner();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    applyPortraits("none", "none");

    const carryRepaired = Math.floor(gameState.repairedCount * 0.5);
    const carryRank = getRankData(carryRepaired);
    closureSummary.textContent = `第 ${gameState.legacyRuns || 1} 回開業的街角夜燈全數熄滅。金庫與器具將歸零重來——但利希塔保留了半數資歷眼界（${carryRank.label}，累計 ${carryRepaired} 件）、所有法術鍛鍊熟練度與熟客客史手札，將隨你重新掛燈。`;
    closureModal.classList.remove("hidden");
  }

  function setNightEndTab(tabId) {
    const activeTab = tabId || "prep";
    const tabMap = [
      { id: "prep", btn: neTabPrep, pane: nePanePrep },
      { id: "shop", btn: neTabShop, pane: nePaneShop },
      { id: "chronicles", btn: neTabChronicles, pane: nePaneChronicles }
    ];
    tabMap.forEach((entry) => {
      const isAct = entry.id === activeTab;
      if (entry.btn) entry.btn.classList.toggle("active", isAct);
      if (entry.pane) entry.pane.classList.toggle("active", isAct);
    });
    if (btnQuickGoShop) {
      if (activeTab === "shop") {
        btnQuickGoShop.textContent = "← 返回盤點鍛鍊";
        btnQuickGoShop.dataset.targetTab = "prep";
      } else {
        btnQuickGoShop.textContent = "🧰 調整器具牌組 →";
        btnQuickGoShop.dataset.targetTab = "shop";
      }
      btnQuickGoShop.classList.remove("hidden");
    }
    if (activeTab === "chronicles" && neChroniclesMount) {
      renderChroniclesInto(neChroniclesMount);
    }
    const stageEl = document.querySelector(".ne-tab-stage");
    if (stageEl) stageEl.scrollTop = 0;
  }

  function renderNightEndTabPills() {
    const rank = getRankData(gameState.repairedCount);
    if (neTabPrepStatus) {
      neTabPrepStatus.textContent = `Lv.${rank.level}`;
      neTabPrepStatus.className = "ne-tab-pill ok";
    }
    if (neTabShopStatus) {
      const hasSale = Boolean(nightDiscountId && !hasOwned(nightDiscountId));
      const slotTxt = `${gameState.equippedUpgrades.length}/${CONFIG.maxEquippedSlots} 槽`;
      neTabShopStatus.textContent = hasSale ? `${slotTxt} ‧ 🏷️特惠` : slotTxt;
      neTabShopStatus.className = "ne-tab-pill" + (hasSale ? " sale" : "");
    }
    if (neTabChronStatus) {
      const cp = getTotalChronicleProgress();
      neTabChronStatus.textContent = `${cp.unlocked} / ${cp.total}`;
      neTabChronStatus.className = "ne-tab-pill";
    }
  }

  function renderNightEndOverviewTab() {
    const nextCfg = getNightConfig(nextNightToPlay);
    const nextAmb = getAmbianceById(nextCfg.ambiance || "rain");
    if (nnAmbianceBadge) nnAmbianceBadge.textContent = `${nextAmb.icon} ${nextAmb.name}`;
    if (nnTitle) nnTitle.textContent = nextCfg.title;
    if (nnQuotaTag) nnQuotaTag.textContent = `目標：${formatMoney(nextCfg.quota)}`;
    if (nnSubtitle) nnSubtitle.textContent = nextCfg.subtitle;

    const eqCards = gameState.equippedUpgrades
      .map((id) => {
        const upg = getUpgradeById(id);
        const c = upg && upg.grantCard ? getCardById(upg.grantCard) : null;
        return c ? `${c.icon}${c.name}` : "";
      })
      .filter(Boolean);
    const totalDeck = STARTER_DECK.length + eqCards.length;
    if (nnDeckSummary) {
      nnDeckSummary.textContent =
        eqCards.length > 0
          ? `🃏 出戰牌庫（${totalDeck} 張）：基礎工法 ${STARTER_DECK.length} 張 ＋ 案頭專屬牌（${eqCards.join("、")}）`
          : `🃏 出戰牌庫（${totalDeck} 張）：基礎工法 ${STARTER_DECK.length} 張（前往「🧰 器具與牌組」添購並裝備器具可擴充強效專屬牌）`;
    }

    const rank = getRankData(gameState.repairedCount);
    if (rankPerkBadge) {
      rankPerkBadge.textContent = `${rank.label} ‧ ${rank.perkShort}`;
      rankPerkBadge.title = rank.perkDesc;
    }

    if (neSkillCardsGrid) {
      neSkillCardsGrid.innerHTML = "";
      RICHTER_ACTIONS.forEach((act) => {
        const m = getSkillMastery(act.id);
        const card = document.createElement("div");
        card.className = `ne-skill-card lv-${m.level}`;
        const nextLine = m.nextTier
          ? `鍛鍊進度 ${m.uses}/${m.nextTier.minUses}：再施展 ${Math.max(1, m.nextTier.minUses - m.uses)} 次突破 Lv.${m.nextTier.level}【${m.nextTier.title}】`
          : `✦ 已修煉至最高奧義（累計施展 ${m.uses} 次）`;
        card.innerHTML = `
          <div class="nsk-head">
            <span class="nsk-name">${act.icon} ${act.name}</span>
            <span class="ra-lv lv-${m.level}">Lv.${m.level} ${m.tier.title}</span>
          </div>
          <div class="nsk-desc">${m.tier.desc}</div>
          <div class="nsk-next">${nextLine}</div>
        `;
        neSkillCardsGrid.appendChild(card);
      });
    }
  }

  function openNightEndOverlay() {
    phase = "nightEnd";
    hideEpicBanner();
    updateChatButtonVisibility();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    closureModal.classList.add("hidden");
    applyPortraits("none", "none");

    const passed = nightNet >= currentNightCfg.quota;
    SoundEngine.setBgmMood(passed ? "daily" : "ambient");
    nextNightToPlay = passed ? gameState.night + 1 : gameState.night;
    const nextCfg = getNightConfig(nextNightToPlay);

    nightEndBadge.textContent = passed
      ? `NIGHT ${String(gameState.night).padStart(2, "0")} CLEARED // 達標晉級`
      : `NIGHT ${String(gameState.night).padStart(2, "0")} FAILED // 招牌動搖・重整再戰`;
    nightEndTitle.textContent = passed
      ? gameState.night === 4
        ? "🏆 特級評鑑夜突破！解鎖無盡傳奇營業"
        : `第 ${gameState.night} 夜達標！準備迎戰下一階段`
      : `第 ${gameState.night} 夜未達目標（尚差 ${formatMoney(currentNightCfg.quota - nightNet)}）`;
    nightEndTitle.classList.toggle("failed", !passed);

    neNightQuota.textContent = `${formatSignedMoney(nightNet, true)} / ${formatMoneyShort(currentNightCfg.quota)}`;
    neVaultTotal.textContent = formatVaultDisplay(gameState.vault);
    applyMoneyTierClass(neVaultTotal, gameState.vault);
    neRepairedTotal.textContent = `${gameState.repairedCount} 件`;
    renderLanternOrbs(neLanternStatus, gameState.lanterns);

    btnNextNight.textContent = passed
      ? `▶ 挑戰第 ${nextNightToPlay} 夜（目標 ${formatMoney(nextCfg.quota)}）`
      : `↻ 調整器具牌組・重戰第 ${gameState.night} 夜`;

    nightDiscountRate = PROB.caravanDiscountRate;
    saveState();

    shopRerollUsed = false;
    rollSerendipitousShopOffers();
    renderLoadoutAndUpgrades();
    setNightEndTab("prep");
    nightEndOverlay.classList.add("active");
  }

  function toggleEquip(upgId) {
    if (!hasOwned(upgId)) return;
    if (hasEquipped(upgId)) {
      gameState.equippedUpgrades = gameState.equippedUpgrades.filter((x) => x !== upgId);
      SoundEngine.playSfx("tick");
    } else {
      if (gameState.equippedUpgrades.length >= CONFIG.maxEquippedSlots) {
        SoundEngine.playSfx("error");
        showToast("案頭 3 個槽位已滿！請先卸下一件器具", "negative");
        return;
      }
      gameState.equippedUpgrades.push(upgId);
      SoundEngine.playSfx("rune");
    }
    saveState();
    renderLoadoutAndUpgrades();
  }

  function renderLoadoutAndUpgrades() {
    neVaultTotal.textContent = formatVaultDisplay(gameState.vault);
    applyMoneyTierClass(neVaultTotal, gameState.vault);
    loadoutSlotsLabel.textContent = `案頭配置槽（${gameState.equippedUpgrades.length} / ${CONFIG.maxEquippedSlots}）— 裝備器具即把專屬工法牌注入牌庫`;
    renderNightEndOverviewTab();
    renderNightEndTabPills();

    const discountFold = Math.round(nightDiscountRate * 10);
    const saleUpg = nightDiscountId && !hasOwned(nightDiscountId) ? getUpgradeById(nightDiscountId) : null;
    if (saleUpg) {
      const saleCost = getUpgradeEffectiveCost(saleUpg);
      neSynergyHint.textContent = `🏷️ 今夜商隊清倉：【${saleUpg.name}】限時 ${discountFold} 折（${formatMoney(saleCost)}）！`;
    } else {
      neSynergyHint.textContent = "點選器具縮圖可細覽典藏圖鑑與匠師札記";
    }

    equippedSlotsRow.innerHTML = "";
    for (let i = 0; i < CONFIG.maxEquippedSlots; i++) {
      const id = gameState.equippedUpgrades[i];
      const chip = document.createElement("span");
      if (id) {
        const upg = getUpgradeById(id);
        const rarity = upg.rarity || "r";
        chip.className = `slot-chip filled rarity-${rarity}`;
        chip.title = "點擊卸下此器具（點擊縮圖檢視典藏卡）";

        const miniImg = document.createElement("img");
        miniImg.className = "slot-mini-img";
        miniImg.src = upg.art || "";
        miniImg.alt = upg.name;
        miniImg.title = "檢視器具典藏卡";
        miniImg.addEventListener("click", (e) => {
          e.stopPropagation();
          inspectUpgradeCard(upg);
        });

        const nameSpan = document.createElement("span");
        nameSpan.textContent = upg.name;

        const closeSpan = document.createElement("span");
        closeSpan.className = "slot-unequip-x";
        closeSpan.textContent = "×";

        chip.appendChild(miniImg);
        chip.appendChild(nameSpan);
        chip.appendChild(closeSpan);
        chip.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleEquip(id);
        });
      } else {
        chip.className = "slot-chip";
        chip.textContent = `空槽位 ${i + 1}`;
      }
      equippedSlotsRow.appendChild(chip);
    }

    const activeSyns = getActiveSynergies();
    activeSynergiesBox.innerHTML = "";
    if (activeSyns.length === 0) {
      activeSynergiesBox.innerHTML = `<span class="syn-empty">案頭器具各司其職（翻閱器具圖鑑札記，將相契的古法器具同置工作台可喚醒工坊傳承）</span>`;
    } else {
      activeSyns.forEach((syn) => {
        const el = document.createElement("div");
        el.className = "syn-active-card";
        el.innerHTML = `<strong>✦【${syn.name}】</strong><span>${syn.short}</span>`;
        activeSynergiesBox.appendChild(el);
      });
    }

    const unownedAll = UPGRADES.filter((u) => !hasOwned(u.id));
    const currentOffers = nightShopOfferIds
      .map((id) => getUpgradeById(id))
      .filter((u) => u && !hasOwned(u.id));

    if (btnRerollShop) {
      const rerollCost = getShopRerollCost(nextNightToPlay);
      const canReroll = !shopRerollUsed && gameState.vault >= rerollCost;
      btnRerollShop.disabled = !canReroll;
      btnRerollShop.textContent = shopRerollUsed ? "✓ 今夜已換貨" : `🔍 換貨 ${formatMoneyShort(rerollCost)}`;
      btnRerollShop.title = `花 ${formatMoney(rerollCost)} 託熟人換一批行腳商貨源（每夜限 1 次）`;
    }

    upgradeGrid.innerHTML = "";
    if (currentOffers.length === 0) {
      upgradeGrid.innerHTML =
        unownedAll.length === 0
          ? `<div class="upgrade-all-owned">🏆 全套 ${UPGRADES.length} 件工坊器具皆已收入收藏！可隨時於下方「已收藏工坊器具」自由調整案頭 3 格牌組配置。</div>`
          : `<div class="upgrade-all-owned">✨ 今夜商隊到貨皆已收購！可點擊右上角「🔍 換貨」或等待明晚新商隊捎來剩餘器具。</div>`;
    } else {
      currentOffers.forEach((upg) => {
        const effCost = getUpgradeEffectiveCost(upg);
        const isOnSale = effCost < upg.cost;
        const canAfford = gameState.vault >= effCost;
        const rarity = upg.rarity || "r";
        const rMeta = getRarityMeta(rarity);

        const card = document.createElement("div");
        card.dataset.upgradeId = upg.id;
        card.className = `upgrade-card rarity-${rarity}` + (isOnSale ? " on-sale" : "");

        const topRow = document.createElement("div");
        topRow.className = "upg-top";

        const thumbBtn = document.createElement("button");
        thumbBtn.type = "button";
        thumbBtn.dataset.inspectUpgrade = upg.id;
        thumbBtn.className = `upg-thumb-btn rarity-${rarity}`;
        thumbBtn.title = `點擊檢視「${upg.name}」典藏圖鑑與匠師札記`;
        thumbBtn.innerHTML = `<img src="${upg.art || ""}" alt="${upg.name}" /><span class="thumb-zoom-dot" aria-hidden="true">🔍</span>`;
        thumbBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          inspectUpgradeCard(upg);
        });

        const saleBadge = isOnSale ? `<span class="discount-pill">🏷️ ${discountFold}折</span>` : "";
        const infoDiv = document.createElement("div");
        infoDiv.className = "upg-info";
        infoDiv.innerHTML = `
          <div class="upg-title-row">
            <span class="rarity-pill mini rarity-${rarity}">${rMeta.code} ‧ ${rMeta.stars}</span>
            <h4>${upg.name}</h4>
            ${saleBadge}
          </div>
          <p class="upg-desc">${upg.desc}</p>
        `;

        topRow.appendChild(thumbBtn);
        topRow.appendChild(infoDiv);
        card.appendChild(topRow);

        if (upg.shortLore) {
          const loreEl = document.createElement("div");
          loreEl.className = "upg-lore-teaser";
          loreEl.textContent = upg.shortLore;
          card.appendChild(loreEl);
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "upg-buy-btn" + (isOnSale ? " sale" : "");
        btn.innerHTML = isOnSale
          ? `🏷️ 特惠購入 ${formatMoney(effCost)} <span class="upg-old-price">${formatMoneyShort(upg.cost)}</span>`
          : `購入器具（${formatMoney(upg.cost)}）`;
        btn.disabled = !canAfford;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const finalCost = getUpgradeEffectiveCost(upg);
          if (hasOwned(upg.id) || gameState.vault < finalCost) return;
          gameState.vault -= finalCost;
          grantEquipmentById(upg.id);
          saveState();
          SoundEngine.playSfx("coin");
          showToast(`✓ 購入【${upg.name}】並納入牌庫收藏！`, "synergy");
          renderLoadoutAndUpgrades();
        });

        card.appendChild(btn);
        upgradeGrid.appendChild(card);
      });
    }

    if (ownedCountBadge) ownedCountBadge.textContent = `${gameState.ownedUpgrades.length} / ${UPGRADES.length}`;
    if (ownedShelfRow) {
      ownedShelfRow.innerHTML = "";
      if (gameState.ownedUpgrades.length === 0) {
        ownedShelfRow.innerHTML = `<span class="lower-empty">尚未收藏器具；可由今夜商隊貨架或夜間機緣入手</span>`;
      } else {
        gameState.ownedUpgrades.forEach((id) => {
          const upg = getUpgradeById(id);
          if (!upg) return;
          const eq = hasEquipped(id);
          const chip = document.createElement("button");
          chip.type = "button";
          chip.dataset.ownedEquip = id;
          chip.className = `owned-mini-chip rarity-${upg.rarity || "r"}` + (eq ? " equipped" : "");
          chip.title = eq ? "點擊卸下此器具（點擊縮圖看典藏卡）" : "點擊裝備上陣（點擊縮圖看典藏卡）";

          const img = document.createElement("img");
          img.className = "owned-mini-img";
          img.src = upg.art || "";
          img.alt = upg.name;
          img.addEventListener("click", (e) => {
            e.stopPropagation();
            inspectUpgradeCard(upg);
          });

          const nm = document.createElement("span");
          nm.textContent = upg.name;

          const stSpan = document.createElement("span");
          stSpan.className = "owned-mini-state";
          stSpan.textContent = eq ? "✓上陣" : "+裝備";

          chip.appendChild(img);
          chip.appendChild(nm);
          chip.appendChild(stSpan);
          chip.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleEquip(id);
          });
          ownedShelfRow.appendChild(chip);
        });
      }
    }

    const belt = Array.isArray(gameState.consumables) ? gameState.consumables : [];
    const maxC = CONFIG.maxConsumables || 3;
    if (neBeltCount) neBeltCount.textContent = `腰帶 ${belt.length} / ${maxC}`;
    if (consumableShopRow) {
      consumableShopRow.innerHTML = "";
      nightConsumableOffers.forEach((offer, idx) => {
        const item = getConsumableById(offer.id);
        if (!item) return;
        const card = document.createElement("div");
        card.className = "cons-shop-card";
        card.title = item.desc;
        card.innerHTML = `
          <div class="cons-top">
            <span class="cons-name">${item.icon} ${item.name}</span>
            <span class="cons-tag">${item.tag}</span>
          </div>
          <div class="cons-short">${item.short}</div>
        `;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cons-buy-btn";
        b.dataset.buyConsumable = item.id;
        const consCost = getConsumableCost(item, nextNightToPlay);
        if (offer.bought) {
          b.textContent = "✓ 已收入腰帶";
          b.disabled = true;
        } else if (belt.length >= maxC) {
          b.textContent = "腰帶已滿（3/3）";
          b.disabled = true;
        } else {
          b.textContent = `購入（${formatMoney(consCost)}）`;
          b.disabled = gameState.vault < consCost;
          b.addEventListener("click", (e) => {
            e.stopPropagation();
            if (offer.bought || gameState.vault < consCost || gameState.consumables.length >= maxC) return;
            gameState.vault -= consCost;
            addConsumable(item.id, false);
            nightConsumableOffers[idx].bought = true;
            saveState();
            SoundEngine.playSfx("coin");
            showToast(`🎒 已裝入臨場腰帶：【${item.icon} ${item.name}】`, "synergy");
            renderLoadoutAndUpgrades();
          });
        }
        card.appendChild(b);
        consumableShopRow.appendChild(card);
      });
    }
    if (neBeltPreview) {
      if (belt.length === 0) {
        neBeltPreview.innerHTML = `<span class="lower-empty">目前腰帶空著（工作台隨時可消耗使用）</span>`;
      } else {
        neBeltPreview.innerHTML =
          `<span>腰帶攜帶：</span>` +
          belt
            .map((cid) => {
              const c = getConsumableById(cid);
              return c ? `<span class="belt-mini-pill" title="${c.desc}">${c.icon} ${c.name}</span>` : "";
            })
            .join("");
      }
    }
  }

  function advanceStage() {
    if (!started || phase === "workbench" || phase === "nightEnd" || phase === "closure" || phase === "event") {
      return;
    }
    if (!logModal.classList.contains("hidden")) return;
    if (!itemCardModal.classList.contains("hidden")) return;
    if (!closureModal.classList.contains("hidden")) return;
    if (eventModal && !eventModal.classList.contains("hidden")) return;

    if (isTyping) {
      finishTypingNow();
      return;
    }

    SoundEngine.playSfx("tick");
    if (phase === "nightIntro") {
      if (nightEventPending) openNightEventModal();
      else presentCurrentCustomer();
    } else if (phase === "intro" && activeCustomer) {
      openWorkbench(activeCustomer);
    } else if (phase === "reaction") {
      if ((gameState.lanterns || 0) <= 0) {
        triggerShopClosure();
        return;
      }
      customerIdx += 1;
      if (customerIdx < nightQueue.length) presentCurrentCustomer();
      else checkEndOfNightVignette();
    } else if (phase === "chat") {
      chatIdx += 1;
      if (chatIdx < chatQueue.length) playChatLine();
      else finishGuestChat();
    } else if (phase === "vignette") {
      vignetteIdx += 1;
      if (vignetteIdx < vignetteQueue.length) playVignetteLine();
      else finishPostVignetteFlow();
    }
  }

  // ==========================================================================
  // Session Control, Ledger & Guest Chronicles Notebook
  // ==========================================================================
  function startGameSession(useExistingSave, withSound) {
    if (useExistingSave) {
      const saved = loadState();
      if (saved) gameState = saved;
    } else {
      gameState = {
        night: 1,
        vault: CONFIG.startingVault,
        repairedCount: 0,
        lanterns: CONFIG.maxLanterns || 2,
        ownedUpgrades: [],
        equippedUpgrades: [],
        seenMilestones: [],
        guestChronicles: {},
        consumables: [],
        seenEventIds: [],
        legacyRuns: 1,
        skillUses: { earth: 0, gaze: 0, bargain: 0 }
      };
      saveState();
    }

    started = true;
    historyLog = [];
    SoundEngine.setEnabled(withSound);
    titleScreen.classList.remove("active");
    startNight(gameState.night);
  }

  function returnToTitle() {
    started = false;
    phase = "idle";
    SoundEngine.setBgmMood("title");
    updateChatButtonVisibility();
    if (typeTimer) clearInterval(typeTimer);
    isTyping = false;
    workbenchOverlay.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    closureModal.classList.add("hidden");
    if (eventModal) eventModal.classList.add("hidden");
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    epicBanner.classList.add("hidden");
    Particles.setMode("rain");
    applyPortraits("none", "none");
    logModal.classList.add("hidden");
    closeItemCardModal();
    refreshTitleScreenSave();
    titleScreen.classList.add("active");
  }

  function renderChroniclesInto(targetEl) {
    if (!targetEl) return;
    const prog = getTotalChronicleProgress();
    if (tabLogChronicles) tabLogChronicles.textContent = `📖 客史手札（${prog.unlocked} / ${prog.total}）`;
    if (neTabChronStatus) neTabChronStatus.textContent = `${prog.unlocked} / ${prog.total}`;

    targetEl.innerHTML = "";
    Object.values(GUEST_CHRONICLES).forEach((chr) => {
      const unlocked = getGuestProgress(chr.guestKey);
      const totalActs = chr.acts.length;
      const completed = unlocked >= totalActs;

      const card = document.createElement("div");
      card.className = "chronicle-card" + (completed ? " completed" : "");
      card.dataset.chronicleGuest = chr.guestKey;

      const dots = "✦".repeat(Math.min(unlocked, totalActs)) + "✧".repeat(Math.max(0, totalActs - unlocked));
      const epicSubtitle = unlocked > 0 ? `《${chr.epicTitle}》` : `${chr.role}（尚未攀談）`;

      let actsHtml = "";
      chr.acts.forEach((act, idx) => {
        if (idx < unlocked) {
          actsHtml += `<div class="chr-act"><div class="chr-act-title">${act.title}</div><div>${act.note}</div></div>`;
        } else {
          actsHtml += `<div class="chr-act locked">第 ${idx + 1} 幕 ‧ ……尚待下次重逢時順口攀談</div>`;
        }
      });

      const epilogueHtml = completed
        ? `<div class="chr-epilogue">「${chr.epilogue}」<div class="chr-bond">✦ ${chr.bondNote}</div></div>`
        : "";

      card.innerHTML = `
        <div class="chr-head">
          <img class="chr-avatar" src="${ASSETS[chr.guestKey] || ""}" alt="${chr.name}" />
          <div class="chr-meta">
            <div class="chr-name-row">
              <span class="chr-name">${chr.name}${completed ? " ‧ 舊識" : ""}</span>
              <span class="chr-dots" title="已拼湊 ${unlocked} / ${totalActs} 幕">${dots}</span>
            </div>
            <div class="chr-epic">${epicSubtitle}</div>
          </div>
        </div>
        <div class="chr-acts">${actsHtml}</div>
        ${epilogueHtml}
      `;
      targetEl.appendChild(card);
    });
  }

  function setLogTab(tabName) {
    const showChronicles = tabName === "chronicles";
    tabLogLedger.classList.toggle("active", !showChronicles);
    tabLogChronicles.classList.toggle("active", showChronicles);
    logBody.classList.toggle("hidden", showChronicles);
    chroniclesBody.classList.toggle("hidden", !showChronicles);
    if (showChronicles) {
      renderChroniclesInto(chroniclesBody);
      chroniclesBody.scrollTop = 0;
    } else {
      logBody.scrollTop = logBody.scrollHeight;
    }
  }

  function openLog(initialTab) {
    hideEpicBanner();
    logBody.innerHTML = "";
    historyLog.forEach((entry) => {
      const div = document.createElement("div");
      div.className = "log-entry";
      const sp = document.createElement("div");
      sp.className = "log-speaker" + (entry.type === "choice" ? " choice-mark" : "");
      sp.textContent = entry.speaker;
      const tx = document.createElement("div");
      tx.className = "log-text";
      tx.textContent = entry.text;
      div.appendChild(sp);
      div.appendChild(tx);
      logBody.appendChild(div);
    });
    renderChroniclesInto(chroniclesBody);
    setLogTab(initialTab || "ledger");
    logModal.classList.remove("hidden");
  }

  // Event Listeners
  btnContinueSound.addEventListener("click", (e) => {
    e.stopPropagation();
    startGameSession(true, true);
  });

  btnStartSound.addEventListener("click", (e) => {
    e.stopPropagation();
    startGameSession(false, true);
  });

  btnStartMute.addEventListener("click", (e) => {
    e.stopPropagation();
    const saved = loadState();
    const hasProgress = saved && (saved.night > 1 || saved.repairedCount > 0 || saved.ownedUpgrades.length > 0);
    startGameSession(Boolean(hasProgress), false);
  });

  btnResetSave.addEventListener("click", (e) => {
    e.stopPropagation();
    clearSavedState();
    refreshTitleScreenSave();
  });

  btnNextNight.addEventListener("click", (e) => {
    e.stopPropagation();
    closeItemCardModal();
    startNight(nextNightToPlay);
  });

  if (btnRerollShop) {
    btnRerollShop.addEventListener("click", (e) => {
      e.stopPropagation();
      const cost = getShopRerollCost(nextNightToPlay);
      if (shopRerollUsed || gameState.vault < cost) return;
      gameState.vault -= cost;
      shopRerollUsed = true;
      rollSerendipitousShopOffers(nightShopOfferIds);
      saveState();
      SoundEngine.playSfx("coin");
      showToast("🔍 已託熟人換來一批新商隊器具與秘藥！", "synergy");
      renderLoadoutAndUpgrades();
    });
  }

  [neTabPrep, neTabShop, neTabChronicles].forEach((tabBtn) => {
    if (!tabBtn) return;
    tabBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      setNightEndTab(tabBtn.dataset.neTab);
    });
  });

  btnQuickGoShop.addEventListener("click", (e) => {
    e.stopPropagation();
    SoundEngine.playSfx("tick");
    setNightEndTab(btnQuickGoShop.dataset.targetTab || "shop");
  });

  btnChatGuest.addEventListener("click", (e) => {
    e.stopPropagation();
    startGuestChat();
  });

  tabLogLedger.addEventListener("click", (e) => {
    e.stopPropagation();
    SoundEngine.playSfx("tick");
    setLogTab("ledger");
  });

  tabLogChronicles.addEventListener("click", (e) => {
    e.stopPropagation();
    SoundEngine.playSfx("tick");
    setLogTab("chronicles");
  });

  btnBackToTitle.addEventListener("click", (e) => {
    e.stopPropagation();
    returnToTitle();
  });

  btnReopenShop.addEventListener("click", (e) => {
    e.stopPropagation();
    const carryRepaired = Math.floor(gameState.repairedCount * 0.5);
    const carryChronicles = { ...(gameState.guestChronicles || {}) };
    const carrySkills = { ...ensureSkillUses() };
    const nextRun = (gameState.legacyRuns || 1) + 1;

    gameState = {
      night: 1,
      vault: CONFIG.startingVault,
      repairedCount: carryRepaired,
      lanterns: CONFIG.maxLanterns || 2,
      ownedUpgrades: [],
      equippedUpgrades: [],
      seenMilestones: [],
      guestChronicles: carryChronicles,
      consumables: [],
      seenEventIds: [],
      legacyRuns: nextRun,
      skillUses: carrySkills
    };
    saveState();
    closureModal.classList.add("hidden");
    SoundEngine.playSfx("bell");
    startNight(1);
    showToast(`📦 第 ${nextRun} 回開業！帶著技能熟練度與實戰眼界重新掛起兩盞夜燈`, "synergy");
  });

  btnClosureTitle.addEventListener("click", (e) => {
    e.stopPropagation();
    returnToTitle();
  });

  closureModal.addEventListener("click", (e) => e.stopPropagation());
  if (eventModal) eventModal.addEventListener("click", (e) => e.stopPropagation());

  btnHome.addEventListener("click", (e) => {
    e.stopPropagation();
    returnToTitle();
  });

  btnSound.addEventListener("click", (e) => {
    e.stopPropagation();
    SoundEngine.setEnabled(!soundEnabled);
  });

  btnLog.addEventListener("click", (e) => {
    e.stopPropagation();
    openLog();
  });

  btnCloseLog.addEventListener("click", (e) => {
    e.stopPropagation();
    logModal.classList.add("hidden");
  });

  logModal.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target === logModal) logModal.classList.add("hidden");
  });

  btnCloseItemCard.addEventListener("click", (e) => {
    e.stopPropagation();
    closeItemCardModal();
  });

  icCardFrame.addEventListener("click", (e) => e.stopPropagation());

  itemCardModal.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target === itemCardModal) closeItemCardModal();
  });

  stage.addEventListener("click", () => {
    if (!started) return;
    advanceStage();
  });

  document.addEventListener("keydown", (e) => {
    if (!started) return;
    if (e.key === "Escape") {
      if (!itemCardModal.classList.contains("hidden")) {
        closeItemCardModal();
        return;
      }
      if (!logModal.classList.contains("hidden")) {
        logModal.classList.add("hidden");
        return;
      }
    }
    if (e.key === "l" || e.key === "L") {
      if (!itemCardModal.classList.contains("hidden")) return;
      if (logModal.classList.contains("hidden")) openLog();
      else logModal.classList.add("hidden");
      return;
    }
    if (e.key === "m" || e.key === "M") {
      btnSound.click();
      return;
    }
    if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") {
      if (
        itemCardModal.classList.contains("hidden") &&
        logModal.classList.contains("hidden") &&
        closureModal.classList.contains("hidden") &&
        (!eventModal || eventModal.classList.contains("hidden")) &&
        workbenchOverlay.classList.contains("hidden") &&
        !nightEndOverlay.classList.contains("active")
      ) {
        e.preventDefault();
        advanceStage();
      }
    }
  });

  refreshTitleScreenSave();
})();
