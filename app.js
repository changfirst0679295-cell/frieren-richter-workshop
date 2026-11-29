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
    shopRerollBaseCost: 3,
    storageKey: "frieren_richter_tri_v4"
  };
  const PROB = window.PROB_CONFIG || {
    baseCritChance: 18,
    engraverCritBoost: 27,
    zeroLossCritBoost: 10,
    critBonusPct: 12,
    baseAppraisalChance: 15,
    monocleAppraisalBoost: 25,
    haggleTenseRate: 80,
    haggleGambleRate: 45,
    teaHaggleBoost: 20,
    caravanDiscountRate: 0.8
  };
  const COMBO_CFG = window.COMBO_CONFIG || {
    tiers: [
      { min: 4, label: "✦ 傳世奇蹟", multiplier: 2.2, haggleBoost: 15, critBoost: 20 },
      { min: 3, label: "✦ 逸品昇華", multiplier: 1.55, haggleBoost: 15, critBoost: 15 },
      { min: 2, label: "✦ 良作共鳴", multiplier: 1.2, haggleBoost: 10, critBoost: 10 },
      { min: 1, label: "", multiplier: 1.0, haggleBoost: 0, critBoost: 5 }
    ]
  };
  const WEATHERS = window.WEATHER_ANOMALIES || {
    calm: { id: "calm", icon: "🌧️", name: "平靜秋雨夜", particleMode: "rain", prepCost: 0 }
  };
  const ERA_WAVES = window.ERA_WAVES || {
    quiet: { id: "quiet", name: "平靜舊街夜", rumors: [], nightAtmosphere: "", noteId: null }
  };
  const DECODED_NOTES = window.DECODED_NOTES || [];
  const CONSUMABLES = window.WORKSHOP_CONSUMABLES || [];
  const RANDOM_EVENTS = window.RANDOM_EVENTS || [];
  const RICHTER_ACTIONS = window.RICHTER_ACTIONS || [];
  const RICHTER_ROUTINES = window.RICHTER_ROUTINES || [];
  const TOOLS = window.STORY_TOOLS || [];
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
  const weatherHudPill = document.getElementById("weatherHudPill");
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

  // Workbench Elements
  const workbenchOverlay = document.getElementById("workbenchOverlay");
  const workbenchPanel = document.getElementById("workbenchPanel");
  const wbItemThumbBtn = document.getElementById("wbItemThumbBtn");
  const wbItemThumbImg = document.getElementById("wbItemThumbImg");
  const wbRarityBadge = document.getElementById("wbRarityBadge");
  const wbGuestTag = document.getElementById("wbGuestTag");
  const wbItemName = document.getElementById("wbItemName");
  const wbItemLore = document.getElementById("wbItemLore");
  const wbStabilityBadge = document.getElementById("wbStabilityBadge");
  const wbProgressBadge = document.getElementById("wbProgressBadge");
  const wbMatCostBadge = document.getElementById("wbMatCostBadge");
  const wbSynergyStrip = document.getElementById("wbSynergyStrip");
  const wbBlueprintHint = document.getElementById("wbBlueprintHint");
  const wbSvgMount = document.getElementById("wbSvgMount");
  const wbAlertLine = document.getElementById("wbAlertLine");
  const wbConsumableRow = document.getElementById("wbConsumableRow");
  const wbToolRow = document.getElementById("wbToolRow");
  const wbRichterMana = document.getElementById("wbRichterMana");
  const wbManaDelta = document.getElementById("wbManaDelta");
  const wbRichterActions = document.getElementById("wbRichterActions");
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
  const neDecodedNotesRow = document.getElementById("neDecodedNotesRow");
  const neChroniclesMount = document.getElementById("neChroniclesMount");
  const rumorWhisperBar = document.getElementById("rumorWhisperBar");
  const rumorWhisperText = document.getElementById("rumorWhisperText");
  const weatherForecastBar = document.getElementById("weatherForecastBar");
  const wfBadge = document.getElementById("wfBadge");
  const wfTitle = document.getElementById("wfTitle");
  const wfRateTag = document.getElementById("wfRateTag");
  const wfDesc = document.getElementById("wfDesc");
  const btnBuyPrep = document.getElementById("btnBuyPrep");
  const richterRoutineBar = document.getElementById("richterRoutineBar");
  const routineBtnGroup = document.getElementById("routineBtnGroup");
  const rankPerkBadge = document.getElementById("rankPerkBadge");
  const skillMasteryStrip = document.getElementById("skillMasteryStrip");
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

  // Item Inspection Modal Elements
  const itemCardModal = document.getElementById("itemCardModal");
  const icCardFrame = document.getElementById("icCardFrame");
  const icRarityPill = document.getElementById("icRarityPill");
  const btnCloseItemCard = document.getElementById("btnCloseItemCard");
  const icArtImg = document.getElementById("icArtImg");
  const icTitle = document.getElementById("icTitle");
  const icMeta = document.getElementById("icMeta");
  const icEffectBox = document.getElementById("icEffectBox");
  const icLoreBox = document.getElementById("icLoreBox");

  // Decode & Closure Modal Elements
  const decodeModal = document.getElementById("decodeModal");
  const decodeTitle = document.getElementById("decodeTitle");
  const decodeSubtitle = document.getElementById("decodeSubtitle");
  const decodeChoices = document.getElementById("decodeChoices");
  const closureModal = document.getElementById("closureModal");
  const closureSummary = document.getElementById("closureSummary");
  const closureCarrySection = document.getElementById("closureCarrySection");
  const closureCarryLabel = document.getElementById("closureCarryLabel");
  const closureNoteChoices = document.getElementById("closureNoteChoices");
  const btnReopenShop = document.getElementById("btnReopenShop");
  const btnClosureTitle = document.getElementById("btnClosureTitle");

  // Nightly Random Alley Encounter Modal Elements
  const eventModal = document.getElementById("eventModal");
  const evBadge = document.getElementById("evBadge");
  const evTitle = document.getElementById("evTitle");
  const evStory = document.getElementById("evStory");
  const evChoices = document.getElementById("evChoices");

  // Dialogue Elements
  const dialogueWrap = document.getElementById("dialogueWrap");
  const speakerTag = document.getElementById("speakerTag");
  const btnChatGuest = document.getElementById("btnChatGuest");
  const dialogueText = document.getElementById("dialogueText");
  const nextIndicator = document.getElementById("nextIndicator");

  // Title Screen Elements
  const titleScreen = document.getElementById("titleScreen");
  const titleSaveSummary = document.getElementById("titleSaveSummary");
  const btnContinueSound = document.getElementById("btnContinueSound");
  const btnStartSound = document.getElementById("btnStartSound");
  const btnStartMute = document.getElementById("btnStartMute");
  const btnResetSave = document.getElementById("btnResetSave");

  // Log & Chronicles Elements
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
    nextWeatherId: "calm",
    preparedWeatherId: null,
    nextWaveId: "quiet",
    decodedNotes: [],
    guestChronicles: {},
    consumables: [],
    seenEventIds: [],
    legacyRuns: 1,
    selectedRoutine: "coffee",
    ledgerDiscountReady: false,
    skillUses: { earth: 0, gaze: 0, bargain: 0 }
  };

  // Runtime Session State
  let started = false;
  let phase = "idle"; // 'nightIntro' | 'event' | 'intro' | 'workbench' | 'reaction' | 'chat' | 'vignette' | 'decode' | 'closure' | 'nightEnd'
  let currentNightCfg = null;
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
  let pendingDecodeOpen = false;
  let pendingClosure = false;
  let closureSelectedNoteId = null;
  let nightEventPending = false;
  let nightEventBuff = null; // { label, critMod, costMod, haggleMod, budgetMod, appraisalMod, orderFlatBonus }
  let nightShopOfferIds = [];
  let nightConsumableOffers = []; // [{ id, bought }]
  let shopRerollUsed = false;

  let isTyping = false;
  let fullText = "";
  let charPos = 0;
  let typeTimer = null;
  let bannerTimer = null;
  let epicTimer = null;
  let toastTimer = null;
  let soundEnabled = false;
  let historyLog = [];

  // Richter Protagonist Night State
  let richterMana = 3;
  let richterMaxMana = 3;
  let nightBonusMaxMana = 0;
  let manaDeltaTimer = null;
  let activeNightRoutine = null;
  let coffeeOrdersLeft = 0;
  let freeFirstActionUsed = false;
  let firstEarthDiscountUsed = false;
  let clampFreeFixesLeft = 0;
  let nightDiscountRate = PROB.caravanDiscountRate;

  // Active Weather, Era Wave & Workbench State
  let activeWeather = WEATHERS.calm;
  let activeWave = ERA_WAVES.quiet;
  let tonightPrepared = false;
  let activeCustomer = null;
  let activeFaults = [];
  let selectedTool = TOOLS[0] || null;
  let faultStates = []; // { hitsLeft, done, perfect, crit, lightningFixed, resonanceDecoded }
  let itemStability = 3;
  let maxStability = 3;
  let hadAnyError = false;
  let materialSpent = 0;
  let currentPrice = 60;
  let activeSuggestPrice = 60;
  let activeMaxBudget = 80;
  let activeMinPrice = 30;
  let activeMaxPrice = 160;
  let activePriceStep = 10;
  let appraisalJumpSilver = 0;
  let freeNextAction = false;
  let manaUses = 0;
  let salvageBonus = 0;
  let zeroLossPerfectCount = 0;
  let critBonus = 0;
  let critCount = 0;
  let hiddenAppraisal = false;
  let activeRarity = "common";
  let nightDiscountId = null;
  let orderCombo = 0;
  let wonderBonus = 0;
  let wonderTriggeredCount = 0;
  let tempCritChainBonus = 0;
  let tempHaggleChainBonus = 0;
  let damperCritBoost = 0;
  let fogObscured = false;

  // Per-Order Richter Action & Consumable State
  let earthShieldCharges = 0;
  let earthAutoCritNext = false;
  let earthMasteryBonusPct = 0;
  let earthCostDiscount = false;
  let earthStormBoost = 0;
  let earthSilverBonus = 0;
  let earthClampCritBoost = 0;
  let gazeCritCharges = 0;
  let gazeCritPower = 0;
  let gazeMasteryCritFee = false;
  let revealedFogIndices = [];
  let bargainUsed = false;
  let bargainLevelUsed = 0;
  let manaRefluxAwarded = false;
  let stardustActive = false;
  let anchorActive = false;
  let brandyActive = false;
  let pineResinActive = false;
  let mintChargesLeft = 0;
  let sealWaxActive = false;
  let waxLampShieldUsed = false;
  let tuningBonus = 0;
  let streetCraftBonus = 0;
  let streetCraftTriggered = false;
  let earthResManaRefunded = false;
  let consumableBonusSilver = 0;

  // ==========================================================================
  // Gold / Silver / Copper Tri-Currency (1 金 = 100 銀 = 10,000 銅) Helpers
  // ==========================================================================
  const SILVER_UNIT = CONFIG.copperPerSilver || 100;
  const GOLD_UNIT = CONFIG.copperPerGold || 10000;

  function formatMoney(copperAmount, opts) {
    const val = Math.round(Number(copperAmount) || 0);
    const neg = val < 0;
    const abs = Math.abs(val);
    const full = Boolean(opts && opts.full);
    const compact = Boolean(opts && opts.compact);
    const exact = Boolean(opts && opts.exact);
    const sep = compact ? "" : " ";
    const gUnit = full ? "金幣" : "金";
    const sUnit = full ? "銀幣" : "銀";
    const cUnit = full ? "銅幣" : "銅";
    const sign = neg ? "-" : "";

    if (abs === 0) return `${sign}0${sep}${cUnit}`;
    if (abs < SILVER_UNIT) return `${sign}${abs}${sep}${cUnit}`;
    if (abs < GOLD_UNIT) {
      const s = Math.floor(abs / SILVER_UNIT);
      const c = abs % SILVER_UNIT;
      if (c === 0) return `${sign}${s}${sep}${sUnit}`;
      return compact ? `${sign}${s}銀${c}銅` : `${sign}${s} 銀 ${c} 銅`;
    }
    const g = Math.floor(abs / GOLD_UNIT);
    const rem = abs % GOLD_UNIT;
    const s = Math.floor(rem / SILVER_UNIT);
    const c = rem % SILVER_UNIT;
    if (exact && c > 0) {
      return compact
        ? `${sign}${g}金${s}銀${c}銅`
        : `${sign}${g} 金 ${s} 銀 ${c} 銅`;
    }
    if (s === 0) return `${sign}${g}${sep}${gUnit}`;
    return compact ? `${sign}${g}金${s}銀` : `${sign}${g} 金 ${s} 銀`;
  }

  function formatMoneyShort(copperAmount) {
    return formatMoney(copperAmount, { compact: true });
  }

  function formatSignedMoney(copperAmount, compact) {
    const val = Math.round(Number(copperAmount) || 0);
    const prefix = val > 0 ? "+" : "";
    return `${prefix}${formatMoney(val, { compact: Boolean(compact) })}`;
  }

  function applyMoneyTierClass(el, copperAmount) {
    if (!el) return;
    const abs = Math.abs(Number(copperAmount) || 0);
    el.classList.toggle("is-gold", abs >= GOLD_UNIT);
    el.classList.toggle("is-silver", abs >= SILVER_UNIT && abs < GOLD_UNIT);
    el.classList.toggle("is-copper", abs < SILVER_UNIT);
    if (abs >= GOLD_UNIT && abs % SILVER_UNIT !== 0) {
      el.title = `精確帳面：${formatMoney(copperAmount, { exact: true })}`;
    } else if (el.title && el.title.startsWith("精確帳面：")) {
      el.title = "";
    }
  }

  function getRarityEco(rarity) {
    return RARITY_ECO[rarity] || RARITY_ECO.common;
  }

  function getPriceStep(effSuggest) {
    if (effSuggest < 300) return 10;       // ±10 銅
    if (effSuggest < 3500) return 100;     // ±1 銀
    if (effSuggest < 50000) return 1000;   // ±10 銀
    if (effSuggest < 420000) return 10000; // ±1 金
    return 20000;                          // ±2 金
  }

  function snapToStep(value, step) {
    const st = Math.max(5, step || 10);
    return Math.max(st, Math.round(value / st) * st);
  }

  function calcPctValue(pct, minCopper) {
    const base = activeSuggestPrice || (activeCustomer ? activeCustomer.suggestPrice : 60);
    return Math.max(minCopper || 5, Math.round((base * pct) / 100));
  }

  function getPrepScale(targetNightNum) {
    const map = NIGHT_SCALE.prepByNextNight || { 1: 4, 2: 16, 3: 250, 4: 2500, 5: 8000 };
    if (targetNightNum >= 5) return map[5] || 8000;
    return map[targetNightNum] || 16;
  }

  function getEventScale(currentNightNum) {
    const map = NIGHT_SCALE.eventByNight || { 1: 1, 2: 8, 3: 120, 4: 1600, 5: 4000 };
    if (currentNightNum >= 5) return map[5] || 4000;
    return map[currentNightNum] || 8;
  }

  function roundCleanPrice(val, nightNum) {
    const unit = nightNum >= 4 ? 500 : nightNum === 3 ? 50 : 5;
    return Math.max(unit, Math.round(val / unit) * unit);
  }

  function getWeatherPrepCost(weather, targetNightNum) {
    if (!weather || !weather.prepCost) return 0;
    const n = targetNightNum || nextNightToPlay;
    return roundCleanPrice(weather.prepCost * getPrepScale(n), n);
  }

  function getShopRerollCost(targetNightNum) {
    const n = targetNightNum || nextNightToPlay;
    const base = CONFIG.shopRerollBaseCost || 3;
    const full = roundCleanPrice(base * getPrepScale(n), n);
    if (hasEquipped("brass_abacus")) {
      return roundCleanPrice(full * 0.5, n);
    }
    return full;
  }

  function getConsumableCost(item, targetNightNum) {
    if (!item) return 65;
    const n = targetNightNum || nextNightToPlay;
    const base = item.baseCost || 4;
    return roundCleanPrice(base * getPrepScale(n), n);
  }

  // ==========================================================================
  // Upgrade, Loadout, Synergy, Weather & Combo Helpers
  // ==========================================================================
  function hasOwned(id) {
    return gameState.ownedUpgrades.includes(id);
  }

  function hasEquipped(id) {
    return gameState.equippedUpgrades.includes(id);
  }

  function getActiveSynergies() {
    return SYNERGIES.filter((s) => s.requires.every((req) => hasEquipped(req)));
  }

  function hasSynergy(synId) {
    return getActiveSynergies().some((s) => s.id === synId);
  }

  function getUpgradeById(id) {
    return UPGRADES.find((u) => u.id === id);
  }

  function getConsumableById(id) {
    return CONSUMABLES.find((c) => c.id === id);
  }

  function addConsumable(id, allowOverflowCash) {
    if (!Array.isArray(gameState.consumables)) gameState.consumables = [];
    const maxC = CONFIG.maxConsumables || 3;
    const item = getConsumableById(id);
    if (!item) return false;
    if (gameState.consumables.length >= maxC) {
      if (allowOverflowCash) {
        const cashVal = Math.max(20, Math.round(getConsumableCost(item, Math.max(2, gameState.night)) * 0.5));
        gameState.vault += cashVal;
        return { overflowCash: cashVal };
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
    const nextWeather = getWeatherById(gameState.nextWeatherId || pickWeatherForNight(nextNightToPlay));

    const shuffle = (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    // Prefer fresh stock when rerolling if enough unowned remain
    const freshPool =
      excludeIds && unowned.length > maxOffers
        ? unowned.filter((u) => !excludeIds.includes(u.id))
        : [...unowned];
    const pool = freshPool.length ? [...freshPool] : [...unowned];

    const chosen = [];

    // Early-game smart stock: after Night 1 guarantee at least 1 affordable N/R item so shop stays lively!
    if (nextNightToPlay <= 2) {
      const starterFriendly = pool.filter((u) => u.rarity === "n" || u.rarity === "r");
      if (starterFriendly.length > 0) {
        const sh = shuffle(starterFriendly);
        chosen.push(sh[0].id);
        if (sh.length > 1 && Math.random() < 0.65) {
          chosen.push(sh[1].id);
        }
      }
    }

    // Bias 1 slot toward tomorrow's weather counter OR a Chemical Synergy partner for owned equipment!
    if (chosen.length < maxOffers) {
      const preferred = pool.filter((u) => {
        if (chosen.includes(u.id)) return false;
        const countersWeather = nextWeather && nextWeather.counterEquip === u.id;
        const pairsSynergy = SYNERGIES.some(
          (syn) => syn.requires.includes(u.id) && syn.requires.some((r) => r !== u.id && hasOwned(r))
        );
        return countersWeather || pairsSynergy;
      });
      if (preferred.length > 0) {
        const pick = preferred[Math.floor(Math.random() * preferred.length)];
        chosen.push(pick.id);
      }
    }

    const rest = unowned.filter((u) => !chosen.includes(u.id));
    const freshRest = excludeIds ? rest.filter((u) => !excludeIds.includes(u.id)) : rest;
    const oldRest = excludeIds ? rest.filter((u) => excludeIds.includes(u.id)) : [];
    const ordered = [...shuffle(freshRest), ...shuffle(oldRest)];
    for (const u of ordered) {
      if (chosen.length >= maxOffers) break;
      chosen.push(u.id);
    }
    nightShopOfferIds = chosen;

    // Pick 1 clearance discount among tonight's stocked offers!
    nightDiscountId =
      nightShopOfferIds.length > 0
        ? nightShopOfferIds[Math.floor(Math.random() * nightShopOfferIds.length)]
        : null;

    // Roll 2 distinct consumables from the expanded 8-item supply pool
    const shuffledCons = shuffle(CONSUMABLES);
    nightConsumableOffers = shuffledCons.slice(0, 2).map((c) => ({ id: c.id, bought: false }));
  }

  function hasNote(id) {
    return Array.isArray(gameState.decodedNotes) && gameState.decodedNotes.includes(id);
  }

  function getNoteById(id) {
    return DECODED_NOTES.find((n) => n.id === id);
  }

  function getGuestChronicle(guestKey) {
    return guestKey ? GUEST_CHRONICLES[guestKey] || null : null;
  }

  function getGuestProgress(guestKey) {
    if (!guestKey || !gameState.guestChronicles) return 0;
    return Number(gameState.guestChronicles[guestKey] || 0);
  }

  function isGuestEpicComplete(guestKey) {
    const chr = getGuestChronicle(guestKey);
    return Boolean(chr && getGuestProgress(guestKey) >= chr.acts.length);
  }

  function getTotalChronicleProgress() {
    const list = Object.values(GUEST_CHRONICLES);
    let unlocked = 0;
    let total = 0;
    list.forEach((chr) => {
      total += chr.acts.length;
      unlocked += Math.min(chr.acts.length, getGuestProgress(chr.guestKey));
    });
    return { unlocked, total };
  }

  function updateChatButtonVisibility() {
    if (!btnChatGuest) return;
    if (
      !activeCustomer ||
      chattedThisVisit ||
      !(phase === "intro" || (phase === "reaction" && lastOrderSucceeded && (gameState.lanterns || 0) > 0))
    ) {
      btnChatGuest.classList.add("hidden");
      return;
    }
    const chr = getGuestChronicle(activeCustomer.guestKey);
    if (!chr || getGuestProgress(activeCustomer.guestKey) >= chr.acts.length) {
      btnChatGuest.classList.add("hidden");
      return;
    }
    btnChatGuest.textContent = hasEquipped("tea") ? "🍵 沏茶攀談" : "💬 順口攀談";
    btnChatGuest.classList.remove("hidden");
  }

  function pickWaveForNight(nightNum, prevWaveId) {
    if (nightNum <= 1) return "quiet";
    if (nightNum === 2) return "mass_cut";
    if (nightNum === 3) return "resonance_tech";
    if (nightNum === 4) return "exam_scrutiny";
    const pool = ["mass_cut", "resonance_tech", "exam_scrutiny", "relic_revival"].filter(
      (id) => id !== prevWaveId
    );
    return pool[Math.floor(Math.random() * pool.length)] || "mass_cut";
  }

  function getWaveById(id) {
    return ERA_WAVES[id] || ERA_WAVES.quiet;
  }

  function renderLanternOrbs(container, count) {
    if (!container) return;
    const max = CONFIG.maxLanterns || 3;
    const lit = Math.max(0, Math.min(max, count));
    container.innerHTML = "";
    for (let i = 0; i < max; i++) {
      const orb = document.createElement("span");
      orb.className = "lantern-orb" + (i < lit ? " lit" : "");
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
        text: `${reason}（夜燈 ${after} / ${max}）`
      });
    }
    return after;
  }

  function pickWeatherForNight(nightNum) {
    if (nightNum <= 1) return "calm";
    if (nightNum === 2) return "thunderstorm";
    if (nightNum === 3) return "blizzard";
    const pool = nightNum === 4 ? ["manafog", "taxrain", "thunderstorm"] : ["thunderstorm", "blizzard", "manafog", "taxrain"];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function getWeatherById(id) {
    return WEATHERS[id] || WEATHERS.calm;
  }

  function getWeatherStatus(weather, isPrepPurchased) {
    if (!weather || weather.id === "calm") {
      return { isCalm: true, mitigated: true, hasPrep: false, hasEquip: false, wonderChance: 0 };
    }
    const hasPrep = Boolean(isPrepPurchased);
    const hasEquip = Boolean(weather.counterEquip && hasEquipped(weather.counterEquip));
    const mitigated = hasPrep || hasEquip;
    const wonderChance =
      hasPrep && hasEquip
        ? weather.bothChance || 50
        : hasEquip
          ? weather.equipChance || 40
          : hasPrep
            ? weather.prepChance || 28
            : 0;
    return { isCalm: false, mitigated, hasPrep, hasEquip, wonderChance };
  }

  function getComboTier(count) {
    for (const tier of COMBO_CFG.tiers) {
      if (count >= tier.min) return tier;
    }
    return null;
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

  function getRankInfo(count) {
    return getRankData(count).label;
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
    const tiers = (act && Array.isArray(act.tiers) && act.tiers.length)
      ? act.tiers
      : [{ level: 1, minUses: 0, title: "初階", short: act ? act.short : "", desc: act ? act.desc : "" }];
    let curIdx = 0;
    for (let i = 0; i < tiers.length; i++) {
      if (uses >= tiers[i].minUses) curIdx = i;
    }
    const tier = tiers[curIdx];
    const nextTier = curIdx + 1 < tiers.length ? tiers[curIdx + 1] : null;
    return {
      uses,
      level: tier.level,
      tier,
      nextTier,
      isMax: !nextTier
    };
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

  function getEffectiveWonderChance(ws) {
    if (!ws || !ws.mitigated) return 0;
    const bonus = activeWeather.id === "thunderstorm" ? earthStormBoost : 0;
    return Math.min(75, ws.wonderChance + bonus);
  }

  function getCraftCritChance(toolIdOverride) {
    if (earthAutoCritNext) return 100;
    const rank = getRankData(gameState.repairedCount);
    const activeToolId = toolIdOverride || (selectedTool ? selectedTool.id : null);
    let pct = PROB.baseCritChance;
    if (hasEquipped("engraver")) pct += PROB.engraverCritBoost;
    if (hasSynergy("zero_loss")) pct += PROB.zeroLossCritBoost;
    if (hasEquipped("oilstone") && (activeToolId === "resin" || activeToolId === "brass")) {
      pct += 12;
    }
    if (coffeeOrdersLeft > 0) pct += 10;
    if (rank.level >= 5) pct += 6;
    if (nightEventBuff && nightEventBuff.critMod) pct += nightEventBuff.critMod;
    if (stardustActive) pct += 35;
    if (mintChargesLeft > 0) pct += 18;
    const activeGazeBoost = gazeCritCharges > 0 ? gazeCritPower : 0;
    pct += tempCritChainBonus + activeGazeBoost + damperCritBoost + earthClampCritBoost;
    const tier = getComboTier(orderCombo);
    if (tier) pct += tier.critBoost;
    const cap = gazeMasteryCritFee ? 95 : stardustActive ? 92 : 88;
    return Math.min(cap, pct);
  }

  function getAppraisalChance() {
    const ws = getWeatherStatus(activeWeather, tonightPrepared);
    if (activeWeather.id === "manafog" && !ws.mitigated) return 0;
    let pct = PROB.baseAppraisalChance;
    if (hasEquipped("monocle")) pct += PROB.monocleAppraisalBoost;
    if (activeWave.id === "relic_revival") pct += 20;
    if (hasNote("ancient_vein")) pct += 15;
    if (nightEventBuff && nightEventBuff.appraisalMod) pct += nightEventBuff.appraisalMod;
    return Math.min(85, pct);
  }

  function promoteRarity(rarity) {
    if (rarity === "common") return "rare";
    if (rarity === "rare") return "epic";
    if (rarity === "epic") return "legendary";
    return "legendary";
  }

  function getUpgradeEffectiveCost(upg) {
    if (!hasOwned(upg.id) && nightDiscountId === upg.id) {
      const unit = upg.cost >= GOLD_UNIT ? 100 : 10;
      return Math.max(unit, Math.round((upg.cost * nightDiscountRate) / unit) * unit);
    }
    return upg.cost;
  }

  function pickDistinctGuestOrders(poolIds, count, reserveGuestKeys) {
    const a = [...poolIds];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    const usedGuests = new Set(reserveGuestKeys || []);
    const picked = [];
    for (const id of a) {
      if (picked.length >= count) break;
      const c = CUSTOMERS[id];
      if (!c) continue;
      if (!usedGuests.has(c.guestKey)) {
        usedGuests.add(c.guestKey);
        picked.push(id);
      }
    }
    for (const id of a) {
      if (picked.length >= count) break;
      if (!picked.includes(id) && CUSTOMERS[id]) picked.push(id);
    }
    return picked;
  }

  function buildNightOrders(nightCfg, nightNum) {
    if (Array.isArray(nightCfg.orders) && nightCfg.orders.length > 0) {
      return [...nightCfg.orders];
    }
    const pool = Array.isArray(nightCfg.orderPool) ? nightCfg.orderPool : [];
    if (nightCfg.finaleOrder && CUSTOMERS[nightCfg.finaleOrder]) {
      const finaleGuest = CUSTOMERS[nightCfg.finaleOrder].guestKey;
      const firstTwo = pickDistinctGuestOrders(pool, 2, [finaleGuest]);
      return [...firstTwo, nightCfg.finaleOrder];
    }
    // Night 1 balanced spread: 1 low copper (<=70), 1 mid (80-100), 1 upper (>=100) with distinct guests
    if (nightNum === 1 && pool.length >= 6) {
      const lows = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice <= 70);
      const mids = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice >= 80 && CUSTOMERS[id].suggestPrice <= 100);
      const highs = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice >= 100);
      const usedGuests = new Set();
      const chosen = [];
      for (const bucket of [lows, mids, highs]) {
        const candidates = bucket.filter((id) => !chosen.includes(id) && !usedGuests.has(CUSTOMERS[id].guestKey));
        const pick = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
        if (pick) {
          chosen.push(pick);
          usedGuests.add(CUSTOMERS[pick].guestKey);
        }
      }
      if (chosen.length === 3) return chosen;
    }
    return pickDistinctGuestOrders(pool, 3);
  }

  function getNightConfig(nightNum) {
    if (NIGHT_CONFIGS[nightNum]) {
      const base = NIGHT_CONFIGS[nightNum];
      return { ...base, orders: buildNightOrders(base, nightNum) };
    }
    const orders = pickDistinctGuestOrders(ENDLESS_POOL, 3);
    const sumSuggest = orders.reduce((acc, id) => acc + ((CUSTOMERS[id] && CUSTOMERS[id].suggestPrice) || 14000), 0);
    const mult = 1.15 + Math.min(0.6, (nightNum - 5) * 0.08);
    const quota = Math.max(60000, Math.round((sumSuggest * mult) / 500) * 500);
    const qText = formatMoney(quota, { full: true });
    return {
      title: `第 ${nightNum} 夜｜傳奇無盡營業`,
      subtitle: `高星／傳說訂單輪替，今夜挑戰目標 ${qText}！`,
      quota,
      openingLine: `奧伊薩斯特的寒夜依舊漫長。今晚的高難度委託已排滿門外——整理好案頭器具與古法傳承，衝刺 ${qText}！`,
      orders
    };
  }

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
      if (!Array.isArray(parsed.decodedNotes)) parsed.decodedNotes = [];
      if (!Array.isArray(parsed.consumables)) parsed.consumables = [];
      if (!Array.isArray(parsed.seenEventIds)) parsed.seenEventIds = [];
      if (!parsed.guestChronicles || typeof parsed.guestChronicles !== "object") {
        parsed.guestChronicles = {};
      }
      if (typeof parsed.lanterns !== "number") parsed.lanterns = CONFIG.maxLanterns || 3;
      if (typeof parsed.legacyRuns !== "number") parsed.legacyRuns = 1;
      if (!parsed.nextWeatherId) parsed.nextWeatherId = pickWeatherForNight(parsed.night || 1);
      if (!parsed.nextWaveId) parsed.nextWaveId = pickWaveForNight(parsed.night || 1);
      if (parsed.preparedWeatherId === undefined) parsed.preparedWeatherId = null;
      if (!parsed.selectedRoutine) parsed.selectedRoutine = "coffee";
      if (typeof parsed.ledgerDiscountReady !== "boolean") parsed.ledgerDiscountReady = false;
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
      (saved.night > 1 ||
        saved.repairedCount > 0 ||
        saved.ownedUpgrades.length > 0 ||
        (saved.decodedNotes && saved.decodedNotes.length > 0));
    if (hasProgress) {
      const noteCnt = saved.decodedNotes ? saved.decodedNotes.length : 0;
      const lanterns = typeof saved.lanterns === "number" ? saved.lanterns : 3;
      const chrSum = Object.values(saved.guestChronicles || {}).reduce((a, b) => a + Number(b || 0), 0);
      const chrNote = chrSum > 0 ? ` ｜ 客史 ${chrSum} 幕` : "";
      titleSaveSummary.textContent = `存檔進度：第 ${saved.night} 夜 ｜ 夜燈 ${lanterns}/3 ｜ 金庫 ${formatMoney(saved.vault)} ｜ 已修 ${saved.repairedCount} 件 ｜ 秘傳 ${noteCnt} 條${chrNote}`;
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
  // Web Audio API Sound Engine
  // ==========================================================================
  const SoundEngine = {
    ctx: null,
    masterGain: null,
    rainGain: null,
    bgmTimer: null,
    noteStep: 0,

    init() {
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

    setEnabled(enabled) {
      soundEnabled = enabled;
      if (enabled && !this.ctx) this.init();
      if (this.ctx && this.ctx.state === "suspended" && enabled) this.ctx.resume();
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.linearRampToValueAtTime(enabled ? 0.85 : 0, now + 0.15);
      }
      btnSound.textContent = enabled ? "音效：開" : "音效：關";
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
        if (!this.ctx || !soundEnabled || this.ctx.state !== "running") return;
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
        // Procedural crackle + deep thunder roll + heroic chime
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
        // Low resonant earth manipulation rumble + warm crystal hum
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
  // Multi-Weather Particles & Procedural Lightning Bolt Canvas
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
    const quota = currentNightCfg ? currentNightCfg.quota : 220;
    nightLabel.textContent = `第 ${gameState.night} 夜 ‧ 客人 ${cur} / ${total}`;
    quotaLabel.textContent = `${formatMoneyShort(nightNet)} / ${formatMoneyShort(quota)}`;
    const pct = Math.max(0, Math.min(100, Math.round((nightNet / quota) * 100)));
    quotaFill.style.width = `${pct}%`;
    quotaFill.classList.toggle("met", nightNet >= quota);
    const rank = getRankData(gameState.repairedCount);
    vaultLabel.textContent = formatMoney(gameState.vault);
    applyMoneyTierClass(vaultLabel, gameState.vault);
    const curLanterns = typeof gameState.lanterns === "number" ? gameState.lanterns : 3;
    renderLanternOrbs(lanternDots, curLanterns);
    if (lanternHudPill) {
      lanternHudPill.classList.toggle("danger", curLanterns <= 1);
      lanternHudPill.title =
        curLanterns <= 1
          ? "⚠️ 門前夜燈僅剩最後 1 盞！再失手修壞或未達標將暫歇重整！"
          : `門前夜燈（${curLanterns} / ${CONFIG.maxLanterns || 3}）：工坊在街頭的存續招牌`;
    }
    rankLabel.textContent = rank.label;
    rankLabel.title = `${rank.label}：${rank.perkDesc}`;
    manaHudPill.textContent = formatManaPips(richterMana, richterMaxMana);

    const ws = getWeatherStatus(activeWeather, tonightPrepared);
    if (ws.isCalm) {
      weatherHudPill.textContent = `${activeWeather.icon} ${activeWeather.name}`;
      weatherHudPill.className = "weather-hud-pill";
    } else if (ws.mitigated) {
      weatherHudPill.textContent = `${activeWeather.icon} ${activeWeather.name}・逆轉 ${getEffectiveWonderChance(ws)}%`;
      weatherHudPill.className = "weather-hud-pill ready";
    } else {
      weatherHudPill.textContent = `${activeWeather.icon} ${activeWeather.name}・未備料`;
      weatherHudPill.className = "weather-hud-pill hazard";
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

  function showEpicBanner(sub, title, theme) {
    if (epicTimer) clearTimeout(epicTimer);
    epicBannerSub.textContent = sub || "CRAFT RESONANCE // 魔導奇觀";
    epicBannerText.textContent = title || "";
    epicBanner.className = "epic-banner" + (theme ? ` ${theme}` : "");
    epicTimer = setTimeout(() => {
      epicBanner.classList.add("hidden");
    }, 1900);
  }

  function triggerShake() {
    stage.classList.remove("shake");
    void stage.offsetWidth;
    stage.classList.add("shake");
  }

  function flashRune(variant) {
    runeOverlay.classList.remove("flash", "lightning", "icefire");
    void runeOverlay.offsetWidth;
    runeOverlay.classList.add(variant || "flash");
  }

  function flashEarthMagic() {
    if (!earthMagicFlash) return;
    earthMagicFlash.classList.remove("flash");
    void earthMagicFlash.offsetWidth;
    earthMagicFlash.classList.add("flash");
  }

  function applyPortraits(leftMode, rightMode) {
    const setSlot = (slot, img, val) => {
      if (!val || val === "none") {
        slot.classList.add("hidden");
        slot.classList.remove("dimmed");
        return;
      }
      const isDim = val.endsWith("_dim");
      const key = isDim ? val.slice(0, -4) : val;
      if (ASSETS[key]) img.src = ASSETS[key];
      slot.classList.remove("hidden");
      slot.classList.toggle("dimmed", isDim);
    };
    setSlot(leftPortraitSlot, leftPortraitImg, leftMode);
    setSlot(rightPortraitSlot, rightPortraitImg, rightMode);
  }

  function showBanner(sub, title) {
    if (bannerTimer) clearTimeout(bannerTimer);
    sectionBannerSub.textContent = sub;
    sectionBannerText.textContent = title;
    sectionBanner.classList.remove("hidden");
    bannerTimer = setTimeout(() => {
      sectionBanner.classList.add("hidden");
    }, 1600);
  }

  function showDialogueLine(speaker, text) {
    speakerTag.textContent = speaker;
    speakerTag.classList.toggle("narrator", speaker === "旁白");
    speakerTag.classList.toggle("guest", speaker !== "旁白" && speaker !== "利希塔");
    historyLog.push({ type: "line", speaker, text });

    if (typeTimer) clearInterval(typeTimer);
    fullText = text;
    charPos = 0;
    isTyping = true;
    dialogueText.textContent = "";
    nextIndicator.classList.remove("visible");

    typeTimer = setInterval(() => {
      charPos++;
      dialogueText.textContent = fullText.slice(0, charPos);
      if (charPos >= fullText.length) {
        clearInterval(typeTimer);
        typeTimer = null;
        isTyping = false;
        nextIndicator.classList.add("visible");
      }
    }, 19);
  }

  function finishTypingNow() {
    if (!isTyping) return;
    clearInterval(typeTimer);
    typeTimer = null;
    dialogueText.textContent = fullText;
    isTyping = false;
    nextIndicator.classList.add("visible");
  }

  // ==========================================================================
  // Tactile Workbench with Hazards & Chemical Synergies
  // ==========================================================================
  function getToolById(id) {
    return TOOLS.find((t) => t.id === id) || TOOLS[0];
  }

  function getToolCost(tool) {
    if (hasSynergy("mass_profit")) return 0;
    if (pineResinActive) return 0;
    if (freeNextAction) return 0;
    if (clampFreeFixesLeft > 0) return 0;
    const eco = getRarityEco(activeCustomer ? activeCustomer.rarity : "common");
    let units = Math.max(0, tool.cost - (hasEquipped("wholesale") ? 1 : 0));
    const ws = getWeatherStatus(activeWeather, tonightPrepared);
    if (activeWeather.id === "blizzard" && !ws.mitigated && tool.id === "resin") {
      units += 1; // 極寒低溫使樹脂硬化，未準備時耗材 +1 階
    }
    if (earthCostDiscount) {
      units = Math.max(0, units - 1);
    }
    if (nightEventBuff && nightEventBuff.costMod) {
      units = Math.max(0, units + nightEventBuff.costMod);
    }
    return units * (eco.matMult || 1);
  }

  function setWorkbenchAlert(text, mode) {
    wbAlertLine.textContent = text || "";
    wbAlertLine.className = "wb-alert-line" + (mode ? ` ${mode}` : "");
  }

  function bumpCombo(sourceLabel, silentBanner) {
    orderCombo += 1;
    const tier = getComboTier(orderCombo);
    const rank = getRankData(gameState.repairedCount);

    // Lv.3 Passive: 逸品昇華／傳世奇蹟觸發被動魔力共鳴回流 +2 ◆（嚴守上限，超出流失並明確提示！）
    let refluxNote = "";
    if (orderCombo >= 3 && !manaRefluxAwarded && rank.level >= 3) {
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
          : "｜⚡逸品回流（已滿魔流失）";
    }

    if (!silentBanner && orderCombo >= 2 && tier) {
      if (orderCombo >= 4) {
        Particles.triggerLightning();
        flashRune("lightning");
        SoundEngine.playSfx("thunder");
        triggerShake();
        showEpicBanner(
          `AÜSSERST MIRACLE // ${sourceLabel}`,
          `${tier.label}・天時與匠心共鳴的傳世傑作（整單成色身價 ×${tier.multiplier}！）${refluxNote}`,
          "storm"
        );
      } else if (orderCombo === 3) {
        flashRune("icefire");
        SoundEngine.playSfx("thunder");
        showEpicBanner(
          `MASTERWORK // ${sourceLabel}`,
          `${tier.label}・魔導迴路自鳴昇華（整單成色身價 ×${tier.multiplier}！）${refluxNote}`,
          "storm"
        );
      } else if (orderCombo === 2) {
        flashRune();
        showEpicBanner(
          `CRAFT RESONANCE // ${sourceLabel}`,
          `${tier.label}・脈絡咬合共鳴（整單成色身價 ×${tier.multiplier}）`,
          ""
        );
      }
    }
  }

  function evaluateMoodAndProfit(overrideComboCount) {
    const doneCount = faultStates.filter((f) => f.done).length;
    const total = faultStates.length;
    const perfectCount = faultStates.filter((f) => f.done && f.perfect).length;
    const allPerfect = doneCount === total && perfectCount === total && !hadAnyError;

    const ws = getWeatherStatus(activeWeather, tonightPrepared);
    let weatherHaggleMod = 0;
    if (!ws.mitigated) {
      if (activeWeather.id === "thunderstorm") weatherHaggleMod = -15;
      else if (activeWeather.id === "taxrain") weatherHaggleMod = -25;
    }

    const comboVal = typeof overrideComboCount === "number" ? overrideComboCount : orderCombo;
    const comboTier = getComboTier(comboVal);
    const comboHaggleBoost = comboTier ? comboTier.haggleBoost : 0;

    // Percentage-scaled budget modifiers so every tier responds proportionally!
    const isOldFriend = Boolean(activeCustomer && isGuestEpicComplete(activeCustomer.guestKey));
    let budgetPctMod = 0;
    if (hasEquipped("wax_lamp")) budgetPctMod += 6;
    if (hasEquipped("tea")) budgetPctMod += 18;
    if (hasSynergy("zero_loss")) budgetPctMod += Math.min(18, zeroLossPerfectCount * 6);
    if (isOldFriend) budgetPctMod += 10;
    if (nightEventBuff && nightEventBuff.budgetPct) budgetPctMod += nightEventBuff.budgetPct;
    if (brandyActive) budgetPctMod += 25;
    if (sealWaxActive) budgetPctMod += 15;
    if (bargainLevelUsed > 0) {
      budgetPctMod += bargainLevelUsed >= 3 ? 28 : bargainLevelUsed === 2 ? 18 : 10;
    }
    if (activeWeather.id === "taxrain" && !ws.mitigated) budgetPctMod -= 18;
    if (activeWave.id === "mass_cut") budgetPctMod -= 12;

    let qualityPenaltyPct = 0;
    if (doneCount === total) {
      if (allPerfect) {
        budgetPctMod += 8;
      } else {
        const rawPen = activeWave.id === "exam_scrutiny" ? 35 : 22;
        qualityPenaltyPct = hasEquipped("amber_varnish") ? Math.round(rawPen / 2) : rawPen;
        budgetPctMod -= qualityPenaltyPct;
      }
    }

    const effMax = Math.max(
      activeMinPrice,
      Math.round(activeMaxBudget * Math.max(0.45, 1 + budgetPctMod / 100))
    );

    let mood = "happy";
    let emoji = "😊";
    let msg = !allPerfect && doneCount === total ? `尚可接受（瑕疵折價 -${qualityPenaltyPct}%）` : "這價錢很公道！";
    let dealChance = 100;
    const happyCutoff = hasEquipped("tea")
      ? effMax
      : Math.max(activeMinPrice, effMax - Math.max(1, Math.round(activePriceStep * 0.5)));
    const over = currentPrice - happyCutoff;
    const tenseBand = Math.max(activePriceStep, Math.round(effMax * 0.12));
    const gambleBand = Math.max(activePriceStep * 2, Math.round(effMax * 0.24));

    const bargainBoost =
      bargainLevelUsed >= 3 ? 38 : bargainLevelUsed === 2 ? 30 : bargainLevelUsed === 1 ? 22 : 0;
    const mirrorHaggleBoost = hasNote("mirror_polish") ? 10 : 0;
    const eventHaggleBoost = nightEventBuff && nightEventBuff.haggleMod ? nightEventBuff.haggleMod : 0;
    const brandyHaggleBoost = brandyActive ? 25 : 0;
    const sealWaxHaggleBoost = sealWaxActive ? 15 : 0;
    const brokerHaggleBoost = hasSynergy("frugal_broker") ? 15 : 0;
    const haggleBoostTotal =
      (hasEquipped("tea") ? PROB.teaHaggleBoost : 0) +
      tempHaggleChainBonus +
      comboHaggleBoost +
      bargainBoost +
      mirrorHaggleBoost +
      eventHaggleBoost +
      brandyHaggleBoost +
      sealWaxHaggleBoost +
      brokerHaggleBoost +
      weatherHaggleMod;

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
      const cap = bargainLevelUsed >= 3 ? 98 : weatherHaggleMod < 0 || bargainUsed ? 95 : 100;
      dealChance = Math.max(15, Math.min(cap, PROB.haggleTenseRate + haggleBoostTotal));
      msg =
        dealChance === 100
          ? "熱茶招待，勉強接受這高價。"
          : bargainLevelUsed >= 3
            ? "有點貴……但奧義保底不怕棄單！"
            : "有點貴……有風險嫌貴棄單。";
    }

    const royalBonus =
      hasSynergy("royal_atelier") && allPerfect && mood === "happy"
        ? Math.round(currentPrice * 0.3)
        : 0;
    const engraverBonus = hasEquipped("engraver") && allPerfect ? calcPctValue(20, 15) : 0;
    const varnishBonus = hasEquipped("amber_varnish") && allPerfect ? calcPctValue(10, 6) : 0;
    const abacusBonus = doneCount === total && hasEquipped("brass_abacus") ? calcPctValue(6, 4) : 0;
    const brokerBonus = doneCount === total && hasSynergy("frugal_broker") ? calcPctValue(12, 8) : 0;
    const alchemyBonus = hasSynergy("arcane_alchemy") && manaUses > 0 ? calcPctValue(10 * manaUses, 10 * manaUses) : 0;
    const comboMult = comboTier ? comboTier.multiplier : 1.0;
    const earthMasteryFee =
      doneCount === total && earthMasteryBonusPct > 0 ? calcPctValue(earthMasteryBonusPct, 6) : 0;
    const bargainHighPct = bargainLevelUsed >= 3 ? 32 : bargainLevelUsed === 2 ? 22 : bargainLevelUsed === 1 ? 15 : 0;
    const bargainSafePct = bargainLevelUsed >= 3 ? 15 : bargainLevelUsed === 2 ? 10 : 0;
    const richterHighPriceFee =
      dealChance > 0 && dealChance < 100
        ? (bargainHighPct > 0 ? calcPctValue(bargainHighPct, 8) : 0) +
          (activeNightRoutine === "ledger" ? calcPctValue(8, 5) : 0)
        : 0;
    const richterSafeBargainFee =
      doneCount === total && dealChance === 100 && bargainSafePct > 0
        ? calcPctValue(bargainSafePct, 6)
        : 0;
    const richterBonus = earthSilverBonus + earthMasteryFee + richterHighPriceFee + richterSafeBargainFee;

    // Era Wave Market & Craftsmanship Differential (percentage-scaled!)
    let waveBonus = 0;
    if (doneCount === total) {
      if (activeWave.id === "mass_cut") {
        waveBonus = comboVal >= 2 ? calcPctValue(12, 8) : -calcPctValue(15, 10);
      } else if (activeWave.id === "exam_scrutiny" && allPerfect && comboVal >= 2) {
        waveBonus = calcPctValue(15, 10);
      } else if (activeWave.id === "relic_revival" && allPerfect) {
        waveBonus = calcPctValue(15, 10);
      }
    }

    // Reverse-Engineered Secret Notes & Completed Guest Bond Bonuses
    let noteBonus = 0;
    if (doneCount === total) {
      if (hasNote("clamp_array")) noteBonus += calcPctValue(8, 5);
      if (hasNote("mirror_polish") && allPerfect) noteBonus += calcPctValue(15, 10);
    }
    const bondBonus = doneCount === total && isOldFriend ? calcPctValue(10, 6) : 0;
    const eventPctBonus =
      doneCount === total && nightEventBuff && nightEventBuff.orderBonusPct
        ? calcPctValue(nightEventBuff.orderBonusPct, 10)
        : 0;
    const brandyHighFee = brandyActive && dealChance > 0 && dealChance < 100 ? calcPctValue(20, 15) : 0;
    const sealWaxFee = doneCount === total && sealWaxActive ? calcPctValue(10, 6) : 0;
    const itemConsBonus = consumableBonusSilver + brandyHighFee + sealWaxFee;
    const craftEquipBonus = varnishBonus + abacusBonus + brokerBonus + tuningBonus + streetCraftBonus;

    const rawBonus =
      royalBonus +
      engraverBonus +
      craftEquipBonus +
      alchemyBonus +
      salvageBonus +
      critBonus +
      wonderBonus +
      richterBonus +
      waveBonus +
      noteBonus +
      bondBonus +
      eventPctBonus +
      itemConsBonus;

    let estNet = dealChance === 0 ? -materialSpent : currentPrice + rawBonus - materialSpent;
    let comboMultBonus = 0;
    if (dealChance > 0 && comboMult > 1.0 && estNet > 0) {
      const scaled = Math.round(estNet * comboMult);
      comboMultBonus = scaled - estNet;
      estNet = scaled;
    }
    const totalBonus = rawBonus + comboMultBonus;

    return {
      doneCount,
      total,
      allPerfect,
      qualityPenaltyPct,
      effMax,
      mood,
      emoji,
      msg,
      dealChance,
      royalBonus,
      engraverBonus,
      craftEquipBonus,
      alchemyBonus,
      salvageBonus,
      critBonus,
      wonderBonus,
      comboMult,
      comboMultBonus,
      richterBonus,
      waveBonus,
      noteBonus,
      bondBonus,
      eventPctBonus,
      itemConsBonus,
      comboVal,
      totalBonus,
      estNet
    };
  }

  function renderWorkbenchSynergies() {
    const active = getActiveSynergies();
    const critChance = getCraftCritChance();
    const appChance = getAppraisalChance();
    const critBoosted = critChance > PROB.baseCritChance;
    const appBoosted = appChance > PROB.baseAppraisalChance;
    const ws = getWeatherStatus(activeWeather, tonightPrepared);
    const effWonder = getEffectiveWonderChance(ws);

    const parts = [];
    if (!ws.isCalm) {
      if (ws.mitigated) {
        parts.push(
          `<span class="weather-pill ready" title="已完成事前準備！避免環境減益並解鎖 ${effWonder}% 逆轉奇觀">${activeWeather.icon} ${activeWeather.wonderName} ${effWonder}%</span>`
        );
      } else {
        parts.push(
          `<span class="weather-pill hazard" title="${activeWeather.debuffShort}">${activeWeather.icon} 未備料減益中</span>`
        );
      }
    }

    if (orderCombo >= 2) {
      const cCls = orderCombo >= 4 ? "c4" : orderCombo === 3 ? "c3" : "c2";
      const tier = getComboTier(orderCombo);
      const multNote = tier && tier.multiplier > 1 ? ` ×${tier.multiplier}` : "";
      parts.push(
        `<span class="combo-pill ${cCls}" title="多重匠心靈光與環境天時彼此共鳴，令魔導具成色節節昇華">${tier.label}${multNote}</span>`
      );
    }

    parts.push(
      `<span class="prob-pill${critBoosted ? " boosted" : ""}" title="用對工具修補節點時觸發：免耗材、破霜、+${PROB.critBonusPct}% 委託估值，並使魔導具成色昇華">✨ 匠心靈光 ${critChance}%</span>`
    );
    parts.push(
      `<span class="prob-pill${appBoosted ? " boosted" : ""}" title="接單開啟工作台時觸發：品質跨階升等，估值與預算直接暴漲近 2 倍！">💎 隱藏鑑定 ${appChance}%</span>`
    );

    if (coffeeOrdersLeft > 0) {
      parts.push(`<span class="prob-pill boosted" title="深焙黑咖啡提神效果（剩 ${coffeeOrdersLeft} 單）">☕ 澄澈 +10%</span>`);
    }
    if (hiddenAppraisal) {
      const jumpTxt = appraisalJumpSilver > 0 ? ` +${formatMoneyShort(appraisalJumpSilver)}` : "";
      parts.push(`<span class="appraisal-pill" title="鑑定出隱藏古紋！品質跨階躍升，估價與預算大幅暴漲">💎 隱藏古紋${jumpTxt}</span>`);
    }
    active.forEach((s) => {
      parts.push(`<span class="syn-pill" title="工坊傳承【${s.name}】：${s.short}">✦ ${s.name}</span>`);
    });
    if (Array.isArray(gameState.decodedNotes)) {
      gameState.decodedNotes.forEach((nId) => {
        const note = getNoteById(nId);
        if (note) {
          parts.push(`<span class="note-pill" title="${note.desc}">📖 ${note.name}</span>`);
        }
      });
    }
    if (nightEventBuff && nightEventBuff.label) {
      parts.push(`<span class="buff-pill" title="今夜巷弄機緣獲得的主角臨時增益">🌟 ${nightEventBuff.label}</span>`);
    }
    if (hasEquipped("wax_lamp") && !waxLampShieldUsed) {
      parts.push(`<span class="buff-pill" title="蜂蠟暖燈座護持：本單首次失誤免扣穩定度">🕯️ 暖燈護持×1</span>`);
    }
    if (stardustActive) {
      parts.push(`<span class="buff-pill">🧪 星塵靈光 +35%</span>`);
    }
    if (anchorActive) {
      parts.push(`<span class="buff-pill">🪨 岩心免反噬</span>`);
    }
    if (brandyActive) {
      parts.push(`<span class="buff-pill">🥂 陳釀議價 +25%</span>`);
    }
    if (pineResinActive) {
      parts.push(`<span class="buff-pill">🌲 松脂免耗材</span>`);
    }
    if (mintChargesLeft > 0) {
      parts.push(`<span class="buff-pill">🌿 鼻煙靈光 +18% (${mintChargesLeft})</span>`);
    }
    if (sealWaxActive) {
      parts.push(`<span class="buff-pill">🕯️ 封蠟 +15%預算</span>`);
    }
    if (earthAutoCritNext) {
      parts.push(`<span class="buff-pill" title="操縱大地奧義：下 1 擊必觸匠心靈光並貫穿雙霜">🪨 下擊100%靈光</span>`);
    } else if (earthShieldCharges > 0) {
      const eLabel = earthShieldCharges >= 90 ? "全程免反噬" : `護持×${earthShieldCharges}`;
      parts.push(`<span class="buff-pill" title="操縱大地生效中（堅固溢價 +${earthMasteryBonusPct}%）">🪨 大地${eLabel}</span>`);
    }
    if (gazeCritCharges > 0) {
      const gLabel = gazeCritCharges >= 90 ? "全程" : `×${gazeCritCharges}`;
      parts.push(`<span class="buff-pill" title="魔力凝視靈光加成生效中">👁️ 凝視+${gazeCritPower}% (${gLabel})</span>`);
    }
    if (bargainLevelUsed >= 3) {
      parts.push(`<span class="buff-pill" title="務實周旋奧義：高價談崩改以原建議價保底成交">💬 談判奧義保底</span>`);
    }

    wbSynergyStrip.classList.remove("hidden");
    wbSynergyStrip.innerHTML = parts.join("");
  }

  function renderWorkbenchConsumables() {
    if (!wbConsumableRow) return;
    const maxC = CONFIG.maxConsumables || 3;
    const belt = Array.isArray(gameState.consumables) ? gameState.consumables : [];
    const allDone = faultStates.length > 0 && faultStates.every((fs) => fs.done);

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
        const manaFullForVial = cid === "mana_vial" && richterMana >= richterMaxMana;
        const alreadyActive =
          (cid === "stardust_powder" && stardustActive) ||
          (cid === "earth_anchor" && anchorActive) ||
          (cid === "imperial_brandy" && brandyActive) ||
          (cid === "pine_resin_pack" && pineResinActive) ||
          (cid === "guild_seal_wax" && sealWaxActive) ||
          (cid === "bottled_lightning" && allDone) ||
          manaFullForVial;
        btn.className = "wb-cons-btn";
        btn.dataset.consSlot = String(i);
        btn.dataset.consId = cid;
        btn.disabled = alreadyActive;
        btn.title = item
          ? `${item.name}（${item.tag}）：${item.desc}${manaFullForVial ? "（目前魔力已達上限，無須飲用）" : ""}`
          : "";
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

    const allDone = faultStates.length > 0 && faultStates.every((fs) => fs.done);
    if (cid === "stardust_powder" && stardustActive) return;
    if (cid === "earth_anchor" && anchorActive) return;
    if (cid === "imperial_brandy" && brandyActive) return;
    if (cid === "pine_resin_pack" && pineResinActive) return;
    if (cid === "guild_seal_wax" && sealWaxActive) return;
    if (cid === "bottled_lightning" && allDone) return;
    if (cid === "mana_vial" && richterMana >= richterMaxMana) return;

    gameState.consumables.splice(slotIdx, 1);
    saveState();

    if (cid === "pine_resin_pack") {
      pineResinActive = true;
      itemStability = Math.min(maxStability, itemStability + 1);
      SoundEngine.playSfx("tap");
      setWorkbenchAlert("🌲 拆開北境松脂急救包：本單全修繕工具耗材歸零，並回復穩定度 +1！", "synergy");
      showToast("🌲 松脂急救包！本單免耗材・穩度 +1", "synergy");
    } else if (cid === "mint_snuff") {
      const mRes = gainRichterMana(1, "薄荷鼻煙");
      mintChargesLeft += 2;
      flashRune();
      SoundEngine.playSfx("rune");
      const manaNote =
        mRes.gained > 0
          ? `回魔 +${mRes.gained} ◆（${richterMana}/${richterMaxMana}）`
          : `魔力已滿（${richterMana}/${richterMaxMana}，溢出 ${mRes.overflow} ◆ 流失）`;
      setWorkbenchAlert(`🌿 輕吸薄荷醒神鼻煙：${manaNote}，後續 2 次正確修補匠心靈光 +18%！`, "synergy");
      showToast(
        mRes.gained > 0
          ? `🌿 薄荷醒神！回魔 +${mRes.gained} ◆・下 2 擊靈光 +18%`
          : "🌿 薄荷醒神！滿魔溢出流失・下 2 擊靈光 +18%",
        "synergy"
      );
    } else if (cid === "guild_seal_wax") {
      sealWaxActive = true;
      SoundEngine.playSfx("bell");
      setWorkbenchAlert("🕯️ 蓋上協會檢定封蠟：本單預算 +15%、偏高價議價率 +15%，完修再 +10% 檢定費！", "synergy");
      showToast("🕯️ 協會封蠟生效！預算與議價率雙升", "synergy");
    } else if (cid === "stardust_powder") {
      stardustActive = true;
      flashRune();
      SoundEngine.playSfx("rune");
      setWorkbenchAlert("🧪 灑上星塵濃縮魔粉：本單匠心靈光 +35%（上限 92%），每次觸發再 +12% 委託估值！", "synergy");
      showToast("🧪 星塵魔粉生效！本單靈光大幅爆發", "synergy");
    } else if (cid === "earth_anchor") {
      anchorActive = true;
      itemStability = Math.min(maxStability, itemStability + 2);
      faultStates.forEach((fs) => {
        fs.resonanceDecoded = true;
      });
      flashEarthMagic();
      SoundEngine.playSfx("earth");
      triggerShake();
      setWorkbenchAlert("🪨 矮人岩心定錨啟動：穩定度 +2，本單全程免疫過載、落雷與共振反噬！", "synergy");
      showToast("🪨 矮人岩心定錨！穩度 +2・全程免疫反噬", "synergy");
    } else if (cid === "imperial_brandy") {
      brandyActive = true;
      SoundEngine.playSfx("bell");
      setWorkbenchAlert("🥂 斟上帝國陳釀白蘭地：本單預算上限 +25%、高價成交率 +25%，談成再 +20% 估值賞金！", "synergy");
      showToast("🥂 帝國陳釀生效！開價上限與議價率大增", "synergy");
    } else if (cid === "mana_vial") {
      const mRes = gainRichterMana(3, "魔力晶瓶");
      flashRune();
      SoundEngine.playSfx("rune");
      const overNote = mRes.overflow > 0 ? `（達上限 ${richterMaxMana}/${richterMaxMana}，溢出 ${mRes.overflow} ◆ 流失）` : `（${richterMana}/${richterMaxMana}）`;
      setWorkbenchAlert(`🔮 飲下濃縮魔力晶瓶：利希塔魔力回復 +${mRes.gained} ◆${overNote}！`, "synergy");
      showToast(
        mRes.overflow > 0
          ? `🔮 魔力晶瓶！回魔 +${mRes.gained} ◆（溢 ${mRes.overflow} 流失）`
          : `🔮 濃縮魔力晶瓶！回魔 +${mRes.gained} ◆`,
        "synergy"
      );
    } else if (cid === "bottled_lightning") {
      const targetIdx =
        faultStates.findIndex((fs, idx) => !fs.done && activeFaults[idx].overload) !== -1
          ? faultStates.findIndex((fs, idx) => !fs.done && activeFaults[idx].overload)
          : faultStates.findIndex((fs) => !fs.done);
      if (targetIdx !== -1) {
        faultStates[targetIdx].hitsLeft = 0;
        faultStates[targetIdx].done = true;
        faultStates[targetIdx].perfect = true;
        faultStates[targetIdx].crit = true;
        faultStates[targetIdx].lightningFixed = true;
        faultStates[targetIdx].resonanceDecoded = true;
      }
      const boltGain = calcPctValue(18, 12);
      consumableBonusSilver += boltGain;
      bumpCombo("⚡ 北境封雷瓶", true);
      Particles.triggerLightning();
      flashRune("lightning");
      SoundEngine.playSfx("thunder");
      triggerShake();
      const tier = getComboTier(orderCombo);
      const cLabel = orderCombo >= 2 && tier ? ` ‧ ${tier.label} ×${tier.multiplier}` : "";
      showEpicBanner(
        "BOTTLED LIGHTNING // 封雷破局",
        `⚡ 北境封雷瓶解放！天雷直修 1 處・+${formatMoney(boltGain)}${cLabel}`,
        "storm"
      );
      setWorkbenchAlert(
        `⚡ 拔開北境封雷瓶！受控天雷直修 1 處損傷、推進成色共鳴並 +${formatMoney(boltGain)}！`,
        "synergy"
      );
      showToast(`⚡ 北境封雷瓶破局！+${formatMoney(boltGain)}${cLabel}`, "synergy");
    }

    historyLog.push({
      type: "choice",
      speaker: "使用臨場耗品",
      text: `於「${activeCustomer.itemName}」發動【${item.icon} ${item.name}】— ${item.short}`
    });

    refreshHud();
    renderWorkbenchSynergies();
    renderWorkbenchTools();
    renderRichterActions();
    renderWorkbenchConsumables();
    renderWorkbenchSvg();
    refreshWorkbenchStatus();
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

    bumpCombo(sourceLabel || "💎 隱藏古紋鑑定", silentBanner);
    flashRune("icefire");
    SoundEngine.playSfx("rune");
    return true;
  }

  function getRichterActionCostInfo(act) {
    const rank = getRankData(gameState.repairedCount);
    const isLv4Discount =
      rank.level >= 4 && !freeFirstActionUsed && (act.id === "gaze" || act.id === "bargain");
    const isAncientEarthDiscount =
      act.id === "earth" && hasNote("ancient_vein") && !firstEarthDiscountUsed;
    let effCost = act.cost;
    if (isLv4Discount) effCost = Math.max(0, effCost - 1);
    if (isAncientEarthDiscount) effCost = Math.max(1, effCost - 1);
    return { effCost, isLv4Discount, isAncientEarthDiscount };
  }

  function renderRichterActions() {
    if (!wbRichterActions || !wbRichterMana) return;
    wbRichterMana.textContent = formatManaPips(richterMana, richterMaxMana);

    wbRichterActions.innerHTML = "";
    RICHTER_ACTIONS.forEach((act) => {
      const { effCost, isLv4Discount, isAncientEarthDiscount } = getRichterActionCostInfo(act);
      const mastery = getSkillMastery(act.id);
      const isArmed =
        (act.id === "earth" && earthShieldCharges > 0) ||
        (act.id === "gaze" && gazeCritCharges > 0) ||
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
      btn.title = `${act.icon} ${act.name} Lv.${mastery.level}【${mastery.tier.title}】\n${mastery.tier.desc}${nextPreview}`;

      const costBase = isArmed
        ? "已施展"
        : isLv4Discount
          ? effCost === 0
            ? "免費(名匠)"
            : `耗 ${effCost} 魔(名匠)`
          : isAncientEarthDiscount
            ? `耗 ${effCost} 魔(古脈)`
            : `耗 ${effCost} 魔`;
      const progTag = mastery.nextTier ? ` ‧ ${mastery.uses}/${mastery.nextTier.minUses}` : " ‧ 奧義";
      btn.innerHTML = `
        <span class="ra-top">${act.icon} ${act.name} <span class="ra-lv lv-${mastery.level}">Lv.${mastery.level}</span></span>
        <span class="ra-sub">${mastery.tier.short}</span>
        <span class="ra-cost ${isLv4Discount || isArmed || isAncientEarthDiscount ? "free" : ""}">${costBase}${progTag}</span>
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
    const { effCost, isLv4Discount, isAncientEarthDiscount } = getRichterActionCostInfo(act);
    if (richterMana < effCost) return;

    if (actionId === "earth") {
      if (earthShieldCharges > 0) return;
      if (!spendRichterMana(effCost)) return;
      if (isAncientEarthDiscount) firstEarthDiscountUsed = true;
      const prog = recordSkillUse("earth");
      const lv = prog.newLevel;

      const stabGain = lv >= 3 ? 2 : 1;
      itemStability = Math.min(maxStability, itemStability + stabGain);
      earthShieldCharges = lv >= 3 ? 99 : lv === 2 ? 2 : 1;
      earthMasteryBonusPct = Math.max(earthMasteryBonusPct, lv >= 3 ? 22 : lv === 2 ? 14 : 8);
      if (lv >= 3) earthAutoCritNext = true;
      if (rank.level >= 2) earthCostDiscount = true;
      if (hasEquipped("earth_clamp")) earthClampCritBoost = 15;
      let earthGain = 0;
      if (rank.level >= 5) {
        earthGain = calcPctValue(10, 10);
        earthSilverBonus += earthGain;
      }
      if (lv >= 2) {
        bumpCombo("🪨 操縱大地", prog.leveledUp);
      }

      const ws = getWeatherStatus(activeWeather, tonightPrepared);
      let extraNote = `、堅固溢價 +${earthMasteryBonusPct}%`;
      if (lv >= 2) extraNote += "、成色 +1 階";
      if (lv >= 3) extraNote += "、下擊 100% 匠心靈光並貫穿雙霜";
      if (activeWeather.id === "thunderstorm" && ws.mitigated) {
        earthStormBoost = 15;
        extraNote += `、地脈接引令引雷率升至 ${getEffectiveWonderChance(ws)}%`;
      }
      if (hasEquipped("earth_clamp")) extraNote += "、虎鉗助下擊靈光 +15%";
      if (rank.level >= 2) extraNote += "、下擊耗材降 1 階";
      if (rank.level >= 5) extraNote += `、傳說增光 +${formatMoney(earthGain)}`;

      flashEarthMagic();
      SoundEngine.playSfx("earth");
      triggerShake();
      const shieldTxt = lv >= 3 ? "本單全程免反噬" : lv === 2 ? "下 2 擊免反噬" : "下擊免反噬";
      const lvUpNote = prog.leveledUp ? `【突破 Lv.${lv} ${prog.tier.title}！】` : "";
      setWorkbenchAlert(
        `🪨 ${lvUpNote}施展「操縱大地 Lv.${lv}」（-${effCost} ◆）：穩度 +${stabGain}、${shieldTxt}${extraNote}！`,
        "synergy"
      );
      if (prog.leveledUp) {
        showEpicBanner(
          `SKILL MASTERY // 技法突破 Lv.${lv}`,
          `🪨 操縱大地 晉升【${prog.tier.title}】！${prog.tier.short}`,
          "storm"
        );
        historyLog.push({
          type: "choice",
          speaker: "技能鍛鍊突破",
          text: `「🪨 操縱大地」鍛鍊突破至 Lv.${lv}【${prog.tier.title}】— ${prog.tier.desc}`
        });
      }
      showToast(
        prog.leveledUp
          ? `✦ 技法突破！操縱大地 Lv.${lv}【${prog.tier.title}】`
          : `🪨 操縱大地 Lv.${lv}（-${effCost} ◆）！${lv >= 3 ? "下擊 100% 靈光・全程免反噬" : `穩度 +${stabGain}・堅固 +${earthMasteryBonusPct}%`}`,
        "synergy"
      );
    } else if (actionId === "gaze") {
      if (gazeCritCharges > 0) return;
      if (!spendRichterMana(effCost)) return;
      if (isLv4Discount) freeFirstActionUsed = true;
      const prog = recordSkillUse("gaze");
      const lv = prog.newLevel;

      gazeCritCharges = lv >= 3 ? 99 : lv === 2 ? 2 : 1;
      gazeCritPower = lv >= 3 ? 50 : lv === 2 ? 45 : 40;
      if (lv >= 3) gazeMasteryCritFee = true;

      let fogMsg = "";
      if (fogObscured) {
        if (lv >= 2) {
          let cleared = 0;
          activeFaults.forEach((_, i) => {
            if (!faultStates[i].done && !revealedFogIndices.includes(i)) {
              revealedFogIndices.push(i);
              cleared += 1;
            }
          });
          if (cleared > 0) fogMsg += "，並一舉撥開全場魔霧";
        } else {
          const hiddenIdx = activeFaults.findIndex(
            (_, i) => !faultStates[i].done && !revealedFogIndices.includes(i)
          );
          if (hiddenIdx !== -1) {
            revealedFogIndices.push(hiddenIdx);
            fogMsg += `，並撥開「${activeFaults[hiddenIdx].label}」的魔霧`;
          }
        }
      }
      let decodedRes = 0;
      activeFaults.forEach((f, i) => {
        if (f.resonance && !faultStates[i].done && !faultStates[i].resonanceDecoded) {
          faultStates[i].resonanceDecoded = true;
          decodedRes += 1;
        }
      });
      if (decodedRes > 0) {
        fogMsg += "，且瞬間看穿「🌀 秘傳共振」頻率";
      }

      // Lv.2 (25%) & Lv.3 (45%) Live Hidden Appraisal Discovery!
      let liveAppraised = false;
      let lv3ExtraCombo = false;
      if (lv >= 2) {
        if (!hiddenAppraisal) {
          const discoverChance = lv >= 3 ? 45 : 25;
          if (Math.random() * 100 < discoverChance) {
            liveAppraised = applyHiddenAppraisalToActiveOrder("💎 魔力凝視析出古紋", prog.leveledUp);
            if (liveAppraised) {
              fogMsg += `，更現場析出「💎 隱藏古紋升階」（估值暴漲至 ${formatMoney(activeSuggestPrice)}）`;
            }
          }
        } else if (lv >= 3) {
          lv3ExtraCombo = true;
          bumpCombo("👁️ 真視析脈", prog.leveledUp);
          fogMsg += "，真視析脈再推進成色 +1 階";
        }
      }

      flashRune();
      SoundEngine.playSfx("rune");
      const gazeCostTag = effCost > 0 ? `-${effCost} ◆` : "名匠免費";
      const scopeTxt = lv >= 3 ? "本單全程靈光 +50%（每次靈光再 +10%）" : lv === 2 ? "後續 2 擊靈光 +45%" : "下一擊靈光 +40%";
      const lvUpNote = prog.leveledUp ? `【突破 Lv.${lv} ${prog.tier.title}！】` : "";
      setWorkbenchAlert(
        `👁️ ${lvUpNote}魔力凝視 Lv.${lv}（${gazeCostTag}）：${scopeTxt}${fogMsg}！`,
        "synergy"
      );
      if (prog.leveledUp) {
        showEpicBanner(
          `SKILL MASTERY // 技法突破 Lv.${lv}`,
          `👁️ 魔力凝視 晉升【${prog.tier.title}】！${prog.tier.short}`,
          "storm"
        );
        historyLog.push({
          type: "choice",
          speaker: "技能鍛鍊突破",
          text: `「👁️ 魔力凝視」鍛鍊突破至 Lv.${lv}【${prog.tier.title}】— ${prog.tier.desc}`
        });
      }
      showToast(
        prog.leveledUp
          ? `✦ 技法突破！魔力凝視 Lv.${lv}【${prog.tier.title}】`
          : liveAppraised
            ? `💎 魔力凝視現場升階！估值躍升 ${formatMoney(activeSuggestPrice)}`
            : decodedRes > 0
              ? `👁️ 魔力凝視 Lv.${lv}（${gazeCostTag}）！看穿共振＋靈光 +${gazeCritPower}%`
              : `👁️ 魔力凝視 Lv.${lv}（${gazeCostTag}）！${lv >= 3 ? "全程靈光 +50%" : lv3ExtraCombo ? "成色 +1 階" : `靈光 +${gazeCritPower}%`}`,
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
      SoundEngine.playSfx("tick");
      const bargCostTag = effCost > 0 ? `-${effCost} ◆` : "名匠免費";
      const budPct = lv >= 3 ? 28 : lv === 2 ? 18 : 10;
      const hagPct = lv >= 3 ? 38 : lv === 2 ? 30 : 22;
      const highPct = lv >= 3 ? 32 : lv === 2 ? 22 : 15;
      const extraBarg =
        lv >= 3
          ? "、平價 +15% 且高價談崩保底改原價成交"
          : lv === 2
            ? "、平價亦享 +10% 口碑費"
            : "";
      const lvUpNote = prog.leveledUp ? `【突破 Lv.${lv} ${prog.tier.title}！】` : "";
      setWorkbenchAlert(
        `💬 ${lvUpNote}務實周旋 Lv.${lv}（${bargCostTag}）：預算 +${budPct}%、議價 +${hagPct}%、高價 +${highPct}%${extraBarg}！`,
        "synergy"
      );
      if (prog.leveledUp) {
        showEpicBanner(
          `SKILL MASTERY // 技法突破 Lv.${lv}`,
          `💬 務實周旋 晉升【${prog.tier.title}】！${prog.tier.short}`,
          "storm"
        );
        historyLog.push({
          type: "choice",
          speaker: "技能鍛鍊突破",
          text: `「💬 務實周旋」鍛鍊突破至 Lv.${lv}【${prog.tier.title}】— ${prog.tier.desc}`
        });
      }
      showToast(
        prog.leveledUp
          ? `✦ 技法突破！務實周旋 Lv.${lv}【${prog.tier.title}】`
          : `💬 務實周旋 Lv.${lv}（${bargCostTag}）！預算 +${budPct}%・議價 +${hagPct}%`,
        "synergy"
      );
    }

    refreshHud();
    renderWorkbenchSynergies();
    renderWorkbenchTools();
    renderWorkbenchConsumables();
    renderWorkbenchSvg();
    renderRichterActions();
    refreshWorkbenchStatus();
  }

  function renderWorkbenchTools() {
    wbToolRow.innerHTML = "";
    TOOLS.forEach((tool) => {
      const cost = getToolCost(tool);
      const isFree = cost === 0;
      const costLabel = hasSynergy("mass_profit")
        ? "免費(量產)"
        : pineResinActive
          ? "免費(松脂)"
          : freeNextAction
            ? "免費(接地)"
            : clampFreeFixesLeft > 0
              ? "免費(夾具)"
              : isFree
                ? "免費"
                : `-${formatMoneyShort(cost)}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tool-btn" + (selectedTool && selectedTool.id === tool.id ? " active" : "");
      btn.innerHTML = `
        <span class="tool-icon">${tool.icon}</span>
        <span class="tool-name">${tool.name}</span>
        <span class="tool-sub">${tool.sub}</span>
        <span class="tool-cost ${isFree ? "free" : ""}">${costLabel}</span>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        SoundEngine.playSfx("tick");
        selectedTool = tool;
        renderWorkbenchTools();
        renderWorkbenchSynergies();
      });
      wbToolRow.appendChild(btn);
    });
  }

  function handleItemBroken() {
    SoundEngine.playSfx("error");
    triggerShake();
    workbenchOverlay.classList.add("hidden");
    phase = "reaction";
    lastOrderSucceeded = false;
    updateChatButtonVisibility();

    nightBrokenCount += 1;
    const eco = getRarityEco(activeCustomer ? activeCustomer.rarity : "common");
    const indemnity =
      eco.breakIndemnityRate > 0
        ? Math.round((activeCustomer ? activeCustomer.suggestPrice : 0) * eco.breakIndemnityRate)
        : 0;
    const totalLoss = materialSpent + indemnity;
    gameState.vault = Math.max(0, gameState.vault - totalLoss);
    nightNet -= totalLoss;
    const leftLanterns = changeLanterns(-1, `${activeCustomer.itemName}修繕損毀`);
    saveState();
    refreshHud();
    const lossNote =
      indemnity > 0
        ? `耗材 ${formatMoneyShort(materialSpent)}＋賠償 ${formatMoneyShort(indemnity)}`
        : `虧 ${formatMoneyShort(materialSpent)}`;
    showToast(
      `💥 物品損毀（${lossNote}）｜門前夜燈熄滅 1 盞（剩 ${leftLanterns}）`,
      "negative"
    );

    historyLog.push({
      type: "choice",
      speaker: `修繕失敗｜${activeCustomer.guestName}`,
      text: `${activeCustomer.itemName} 穩定度歸零損毀，損失 ${lossNote}（共 -${formatMoney(totalLoss)}），街頭招牌動搖（夜燈剩 ${leftLanterns} 盞）`
    });

    applyPortraits("richter_dim", activeCustomer.guestKey);
    showDialogueLine(
      activeCustomer.guestName,
      activeCustomer.reactBroken || "「怎麼整個炸開了！？這筆我可不付！」"
    );
  }

  function tryAbsorbMistakeWithWaxLamp(reasonText) {
    if (!hasEquipped("wax_lamp") || waxLampShieldUsed) return false;
    waxLampShieldUsed = true;
    SoundEngine.playSfx("tick");
    setWorkbenchAlert(`🕯️ 蜂蠟暖燈座護持：${reasonText}（及時穩住手勢，本單免扣穩定度 1 次！）`, "synergy");
    showToast("🕯️ 蜂蠟暖燈座護持！免扣穩定度 1 次", "synergy");
    renderWorkbenchSynergies();
    refreshWorkbenchStatus();
    return true;
  }

  function renderWorkbenchSvg() {
    wbSvgMount.innerHTML = BLUEPRINTS[activeCustomer.blueprint] || BLUEPRINTS.wood_staff;
    const showHint = hasEquipped("monocle") && !fogObscured;
    const ignoreOverload = hasSynergy("zero_loss");
    const ws = getWeatherStatus(activeWeather, tonightPrepared);

    activeFaults.forEach((fault, idx) => {
      const st = faultStates[idx];
      const needTool = getToolById(fault.needTool);
      const isNodeFogged = fogObscured && !revealedFogIndices.includes(idx);
      const isRevealedByGaze = fogObscured && revealedFogIndices.includes(idx);
      const node = document.createElement("button");
      node.type = "button";

      let cls = "fault-node";
      if (st.done) cls += st.perfect ? (st.crit ? " fixed crit" : " fixed") : " rough";
      else if (isNodeFogged) cls += " fogged";
      else if (fault.resonance && !st.resonanceDecoded) cls += " resonance";
      else if (fault.resonance && st.resonanceDecoded) cls += " resonance-decoded";
      else if (fault.overload) cls += " overload";
      else if (fault.frost) cls += " frost";
      node.className = cls;
      node.style.left = `${fault.x}%`;
      node.style.top = `${fault.y}%`;

      if (st.done) {
        node.textContent = st.perfect ? (st.lightningFixed ? "⚡" : st.crit ? "★" : "✓") : "△";
        node.disabled = true;
      } else if (isNodeFogged) {
        node.textContent = "?";
      } else {
        node.textContent =
          showHint || isRevealedByGaze
            ? needTool.icon
            : fault.resonance
              ? "🌀"
              : fault.overload
                ? "⚡"
                : fault.frost
                  ? "❄"
                  : "!";
      }

      // Top Hazard Badge
      if (!st.done && (fault.resonance || fault.overload || fault.frost)) {
        const topBadge = document.createElement("span");
        if (fault.resonance) {
          topBadge.className =
            "fault-badge-top " + (st.resonanceDecoded ? "resonance-decoded" : "resonance");
          const frostSuffix = fault.frost
            ? hasEquipped("bellows")
              ? "·鼓風"
              : `·❄×${st.hitsLeft}`
            : "";
          topBadge.textContent = (st.resonanceDecoded ? "🌀已解析" : "🌀秘傳共振") + frostSuffix;
        } else if (fault.overload) {
          topBadge.className = "fault-badge-top overload";
          topBadge.textContent = ignoreOverload ? "⚡已接地" : "⚡優先";
        } else {
          topBadge.className = "fault-badge-top frost";
          topBadge.textContent = hasEquipped("bellows") ? "❄鼓風一擊" : `❄×${st.hitsLeft}`;
        }
        node.appendChild(topBadge);
      }

      const tag = document.createElement("span");
      tag.className = "fault-tag";
      tag.textContent = st.done
        ? st.perfect
          ? st.lightningFixed
            ? `${fault.label}·雷淬`
            : st.crit
              ? `${fault.label}·大成功`
              : `${fault.label}·修好`
          : `${fault.label}·湊合`
        : isNodeFogged
          ? "???（魔霧遮蔽）"
          : showHint || isRevealedByGaze
            ? `${fault.label}·${needTool.icon}`
            : fault.label;
      node.appendChild(tag);

      node.addEventListener("click", (e) => {
        e.stopPropagation();
        if (st.done || !selectedTool) return;

        // 1. Check Overload Order Hazard (unless Zero-Loss Synergy, Anchor, or Richter Earth Shield active!)
        const hasPendingOverload = activeFaults.some(
          (f, i) => f.overload && !faultStates[i].done
        );
        if (hasPendingOverload && !fault.overload && !ignoreOverload && earthShieldCharges <= 0 && !anchorActive) {
          if (tryAbsorbMistakeWithWaxLamp("及時察覺「⚡優先」過載脈動")) return;
          hadAnyError = true;
          itemStability -= 1;
          SoundEngine.playSfx("error");
          triggerShake();
          setWorkbenchAlert("⚡ 連鎖過載反噬！請先處理標記「⚡優先」的節點（穩定度 -1）", "danger");
          if (itemStability <= 0) {
            handleItemBroken();
            return;
          }
          refreshWorkbenchStatus();
          return;
        }

        // 1.2 New-Era Imperial Resonance Backlash Check (blocked by Gaze decode, Earth Shield, Anchor, Zero-Loss, Tuning Fork, or Decoded Damper)
        if (fault.resonance && !st.resonanceDecoded) {
          if (earthShieldCharges > 0 || anchorActive || ignoreOverload || hasNote("resonance_damper") || hasEquipped("tuning_fork")) {
            st.resonanceDecoded = true;
          } else {
            st.resonanceDecoded = true; // Breaks resonant shell on impact so 0-mana players never soft-lock
            if (tryAbsorbMistakeWithWaxLamp("看清「🌀秘傳共振」反震並及時收手")) {
              renderWorkbenchSvg();
              return;
            }
            hadAnyError = true;
            itemStability -= 1;
            SoundEngine.playSfx("error");
            triggerShake();
            setWorkbenchAlert(
              "🌀 新型「秘傳共振」反震！未先以「👁️ 魔力凝視」看穿或「🪨 操縱大地」鎮壓直接硬敲（穩度 -1，共鳴殼已震開）",
              "danger"
            );
            if (itemStability <= 0) {
              handleItemBroken();
              return;
            }
            renderWorkbenchSvg();
            refreshWorkbenchStatus();
            return;
          }
        }

        // 1.5 Unprepared Thunderstorm Debuff (blocked by Richter Earth Shield or Anchor!)
        if (activeWeather.id === "thunderstorm" && !ws.mitigated && earthShieldCharges <= 0 && !anchorActive) {
          if (Math.random() * 100 < (activeWeather.debuffChance || 30)) {
            if (tryAbsorbMistakeWithWaxLamp("擋下未備避雷引線的落雷靜電")) return;
            hadAnyError = true;
            itemStability -= 1;
            Particles.triggerLightning();
            flashRune("lightning");
            SoundEngine.playSfx("thunder");
            triggerShake();
            setWorkbenchAlert(
              "⛈️ 落雷靜電干擾！未備避雷引線導致魔力震盪（穩定度 -1）！",
              "danger"
            );
            if (itemStability <= 0) {
              handleItemBroken();
              return;
            }
            refreshWorkbenchStatus();
            return;
          }
        }

        // 2. Spend Material & Consume Skill Charges (Earth Shield / Earth Discount / Clamp / Gaze)
        const cost = getToolCost(selectedTool);
        materialSpent += cost;
        if (freeNextAction) {
          freeNextAction = false;
        } else if (clampFreeFixesLeft > 0 && !hasSynergy("mass_profit") && !pineResinActive) {
          clampFreeFixesLeft -= 1;
        }
        if (earthCostDiscount) earthCostDiscount = false;
        const usedEarthShield = earthShieldCharges > 0;
        if (earthShieldCharges > 0 && earthShieldCharges < 90) earthShieldCharges -= 1;

        if (selectedTool.id === "mana") {
          manaUses += 1;
          if (hasEquipped("grounding")) freeNextAction = true;
          if (hasNote("resonance_damper")) damperCritBoost = 10;
        }

        const isRightTool = selectedTool.id === fault.needTool;
        let triggeredCrit = false;
        let triggeredWonder = false;

        if (!isRightTool) {
          if (gazeCritCharges > 0 && gazeCritCharges < 90) gazeCritCharges -= 1;
          earthAutoCritNext = false;
          earthClampCritBoost = 0;
          if (tryAbsorbMistakeWithWaxLamp(`工具不合（建議 ${needTool.name}）`)) return;
          st.perfect = false;
          hadAnyError = true;
          itemStability -= 1;
          SoundEngine.playSfx("error");
          triggerShake();
          setWorkbenchAlert(`⚠️ 工具不合（建議 ${needTool.name}），物品穩定度 -1！`, "danger");
          if (itemStability <= 0) {
            handleItemBroken();
            return;
          }
        } else {
          // 2A. Environmental Inversion Wonder Roll (Probabilistic, never 100%!)
          const effWonder = getEffectiveWonderChance(ws);
          if (activeWeather.id === "thunderstorm" && ws.mitigated && wonderTriggeredCount === 0) {
            if (Math.random() * 100 < effWonder) {
              triggeredWonder = true;
              wonderTriggeredCount += 1;
              const wGain = calcPctValue(activeWeather.wonderBonusPct || 20, 12);
              wonderBonus += wGain;
              tempCritChainBonus += activeWeather.wonderCritChain || 25;
              Particles.triggerLightning();
              flashRune("lightning");
              SoundEngine.playSfx("thunder");
              triggerShake();

              // Auto-temper 1 OTHER unfixed node with lightning!
              const otherIdx = faultStates.findIndex((fs, i) => i !== idx && !fs.done);
              if (otherIdx !== -1) {
                faultStates[otherIdx].hitsLeft = 0;
                faultStates[otherIdx].done = true;
                faultStates[otherIdx].perfect = true;
                faultStates[otherIdx].crit = true;
                faultStates[otherIdx].lightningFixed = true;
              }
              bumpCombo("⚡ 引雷淬火", true);
              const tier = getComboTier(orderCombo);
              const cLabel = orderCombo >= 2 && tier ? ` ‧ ${tier.label} ×${tier.multiplier}` : "";
              showEpicBanner(
                `THUNDERSTORM INVERSION (${effWonder}%) // 引雷奇觀`,
                `⛈️ 引雷淬火！天雷貫杖 +${formatMoney(wGain)}${cLabel}`,
                "storm"
              );
              setWorkbenchAlert(
                `⛈️ 【引雷淬火】發動（${effWonder}%）！天雷自動淬修另一處損傷、+${formatMoney(wGain)}，並喚起下擊靈光 +25%！`,
                "synergy"
              );
              showToast(`⛈️ 引雷淬火！+${formatMoney(wGain)}${cLabel}`, "synergy");
            }
          } else if (
            activeWeather.id === "blizzard" &&
            ws.mitigated &&
            wonderTriggeredCount === 0 &&
            (fault.frost || selectedTool.id === "brass")
          ) {
            if (Math.random() * 100 < effWonder) {
              triggeredWonder = true;
              wonderTriggeredCount += 1;
              const wGain = calcPctValue(activeWeather.wonderBonusPct || 20, 12);
              wonderBonus += wGain;
              tempCritChainBonus += activeWeather.wonderCritChain || 20;
              itemStability = Math.min(maxStability, itemStability + 1);
              flashRune("icefire");
              SoundEngine.playSfx("rune");
              bumpCombo("🔥×❄️ 冰火淬晶", true);
              const tier = getComboTier(orderCombo);
              const cLabel = orderCombo >= 2 && tier ? ` ‧ ${tier.label} ×${tier.multiplier}` : "";
              showEpicBanner(
                `BLIZZARD INVERSION (${effWonder}%) // 冰火奇觀`,
                `🔥×❄️ 冰火淬晶！破霜回穩 +${formatMoney(wGain)}${cLabel}`,
                "storm"
              );
              setWorkbenchAlert(
                `🔥×❄️ 【冰火淬晶】發動（${effWonder}%）！破霜回穩 +1、析出冰淬魔粉 +${formatMoney(wGain)}，並助燃下擊靈光 +20%！`,
                "synergy"
              );
              showToast(`🔥×❄️ 冰火淬晶！+${formatMoney(wGain)}${cLabel}`, "synergy");
            }
          }

          // 2B. Craft Crit Roll (✨ 匠心靈光 — boosted by Earth Lv.3, Gaze, Coffee, Damper, Oilstone, Clamp, Mint, Wonder & Resonance)
          const critChance = getCraftCritChance(selectedTool.id);
          const forcedEarthCrit = earthAutoCritNext;
          earthAutoCritNext = false;
          if (gazeCritCharges > 0 && gazeCritCharges < 90) gazeCritCharges -= 1;
          earthClampCritBoost = 0;
          if (mintChargesLeft > 0) mintChargesLeft -= 1;
          if (selectedTool.id !== "mana") damperCritBoost = 0;
          triggeredCrit = forcedEarthCrit || Math.random() * 100 < critChance;
          if (triggeredCrit) {
            materialSpent = Math.max(0, materialSpent - cost);
            st.crit = true;
            critCount += 1;
            const critPct =
              (PROB.critBonusPct || 12) +
              (activeWave.id === "mass_cut" ? 3 : 0) +
              (gazeMasteryCritFee ? 10 : 0);
            const critSilverGain = calcPctValue(critPct, 6);
            critBonus += critSilverGain;
            if (stardustActive) consumableBonusSilver += calcPctValue(12, 6);
            bumpCombo("✨ 匠心靈光", false);
            if (!triggeredWonder) {
              const tier = getComboTier(orderCombo);
              const tierNote = orderCombo >= 2 && tier ? `（${tier.label} ×${tier.multiplier}）` : "";
              SoundEngine.playSfx("rune");
              flashRune();
              setWorkbenchAlert(
                `✨ 匠心靈光（${critChance}% 觸發）！免耗材、直貫破霜並增色 +${formatMoney(critSilverGain)}${tierNote}！`,
                "synergy"
              );
              showToast(
                orderCombo >= 2 && tier
                  ? `${tier.label} ×${tier.multiplier}！靈光 +${formatMoneyShort(critSilverGain)}`
                  : `✨ 匠心靈光！免耗材 +${formatMoney(critSilverGain)}`,
                "synergy"
              );
            }
          } else if (!triggeredWonder) {
            if (usedEarthShield) {
              SoundEngine.playSfx("tap");
              setWorkbenchAlert("🪨 土系護持生效，安穩完成本次修補！");
            } else if (selectedTool.id === "mana") {
              SoundEngine.playSfx("rune");
              flashRune();
              setWorkbenchAlert(
                hasEquipped("grounding")
                  ? "⚡ 接地銅板發動：本單下一次修補免耗材！"
                  : "✨ 魔力迴路穩壓成功！"
              );
            } else {
              SoundEngine.playSfx("tap");
              setWorkbenchAlert("🔨 修補順利！");
            }
          }
        }

        // 3. Decrement Frost Layers / Complete Node
        if (fault.frost && (hasEquipped("bellows") || triggeredCrit || triggeredWonder)) {
          st.hitsLeft = 0;
          if (!triggeredCrit && !triggeredWonder) {
            setWorkbenchAlert("🔥 鍛爐鼓風機發動：雙層霜蝕一擊貫穿！", "synergy");
          }
        } else {
          st.hitsLeft -= 1;
          if (st.hitsLeft > 0) {
            setWorkbenchAlert("❄️ 已鑿開外層寒霜，請再敲擊一次完成修復！");
          }
        }

        if (st.hitsLeft <= 0) {
          st.done = true;
          // Equipment & Synergy Triggers on Node Finish
          if (st.perfect && hasSynergy("zero_loss")) {
            itemStability = Math.min(maxStability, itemStability + 1);
            zeroLossPerfectCount += 1;
            if (!triggeredCrit && !triggeredWonder) {
              setWorkbenchAlert("✦ 【奧伊薩斯特靜脈式】：穩脈護器回復穩定度 +1、客人預算上限 +6%！", "synergy");
            }
          }
          if (hasSynergy("mass_profit") && (fault.frost || selectedTool.id === "brass")) {
            const salvGain = calcPctValue(10, 8);
            salvageBonus += salvGain;
            if (!triggeredCrit && !triggeredWonder) {
              setWorkbenchAlert(
                `✦ 【矮人古爐鍛法】：免耗修復並回收珍材餘料 +${formatMoney(salvGain)}！`,
                "synergy"
              );
            }
          }
          if ((fault.overload || fault.resonance) && (hasEquipped("tuning_fork") || hasSynergy("earth_resonance"))) {
            let tunePct = 0;
            if (hasEquipped("tuning_fork")) tunePct += 12;
            if (hasSynergy("earth_resonance")) tunePct += 15;
            const tuneGain = calcPctValue(tunePct, 10);
            tuningBonus += tuneGain;
            let passiveManaNote = "";
            if (hasSynergy("earth_resonance") && !earthResManaRefunded) {
              earthResManaRefunded = true;
              const mRes = gainRichterMana(1, "被動・地脈聽頻", {
                showToastOnGain: !triggeredCrit && !triggeredWonder,
                toastPrefix: "被動【地脈聽頻術式】汲取殘壓"
              });
              passiveManaNote =
                mRes.gained > 0
                  ? `｜被動回魔 +${mRes.gained} ◆（${richterMana}/${richterMaxMana}）`
                  : `｜被動回魔觸發（魔力已滿，溢出 ${mRes.overflow} ◆ 流失）`;
            }
            if (!triggeredCrit && !triggeredWonder) {
              setWorkbenchAlert(
                `🔔 調頻校準生效：化解過載／共振額外 +${formatMoney(tuneGain)}${passiveManaNote}！`,
                "synergy"
              );
            } else if (passiveManaNote) {
              setWorkbenchAlert(`${wbAlertLine.textContent}${passiveManaNote}`, "synergy");
            }
          }
          if (st.perfect && hasSynergy("street_craft")) {
            if (selectedTool.id === "resin" || selectedTool.id === "brass") {
              const scGain = calcPctValue(10, 6);
              streetCraftBonus += scGain;
            }
            if (!streetCraftTriggered) {
              streetCraftTriggered = true;
              bumpCombo("✦ 北街舊匠工約", false);
            }
          }
        }

        renderWorkbenchSynergies();
        renderWorkbenchTools();
        renderRichterActions();
        renderWorkbenchConsumables();
        renderWorkbenchSvg();
        refreshWorkbenchStatus();
      });

      wbSvgMount.appendChild(node);
    });
  }

  function refreshWorkbenchStatus() {
    const ev = evaluateMoodAndProfit();

    const hearts = "♥".repeat(Math.max(0, itemStability)) + "♡".repeat(Math.max(0, maxStability - itemStability));
    wbStabilityBadge.textContent = `穩定度：${hearts}`;
    wbStabilityBadge.classList.toggle("low", itemStability <= 1);

    wbProgressBadge.textContent = `損傷點：${ev.doneCount} / ${ev.total}`;
    wbProgressBadge.classList.toggle("done", ev.doneCount === ev.total);
    wbMatCostBadge.textContent = `耗材：${formatMoneyShort(materialSpent)}`;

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
            : "rate-zero");
    wbPriceValue.textContent = formatMoney(currentPrice);
    applyMoneyTierClass(wbPriceValue, currentPrice);

    const bonusItems = [];
    if (ev.comboMultBonus > 0) bonusItems.push({ val: ev.comboMultBonus, txt: `成色×${ev.comboMult} +${formatMoneyShort(ev.comboMultBonus)}` });
    if (ev.wonderBonus > 0) bonusItems.push({ val: ev.wonderBonus, txt: `奇觀 +${formatMoneyShort(ev.wonderBonus)}` });
    if (ev.critBonus > 0) bonusItems.push({ val: ev.critBonus, txt: `靈光 +${formatMoneyShort(ev.critBonus)}` });
    if (ev.royalBonus > 0) bonusItems.push({ val: ev.royalBonus, txt: `御用×1.3 +${formatMoneyShort(ev.royalBonus)}` });
    if (ev.engraverBonus > 0) bonusItems.push({ val: ev.engraverBonus, txt: `銘文 +${formatMoneyShort(ev.engraverBonus)}` });
    if (ev.craftEquipBonus > 0) bonusItems.push({ val: ev.craftEquipBonus, txt: `器具 +${formatMoneyShort(ev.craftEquipBonus)}` });
    if (ev.alchemyBonus > 0) bonusItems.push({ val: ev.alchemyBonus, txt: `煉成 +${formatMoneyShort(ev.alchemyBonus)}` });
    if (ev.salvageBonus > 0) bonusItems.push({ val: ev.salvageBonus, txt: `廢料 +${formatMoneyShort(ev.salvageBonus)}` });
    if (ev.richterBonus > 0) bonusItems.push({ val: ev.richterBonus, txt: `匠師 +${formatMoneyShort(ev.richterBonus)}` });
    if (ev.noteBonus > 0) bonusItems.push({ val: ev.noteBonus, txt: `秘傳 +${formatMoneyShort(ev.noteBonus)}` });
    if (ev.bondBonus > 0) bonusItems.push({ val: ev.bondBonus, txt: `舊識 +${formatMoneyShort(ev.bondBonus)}` });
    if (ev.eventPctBonus > 0) bonusItems.push({ val: ev.eventPctBonus, txt: `奇遇 +${formatMoneyShort(ev.eventPctBonus)}` });
    if (ev.itemConsBonus > 0) bonusItems.push({ val: ev.itemConsBonus, txt: `耗品 +${formatMoneyShort(ev.itemConsBonus)}` });
    if (ev.waveBonus > 0) bonusItems.push({ val: ev.waveBonus, txt: `溢價 +${formatMoneyShort(ev.waveBonus)}` });
    if (ev.waveBonus < 0) bonusItems.push({ val: Math.abs(ev.waveBonus), txt: `壓價 ${formatMoneyShort(ev.waveBonus)}` });
    bonusItems.sort((a, b) => b.val - a.val);
    const fullBonusList = bonusItems.map((x) => x.txt).join("、");
    const shortBonusList =
      bonusItems.length > 3
        ? `${bonusItems.slice(0, 3).map((x) => x.txt).join("、")} 等${bonusItems.length}項`
        : fullBonusList;
    const bonusStr = shortBonusList ? `（${shortBonusList}）` : "";
    wbProfitLine.title = fullBonusList ? `完整加成明細：${fullBonusList}` : "";

    if (ev.doneCount < ev.total) {
      btnConfirmWork.disabled = true;
      btnConfirmWork.textContent = "💰 敲定收銀";
      wbSummaryText.textContent = `還差 ${ev.total - ev.doneCount} 處損傷點待修復`;
      wbProfitLine.textContent = `預估淨利：${formatSignedMoney(ev.estNet)}${bonusStr}`;
      wbProfitLine.className = "wb-profit-line" + (ev.estNet < 0 ? " neg" : "");
    } else {
      btnConfirmWork.disabled = false;
      const tier = getComboTier(orderCombo);
      if (ev.dealChance === 0) {
        btnConfirmWork.textContent = "⚠️ 強行開價（0%）";
        wbProfitLine.textContent = "⚠️ 開價過高，客人鐵定直接棄單走人！";
        wbProfitLine.className = "wb-profit-line neg";
        wbSummaryText.textContent = `建議按 −${formatMoneyShort(activePriceStep)} 降價再收銀！`;
      } else if (ev.dealChance < 100) {
        btnConfirmWork.textContent = `💰 試探開價收銀（${ev.dealChance}%）`;
        wbProfitLine.textContent = `成交淨利：${formatSignedMoney(ev.estNet)}${bonusStr}`;
        wbProfitLine.className = "wb-profit-line" + (ev.estNet < 0 ? " neg" : "");
        wbSummaryText.textContent = `高價議價中：有 ${100 - ev.dealChance}% 風險遭拒；若談成將進一步抬升成色倍率！`;
      } else {
        btnConfirmWork.textContent = "💰 敲定收銀（100%）";
        wbProfitLine.textContent = `預估淨利：${formatSignedMoney(ev.estNet)}${bonusStr}`;
        wbProfitLine.className = "wb-profit-line" + (ev.estNet < 0 ? " neg" : "");
        wbSummaryText.textContent =
          orderCombo >= 2 && tier
            ? `${tier.label} ×${tier.multiplier} 已成！可穩穩收銀，或試探更高報價`
            : ev.allPerfect
              ? "零失誤完美修復（預算 +8%）！可穩穩敲定收銀"
              : `修補完成（瑕疵折價 -${ev.qualityPenaltyPct}%），確認報價後即可收銀`;
      }
    }
  }

  function getRarityMeta(rarity) {
    return (
      RARITY_META[rarity] || {
        code: "★",
        stars: "★",
        badge: "★ 一般",
        category: "魔導具"
      }
    );
  }

  function openItemCardModal({ rarity, badgeOverride, art, title, meta, effectHtml, lore }) {
    const r = rarity || "common";
    const rMeta = getRarityMeta(r);
    icCardFrame.className = `ic-card rarity-${r}`;
    icRarityPill.className = `rarity-pill rarity-${r}`;
    icRarityPill.textContent = badgeOverride || rMeta.badge;
    icArtImg.src = art || ASSETS.eq_monocle || "";
    icArtImg.alt = title || "魔導具示意圖";
    icTitle.textContent = title || "";
    icMeta.textContent = meta || rMeta.category;
    icEffectBox.innerHTML = effectHtml || "";
    icLoreBox.textContent = lore || "";
    itemCardModal.classList.remove("hidden");
    SoundEngine.playSfx("tick");
  }

  function closeItemCardModal() {
    itemCardModal.classList.add("hidden");
  }

  function inspectUpgradeCard(upg) {
    const rMeta = getRarityMeta(upg.rarity);
    const owned = hasOwned(upg.id);
    const equipped = hasEquipped(upg.id);
    const effCost = getUpgradeEffectiveCost(upg);
    const isOnSale = !owned && effCost < upg.cost;
    const fold = Math.round(nightDiscountRate * 10);
    const priceLabel = isOnSale
      ? `今夜 ${fold} 折特惠 ${formatMoney(effCost)}（原價 ${formatMoney(upg.cost)}）`
      : `售價 ${formatMoney(upg.cost, { full: true })}`;
    const statusText = equipped ? "已裝備於工作台" : owned ? "已購入（未裝備）" : "未購入";
    openItemCardModal({
      rarity: upg.rarity || "r",
      art: upg.art,
      title: upg.name,
      meta: `${rMeta.category} ｜ ${priceLabel} ｜ ${statusText}`,
      effectHtml: `<div><strong>工坊效用：</strong>${upg.desc}</div>${upg.artisanNote ? `<div class="ic-effect-syn">📜 匠師札記：${upg.artisanNote}</div>` : ""}`,
      lore: upg.lore || upg.shortLore || ""
    });
  }

  function inspectCustomerItem(customer) {
    const rarity = activeRarity || customer.rarity || "common";
    const rMeta = getRarityMeta(rarity);
    const badgeOverride = hiddenAppraisal
      ? customer.rarity === "legendary"
        ? "★★★★+ 傳說真品"
        : `${rMeta.badge} ‧ 鑑定升階`
      : rMeta.badge;
    const faultsList = activeFaults.length ? activeFaults : customer.faults;
    const overloadCnt = faultsList.filter((f) => f.overload).length;
    const frostCnt = faultsList.filter((f) => f.frost).length;
    const resCnt = faultsList.filter((f) => f.resonance).length;
    const hazardTags = [];
    if (overloadCnt > 0) hazardTags.push(`⚡ 優先過載 ×${overloadCnt}`);
    if (frostCnt > 0) hazardTags.push(`❄️ 雙層霜蝕 ×${frostCnt}`);
    if (resCnt > 0) hazardTags.push(`🌀 秘傳共振 ×${resCnt}`);
    const hazardText = hazardTags.length ? hazardTags.join(" ／ ") : "無特殊危險詞條（基礎修繕）";
    const eco = getRarityEco(customer.rarity);
    const indemnityNote =
      eco.breakIndemnityRate > 0
        ? ` ｜ 損毀賠償 ${Math.round(eco.breakIndemnityRate * 100)}%`
        : "";
    const appraisalNote = hiddenAppraisal
      ? `<div class="ic-effect-syn" style="color:#96e4ff;">💎 隱藏古紋已鑑定！品質升階，估值自 ${formatMoney(customer.suggestPrice)} 暴漲至 ${formatMoney(activeSuggestPrice)}（+${formatMoney(appraisalJumpSilver)}）！</div>`
      : "";
    openItemCardModal({
      rarity,
      badgeOverride,
      art: customer.itemArt || ASSETS.item_wood_staff,
      title: customer.itemName,
      meta: `${rMeta.category} ｜ 委託人：${customer.guestName}`,
      effectHtml: `<div><strong>委託難度：</strong>穩定度 ♥×${customer.stability || 3} ｜ 損傷點 ${faultsList.length} 處 ｜ 建議報價 ${formatMoney(activeSuggestPrice)}${indemnityNote}</div><div class="ic-effect-syn">危險詞條：${hazardText}</div>${appraisalNote}`,
      lore: customer.itemCodexLore || customer.itemLore || ""
    });
  }

  function openWorkbench(customer) {
    phase = "workbench";
    updateChatButtonVisibility();
    activeCustomer = customer;
    activeFaults = customer.faults.map((f) => ({ ...f }));
    selectedTool = TOOLS[0];
    const baseStab =
      activeWave.id === "relic_revival"
        ? Math.max(2, (customer.stability || 3) - 1)
        : customer.stability || 3;
    maxStability = baseStab + (hasEquipped("grounding") ? 1 : 0);
    itemStability = maxStability;
    hadAnyError = false;
    materialSpent = 0;
    freeNextAction = false;
    manaUses = 0;
    salvageBonus = 0;
    zeroLossPerfectCount = 0;
    critBonus = 0;
    critCount = 0;
    orderCombo = 0;
    wonderBonus = 0;
    wonderTriggeredCount = 0;
    tempCritChainBonus = 0;
    tempHaggleChainBonus = 0;
    damperCritBoost = 0;
    earthShieldCharges = 0;
    earthAutoCritNext = false;
    earthMasteryBonusPct = 0;
    earthCostDiscount = false;
    earthStormBoost = 0;
    earthSilverBonus = 0;
    earthClampCritBoost = 0;
    gazeCritCharges = 0;
    gazeCritPower = 0;
    gazeMasteryCritFee = false;
    revealedFogIndices = [];
    bargainUsed = false;
    bargainLevelUsed = 0;
    manaRefluxAwarded = false;
    stardustActive = false;
    clearManaDeltaTag();
    anchorActive = false;
    brandyActive = false;
    pineResinActive = false;
    mintChargesLeft = 0;
    sealWaxActive = false;
    waxLampShieldUsed = false;
    tuningBonus = 0;
    streetCraftBonus = 0;
    streetCraftTriggered = false;
    earthResManaRefunded = false;
    consumableBonusSilver = 0;

    // Era Wave: Imperial Multi-Frequency Resonance Crystal manifestation
    if (activeWave.id === "resonance_tech") {
      const resTarget =
        activeFaults.find((f) => !f.overload) || activeFaults[activeFaults.length - 1];
      if (resTarget) resTarget.resonance = true;
    }

    const ws = getWeatherStatus(activeWeather, tonightPrepared);
    fogObscured = activeWeather.id === "manafog" && !ws.mitigated;

    // 1. Roll Hidden Appraisal FIRST so true rarity-leap pricing is active for everything!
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

    // Sync dynamic price stepper buttons with this item's rarity scale!
    const stepStr = formatMoneyShort(activePriceStep);
    btnPriceDown.textContent = `−${stepStr}`;
    btnPriceUp.textContent = `＋${stepStr}`;
    btnPriceDown.setAttribute("aria-label", `降價 ${formatMoney(activePriceStep)}`);
    btnPriceUp.setAttribute("aria-label", `漲價 ${formatMoney(activePriceStep)}`);

    let openAlert = "";
    let openAlertMode = "";

    // 2. Environmental Opening Checks (Debuff vs Prepped Probabilistic Inversion!)
    if (activeWeather.id === "blizzard" && !ws.mitigated) {
      if (Math.random() * 100 < (activeWeather.debuffChance || 45)) {
        const target = activeFaults.find((f) => !f.frost && !f.overload) || activeFaults.find((f) => !f.frost);
        if (target) {
          target.frost = true;
          openAlert = "❄️ 北境極寒白霧滲入！1 處損傷臨時結出雙層霜蝕，且樹脂硬化耗材 +1 階！";
          openAlertMode = "danger";
        }
      }
    } else if (activeWeather.id === "manafog") {
      if (!ws.mitigated) {
        openAlert = "🔮 魔霧遮蔽藍圖（???），隱藏古紋鑑定率降至 0%！請事前備料或裝備單片鏡。";
        openAlertMode = "danger";
      } else if (Math.random() * 100 < ws.wonderChance) {
        wonderTriggeredCount += 1;
        const wGain = calcPctValue(activeWeather.wonderBonusPct || 20, 12);
        wonderBonus += wGain;
        tempCritChainBonus += activeWeather.wonderCritChain || 15;
        bumpCombo("🔭 破霧星紋", true);
        flashRune("icefire");
        SoundEngine.playSfx("rune");
        showEpicBanner(
          `ARCANE FOG INVERSION (${ws.wonderChance}%) // 破霧奇觀`,
          `🔭 破霧星紋發動！霧光奇珍 +${formatMoney(wGain)}・靈光 +15%`,
          "storm"
        );
        openAlert = `🔭 【破霧星紋】發動（${ws.wonderChance}%）！霧中星塵顯現奇珍 +${formatMoney(wGain)}、靈光 +15%！`;
        openAlertMode = "synergy";
      }
    } else if (activeWeather.id === "taxrain") {
      if (!ws.mitigated) {
        openAlert = "☔ 查稅雨夜氣氛低迷：未準備茶席導致客人預算 -18%、偏高價議價率 -25%！";
        openAlertMode = "danger";
      } else if (Math.random() * 100 < ws.wonderChance) {
        wonderTriggeredCount += 1;
        const wGain = calcPctValue(activeWeather.wonderBonusPct || 20, 12);
        wonderBonus += wGain;
        tempHaggleChainBonus += activeWeather.wonderHaggleChain || 15;
        bumpCombo("🍵 雨夜沙龍", true);
        flashRune();
        SoundEngine.playSfx("bell");
        showEpicBanner(
          `RAINY SALON (${ws.wonderChance}%) // 雨夜奇觀`,
          `🍵 雨夜沙龍發動！茶席賞金 +${formatMoney(wGain)}・議價率 +15%`,
          ""
        );
        openAlert = `🍵 【雨夜沙龍】發動（${ws.wonderChance}%）！客人賞金 +${formatMoney(wGain)}、議價成交率 +15%！`;
        openAlertMode = "synergy";
      }
    }

    const autoDecodeResonance = hasNote("resonance_damper") || hasSynergy("zero_loss") || hasEquipped("tuning_fork");
    faultStates = activeFaults.map((f) => ({
      hitsLeft: f.frost ? 2 : 1,
      done: false,
      perfect: true,
      crit: false,
      lightningFixed: false,
      resonanceDecoded: autoDecodeResonance
    }));

    const hasUndecodedResonance = activeFaults.some(
      (f, i) => f.resonance && !faultStates[i].resonanceDecoded
    );
    if (hasUndecodedResonance && !openAlert) {
      openAlert = "🌀 杖身浮現陌生的「秘傳共振」雙頻微光——貿然硬敲恐遭反震！";
      openAlertMode = "danger";
    }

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
    wbBlueprintHint.textContent = fogObscured
      ? "【濃霧遮蔽】未帶澄明燈油或單片鏡，節點標記被魔霧遮蔽（???）！"
      : hasUndecodedResonance
        ? "【新型共振】圖面出現「🌀秘傳共振」，建議先以「👁️魔力凝視」看穿或「🪨操縱大地」鎮壓！"
        : hasEquipped("monocle")
          ? "【單片鏡生效】圖面已顯示建議工具；若有「⚡優先」請務必先穩壓！"
          : "選擇工具點擊損傷點；遇到「⚡優先」請務必先處理，免得過載反噬！";

    if (hiddenAppraisal) {
      bumpCombo("💎 隱藏古紋鑑定", false);
      SoundEngine.playSfx("rune");
      flashRune();
      const tier = getComboTier(orderCombo);
      const jumpTxt = `${formatMoney(customer.suggestPrice)} → ${formatMoney(activeSuggestPrice)}`;
      openAlert =
        orderCombo >= 2 && tier
          ? `${tier.label} ×${tier.multiplier}！隱藏古紋與天時奇觀雙重共鳴（估價躍升 ${jumpTxt}）！`
          : `💎 隱藏古紋鑑定成功（${appChance}%）！品質升階，估值暴漲 +${formatMoney(appraisalJumpSilver)}（${jumpTxt}）！`;
      openAlertMode = "synergy";
      showToast(`💎 隱藏古紋升階！估價躍升 ${jumpTxt}`, "synergy");
    }

    setWorkbenchAlert(openAlert, openAlertMode);
    renderWorkbenchSynergies();
    renderWorkbenchTools();
    renderRichterActions();
    renderWorkbenchConsumables();
    renderWorkbenchSvg();
    refreshWorkbenchStatus();
    workbenchOverlay.classList.remove("hidden");
  }

  wbItemThumbBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (activeCustomer) inspectCustomerItem(activeCustomer);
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
    const dynamicMaxPrice = Math.max(
      activeMaxPrice,
      snapToStep(ev.effMax * 1.4, activePriceStep)
    );
    currentPrice = Math.min(dynamicMaxPrice, currentPrice + activePriceStep);
    refreshWorkbenchStatus();
  });

  btnConfirmWork.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!activeCustomer) return;
    let ev = evaluateMoodAndProfit();
    if (ev.doneCount < ev.total) return;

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
      ev = evaluateMoodAndProfit(orderCombo);
    }

    if (!dealSuccess) {
      net = -materialSpent;
      reactionLine = activeCustomer.reactAngry;
      SoundEngine.playSfx("error");
      showToast(
        ev.dealChance > 0
          ? `🎲 議價失手（${ev.dealChance}% 未中）虧損 ${formatMoney(materialSpent)}`
          : `棄單虧損 ${formatMoney(materialSpent)}`,
        "negative"
      );
      historyLog.push({
        type: "choice",
        speaker: `交易破局｜${activeCustomer.guestName}`,
        text: `開價 ${formatMoney(currentPrice)}（成交率 ${ev.dealChance}%）遭拒，損失耗材 ${formatMoney(materialSpent)}`
      });
    } else {
      // High-price haggle success subtly elevates masterwork prestige (+1 internal resonance tier)
      let isHighPriceWin = false;
      if (!bargainFallbackSaved && ev.dealChance < 100) {
        isHighPriceWin = true;
        bumpCombo("高價議價成交", true);
        ev = evaluateMoodAndProfit(orderCombo);
        if (orderCombo >= 3) {
          Particles.triggerLightning();
          flashRune("lightning");
          SoundEngine.playSfx("thunder");
          triggerShake();
          const tier = getComboTier(orderCombo);
          showEpicBanner(
            `MASTERWORK DEAL // 名作高價落槌`,
            `${tier ? `${tier.label} ×${tier.multiplier}` : "✦ 逸品成交"}・客人折服買單（${formatSignedMoney(ev.estNet)}）`,
            "storm"
          );
        }
      }

      net = ev.estNet;
      if (orderCombo >= 3) nightMasterworks += 1;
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
      if (coffeeOrdersLeft > 0) coffeeOrdersLeft -= 1;

      SoundEngine.playSfx("coin");
      const tier = getComboTier(orderCombo);
      const tierStr = orderCombo >= 2 && tier ? `｜${tier.label} ×${tier.multiplier}` : "";
      const rankUpNote =
        nextRank.level > prevRank.level ? `｜晉升 ${nextRank.label}！` : "";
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
        text: `${activeCustomer.itemName}（收 ${formatMoneyShort(currentPrice)} + 加成 ${formatMoneyShort(ev.totalBonus)} - 耗材 ${formatMoneyShort(materialSpent)} → 淨利 ${formatSignedMoney(net)}${tierStr}${isHighPriceWin ? `｜${ev.dealChance}% 議價成交` : ""}）`
      });
    }

    if (!dealSuccess && coffeeOrdersLeft > 0) coffeeOrdersLeft -= 1;

    lastOrderSucceeded = dealSuccess;
    gameState.vault = Math.max(0, gameState.vault + net);
    nightNet += net;
    saveState();
    refreshHud();

    const bondTag = isGuestEpicComplete(activeCustomer.guestKey) ? " ‧ ✦舊識" : "";
    applyPortraits("richter_dim", activeCustomer.guestKey);
    showDialogueLine(`${activeCustomer.guestName}${bondTag}`, reactionLine);
    updateChatButtonVisibility();
  });

  // ==========================================================================
  // Night Loop, Milestone Vignettes & 3-Slot Loadout Shop
  // ==========================================================================
  function startNight(nightNum) {
    gameState.night = nightNum;
    currentNightCfg = getNightConfig(nightNum);
    nightQueue = [...currentNightCfg.orders];
    customerIdx = 0;
    nightNet = 0;
    nightMasterworks = 0;
    nightBrokenCount = 0;
    pendingDecodeOpen = false;
    pendingClosure = false;
    nightEventBuff = null;
    nightEventPending = nightNum >= 2 && RANDOM_EVENTS.length > 0;

    // Initialize Richter's Nightly Mana, Rank Passive, Decoded Notes & Closing Routine Effect
    activeNightRoutine = nightNum > 1 ? gameState.selectedRoutine || "coffee" : null;
    nightBonusMaxMana = activeNightRoutine === "meditate" ? 1 : 0;
    richterMaxMana = getEffectiveMaxMana();
    richterMana = richterMaxMana;
    clearManaDeltaTag();
    coffeeOrdersLeft = activeNightRoutine === "coffee" ? 2 : 0;
    if (activeNightRoutine === "ledger") {
      gameState.ledgerDiscountReady = true;
    }
    freeFirstActionUsed = false;
    firstEarthDiscountUsed = false;
    clampFreeFixesLeft = hasNote("clamp_array") ? 2 : 0;

    // Activate tonight's environmental weather & subtle era wave
    const weatherId = gameState.nextWeatherId || pickWeatherForNight(nightNum);
    activeWeather = getWeatherById(weatherId);
    tonightPrepared = Boolean(gameState.preparedWeatherId && gameState.preparedWeatherId === activeWeather.id);
    gameState.preparedWeatherId = null;
    Particles.setMode(activeWeather.particleMode || "rain");

    const waveId = gameState.nextWaveId || pickWaveForNight(nightNum);
    activeWave = getWaveById(waveId);

    saveState();
    refreshHud();

    nightEndOverlay.classList.remove("active");
    decodeModal.classList.add("hidden");
    closureModal.classList.add("hidden");
    if (eventModal) eventModal.classList.add("hidden");
    hudBar.classList.remove("hidden");
    dialogueWrap.classList.remove("hidden");

    const ws = getWeatherStatus(activeWeather, tonightPrepared);
    const weatherBannerNote = ws.isCalm
      ? `目標 ${formatMoney(currentNightCfg.quota, { full: true })}`
      : ws.mitigated
        ? `${activeWeather.icon} ${activeWeather.name}（已準備・逆轉 ${ws.wonderChance}%）`
        : `${activeWeather.icon} ${activeWeather.name}（未準備減益中！）`;
    showBanner(`NIGHT ${String(nightNum).padStart(2, "0")} // ${weatherBannerNote}`, currentNightCfg.title);

    phase = "nightIntro";
    updateChatButtonVisibility();
    applyPortraits("richter", "none");
    let opening = currentNightCfg.openingLine;
    if (activeWave.nightAtmosphere) {
      opening += `\n${activeWave.nightAtmosphere}`;
    }
    if (!ws.isCalm) {
      opening += ws.mitigated
        ? `\n【${activeWeather.icon} ${activeWeather.name}】事前準備已完成！今晚可避開環境減益，並有 ${ws.wonderChance}% 機率引出「${activeWeather.wonderName}」，令魔導具成色大幅昇華！`
        : `\n【⚠️ ${activeWeather.icon} ${activeWeather.name}】未做環境防備：${activeWeather.debuffShort}！`;
    }
    if (activeNightRoutine) {
      const rObj = RICHTER_ROUTINES.find((r) => r.id === activeNightRoutine);
      if (rObj) opening += `\n【利希塔整備】${rObj.icon} ${rObj.name}生效：${rObj.desc}`;
    }
    showDialogueLine("旁白", opening);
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

    // Pre-roll night-scaled cash values and half-price equipment offer!
    const evScale = getEventScale(gameState.night);
    const evMoney = {
      small: 25 * evScale,
      med: 45 * evScale,
      bundle: 30 * evScale,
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
            hintText = `原價 ${formatMoney(peddlerItem.cost)}！機緣 5 折直接入手並自動納入收藏（${peddlerItem.desc}）。`;
            if (gameState.vault < peddlerHalfCost) {
              disabled = true;
              hintText += "（目前金庫不足）";
            }
          } else {
            labelText = `💰 ${formatMoney(evMoney.bundle)} 收購商隊秘藏組`;
            hintText = `工坊設備已全數收藏！花 ${formatMoney(evMoney.bundle)} 換 2 件隨機耗品＋今夜靈光 +10%。`;
            if (gameState.vault < evMoney.bundle) disabled = true;
          }
        } else if (ch.id === "ask_news") {
          hintText = `穩妥獲得 +${formatMoney(evMoney.small)} 茶資，並獲贈 1 份『🌿 薄荷醒神鼻煙』留待急用。`;
        }
      } else if (evObj.id === "association_notes" && ch.id === "study_gamble") {
        hintText = `70% 領悟「今夜全場匠心靈光 +15%」並獲贈『🧪 星塵濃縮魔粉』；30% 遭殘壓震傷令今夜魔力 -1 ◆（仍得 +${formatMoney(evMoney.small)} 廢紙回收費）。`;
      } else if (evObj.id === "nameless_chest") {
        if (ch.id === "force_open") {
          hintText = `65% 直接免費開出 1 件未持有工坊設備（含 SR／SSR！全滿則得 +${formatMoney(evMoney.jackpot)}＋⚡封雷瓶）；35% 震損工具虧 ${formatMoney(evMoney.penalty)}，仍撿出『🪨 矮人岩心定錨』。`;
        } else {
          hintText = `安全穩妥獲得 +${formatMoney(evMoney.med)}，並順手裝入 1 件隨機臨場消耗品。`;
        }
      } else if (evObj.id === "denken_gift" && ch.id === "display_window") {
        hintText = `若門前夜燈曾熄滅則立刻重燃 1 盞！滿燈時直接得 +${formatMoney(evMoney.med)} 且今夜全體客人預算 +12%。`;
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
          SoundEngine.playSfx("coin");
          summary = `機緣 5 折收下【${peddlerItem.name}】（-${formatMoney(peddlerHalfCost)}）！`;
        } else if (gameState.vault >= m.bundle) {
          gameState.vault -= m.bundle;
          const c1 = addConsWithFeedback(pickRandomConsumableId());
          const c2 = addConsWithFeedback(pickRandomConsumableId());
          nightEventBuff = { label: "行商秘訣：靈光+10%", critMod: 10 };
          SoundEngine.playSfx("coin");
          summary = `換得 ${c1}、${c2} 與今夜靈光 +10%！`;
        }
      } else if (choiceId === "trade_consumables") {
        const id1 = pickRandomConsumableId();
        const id2 = pickRandomConsumableId([id1]);
        const r1 = addConsWithFeedback(id1);
        const r2 = addConsWithFeedback(id2);
        SoundEngine.playSfx("rune");
        summary = `換得臨場耗品：${r1}、${r2}！`;
      } else {
        gameState.vault += m.small;
        const r1 = addConsWithFeedback("mint_snuff");
        SoundEngine.playSfx("coin");
        summary = `獲得 +${formatMoney(m.small)} 茶資與 ${r1}！`;
      }
    } else if (evObj.id === "association_notes") {
      if (choiceId === "study_gamble") {
        if (Math.random() < 0.7) {
          nightEventBuff = { label: "殘頁領悟：靈光+15%", critMod: 15 };
          const r1 = addConsWithFeedback("stardust_powder");
          SoundEngine.playSfx("rune");
          flashRune();
          summary = `解析成功！今夜全場靈光 +15%，並獲贈 ${r1}！`;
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
        summary = `今夜全場修繕耗材降 1 階，並獲贈 ${r1}！`;
      }
    } else if (evObj.id === "nameless_chest") {
      if (choiceId === "force_open") {
        if (Math.random() < 0.65) {
          const unowned = UPGRADES.filter((u) => !hasOwned(u.id));
          if (unowned.length > 0) {
            const pick = unowned[Math.floor(Math.random() * unowned.length)];
            grantEquipmentById(pick.id);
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
          gameState.vault = Math.max(0, gameState.vault - m.penalty);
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
        const maxL = CONFIG.maxLanterns || 3;
        if ((gameState.lanterns || 0) < maxL) {
          changeLanterns(1, "老友茶罐招徠街頭目光，門前夜燈重燃");
          summary = "門前夜燈立刻重燃 +1 盞！";
        } else {
          gameState.vault += m.med;
          nightEventBuff = { label: "故人茶香：預算+12%", budgetPct: 12 };
          summary = `滿燈加旺！獲得 +${formatMoney(m.med)} 且今夜全體客人預算 +12%！`;
        }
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
          summary = `以 ${formatMoney(m.bundle)} 入手雙王牌耗品：${r1}、${r2}！`;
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

    historyLog.push({
      type: "choice",
      speaker: `夜間機緣｜${evObj.title}`,
      text: summary
    });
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

    activeChatMeta = {
      guestKey,
      nextProg: prog + 1,
      chronicle: chr,
      act
    };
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
    pendingDecodeOpen = false;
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
    if (pendingDecodeOpen) {
      pendingDecodeOpen = false;
      openDecodeModal();
      return;
    }
    openNightEndOverlay();
  }

  function checkEndOfNightVignette() {
    // 1. Mid-night total lantern loss -> Era closure immediately
    if ((gameState.lanterns || 0) <= 0) {
      triggerShopClosure();
      return;
    }

    const passed = nightNet >= currentNightCfg.quota;
    if (!passed) {
      const remaining = changeLanterns(-1, `第 ${gameState.night} 夜未達基準，街頭客源流向對街白塔`);
      showToast(
        remaining <= 0
          ? "🕯️ 門前最後一盞夜燈熄滅……"
          : `🕯️ 未達目標！門前夜燈熄滅 1 盞（剩 ${remaining} 盞）`,
        "negative"
      );
      if (remaining <= 0) {
        triggerShopClosure();
        return;
      }
    } else {
      // Rekindle 1 dimmed lantern on strong performance
      const maxL = CONFIG.maxLanterns || 3;
      if (
        gameState.lanterns < maxL &&
        (nightNet >= Math.round(currentNightCfg.quota * 1.2) || nightMasterworks >= 1)
      ) {
        const afterL = changeLanterns(1, "佳績驚動奧伊薩斯特街頭，客源回流");
        showToast(`🏮 口碑回溫！門前夜燈重燃至 ${afterL} 盞`, "synergy");
      }

      // Check if an Era Wave was overcome and Richter can reverse-engineer a new Secret Note!
      const unlearnedNotes = DECODED_NOTES.filter((n) => !hasNote(n.id));
      if (activeWave.id !== "quiet" && unlearnedNotes.length > 0) {
        pendingDecodeOpen = true;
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

  function openDecodeModal() {
    const unlearned = DECODED_NOTES.filter((n) => !hasNote(n.id));
    if (unlearned.length === 0) {
      openNightEndOverlay();
      return;
    }

    phase = "decode";
    hideEpicBanner();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    applyPortraits("richter", "none");

    // Prioritize tonight's matched wave note first, then up to 2 others
    const matched = unlearned.find((n) => n.waveId === activeWave.id);
    const others = unlearned.filter((n) => n !== matched);
    const pool = matched ? [matched, ...others.slice(0, 2)] : unlearned.slice(0, 3);

    decodeTitle.textContent = `解析「${activeWave.name}」的時代門道`;
    decodeSubtitle.textContent =
      "「人類的魔法本來就是拿來解析與改寫的。」頂過今夜衝擊後，請擇一寫入利希塔的匠師手札（本輪永久生效）：";
    decodeChoices.innerHTML = "";

    pool.forEach((note) => {
      const isDirectMatch = note.waveId === activeWave.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.decodeNote = note.id;
      btn.className = "decode-choice-btn";
      btn.innerHTML = `
        <div class="dc-top">
          <span class="dc-name">${note.icon} ${note.name}</span>
          ${isDirectMatch ? `<span class="dc-badge">今夜實戰解析</span>` : ""}
        </div>
        <div class="dc-short">${note.short}</div>
        <div class="dc-desc">${note.desc}</div>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!hasNote(note.id)) gameState.decodedNotes.push(note.id);
        saveState();
        SoundEngine.playSfx("rune");
        flashRune("icefire");
        historyLog.push({
          type: "choice",
          speaker: "逆向解析新秘傳",
          text: `習得【${note.name}】— ${note.desc}`
        });
        showToast(`📖 已寫入匠師手札：【${note.name}】`, "synergy");
        decodeModal.classList.add("hidden");
        openNightEndOverlay();
      });
      decodeChoices.appendChild(btn);
    });

    decodeModal.classList.remove("hidden");
  }

  function openClosureModal() {
    phase = "closure";
    hideEpicBanner();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    decodeModal.classList.add("hidden");
    applyPortraits("none", "none");

    const carryRepaired = Math.floor(gameState.repairedCount * 0.5);
    const carryRank = getRankData(carryRepaired);
    const learnedNotes = (gameState.decodedNotes || [])
      .map((id) => getNoteById(id))
      .filter(Boolean);

    closureSummary.textContent = `在後起之秀與時代巨輪的夾擊下，第 ${gameState.legacyRuns || 1} 回開業的街角夜燈全數熄滅。金庫積蓄與店鋪設備將歸零重來——但利希塔仍保留了半數實戰眼界（重開資歷：${carryRank.label}，累計 ${carryRepaired} 件底氣）與看懂街頭風聲的直覺。`;

    closureNoteChoices.innerHTML = "";
    closureSelectedNoteId = learnedNotes.length > 0 ? learnedNotes[0].id : null;

    if (learnedNotes.length === 0) {
      closureCarryLabel.textContent = "尚未解析出新時代秘傳筆記（下一輪頂過時代浪潮後即可解析傳承）";
    } else {
      closureCarryLabel.textContent = "請選擇 1 條帶往下一輪的「解析秘傳筆記」：";
      learnedNotes.forEach((note) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.carryNote = note.id;
        btn.className = "decode-choice-btn" + (closureSelectedNoteId === note.id ? " selected" : "");
        btn.innerHTML = `
          <div class="dc-top">
            <span class="dc-name">${note.icon} ${note.name}</span>
            <span class="dc-badge">可攜帶傳承</span>
          </div>
          <div class="dc-short">${note.short}</div>
          <div class="dc-desc">${note.desc}</div>
        `;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          closureSelectedNoteId = note.id;
          SoundEngine.playSfx("tick");
          closureNoteChoices.querySelectorAll(".decode-choice-btn").forEach((el) => {
            el.classList.toggle("selected", el.dataset.carryNote === note.id);
          });
        });
        closureNoteChoices.appendChild(btn);
      });
    }

    closureModal.classList.remove("hidden");
  }

  function renderRumorWhisper(waveId) {
    if (!rumorWhisperBar || !rumorWhisperText) return;
    const wave = getWaveById(waveId);
    if (!wave || wave.id === "quiet" || !wave.rumors || wave.rumors.length === 0) {
      rumorWhisperBar.classList.add("hidden");
      return;
    }
    const idx = (gameState.night + (gameState.legacyRuns || 1)) % wave.rumors.length;
    rumorWhisperText.textContent = wave.rumors[idx];
    rumorWhisperBar.classList.remove("hidden");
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
      if (activeTab === "prep") {
        btnQuickGoShop.textContent = "🧰 前往工坊配裝 →";
        btnQuickGoShop.dataset.targetTab = "shop";
        btnQuickGoShop.classList.remove("hidden");
      } else if (activeTab === "chronicles") {
        btnQuickGoShop.textContent = "🧰 前往工坊配裝 →";
        btnQuickGoShop.dataset.targetTab = "shop";
        btnQuickGoShop.classList.remove("hidden");
      } else {
        btnQuickGoShop.textContent = "← 返回盤點整備";
        btnQuickGoShop.dataset.targetTab = "prep";
        btnQuickGoShop.classList.remove("hidden");
      }
    }
    if (activeTab === "chronicles" && neChroniclesMount) {
      renderChroniclesInto(neChroniclesMount);
    }
    const stageEl = document.querySelector(".ne-tab-stage");
    if (stageEl) stageEl.scrollTop = 0;
  }

  function renderNightEndTabPills() {
    const nextWeather = getWeatherById(gameState.nextWeatherId || pickWeatherForNight(nextNightToPlay));
    const isPrepped = gameState.preparedWeatherId === nextWeather.id;
    const ws = getWeatherStatus(nextWeather, isPrepped);
    if (neTabPrepStatus) {
      if (ws.isCalm || ws.mitigated) {
        neTabPrepStatus.textContent = "已備妥";
        neTabPrepStatus.className = "ne-tab-pill ok";
      } else {
        neTabPrepStatus.textContent = "待備料";
        neTabPrepStatus.className = "ne-tab-pill warn";
      }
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

  function renderDecodedNotesLedger() {
    if (!neDecodedNotesRow) return;
    const notes = (gameState.decodedNotes || []).map((id) => getNoteById(id)).filter(Boolean);
    neDecodedNotesRow.innerHTML = "";
    if (notes.length === 0) {
      neDecodedNotesRow.innerHTML =
        `<span class="ne-decoded-empty">尚未解析新時代秘傳（頂過時代浪潮夜後即可逆向解析）</span>`;
      return;
    }
    notes.forEach((n) => {
      const chip = document.createElement("span");
      chip.className = "ne-note-chip";
      chip.title = n.desc;
      chip.innerHTML = `<strong>${n.icon} ${n.name}</strong><span>${n.short}</span>`;
      neDecodedNotesRow.appendChild(chip);
    });
  }

  function openNightEndOverlay() {
    phase = "nightEnd";
    hideEpicBanner();
    updateChatButtonVisibility();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    decodeModal.classList.add("hidden");
    closureModal.classList.add("hidden");
    applyPortraits("none", "none");

    const passed = nightNet >= currentNightCfg.quota;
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
    neVaultTotal.textContent = formatMoney(gameState.vault);
    applyMoneyTierClass(neVaultTotal, gameState.vault);
    neRepairedTotal.textContent = `${gameState.repairedCount} 件`;
    renderLanternOrbs(neLanternStatus, gameState.lanterns);

    btnNextNight.textContent = passed
      ? `▶ 挑戰第 ${nextNightToPlay} 夜（目標 ${formatMoney(nextCfg.quota)}）`
      : `↻ 調整案頭器具・重戰第 ${gameState.night} 夜`;

    // Pick tomorrow's environmental hazard forecast & subtle street rumor for next era wave
    gameState.nextWeatherId = pickWeatherForNight(nextNightToPlay);
    gameState.nextWaveId = pickWaveForNight(nextNightToPlay, activeWave.id);
    gameState.preparedWeatherId = null;

    // Apply Ledger 7-折 discount if earned, else default 8-折 caravan clearance
    nightDiscountRate = gameState.ledgerDiscountReady ? 0.7 : PROB.caravanDiscountRate;
    gameState.ledgerDiscountReady = false;
    saveState();

    // Roll tonight's 3 serendipitous merchant offers + 2 consumable supplies (instead of static all-6 shelf!)
    shopRerollUsed = false;
    rollSerendipitousShopOffers();

    renderRumorWhisper(gameState.nextWaveId);
    renderLoadoutAndUpgrades();
    setNightEndTab("prep");
    nightEndOverlay.classList.add("active");
  }

  function renderRichterRoutineBar() {
    if (!richterRoutineBar || !routineBtnGroup || !rankPerkBadge) return;
    const rank = getRankData(gameState.repairedCount);
    rankPerkBadge.textContent = `${rank.label} ‧ ${rank.perkShort}`;
    rankPerkBadge.title = rank.perkDesc;

    routineBtnGroup.innerHTML = "";
    RICHTER_ROUTINES.forEach((rt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.routine = rt.id;
      const isSelected = (gameState.selectedRoutine || "coffee") === rt.id;
      btn.className = "routine-btn" + (isSelected ? " active" : "");
      btn.innerHTML = `
        <div class="rt-head">
          <span class="rt-name">${rt.icon} ${rt.name}</span>
          <span class="rt-short">${rt.short}</span>
        </div>
        <div class="rt-desc">${rt.desc}</div>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        gameState.selectedRoutine = rt.id;
        saveState();
        SoundEngine.playSfx("tick");
        renderRichterRoutineBar();
      });
      routineBtnGroup.appendChild(btn);
    });

    if (skillMasteryStrip) {
      const pills = RICHTER_ACTIONS.map((act) => {
        const m = getSkillMastery(act.id);
        const progTxt = m.nextTier ? `${m.uses}/${m.nextTier.minUses}` : `奧義 MAX`;
        const tip = m.nextTier
          ? `${act.icon} ${act.name} Lv.${m.level}【${m.tier.title}】：${m.tier.desc}\n再施展 ${Math.max(1, m.nextTier.minUses - m.uses)} 次突破 Lv.${m.nextTier.level}【${m.nextTier.title}】：${m.nextTier.desc}`
          : `${act.icon} ${act.name} Lv.${m.level}【${m.tier.title}】：${m.tier.desc}（累計施展 ${m.uses} 次）`;
        return `<span class="sm-pill lv-${m.level}" title="${tip}">${act.icon} ${act.name} <strong>Lv.${m.level}</strong> (${progTxt})</span>`;
      });
      skillMasteryStrip.innerHTML = `<span class="sm-label">⚡ 技能鍛鍊：</span>${pills.join("")}`;
    }

    renderDecodedNotesLedger();
  }

  function renderWeatherForecastBar() {
    const nextWeather = getWeatherById(gameState.nextWeatherId || pickWeatherForNight(nextNightToPlay));
    if (!nextWeather || nextWeather.id === "calm") {
      weatherForecastBar.classList.add("hidden");
      return;
    }
    weatherForecastBar.classList.remove("hidden");
    const isPrepped = gameState.preparedWeatherId === nextWeather.id;
    const ws = getWeatherStatus(nextWeather, isPrepped);

    weatherForecastBar.className = "weather-forecast-bar" + (ws.mitigated ? " ready" : "");
    wfBadge.textContent = ws.mitigated ? "明夜備戰就緒" : "明夜環境預警";
    wfTitle.textContent = `${nextWeather.icon} ${nextWeather.name}`;
    if (ws.mitigated) {
      const src =
        ws.hasPrep && ws.hasEquip
          ? "備料＋裝備雙加成"
          : ws.hasEquip
            ? `已裝備「${nextWeather.counterEquipName}」`
            : `已備「${nextWeather.prepName}」`;
      wfRateTag.textContent = `已避減益｜${nextWeather.wonderName} 觸發率 ${ws.wonderChance}%（${src}）`;
    } else {
      wfRateTag.textContent = `未準備（將吃環境減益｜準備後解鎖 ${nextWeather.prepChance}%～${nextWeather.bothChance}% 逆轉奇觀）`;
    }

    wfDesc.textContent = ws.mitigated
      ? `${nextWeather.wonderShort}`
      : `${nextWeather.debuffShort}。買備料或裝「${nextWeather.counterEquipName}」可避害並賭逆轉奇觀！`;

    const prepCost = getWeatherPrepCost(nextWeather, nextNightToPlay);
    if (isPrepped) {
      btnBuyPrep.className = "wf-prep-btn prepared";
      btnBuyPrep.textContent = `✓ 已備「${nextWeather.prepName}」`;
      btnBuyPrep.disabled = true;
    } else {
      btnBuyPrep.className = "wf-prep-btn";
      btnBuyPrep.textContent = ws.hasEquip
        ? `${nextWeather.icon} 加購「${nextWeather.prepName}」（${formatMoney(prepCost)} → ${nextWeather.bothChance}%）`
        : `${nextWeather.icon} 準備「${nextWeather.prepName}」（${formatMoney(prepCost)}）`;
      btnBuyPrep.disabled = gameState.vault < prepCost;
    }
  }

  function toggleEquip(upgId) {
    if (!hasOwned(upgId)) return;
    if (hasEquipped(upgId)) {
      gameState.equippedUpgrades = gameState.equippedUpgrades.filter((x) => x !== upgId);
      SoundEngine.playSfx("tick");
    } else {
      if (gameState.equippedUpgrades.length >= CONFIG.maxEquippedSlots) {
        SoundEngine.playSfx("error");
        showToast("工作台 3 個槽位已滿！請先卸下一件設備", "negative");
        return;
      }
      gameState.equippedUpgrades.push(upgId);
      SoundEngine.playSfx("rune");
    }
    saveState();
    renderLoadoutAndUpgrades();
  }

  function renderLoadoutAndUpgrades() {
    neVaultTotal.textContent = formatMoney(gameState.vault);
    applyMoneyTierClass(neVaultTotal, gameState.vault);
    loadoutSlotsLabel.textContent = `工作台配置槽（${gameState.equippedUpgrades.length} / ${CONFIG.maxEquippedSlots}）— 點擊裝備縮圖可檢視典藏圖鑑`;
    renderWeatherForecastBar();
    renderRichterRoutineBar();
    renderNightEndTabPills();

    // Update Tonight's Caravan Discount hint in shop header
    const discountFold = Math.round(nightDiscountRate * 10);
    const saleUpg = nightDiscountId && !hasOwned(nightDiscountId) ? getUpgradeById(nightDiscountId) : null;
    if (saleUpg) {
      const saleCost = getUpgradeEffectiveCost(saleUpg);
      neSynergyHint.textContent = `🏷️ 今夜商隊清倉：【${saleUpg.name}】限時 ${discountFold} 折（${formatMoney(saleCost)}）！`;
    } else {
      neSynergyHint.textContent = "點選器具縮圖可細覽典藏圖鑑與匠師札記";
    }

    // 3 Slot Chips with Mini Illustrated Thumbnails & Rarity Frames
    equippedSlotsRow.innerHTML = "";
    for (let i = 0; i < CONFIG.maxEquippedSlots; i++) {
      const id = gameState.equippedUpgrades[i];
      const chip = document.createElement("span");
      if (id) {
        const upg = getUpgradeById(id);
        const rarity = upg.rarity || "r";
        chip.className = `slot-chip filled rarity-${rarity}`;
        chip.title = "點擊卸下此設備（點擊縮圖檢視典藏卡）";

        const miniImg = document.createElement("img");
        miniImg.className = "slot-mini-img";
        miniImg.src = upg.art || "";
        miniImg.alt = upg.name;
        miniImg.title = "檢視設備典藏卡";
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

    // Active Workshop Traditions (古法工坊傳承)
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

    // Serendipitous 3-Offer Merchant Shelf (replaces deterministic farm-all-6 grid!)
    const unownedAll = UPGRADES.filter((u) => !hasOwned(u.id));
    const currentOffers = nightShopOfferIds
      .map((id) => getUpgradeById(id))
      .filter((u) => u && !hasOwned(u.id));

    if (btnRerollShop) {
      const rerollCost = getShopRerollCost(nextNightToPlay);
      const canReroll = !shopRerollUsed && gameState.vault >= rerollCost;
      btnRerollShop.disabled = !canReroll;
      btnRerollShop.textContent = shopRerollUsed
        ? "✓ 今夜已換貨"
        : `🔍 換貨 ${formatMoneyShort(rerollCost)}`;
      btnRerollShop.title = `花 ${formatMoney(rerollCost)} 託熟人換一批行腳商貨源（每夜限 1 次）`;
    }

    upgradeGrid.innerHTML = "";
    if (currentOffers.length === 0) {
      upgradeGrid.innerHTML =
        unownedAll.length === 0
          ? `<div class="upgrade-all-owned">🏆 全套 ${UPGRADES.length} 件工坊器具皆已收入收藏！可隨時於下方「已收藏設備」自由調整案頭 3 格配置。</div>`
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
          : `購入設備（${formatMoney(upg.cost)}）`;
        btn.disabled = !canAfford;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const finalCost = getUpgradeEffectiveCost(upg);
          if (hasOwned(upg.id) || gameState.vault < finalCost) return;
          gameState.vault -= finalCost;
          grantEquipmentById(upg.id);
          saveState();
          SoundEngine.playSfx("coin");
          showToast(`✓ 購入【${upg.name}】並納入收藏！`, "synergy");
          renderLoadoutAndUpgrades();
        });

        card.appendChild(btn);
        upgradeGrid.appendChild(card);
      });
    }

    // Lower Left: Owned Equipment Collection (Toggle Equip/Unequip + Click Thumb for Codex)
    if (ownedCountBadge) {
      ownedCountBadge.textContent = `${gameState.ownedUpgrades.length} / ${UPGRADES.length}`;
    }
    if (ownedShelfRow) {
      ownedShelfRow.innerHTML = "";
      if (gameState.ownedUpgrades.length === 0) {
        ownedShelfRow.innerHTML =
          `<span class="lower-empty">尚未收藏設備；可由今夜商隊貨架或夜間機緣入手</span>`;
      } else {
        gameState.ownedUpgrades.forEach((id) => {
          const upg = getUpgradeById(id);
          if (!upg) return;
          const eq = hasEquipped(id);
          const chip = document.createElement("button");
          chip.type = "button";
          chip.dataset.ownedEquip = id;
          chip.className = `owned-mini-chip rarity-${upg.rarity || "r"}` + (eq ? " equipped" : "");
          chip.title = eq ? "點擊卸下此設備（點擊縮圖看典藏卡）" : "點擊裝備至工作台（點擊縮圖看典藏卡）";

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

    // Lower Right: Nightly Consumable Supply Counter & 3-Slot Belt Preview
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
    if (
      !started ||
      phase === "workbench" ||
      phase === "nightEnd" ||
      phase === "decode" ||
      phase === "closure" ||
      phase === "event"
    ) {
      return;
    }
    if (!logModal.classList.contains("hidden")) return;
    if (!itemCardModal.classList.contains("hidden")) return;
    if (!decodeModal.classList.contains("hidden")) return;
    if (!closureModal.classList.contains("hidden")) return;
    if (eventModal && !eventModal.classList.contains("hidden")) return;

    if (isTyping) {
      finishTypingNow();
      return;
    }

    SoundEngine.playSfx("tick");
    if (phase === "nightIntro") {
      if (nightEventPending) {
        openNightEventModal();
      } else {
        presentCurrentCustomer();
      }
    } else if (phase === "intro" && activeCustomer) {
      openWorkbench(activeCustomer);
    } else if (phase === "reaction") {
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
    } else if (phase === "chat") {
      chatIdx += 1;
      if (chatIdx < chatQueue.length) {
        playChatLine();
      } else {
        finishGuestChat();
      }
    } else if (phase === "vignette") {
      vignetteIdx += 1;
      if (vignetteIdx < vignetteQueue.length) {
        playVignetteLine();
      } else {
        finishPostVignetteFlow();
      }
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
        lanterns: CONFIG.maxLanterns || 3,
        ownedUpgrades: [],
        equippedUpgrades: [],
        seenMilestones: [],
        nextWeatherId: "calm",
        preparedWeatherId: null,
        nextWaveId: "quiet",
        decodedNotes: [],
        guestChronicles: {},
        consumables: [],
        seenEventIds: [],
        legacyRuns: 1,
        selectedRoutine: "coffee",
        ledgerDiscountReady: false,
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
    updateChatButtonVisibility();
    if (typeTimer) clearInterval(typeTimer);
    isTyping = false;
    workbenchOverlay.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    decodeModal.classList.add("hidden");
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
    if (tabLogChronicles) {
      tabLogChronicles.textContent = `📖 客史手札（${prog.unlocked} / ${prog.total}）`;
    }
    if (neTabChronStatus) {
      neTabChronStatus.textContent = `${prog.unlocked} / ${prog.total}`;
    }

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
          actsHtml += `
            <div class="chr-act">
              <div class="chr-act-title">${act.title}</div>
              <div>${act.note}</div>
            </div>
          `;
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

  function renderChronicles() {
    renderChroniclesInto(chroniclesBody);
  }

  function setLogTab(tabName) {
    const showChronicles = tabName === "chronicles";
    tabLogLedger.classList.toggle("active", !showChronicles);
    tabLogChronicles.classList.toggle("active", showChronicles);
    logBody.classList.toggle("hidden", showChronicles);
    chroniclesBody.classList.toggle("hidden", !showChronicles);
    if (showChronicles) {
      renderChronicles();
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
    renderChronicles();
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
    const hasProgress =
      saved && (saved.night > 1 || saved.repairedCount > 0 || saved.ownedUpgrades.length > 0);
    startGameSession(Boolean(hasProgress), false);
  });

  btnResetSave.addEventListener("click", (e) => {
    e.stopPropagation();
    clearSavedState();
    refreshTitleScreenSave();
  });

  btnBuyPrep.addEventListener("click", (e) => {
    e.stopPropagation();
    const nextWeather = getWeatherById(gameState.nextWeatherId || pickWeatherForNight(nextNightToPlay));
    if (!nextWeather || nextWeather.id === "calm") return;
    if (gameState.preparedWeatherId === nextWeather.id) return;
    const prepCost = getWeatherPrepCost(nextWeather, nextNightToPlay);
    if (gameState.vault < prepCost) return;

    gameState.vault -= prepCost;
    gameState.preparedWeatherId = nextWeather.id;
    saveState();
    SoundEngine.playSfx("coin");
    showToast(`✓ 已備「${nextWeather.prepName}」！明夜可避減益並賭 ${nextWeather.wonderName}`, "synergy");
    renderLoadoutAndUpgrades();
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
      showToast("🔍 已託熟人換來一批新行腳商貨源與耗品！", "synergy");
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
    const carryNotes = closureSelectedNoteId ? [closureSelectedNoteId] : [];
    const carryChronicles = { ...(gameState.guestChronicles || {}) };
    const carrySkills = { ...ensureSkillUses() };
    const nextRun = (gameState.legacyRuns || 1) + 1;

    gameState = {
      night: 1,
      vault: CONFIG.startingVault,
      repairedCount: carryRepaired,
      lanterns: CONFIG.maxLanterns || 3,
      ownedUpgrades: [],
      equippedUpgrades: [],
      seenMilestones: [],
      nextWeatherId: "calm",
      preparedWeatherId: null,
      nextWaveId: "quiet",
      decodedNotes: carryNotes,
      guestChronicles: carryChronicles,
      consumables: [],
      seenEventIds: [],
      legacyRuns: nextRun,
      selectedRoutine: "coffee",
      ledgerDiscountReady: false,
      skillUses: carrySkills
    };
    saveState();
    closureModal.classList.add("hidden");
    SoundEngine.playSfx("bell");
    startNight(1);
    const noteObj = carryNotes[0] ? getNoteById(carryNotes[0]) : null;
    showToast(
      noteObj
        ? `📦 第 ${nextRun} 回開業！攜帶秘傳【${noteObj.name}】捲土重來`
        : `📦 第 ${nextRun} 回開業！帶著實戰眼界重新掛起三盞夜燈`,
      "synergy"
    );
  });

  btnClosureTitle.addEventListener("click", (e) => {
    e.stopPropagation();
    returnToTitle();
  });

  decodeModal.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  closureModal.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  if (eventModal) {
    eventModal.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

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

  icCardFrame.addEventListener("click", (e) => {
    e.stopPropagation();
  });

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
        decodeModal.classList.contains("hidden") &&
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
