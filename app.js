(function () {
  "use strict";

  const I18N = window.I18N || {
    lang: "zh",
    isEn: () => false,
    pick: (zh) => zh,
    translateStaticDom: () => {},
    setLang: () => {},
    toggleLang: () => {},
    onChange: () => {}
  };
  const isEn = () => I18N.isEn();
  const L = (zh, en) => (isEn() ? en : zh);

  const ASSETS = window.STORY_ASSETS || {};
  const IMG_RETRY_DELAYS = [800, 2200, 4500];
  const prefetchedImageUrls = new Set();

  function prefetchImage(url) {
    if (!url || prefetchedImageUrls.has(url)) return;
    prefetchedImageUrls.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  }

  function swapImageSafely(imgEl, nextUrl) {
    if (!imgEl || !nextUrl) return;
    const curRaw = (imgEl.getAttribute("src") || "").replace(/[?&]r=\d+$/, "");
    if (curRaw === nextUrl && imgEl.complete && imgEl.naturalWidth > 0) {
      imgEl.style.opacity = "1";
      return;
    }
    const token = String((Number(imgEl.dataset.swapToken || "0") || 0) + 1);
    imgEl.dataset.swapToken = token;
    imgEl.style.opacity = "0";
    const reveal = () => {
      if (imgEl.dataset.swapToken !== token) return;
      imgEl.style.opacity = "1";
    };
    imgEl.onload = reveal;
    imgEl.src = nextUrl;
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      reveal();
    } else {
      setTimeout(reveal, 2500);
    }
  }

  document.addEventListener(
    "error",
    (ev) => {
      const img = ev.target;
      if (!img || img.tagName !== "IMG") return;
      const rawSrc = img.getAttribute("src") || "";
      if (!rawSrc || !rawSrc.includes("assets/")) return;
      const cleanSrc = rawSrc.replace(/[?&]r=\d+$/, "");
      if (img.dataset.imgBase !== cleanSrc) {
        img.dataset.imgBase = cleanSrc;
        img.dataset.imgRetry = "0";
      }
      const attempt = Number(img.dataset.imgRetry || "0");
      if (attempt >= IMG_RETRY_DELAYS.length) return;
      img.dataset.imgRetry = String(attempt + 1);
      const sep = cleanSrc.includes("?") ? "&" : "?";
      const retryUrl = `${cleanSrc}${sep}r=${attempt + 1}`;
      setTimeout(() => {
        if (!img.isConnected) return;
        const curClean = (img.getAttribute("src") || "").replace(/[?&]r=\d+$/, "");
        if (curClean !== cleanSrc) return;
        img.src = retryUrl;
      }, IMG_RETRY_DELAYS[attempt]);
    },
    true
  );

  document.addEventListener(
    "load",
    (ev) => {
      const img = ev.target;
      if (!img || img.tagName !== "IMG") return;
      if (img.dataset.imgRetry) delete img.dataset.imgRetry;
      if (img.dataset.imgBase) delete img.dataset.imgBase;
    },
    true
  );
  const RARITY_META = window.RARITY_META || {};
  const RARITY_ECO = window.RARITY_ECONOMY || {
    common: { priceStep: 10, breakIndemnityRate: 0.50 },
    rare: { priceStep: 20, breakIndemnityRate: 0.65 },
    epic: { priceStep: 30, breakIndemnityRate: 0.75 },
    legendary: { priceStep: 50, breakIndemnityRate: 0.85 }
  };
  const NIGHT_SCALE = window.NIGHT_ECONOMY_SCALE || {
    prepByNextNight: { 1: 10, 2: 20, 3: 35, 4: 60, 5: 100 },
    eventByNight: { 1: 10, 2: 20, 3: 40, 4: 75, 5: 120 }
  };
  const CONFIG = window.WORKSHOP_CONFIG || {
    startingVault: 60,
    copperPerSilver: 100,
    copperPerGold: 10000,
    baseEquippedSlots: 3,
    maxEquippedSlots: 4,
    baseMaxMana: 3,
    maxLanterns: 2,
    maxConsumables: 3,
    shopOfferCount: 3,
    shopRerollBaseCost: 3,
    baseTurnEnergy: 3,
    handSize: 5,
    baseMaxPressure: 100,
    forgeZoneMin: 65,
    maxPurity: 140,
    roughPurityMax: 24,
    storageKey: "frieren_richter_deck_v6"
  };
  const PROB = window.PROB_CONFIG || {
    haggleTenseRate: 80,
    haggleGambleRate: 45,
    teaHaggleBoost: 18,
    caravanDiscountRate: 0.8
  };
  const QUALITY_TIERS = window.QUALITY_TIERS || [
    { id: "legendary", minPurity: 140, label: "✧ 傳世", short: "傳世", multiplier: 1.55, haggleBoost: 18, renownGain: 2 },
    { id: "masterwork", minPurity: 80, label: "✦ 逸品", short: "逸品", multiplier: 1.25, haggleBoost: 10, renownGain: 1 },
    { id: "standard", minPurity: 0, label: "完修", short: "完修", multiplier: 1.0, haggleBoost: 0, renownGain: 0 }
  ];
  const CARD_TYPE_META = window.CARD_TYPE_META || {
    repair: { id: "repair", icon: "🔧", label: "修補" },
    tune: { id: "tune", icon: "✨", label: "調壓" },
    forge: { id: "forge", icon: "🔥", label: "淬鍊" }
  };
  const AMBIANCES = window.NIGHT_AMBIANCES || {
    rain: { id: "rain", icon: "🌧️", name: "奧伊薩斯特秋雨夜", particleMode: "rain" }
  };
  const INTENTS = window.ITEM_INTENTS || {};
  const STARTER_DECK = window.STARTER_DECK_IDS || [];
  const CARDS = window.CRAFT_CARDS || {};
  const DECK_REFINE = window.DECK_REFINE_CONFIG || { forgeCost: 120, trimCost: 100, minBaseDeckSize: 5 };
  const OPENING_POLICIES = window.OPENING_POLICIES || [];
  const COMMISSION_MODS = window.COMMISSION_MODS || [];
  const WORKSHOP_ENDINGS = window.WORKSHOP_ENDINGS || [];
  const CLOSURE_ENDINGS = window.CLOSURE_ENDINGS || [];
  const ASSOCIATION_RANKS = window.ASSOCIATION_RANKS || [];
  const RICHTER_FAIL_LINES = window.RICHTER_FAIL_LINES || {};
  const CONSUMABLES = window.WORKSHOP_CONSUMABLES || [];
  const RANDOM_EVENTS = window.RANDOM_EVENTS || [];
  const RICHTER_ACTIONS = window.RICHTER_ACTIONS || [];
  const UPGRADES = window.SHOP_UPGRADES || [];
  const INVESTMENTS = window.WORKSHOP_INVESTMENTS || [];
  const BLUEPRINTS = window.ITEM_BLUEPRINTS || {};
  const NIGHT_CONFIGS = window.NIGHT_CONFIGS || {};
  const ENDLESS_POOL = window.ENDLESS_HIGH_POOL || [];
  const CUSTOMERS = window.CUSTOMERS_DB || {};
  Object.keys(CUSTOMERS).forEach((cid) => {
    if (CUSTOMERS[cid] && !CUSTOMERS[cid].id) CUSTOMERS[cid].id = cid;
  });
  const ORDER_LINKS = window.ORDER_LINKS || {};
  const VIGNETTES = window.MILESTONE_VIGNETTES || {};
  const GUEST_CHRONICLES = window.GUEST_CHRONICLES || {};

  // DOM Elements
  const stage = document.getElementById("stage");
  const bgA = document.getElementById("bgA");
  const bgB = document.getElementById("bgB");
  const fxCanvas = document.getElementById("fxCanvas");
  const runeOverlay = document.getElementById("runeOverlay");
  const failureVignette = document.getElementById("failureVignette");
  const earthMagicFlash = document.getElementById("earthMagicFlash");

  const leftPortraitSlot = document.getElementById("leftPortraitSlot");
  const leftPortraitImg = document.getElementById("leftPortraitImg");
  const rightPortraitSlot = document.getElementById("rightPortraitSlot");
  const rightPortraitImg = document.getElementById("rightPortraitImg");

  const hudBar = document.getElementById("hudBar");
  const nightLabel = document.getElementById("nightLabel");
  const quotaLabel = document.getElementById("quotaLabel");
  const quotaFill = document.getElementById("quotaFill");
  const vaultLabel = document.getElementById("vaultLabel");
  const lanternHudPill = document.getElementById("lanternHudPill");
  const lanternDots = document.getElementById("lanternDots");
  const renownHudPill = document.getElementById("renownHudPill");
  const hudRankTooltip = document.getElementById("hudRankTooltip");
  const manaHudPill = document.getElementById("manaHudPill");
  const cashToast = document.getElementById("cashToast");
  const epicBanner = document.getElementById("epicBanner");
  const epicBannerSub = document.getElementById("epicBannerSub");
  const epicBannerText = document.getElementById("epicBannerText");

  const btnLog = document.getElementById("btnLog");
  const btnSound = document.getElementById("btnSound");
  const btnLangHud = document.getElementById("btnLangHud");
  const btnHome = document.getElementById("btnHome");
  const btnLangZh = document.getElementById("btnLangZh");
  const btnLangEn = document.getElementById("btnLangEn");

  const sectionBanner = document.getElementById("sectionBanner");
  const sectionBannerSub = document.getElementById("sectionBannerSub");
  const sectionBannerText = document.getElementById("sectionBannerText");

  const incidentOverlay = document.getElementById("incidentOverlay");
  const incidentCard = document.getElementById("incidentCard");
  const incEyebrow = document.getElementById("incEyebrow");
  const incTitle = document.getElementById("incTitle");
  const incSub = document.getElementById("incSub");
  const incLanternWrap = document.getElementById("incLanternWrap");
  const incLanternRow = document.getElementById("incLanternRow");
  const incLanternNote = document.getElementById("incLanternNote");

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
  const btnWbDrawPile = document.getElementById("btnWbDrawPile");
  const btnWbDiscardPile = document.getElementById("btnWbDiscardPile");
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
  const neRankStatCard = document.getElementById("neRankStatCard");
  const neRenownTotal = document.getElementById("neRenownTotal");
  const neRankTooltip = document.getElementById("neRankTooltip");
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
  const btnOpenDeckRefine = document.getElementById("btnOpenDeckRefine");
  const nnGoldGoalBadge = document.getElementById("nnGoldGoalBadge");
  const neEndingBanner = document.getElementById("neEndingBanner");
  const neEndingBadge = document.getElementById("neEndingBadge");
  const neEndingTitle = document.getElementById("neEndingTitle");
  const neEndingDesc = document.getElementById("neEndingDesc");
  const neUpkeepNote = document.getElementById("neUpkeepNote");
  const neInvestmentsGrid = document.getElementById("neInvestmentsGrid");
  const neMasterpieceCount = document.getElementById("neMasterpieceCount");
  const neMasterpiecesMount = document.getElementById("neMasterpiecesMount");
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
  const btnNewRunFromEnd = document.getElementById("btnNewRunFromEnd");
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
  const closureCgImg = document.getElementById("closureCgImg");
  const closureEyebrow = document.getElementById("closureEyebrow");
  const closureRunPill = document.getElementById("closureRunPill");
  const closureTitle = document.getElementById("closureTitle");
  const closureCauseBar = document.getElementById("closureCauseBar");
  const closureSummary = document.getElementById("closureSummary");
  const closureStatsGrid = document.getElementById("closureStatsGrid");
  const closureToolsRow = document.getElementById("closureToolsRow");
  const closureLegacyNote = document.getElementById("closureLegacyNote");
  const btnReopenShop = document.getElementById("btnReopenShop");
  const btnClosureTitle = document.getElementById("btnClosureTitle");

  const victoryEndingModal = document.getElementById("victoryEndingModal");
  const victoryCgImg = document.getElementById("victoryCgImg");
  const victoryEyebrow = document.getElementById("victoryEyebrow");
  const victoryRunPill = document.getElementById("victoryRunPill");
  const victoryTitle = document.getElementById("victoryTitle");
  const victoryEpilogue = document.getElementById("victoryEpilogue");
  const victoryStatsGrid = document.getElementById("victoryStatsGrid");
  const victoryToolsRow = document.getElementById("victoryToolsRow");
  const victoryLegacyNote = document.getElementById("victoryLegacyNote");
  const btnVictoryToPrep = document.getElementById("btnVictoryToPrep");
  const btnVictoryNewRun = document.getElementById("btnVictoryNewRun");

  const eventModal = document.getElementById("eventModal");
  const evBadge = document.getElementById("evBadge");
  const evTitle = document.getElementById("evTitle");
  const evStory = document.getElementById("evStory");
  const evChoices = document.getElementById("evChoices");

  const openingModal = document.getElementById("openingModal");
  const openingGrid = document.getElementById("openingGrid");
  const btnCancelOpening = document.getElementById("btnCancelOpening");

  const commissionModal = document.getElementById("commissionModal");
  const commEyebrow = document.getElementById("commEyebrow");
  const commTitle = document.getElementById("commTitle");
  const commStatusStrip = document.getElementById("commStatusStrip");
  const commSub = document.getElementById("commSub");
  const commGrid = document.getElementById("commGrid");

  const deckRefineModal = document.getElementById("deckRefineModal");
  const refineVaultPill = document.getElementById("refineVaultPill");
  const btnCloseDeckRefine = document.getElementById("btnCloseDeckRefine");
  const refineHint = document.getElementById("refineHint");
  const deckRefineGrid = document.getElementById("deckRefineGrid");

  const deckViewModal = document.getElementById("deckViewModal");
  const dvEyebrow = document.getElementById("dvEyebrow");
  const dvTitle = document.getElementById("dvTitle");
  const dvColorStats = document.getElementById("dvColorStats");
  const btnCloseDeckView = document.getElementById("btnCloseDeckView");
  const dvTabBar = document.getElementById("dvTabBar");
  const dvTabDraw = document.getElementById("dvTabDraw");
  const dvTabDiscard = document.getElementById("dvTabDiscard");
  const dvTabFull = document.getElementById("dvTabFull");
  const dvSubNote = document.getElementById("dvSubNote");
  const dvCardGrid = document.getElementById("dvCardGrid");

  const rankInfoModal = document.getElementById("rankInfoModal");
  const rankModalTitle = document.getElementById("rankModalTitle");
  const rankModalBadge = document.getElementById("rankModalBadge");
  const rankModalSub = document.getElementById("rankModalSub");
  const rankTierList = document.getElementById("rankTierList");
  const btnCloseRankModal = document.getElementById("btnCloseRankModal");

  // Dialogue & Title & Log Elements
  const dialogueWrap = document.getElementById("dialogueWrap");
  const speakerTag = document.getElementById("speakerTag");
  const btnChatGuest = document.getElementById("btnChatGuest");
  const dialogueText = document.getElementById("dialogueText");
  const nextIndicator = document.getElementById("nextIndicator");

  const titleScreen = document.getElementById("titleScreen");
  const btnTitleBgm = document.getElementById("btnTitleBgm");
  const titleSaveSummary = document.getElementById("titleSaveSummary");
  const btnContinueSound = document.getElementById("btnContinueSound");
  const btnStartSound = document.getElementById("btnStartSound");
  const btnStartMute = document.getElementById("btnStartMute");
  const btnResetSave = document.getElementById("btnResetSave");

  const logModal = document.getElementById("logModal");
  const tabLogLedger = document.getElementById("tabLogLedger");
  const tabLogMasterpieces = document.getElementById("tabLogMasterpieces");
  const tabLogChronicles = document.getElementById("tabLogChronicles");
  const logBody = document.getElementById("logBody");
  const masterpiecesLogBody = document.getElementById("masterpiecesLogBody");
  const chroniclesBody = document.getElementById("chroniclesBody");
  const btnCloseLog = document.getElementById("btnCloseLog");

  // Persistent Progression State (v6 + v2.6: Copper-Silver + Deck Sculpting + Endings)
  let gameState = {
    night: 1,
    vault: CONFIG.startingVault,
    repairedCount: 0,
    renown: 0,
    lanterns: CONFIG.maxLanterns || 2,
    investments: [],
    masterpieces: [],
    unlockedEndings: [],
    unlockedClosures: [],
    baseDeck: [...STARTER_DECK],
    runRefineCount: 0,
    runLegendCount: 0,
    runMasterworkCount: 0,
    runMaxPurity: 0,
    runBrokenCount: 0,
    runClosureReason: null,
    runOpeningId: "standard",
    goldMilestoneReached: false,
    ownedUpgrades: [],
    equippedUpgrades: [],
    seenMilestones: [],
    guestChronicles: {},
    orderHistory: {},
    consumables: [],
    seenEventIds: [],
    legacyRuns: 1
  };

  // Runtime Session State
  let started = false;
  let phase = "idle"; // 'nightIntro' | 'event' | 'commission' | 'intro' | 'workbench' | 'reaction' | 'chat' | 'vignette' | 'closure' | 'nightEnd'
  let currentNightCfg = null;
  let activeAmbiance = AMBIANCES.rain;
  let nightQueue = [];
  let nightSlots = []; // [{ mode: 'direct', id } | { mode: 'choice', options: [{ id, mod }], chosen: null }]
  let activeCommissionMod = null;
  let customerIdx = 0;
  let nightNet = 0;
  let lastNightUpkeepPaid = 0;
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
  let nightEventBuff = null; // { label, startPurity, startPressureDelta, haggleMod, budgetPct, serendipityBonus, orderBonusPct }
  let nightShopOfferIds = [];
  let nightConsumableOffers = [];
  let shopRerollsUsed = 0;
  let nightDeckRefinesUsed = 0;
  let nightFirstSpellDiscountUsed = false;
  let pendingOpeningSound = true;
  let lastRunEndingId = null;
  let lastNight4EndingRes = null;
  let victoryModalShownThisNight = false;
  let lastClosureResult = null;
  let pendingRichterFailLine = null;
  let pendingRichterAftermathLine = null;
  let activeOrderLink = null;
  let workbenchActionLocked = false;
  let workbenchFailTimer = null;
  let incidentTimer = null;
  let activeBgLayer = "A";
  let currentBgSrc = ASSETS.shop || "assets/shop_interior.jpg";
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

  // Per-Order Deckbuilder × Pressure Crafting State
  let activeCustomer = null;
  let activeRarity = "common";
  let currentPrice = 60;
  let activeSuggestPrice = 60;
  let activeMaxBudget = 80;
  let activeMinPrice = 30;
  let activeMaxPrice = 160;
  let activePriceStep = 10;

  let repairTarget = 34;
  let itemRepair = 0;
  let maxPressure = 100;
  let itemPressure = 15;
  let itemPurity = 0;
  let reachedQualityId = "standard";
  let orderSerendipityLegend = false;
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
  let doubleNextCard = false;
  let nextRepairMult = 1;
  let varnishThirdTriggeredThisTurn = false;
  let wholesaleZeroDrawUsed = false;

  let earthUsedThisTurn = false;
  let gazeUsedThisTurn = false;
  let bargainUsed = false;
  let engraverManaAwarded = false;
  let waxLampShieldUsed = false;
  let teaCardBudgetPct = 0;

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

    if (isEn()) {
      if (o.compact) {
        if (g > 0) return s > 0 ? `${sign}${g}g${s}s` : `${sign}${g}g`;
        if (s > 0) return c > 0 ? `${sign}${s}s${c}c` : `${sign}${s}s`;
        return `${sign}${c}c`;
      }
      if (g > 0) {
        if (s > 0) return `${sign}${g}g ${s}s`;
        return o.full ? `${sign}${g} Gold` : `${sign}${g}g`;
      }
      if (s > 0) {
        if (c > 0) return `${sign}${s}s ${c}c`;
        return o.full ? `${sign}${s} Silver` : `${sign}${s}s`;
      }
      return o.full ? `${sign}${c} Copper` : `${sign}${c}c`;
    }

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
    return val < 0 ? L(`欠款 ${formatMoney(val)}`, `Debt ${formatMoney(val)}`) : formatMoney(val);
  }

  function getRarityEco(rarity) {
    return RARITY_ECO[rarity || "common"] || RARITY_ECO.common;
  }

  function getPriceStep(suggestVal) {
    if (suggestVal >= 10000) return 500; // ±5 銀（遠期無盡）
    if (suggestVal >= 480) return 50;    // ±50 銅（第 4 夜）
    if (suggestVal >= 240) return 30;    // ±30 銅（第 3 夜）
    if (suggestVal >= 120) return 20;    // ±20 銅（第 2 夜）
    return 10;                           // ±10 銅（第 1 夜）
  }

  function snapToStep(val, step) {
    const st = Math.max(10, step || 10);
    return Math.max(st, Math.round(val / st) * st);
  }

  function calcPctValue(pct, minCopper) {
    const base = activeSuggestPrice || 60;
    return Math.max(minCopper || 0, Math.round((base * pct) / 100));
  }

  function getPrepScale(nightNum) {
    const map = NIGHT_SCALE.prepByNextNight || {};
    if (nightNum <= 1) return map[1] || 10;
    if (nightNum === 2) return map[2] || 20;
    if (nightNum === 3) return map[3] || 35;
    if (nightNum === 4) return map[4] || 60;
    return Math.round((map[5] || 100) * Math.pow(1.25, Math.max(0, nightNum - 5)));
  }

  function getEventScale(nightNum) {
    const map = NIGHT_SCALE.eventByNight || {};
    if (nightNum <= 1) return map[1] || 10;
    if (nightNum === 2) return map[2] || 20;
    if (nightNum === 3) return map[3] || 40;
    if (nightNum === 4) return map[4] || 75;
    return Math.round((map[5] || 120) * Math.pow(1.25, Math.max(0, nightNum - 5)));
  }

  function getConsumableCost(item, nightNum) {
    const base = item && typeof item.cost === "number" ? item.cost : 200;
    const n = nightNum || nextNightToPlay || gameState.night || 1;
    // 第 1～4 夜採規格外固定銀幣定價（確保至少達當夜物品與器具一半以上）；第 5 夜起無盡營業平緩隨物價微調
    const raw = n <= 4 ? base : Math.round(base * Math.pow(1.25, n - 4));
    const step = raw >= 1000 ? 50 : 10;
    return Math.max(100, Math.round(raw / step) * step);
  }

  function getAssociationRank(renownVal) {
    const r = typeof renownVal === "number" ? renownVal : (gameState.renown || 0);
    if (!ASSOCIATION_RANKS.length) {
      return { tier: 0, id: "unranked", minRenown: 0, icon: "🕯️", shortLabel: "街角小店", fullName: "無評級・街角修繕小店", perkBrief: "", perkList: [], unlockNote: "" };
    }
    let best = ASSOCIATION_RANKS[0];
    ASSOCIATION_RANKS.forEach((rk) => {
      if (r >= (rk.minRenown || 0)) best = rk;
    });
    return best;
  }

  function getNextAssociationRank(renownVal) {
    const r = typeof renownVal === "number" ? renownVal : (gameState.renown || 0);
    return ASSOCIATION_RANKS.find((rk) => (rk.minRenown || 0) > r) || null;
  }

  function getRankHaggleBonus(renownVal) {
    const r = typeof renownVal === "number" ? renownVal : (gameState.renown || 0);
    const rk = getAssociationRank(r);
    if (rk.tier <= 0) return 0;
    if (rk.tier === 1) return 6;
    if (rk.tier === 2) return 8;
    // 一級特許（✦9+）：基礎 +10%，超過門檻每多 1 點再 +2%（總計上限 +20%）
    const baseMin = rk.minRenown || 9;
    return Math.min(20, 10 + Math.max(0, r - baseMin) * 2);
  }

  function getEffectiveNightUpkeep(cfg) {
    const base = cfg && cfg.upkeep ? cfg.upkeep : 0;
    if (base <= 0) return 0;
    if (getAssociationRank().tier >= 3) {
      return Math.max(10, Math.round((base * 0.5) / 10) * 10);
    }
    return base;
  }

  function getMaxDeckRefinesPerNight() {
    return getAssociationRank().tier >= 3 ? 2 : 1;
  }

  function getMaxShopRerollsPerNight() {
    return hasEquipped("brass_abacus") ? 2 : 1;
  }

  function getShopRerollCost(nightNum) {
    if (shopRerollsUsed === 0 && getAssociationRank().tier >= 1) return 0;
    const scale = getPrepScale(nightNum || nextNightToPlay || gameState.night || 1);
    const raw = (CONFIG.shopRerollBaseCost || 3) * scale;
    return Math.max(20, Math.round(raw / 10) * 10);
  }

  function getEffectiveSpellCost(act) {
    const base = act && typeof act.cost === "number" ? act.cost : 1;
    const hasRankDiscount = getAssociationRank().tier >= 2 && !nightFirstSpellDiscountUsed;
    return Math.max(0, base - (hasRankDiscount ? 1 : 0));
  }

  function addRenown(amount, sourceLabel) {
    const gain = Math.max(0, Math.floor(amount || 0));
    if (gain <= 0) return { promoted: false, rank: getAssociationRank() };
    const prevRank = getAssociationRank(gameState.renown || 0);
    gameState.renown = (gameState.renown || 0) + gain;
    const nextRank = getAssociationRank(gameState.renown);
    const promoted = nextRank.tier > prevRank.tier;
    if (promoted) {
      flashRune("icefire");
      SoundEngine.playSfx("bell");
      showEpicBanner(
        L("ASSOCIATION PROMOTION // 協會評級晉升", "ASSOCIATION PROMOTION // RANK UP"),
        L(
          `${nextRank.icon} 晉升【${nextRank.fullName}】— ${nextRank.perkBrief}`,
          `${nextRank.icon} Promoted: ${nextRank.fullName} — ${nextRank.perkBrief}`
        ),
        "storm"
      );
      historyLog.push({
        type: "choice",
        speaker: L("📜 協會評級晉升", "📜 Guild Rank Up"),
        text: L(
          `因「${sourceLabel || "精湛手藝"}」累積匠譽達 ✦${gameState.renown}，獲大陸魔法協會晉升為【${nextRank.icon} ${nextRank.fullName}】（${nextRank.perkBrief}）`,
          `Earned Renown ✦${gameState.renown} via "${sourceLabel || "Fine Craft"}" — promoted to ${nextRank.icon} ${nextRank.fullName} (${nextRank.perkBrief})`
        )
      });
    }
    return { promoted, rank: nextRank };
  }

  function getRankShortNameByMinRenown(minR) {
    const rk = ASSOCIATION_RANKS.find((x) => (x.minRenown || 0) === minR);
    return rk ? `${rk.shortLabel} ✦${minR}` : L(`匠譽 ✦${minR}`, `Renown ✦${minR}`);
  }

  function buildRankTooltipHtml() {
    const r = gameState.renown || 0;
    const cur = getAssociationRank(r);
    const next = getNextAssociationRank(r);
    const haggle = getRankHaggleBonus(r);
    const lines = [];
    if (cur.tier === 0) {
      lines.push(
        `<span class="rht-line">${L(
          "修出「✦ 逸品 (+1)／✧ 傳世 (+2)」即可晉升評級",
          "Craft ✦ Fine (+1) or ✧ Masterwork (+2) to rank up"
        )}</span>`
      );
    } else {
      lines.push(
        `<span class="rht-line active-perk">${L(
          `✓ 偏高價成交率 +${haggle}%・打烊首回換貨免費`,
          `✓ High-Price Deal +${haggle}% · Free 1st Restock`
        )}</span>`
      );
      if (cur.tier >= 2) {
        const spellTag = nightFirstSpellDiscountUsed
          ? L("（今夜已用）", "(Used tonight)")
          : L("（今夜可用）", "(Ready tonight)");
        lines.push(
          `<span class="rht-line active-perk">${L(
            `✓ 每夜首個法術耗魔 -1 ◆ ${spellTag}`,
            `✓ 1st Spell each night -1 ◆ ${spellTag}`
          )}</span>`
        );
      }
      if (cur.tier >= 3) {
        lines.push(
          `<span class="rht-line active-perk">${L(
            "✓ 店租 5 折協會補貼・每夜牌庫整理 2 次",
            "✓ 50% Rent Subsidy · 2 Deck Refines/night"
          )}</span>`
        );
      }
    }
    const nextHtml = next
      ? `<div class="rht-next">${L(
          `下一階 ${next.icon} ${next.shortLabel}（✦${next.minRenown}）：${next.perkBrief}`,
          `Next: ${next.icon} ${next.shortLabel} (✦${next.minRenown}) — ${next.perkBrief}`
        )}</div>`
      : `<div class="rht-next">${L(
          "✦ 已達最高評級！每多 1 匠譽再 +2% 偏高價成交率（上限 +20%）",
          "✦ Max Rank! Every +1 extra Renown adds +2% deal rate (cap +20%)"
        )}</div>`;
    return `
      <div class="rht-head">
        <span class="rht-title">${cur.icon} ${cur.fullName}</span>
        <span class="rht-pts">✦ ${r}${next ? ` / ${next.minRenown}` : ""}</span>
      </div>
      ${lines.join("")}
      ${nextHtml}
      <div class="rht-foot">${L("點擊檢視完整大陸魔法協會評級表", "Click to view full Association Rank table")}</div>
    `;
  }

  function refreshRankUi() {
    const r = gameState.renown || 0;
    const cur = getAssociationRank(r);
    const next = getNextAssociationRank(r);
    const tipHtml = buildRankTooltipHtml();
    if (renownHudPill) {
      renownHudPill.className = `renown-hud-pill tier-${cur.tier}`;
      renownHudPill.innerHTML = next
        ? `${cur.icon} <span class="rank-pill-name">${cur.shortLabel} ‧ </span>✦${r}/${next.minRenown}`
        : `${cur.icon} <span class="rank-pill-name">${cur.shortLabel} ‧ </span>✦${r}`;
    }
    if (hudRankTooltip) hudRankTooltip.innerHTML = tipHtml;
    if (neRenownTotal) {
      neRenownTotal.textContent = next
        ? `${cur.icon} ${cur.shortLabel} ✦${r}/${next.minRenown}`
        : `${cur.icon} ${cur.shortLabel} ✦${r}`;
    }
    if (neRankTooltip) neRankTooltip.innerHTML = tipHtml;
  }

  function closeRankInfoModal() {
    if (rankInfoModal) rankInfoModal.classList.add("hidden");
  }

  function openRankInfoModal() {
    if (!rankInfoModal || !rankTierList) return;
    const r = gameState.renown || 0;
    const cur = getAssociationRank(r);
    const next = getNextAssociationRank(r);
    const haggle = getRankHaggleBonus(r);
    if (rankModalTitle) rankModalTitle.textContent = `${cur.icon} ${cur.fullName}`;
    if (rankModalBadge) {
      rankModalBadge.textContent = next
        ? L(`目前匠譽：✦ ${r} / ${next.minRenown}`, `Renown: ✦ ${r} / ${next.minRenown}`)
        : L(
            `目前匠譽：✦ ${r}（最高評級・口碑 +${haggle}%）`,
            `Renown: ✦ ${r} (Max Rank · Deal +${haggle}%)`
          );
    }
    if (rankModalSub) {
      rankModalSub.textContent = L(
        "銀幣用來購置工坊硬體，而修出「✦ 逸品 (+1)」或「✧ 傳世 (+2)」累積的匠譽，能讓你晉升大陸魔法協會評級、取得銀幣買不到的實戰特權。",
        "Silver buys hardware expansions, while Renown from ✦ Fine (+1) and ✧ Masterwork (+2) pieces unlocks Continental Magic Association ranks and privileges coin cannot buy."
      );
    }
    rankTierList.innerHTML = "";
    ASSOCIATION_RANKS.forEach((rk) => {
      const isCur = rk.tier === cur.tier;
      const isUnl = r >= (rk.minRenown || 0);
      const card = document.createElement("div");
      card.className =
        "rank-tier-card" + (isCur ? " is-current" : isUnl ? " is-unlocked" : " is-locked");
      const statusText = isCur
        ? L(`★ 目前階級（✦${rk.minRenown}+）`, `★ Current (✦${rk.minRenown}+)`)
        : isUnl
          ? L(`✓ 已達成（✦${rk.minRenown}）`, `✓ Unlocked (✦${rk.minRenown})`)
          : L(`🔒 需匠譽 ✦${rk.minRenown}`, `🔒 Needs ✦${rk.minRenown}`);
      const perksHtml = (rk.perkList || []).map((p) => `<li>${p}</li>`).join("");
      card.innerHTML = `
        <div class="rtc-head">
          <span class="rtc-name">${rk.icon} ${rk.fullName}</span>
          <span class="rtc-status">${statusText}</span>
        </div>
        <ul class="rtc-perks">${perksHtml}</ul>
      `;
      rankTierList.appendChild(card);
    });
    rankInfoModal.classList.remove("hidden");
  }

  // ==========================================================================
  // Equipment, Investments, Renown, Masterpieces & Mana Helpers
  // ==========================================================================
  function hasOwned(id) {
    return gameState.ownedUpgrades.includes(id);
  }

  function hasEquipped(id) {
    return gameState.equippedUpgrades.includes(id);
  }

  function hasInvestment(id) {
    return Array.isArray(gameState.investments) && gameState.investments.includes(id);
  }

  function getMaxEquippedSlots() {
    const base = CONFIG.baseEquippedSlots || 3;
    return hasInvestment("extra_slot") ? Math.max(base + 1, CONFIG.maxEquippedSlots || 4) : base;
  }

  function getUpgradeById(id) {
    return UPGRADES.find((u) => u.id === id);
  }

  function getInvestmentById(id) {
    return INVESTMENTS.find((inv) => inv.id === id) || null;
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
        const refund = item ? Math.max(20, Math.round((getConsumableCost(item, gameState.night) * 0.5) / 10) * 10) : 40;
        gameState.vault += refund;
        return { overflowCash: refund };
      }
      return false;
    }
    gameState.consumables.push(id);
    return true;
  }

  function pickRandomConsumableId(excludeIds, minCost) {
    const excl = excludeIds || [];
    const floor = typeof minCost === "number" ? minCost : 0;
    const pool = CONSUMABLES.filter((c) => !excl.includes(c.id) && (c.cost || 0) >= floor);
    const fallback = CONSUMABLES.filter((c) => !excl.includes(c.id));
    const src = pool.length ? pool : fallback.length ? fallback : CONSUMABLES;
    return src[Math.floor(Math.random() * src.length)].id;
  }

  function grantEquipmentById(upgId) {
    const upg = getUpgradeById(upgId);
    if (!upg || hasOwned(upgId)) return null;
    gameState.ownedUpgrades.push(upgId);
    if (gameState.equippedUpgrades.length < getMaxEquippedSlots()) {
      gameState.equippedUpgrades.push(upgId);
    }
    return upg;
  }

  function checkGoldMilestone() {
    if (!gameState.goldMilestoneReached && gameState.vault >= GOLD_UNIT) {
      gameState.goldMilestoneReached = true;
      saveState();
      flashRune("lightning");
      SoundEngine.playSfx("coin");
      showEpicBanner(
        L("FIRST GOLD COIN // 第一枚金幣達成", "FIRST GOLD COIN // MILESTONE"),
        L(
          "👑 奧伊薩斯特夜燈工坊首次攢滿 1 金幣（100 銀）！名匠之名正式響徹大道！",
          "👑 Your Äußerst workshop earned its first 1 Gold (100 Silver)! Your name echoes down the grand avenue!"
        ),
        "storm"
      );
      historyLog.push({
        type: "choice",
        speaker: L("👑 里程碑達成", "👑 Milestone"),
        text: L("工坊金庫首次累積滿 1 金幣（100 銀幣）！", "Workshop Vault reached 1 Gold (100 Silver) for the first time!")
      });
    }
  }

  function rollSerendipitousShopOffers(excludeIds) {
    const curRenown = gameState.renown || 0;
    const unownedEligible = UPGRADES.filter((u) => !hasOwned(u.id) && (u.minRenown || 0) <= curRenown);
    const maxOffers = CONFIG.shopOfferCount || 3;
    const chosen = [];
    const pickFrom = (list) => {
      if (!list.length) return null;
      return list[Math.floor(Math.random() * list.length)];
    };

    let pool = unownedEligible.filter((u) => !(excludeIds || []).includes(u.id));
    if (pool.length < Math.min(maxOffers, unownedEligible.length)) pool = [...unownedEligible];

    // Night 1 End: guarantee at least 1 affordable N starter item
    if (nextNightToPlay <= 2) {
      const starterPool = pool.filter((u) => u.rarity === "n" && !chosen.includes(u.id));
      if (starterPool.length > 0 && chosen.length < maxOffers) {
        const starterPick = pickFrom(starterPool);
        if (starterPick) chosen.push(starterPick.id);
      }
    }

    // If player unlocked SR/SSR via Renown, give high chance to showcase 1 newly unlocked gem!
    const rank2Min = (ASSOCIATION_RANKS.find((rk) => rk.tier === 2) || {}).minRenown || 5;
    if (curRenown >= rank2Min && chosen.length < maxOffers) {
      const prestigePool = pool.filter((u) => (u.minRenown || 0) >= rank2Min && !chosen.includes(u.id));
      if (prestigePool.length > 0 && Math.random() < 0.78) {
        const pPick = pickFrom(prestigePool);
        if (pPick) chosen.push(pPick.id);
      }
    }

    const rest = pool.filter((u) => !chosen.includes(u.id));
    while (chosen.length < Math.min(maxOffers, unownedEligible.length) && rest.length > 0) {
      const idx = Math.floor(Math.random() * rest.length);
      chosen.push(rest.splice(idx, 1)[0].id);
    }

    nightShopOfferIds = chosen;
    nightDiscountId = chosen.length > 0 ? chosen[Math.floor(Math.random() * chosen.length)] : null;

    // 消耗品屬規格外資源，依下一夜物價層級進貨，確保架上單瓶售價皆達同階物品一半以上
    const minConsCost = nextNightToPlay >= 4 ? 380 : nextNightToPlay === 3 ? 200 : 0;
    const c1 = pickRandomConsumableId([], minConsCost);
    const c2 = pickRandomConsumableId([c1], minConsCost);
    nightConsumableOffers = [
      { id: c1, bought: false },
      { id: c2, bought: false }
    ];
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

  function getUpgradeEffectiveCost(upg) {
    if (!upg) return 0;
    if (nightDiscountId === upg.id && !hasOwned(upg.id)) {
      const raw = upg.cost * (nightDiscountRate || PROB.caravanDiscountRate);
      return Math.max(10, Math.round(raw / 10) * 10);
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
        ? L(`🍵 沏茶攀談（${chr.name} ‧ 第 ${actNum}/${chr.acts.length} 幕）`, `🍵 Tea Chat (${chr.name} · Act ${actNum}/${chr.acts.length})`)
        : L(`💬 順口攀談（${chr.name} ‧ 第 ${actNum}/${chr.acts.length} 幕）`, `💬 Small Talk (${chr.name} · Act ${actNum}/${chr.acts.length})`);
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
        speaker: delta < 0 ? L("門前夜燈動搖", "Lantern Extinguished") : L("門前夜燈重燃", "Lantern Relit"),
        text: L(`${reason}（目前夜燈：${after} / ${max}）`, `${reason} (Lanterns: ${after}/${max})`)
      });
    }
    return after;
  }

  function getAmbianceById(id) {
    return AMBIANCES[id] || AMBIANCES.rain;
  }

  function getEffectiveMaxMana() {
    let maxM = CONFIG.baseMaxMana || 3;
    if (hasInvestment("mana_crystal_1")) maxM += 1;
    if (hasInvestment("mana_crystal_2")) maxM += 1;
    if (hasEquipped("earth_clamp")) maxM += 1;
    return maxM + nightBonusMaxMana;
  }

  function formatManaPips(cur, max) {
    const safeMax = Math.max(1, max);
    const filled = Math.max(0, Math.min(safeMax, cur));
    return `${L("魔力", "Mana")} ${"◆".repeat(filled)}${"◇".repeat(safeMax - filled)} ${filled}/${safeMax}`;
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

    const tag = sourceTag || L("回魔", "Mana");
    if (gained > 0 && overflow > 0) {
      flashManaDelta(L(`+${gained} ◆ ${tag}(溢${overflow})`, `+${gained} ◆ ${tag} (+${overflow} over)`), "gain");
    } else if (gained > 0) {
      flashManaDelta(`+${gained} ◆ ${tag}`, "gain");
    } else {
      flashManaDelta(L(`滿魔 溢${overflow}◆(${tag})`, `Full (+${overflow}◆ ${tag})`), "overflow");
    }

    refreshHud();
    renderRichterActions();
    renderWorkbenchConsumables();

    if (showToastOnGain) {
      const label = toastPrefix || tag;
      if (gained > 0 && overflow > 0) {
        showToast(
          L(`✦ ${label}：回魔 +${gained} ◆（溢出 ${overflow} ◆ 流失）`, `✦ ${label}: Mana +${gained} ◆ (${overflow} ◆ overflow)`),
          "synergy"
        );
      } else if (gained > 0) {
        showToast(
          L(`✦ ${label}：回魔 +${gained} ◆（${richterMana}/${richterMaxMana}）`, `✦ ${label}: Mana +${gained} ◆ (${richterMana}/${richterMaxMana})`),
          "synergy"
        );
      } else {
        showToast(
          L(`✦ ${label}：魔力已滿（${richterMana}/${richterMaxMana}），溢出 ${overflow} ◆ 流失`, `✦ ${label}: Mana full (${richterMana}/${richterMaxMana})`),
          ""
        );
      }
    }
    return { gained, overflow };
  }

  function recordMasterpiece({ itemName, guestName, tierId, origin, originKey, customerId, purity }) {
    if (!Array.isArray(gameState.masterpieces)) gameState.masterpieces = [];
    const toolIds = [...gameState.equippedUpgrades];
    const tools = toolIds
      .map((id) => {
        const u = getUpgradeById(id);
        return u ? u.name : "";
      })
      .filter(Boolean);
    gameState.masterpieces.unshift({
      itemName,
      guestName,
      customerId: customerId || (activeCustomer && activeCustomer.id) || "",
      night: gameState.night,
      tierId,
      origin,
      originKey: originKey || "",
      purity,
      toolIds,
      tools
    });
    if (gameState.masterpieces.length > 30) {
      gameState.masterpieces.length = 30;
    }
    saveState();
  }

  function getBaseDeck() {
    if (!Array.isArray(gameState.baseDeck) || gameState.baseDeck.length === 0) {
      gameState.baseDeck = [...STARTER_DECK];
    }
    return gameState.baseDeck.filter((id) => Boolean(CARDS[id]));
  }

  function applyCommissionMod(baseCustomer, mod) {
    if (!baseCustomer) return null;
    if (!mod) return { ...baseCustomer };
    const step = getPriceStep(baseCustomer.rarity);
    const snap = (v) => Math.max(step, Math.round(v / step) * step);
    const mult = mod.priceMult || 1;
    const repMult = mod.repairMult || 1;
    const nextTurns = Math.max(3, (baseCustomer.maxTurns || 4) + (mod.turnDelta || 0));
    const nextPressure = Math.min(82, (baseCustomer.startPressure || 18) + (mod.startPressureDelta || 0));
    return {
      ...baseCustomer,
      repairTarget: Math.round((baseCustomer.repairTarget || 40) * repMult),
      maxTurns: nextTurns,
      startPressure: nextPressure,
      suggestPrice: mult !== 1 ? snap(baseCustomer.suggestPrice * mult) : baseCustomer.suggestPrice,
      maxBudget: mult !== 1 ? snap(baseCustomer.maxBudget * mult) : baseCustomer.maxBudget,
      minPrice: mult !== 1 ? snap(baseCustomer.minPrice * mult) : baseCustomer.minPrice,
      maxPrice: mult !== 1 ? snap(baseCustomer.maxPrice * mult) : baseCustomer.maxPrice
    };
  }

  function recordOrderHistory(customerId, status, purity) {
    if (!customerId) return;
    if (!gameState.orderHistory || typeof gameState.orderHistory !== "object") {
      gameState.orderHistory = {};
    }
    gameState.orderHistory[customerId] = {
      status: status || "delivered",
      night: gameState.night || 1,
      purity: Number(purity || 0)
    };
  }

  function matchOrderLinkRule(rule) {
    if (!rule || !Array.isArray(rule.requires) || !rule.requires.length) return false;
    const hist = gameState.orderHistory || {};
    const mode = rule.match || "delivered";
    return rule.requires.some((reqId) => {
      const rec = hist[reqId];
      if (!rec) return false;
      const st = rec.status;
      if (mode === "fine") return st === "masterwork" || st === "legendary";
      if (mode === "bad") return st === "broken" || st === "timeout" || st === "walkout";
      if (mode === "delivered") {
        return st === "delivered" || st === "rough" || st === "masterwork" || st === "legendary";
      }
      return true;
    });
  }

  function resolveOrderLink(customerId) {
    if (!customerId || !ORDER_LINKS || !Array.isArray(ORDER_LINKS[customerId])) return null;
    const rules = ORDER_LINKS[customerId];
    for (let i = 0; i < rules.length; i++) {
      if (matchOrderLinkRule(rules[i])) {
        return rules[i];
      }
    }
    return null;
  }

  function buildNightSlots(cfg, nightNum) {
    const pool = Array.isArray(cfg.orderPool) && cfg.orderPool.length ? [...cfg.orderPool] : [...(cfg.orders || [])];
    const modPool = COMMISSION_MODS.length ? shuffleArray(COMMISSION_MODS) : [];
    const usedIds = new Set();
    let linkedPicksRemaining = nightNum >= 2 ? 2 : 0;
    const pickUnique = (candidates, allowLinkedBoost) => {
      const avail = candidates.filter((id) => CUSTOMERS[id] && !usedIds.has(id));
      if (!avail.length) return null;
      let pickPool = avail;
      if (allowLinkedBoost && linkedPicksRemaining > 0) {
        const linked = avail.filter((id) => Boolean(resolveOrderLink(id)));
        if (linked.length) {
          pickPool = linked;
          linkedPicksRemaining -= 1;
        }
      }
      const picked = pickPool[Math.floor(Math.random() * pickPool.length)];
      usedIds.add(picked);
      return picked;
    };

    // Night 4 BOSS: Slot 0 direct opener, Slot 1 2-choice between remaining BOSS relics, Slot 2 guaranteed finale!
    if (cfg.finaleOrder && CUSTOMERS[cfg.finaleOrder]) {
      usedIds.add(cfg.finaleOrder);
      const nonFinale = pool.filter((id) => id !== cfg.finaleOrder);
      const s0 = pickUnique(nonFinale, true) || nonFinale[0];
      const optA = pickUnique(nonFinale, true);
      const optB = pickUnique(nonFinale, false);
      const slots = [{ mode: "direct", id: s0, chosen: null }];
      if (optA && optB) {
        slots.push({
          mode: "choice",
          options: [
            { id: optA, mod: null },
            { id: optB, mod: modPool[0] || null }
          ],
          chosen: null
        });
      } else if (optA) {
        slots.push({ mode: "direct", id: optA, chosen: null });
      }
      slots.push({ mode: "direct", id: cfg.finaleOrder, chosen: null });
      return slots;
    }

    // Night 1: Slot 0 picks from gentle low band, Slots 1 & 2 each offer Standard vs Special Contract!
    if (nightNum === 1 && pool.length >= 5) {
      const lowBand = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice <= 65);
      const s0 = pickUnique(lowBand.length ? lowBand : pool, false);
      const rest = pool.filter((id) => !usedIds.has(id));
      const a1 = pickUnique(rest, false);
      const b1 = pickUnique(pool.filter((id) => !usedIds.has(id) && (!a1 || CUSTOMERS[id].guestKey !== CUSTOMERS[a1].guestKey)), false) || pickUnique(pool, false);
      const a2 = pickUnique(pool, false);
      const b2 = pickUnique(pool.filter((id) => !usedIds.has(id) && (!a2 || CUSTOMERS[id].guestKey !== CUSTOMERS[a2].guestKey)), false) || pickUnique(pool, false);
      const slots = [{ mode: "direct", id: s0, chosen: null }];
      if (a1 && b1) {
        slots.push({ mode: "choice", options: [{ id: a1, mod: null }, { id: b1, mod: modPool[0] || null }], chosen: null });
      }
      if (a2 && b2) {
        slots.push({ mode: "choice", options: [{ id: a2, mod: null }, { id: b2, mod: modPool[1] || modPool[0] || null }], chosen: null });
      }
      return slots;
    }

    // Nights 2, 3 & Endless: Slot 0 direct opener + Slots 1 & 2 two-choice Commission Board (zero duplicates!)
    const sourcePool = pool.length >= 5 ? pool : [...new Set([...pool, ...ENDLESS_POOL])];
    const s0 = pickUnique(sourcePool, true);
    const slots = [{ mode: "direct", id: s0, chosen: null }];
    for (let s = 1; s <= 2; s++) {
      const optA = pickUnique(sourcePool, s === 1);
      const optB =
        pickUnique(sourcePool.filter((id) => !usedIds.has(id) && (!optA || CUSTOMERS[id].guestKey !== CUSTOMERS[optA].guestKey)), false) ||
        pickUnique(sourcePool, false);
      if (optA && optB) {
        slots.push({
          mode: "choice",
          options: [
            { id: optA, mod: null },
            { id: optB, mod: modPool[(s - 1) % Math.max(1, modPool.length)] || null }
          ],
          chosen: null
        });
      } else if (optA) {
        slots.push({ mode: "direct", id: optA, chosen: null });
      }
    }
    return slots;
  }

  function evaluateAndUnlockRunEnding() {
    if (!WORKSHOP_ENDINGS.length) return null;
    if (!Array.isArray(gameState.unlockedEndings)) gameState.unlockedEndings = [];
    const maxL = CONFIG.maxLanterns || 2;
    const matched = [];
    if ((gameState.lanterns || 0) === 1) matched.push("ending_lone_lantern");
    if ((gameState.runLegendCount || 0) >= 1) matched.push("ending_legendary");
    if (gameState.vault >= 3000 || gameState.goldMilestoneReached) matched.push("ending_rich_artisan");
    if ((gameState.runRefineCount || 0) >= 3) matched.push("ending_sculpted_deck");
    if ((gameState.lanterns || 0) >= maxL && (gameState.runBrokenCount || 0) === 0) matched.push("ending_steady_lantern");
    matched.push("ending_contract_keeper");

    // Prefer the highest-priority NEW ending the player qualified for so every replay feels rewarding!
    const freshId = matched.find((id) => !gameState.unlockedEndings.includes(id));
    const chosenId = freshId || matched[0];
    const isNew = !gameState.unlockedEndings.includes(chosenId);
    if (isNew) {
      gameState.unlockedEndings.push(chosenId);
    }
    const endingObj = WORKSHOP_ENDINGS.find((e) => e.id === chosenId) || WORKSHOP_ENDINGS[WORKSHOP_ENDINGS.length - 1];
    saveState();
    return { ending: endingObj, isNew };
  }

  function evaluateAndUnlockClosureEnding() {
    if (!CLOSURE_ENDINGS.length) return null;
    if (!Array.isArray(gameState.unlockedClosures)) gameState.unlockedClosures = [];
    const reason = gameState.runClosureReason || null;
    let chosenId = "closure_debt";
    if (gameState.night >= 4) {
      chosenId = "closure_night4_fall";
    } else if (reason && reason.type === "shatter") {
      chosenId = "closure_shatter";
    } else if (reason && reason.type === "timeout") {
      chosenId = "closure_timeout";
    } else if (reason && reason.type === "reputation") {
      chosenId = "closure_reputation";
    } else if (reason && (reason.type === "debt" || reason.type === "quota")) {
      chosenId = "closure_debt";
    } else if ((gameState.runBrokenCount || 0) > 0) {
      chosenId = "closure_shatter";
    }
    const isNew = !gameState.unlockedClosures.includes(chosenId);
    if (isNew) {
      gameState.unlockedClosures.push(chosenId);
    }
    const closureObj = CLOSURE_ENDINGS.find((c) => c.id === chosenId) || CLOSURE_ENDINGS[0];
    saveState();
    return { closure: closureObj, isNew };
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
      const lowBand = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice <= 65);
      const midBand = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice > 65 && CUSTOMERS[id].suggestPrice <= 80);
      const highBand = pool.filter((id) => CUSTOMERS[id] && CUSTOMERS[id].suggestPrice > 80);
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
    const quota = Math.round((1600 * Math.pow(1.28, extra)) / 50) * 50;
    const upkeep = Math.round((quota * 0.28) / 10) * 10;
    const ambIds = ["rain", "storm", "snow", "fog"];
    const ambId = ambIds[(nightNum - 1) % ambIds.length];
    return {
      title: L(`第 ${nightNum} 夜｜傳奇工坊無盡營業`, `Night ${nightNum} | Endless Legend Shift`),
      subtitle: L(
        `★★★★ 無盡營業（目標 ${formatMoney(quota)}・店租 ${formatMoney(upkeep)}・朝第一枚金幣邁進）`,
        `★★★★ Endless Mode (Goal ${formatMoney(quota)} · Rent ${formatMoney(upkeep)} · Road to 1 Gold)`
      ),
      ambiance: ambId,
      quota,
      upkeep,
      openingLine: L(
        `奧伊薩斯特的寒夜依舊漫長。今晚目標 ${formatMoney(quota)}（打烊店租 ${formatMoney(upkeep)}）——穩紮穩打朝傳說的第一枚金幣前進吧！`,
        `The chill nights of Äußerst stretch on. Tonight's goal is ${formatMoney(quota)} (closing rent ${formatMoney(upkeep)})—keep steady toward your first Gold coin!`
      ),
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
      if (!Array.isArray(parsed.investments)) parsed.investments = [];
      if (!Array.isArray(parsed.masterpieces)) parsed.masterpieces = [];
      if (!Array.isArray(parsed.unlockedEndings)) parsed.unlockedEndings = [];
      if (!Array.isArray(parsed.unlockedClosures)) parsed.unlockedClosures = [];
      if (!Array.isArray(parsed.baseDeck) || parsed.baseDeck.length === 0) parsed.baseDeck = [...STARTER_DECK];
      if (typeof parsed.runRefineCount !== "number") parsed.runRefineCount = 0;
      if (typeof parsed.runLegendCount !== "number") parsed.runLegendCount = 0;
      if (typeof parsed.runMasterworkCount !== "number") parsed.runMasterworkCount = 0;
      if (typeof parsed.runMaxPurity !== "number") parsed.runMaxPurity = 0;
      if (typeof parsed.runBrokenCount !== "number") parsed.runBrokenCount = 0;
      if (!parsed.runClosureReason || typeof parsed.runClosureReason !== "object") parsed.runClosureReason = null;
      if (typeof parsed.runOpeningId !== "string") parsed.runOpeningId = "standard";
      if (!Array.isArray(parsed.seenMilestones)) parsed.seenMilestones = [];
      if (!Array.isArray(parsed.consumables)) parsed.consumables = [];
      if (!Array.isArray(parsed.seenEventIds)) parsed.seenEventIds = [];
      if (!parsed.guestChronicles || typeof parsed.guestChronicles !== "object") parsed.guestChronicles = {};
      if (!parsed.orderHistory || typeof parsed.orderHistory !== "object") parsed.orderHistory = {};
      if (typeof parsed.renown !== "number" || parsed.renown < 0) parsed.renown = 0;
      if (typeof parsed.goldMilestoneReached !== "boolean") parsed.goldMilestoneReached = false;
      const maxL = CONFIG.maxLanterns || 2;
      if (typeof parsed.lanterns !== "number") parsed.lanterns = maxL;
      else parsed.lanterns = Math.max(0, Math.min(maxL, parsed.lanterns));
      if (typeof parsed.legacyRuns !== "number") parsed.legacyRuns = 1;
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
      (saved.night > 1 || saved.repairedCount > 0 || saved.ownedUpgrades.length > 0 || (saved.masterpieces || []).length > 0);
    if (hasProgress) {
      const maxL = CONFIG.maxLanterns || 2;
      const lanterns = typeof saved.lanterns === "number" ? Math.min(maxL, saved.lanterns) : maxL;
      const mpCount = (saved.masterpieces || []).length;
      const endCount = (saved.unlockedEndings || []).length;
      const mpNote = mpCount > 0 ? L(` ｜ 名作 ${mpCount} 件`, ` | Masterworks ${mpCount}`) : "";
      const endNote = endCount > 0 ? L(` ｜ 結局 ${endCount}/${WORKSHOP_ENDINGS.length || 6}`, ` | Endings ${endCount}/${WORKSHOP_ENDINGS.length || 6}`) : "";
      titleSaveSummary.textContent = L(
        `存檔進度：第 ${saved.night} 夜 ｜ 夜燈 ${lanterns}/${maxL} ｜ 金庫 ${formatVaultDisplay(saved.vault)} ｜ 匠譽 ✦${saved.renown || 0} ｜ 器具 ${saved.ownedUpgrades.length}/${UPGRADES.length}${mpNote}${endNote}`,
        `Saved: Night ${saved.night} | Lanterns ${lanterns}/${maxL} | Vault ${formatVaultDisplay(saved.vault)} | Renown ✦${saved.renown || 0} | Tools ${saved.ownedUpgrades.length}/${UPGRADES.length}${mpNote}${endNote}`
      );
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
  // Web Audio API + Extensible Multi-Track Adaptive BGM Sound Engine
  // (Title & Menu + Daily Workshop + Bad Ending; add new tracks via BGM_TRACK_DEFS)
  // ==========================================================================
  const BGM_TRACK_DEFS = {
    title:  { id: "bgmTitleAudio",  src: "assets/bgm_title_menu.mp3",     fadeInMs: 700 },
    daily:  { id: "bgmDailyAudio",  src: "assets/bgm_daily_workshop.mp3", fadeInMs: 580 },
    badEnd: { id: "bgmBadEndAudio", src: "assets/bgm_bad_ending.mp3",     fadeInMs: 760 }
  };

  const BGM_MOOD_CONFIG = {
    title:     { track: "title",  vol: 0.36, rain: 0.028 },
    daily:     { track: "daily",  vol: 0.36, rain: 0.022 },
    workbench: { track: "daily",  vol: 0.22, rain: 0.03 },
    ambient:   { track: null,     vol: 0,    rain: 0.048 },
    badEnding: { track: "badEnd", vol: 0.42, rain: 0.034 }
  };

  function syncTitleBgmButton() {
    if (!btnTitleBgm) return;
    btnTitleBgm.classList.toggle("active", soundEnabled);
    btnTitleBgm.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
    btnTitleBgm.textContent = soundEnabled ? L("♪ 音樂：開", "♪ Music: On") : L("♪ 音樂", "♪ Music");
    btnTitleBgm.title = soundEnabled
      ? L("標題與遊戲音樂已開啟（點擊靜音）", "Title & workshop music is On (click to mute)")
      : L("開啟標題與選擇介面背景音樂", "Play title & menu background music");
  }

  const SoundEngine = {
    ctx: null,
    masterGain: null,
    rainGain: null,
    bgmTimer: null,
    noteStep: 0,
    tracks: {},
    titleAudio: document.getElementById("bgmTitleAudio"),
    dailyAudio: document.getElementById("bgmDailyAudio"),
    badEndAudio: document.getElementById("bgmBadEndAudio"),
    tracksBound: false,
    bgmMood: "title",

    bindTracks() {
      if (this.tracksBound) return;
      this.tracksBound = true;
      Object.entries(BGM_TRACK_DEFS).forEach(([key, def]) => {
        let el = document.getElementById(def.id);
        if (!el) {
          el = new Audio(def.src);
          el.loop = true;
          el.preload = "none";
        }
        el.volume = 0;
        const entry = { key, el, failed: false, fadeTimer: null, fadeInMs: def.fadeInMs || 600 };
        el.addEventListener("error", () => {
          entry.failed = true;
        });
        this.tracks[key] = entry;
      });
      this.titleAudio = this.tracks.title ? this.tracks.title.el : null;
      this.dailyAudio = this.tracks.daily ? this.tracks.daily.el : null;
      this.badEndAudio = this.tracks.badEnd ? this.tracks.badEnd.el : null;
    },

    init() {
      this.bindTracks();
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
      const cfg = BGM_MOOD_CONFIG[this.bgmMood] || BGM_MOOD_CONFIG.ambient;
      if (!cfg.track) return true;
      const entry = this.tracks[cfg.track];
      return !entry || entry.failed || !entry.el;
    },

    fadeTrackVolume(entry, targetVol, durationMs = 550, pauseAtZero = false) {
      if (!entry || !entry.el) return;
      const audioEl = entry.el;
      if (entry.fadeTimer) {
        clearInterval(entry.fadeTimer);
        entry.fadeTimer = null;
      }
      const clamped = Math.max(0, Math.min(1, targetVol));
      const startVol = Number.isFinite(audioEl.volume) ? audioEl.volume : 0;
      if (durationMs <= 0 || Math.abs(clamped - startVol) < 0.004) {
        audioEl.volume = clamped;
        if (pauseAtZero && clamped <= 0.001 && !audioEl.paused) {
          audioEl.pause();
        }
        return;
      }
      const stepMs = 30;
      const totalSteps = Math.max(1, Math.round(durationMs / stepMs));
      let step = 0;
      entry.fadeTimer = setInterval(() => {
        step += 1;
        const t = Math.min(1, step / totalSteps);
        const nextVol = Math.max(0, Math.min(1, startVol + (clamped - startVol) * t));
        audioEl.volume = nextVol;
        if (t >= 1) {
          clearInterval(entry.fadeTimer);
          entry.fadeTimer = null;
          audioEl.volume = clamped;
          if (pauseAtZero && clamped <= 0.001 && !audioEl.paused) {
            audioEl.pause();
          }
        }
      }, stepMs);
    },

    syncTrack(entry, targetVol, { restart = false, fast = false } = {}) {
      if (!entry || !entry.el) return;
      const audioEl = entry.el;
      audioEl.dataset.mood = this.bgmMood;
      audioEl.dataset.targetVol = String(soundEnabled ? targetVol : 0);
      if (entry.failed) return;

      if (!soundEnabled || targetVol <= 0) {
        this.fadeTrackVolume(entry, 0, fast ? 160 : 520, true);
        return;
      }

      if (restart) {
        try {
          audioEl.currentTime = 0;
        } catch {
          // Ignore seek errors before audio metadata is ready
        }
      }

      if (audioEl.paused) {
        audioEl.volume = Math.min(audioEl.volume || 0, 0.01);
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
      this.fadeTrackVolume(entry, targetVol, fast ? 220 : entry.fadeInMs, false);
    },

    applyBgmState({ restart = false, fast = false } = {}) {
      this.bindTracks();
      const cfg = BGM_MOOD_CONFIG[this.bgmMood] || BGM_MOOD_CONFIG.ambient;

      if (this.rainGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.rainGain.gain.cancelScheduledValues(now);
        this.rainGain.gain.linearRampToValueAtTime(cfg.rain, now + (fast ? 0.18 : 0.45));
      }

      Object.keys(BGM_TRACK_DEFS).forEach((key) => {
        const entry = this.tracks[key];
        const isActive = cfg.track === key && (cfg.vol || 0) > 0;
        this.syncTrack(entry, isActive ? cfg.vol : 0, {
          restart: restart && isActive,
          fast
        });
      });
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
      btnSound.textContent = enabled ? L("音效：開", "SFX: On") : L("音效：關", "SFX: Off");
      btnSound.title = enabled
        ? L("背景音樂與工坊音效已開啟（按 M 或點擊切換）", "Music & SFX On (press M or click to toggle)")
        : L("背景音樂與工坊音效已靜音（按 M 或點擊切換）", "Music & SFX Muted (press M or click to toggle)");
      btnSound.classList.toggle("active", enabled);
      syncTitleBgmButton();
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
      } else if (type === "shuffle") {
        // 5 聲清脆快速的翻牌洗牌微響
        for (let k = 0; k < 5; k++) {
          const t = now + k * 0.032;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(520 + k * 75, t);
          osc.frequency.exponentialRampToValueAtTime(240 + k * 40, t + 0.028);
          g.gain.setValueAtTime(0.032, t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start(t);
          osc.stop(t + 0.035);
        }
      } else if (type === "shatter") {
        // 魔核爆裂：高頻碎晶爆裂＋低頻震響
        const bufLen = Math.floor(this.ctx.sampleRate * 0.45);
        const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          const env = Math.exp(-i / (this.ctx.sampleRate * 0.11));
          ch[i] = (Math.random() * 2 - 1) * env;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const hp = this.ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.setValueAtTime(1250, now);
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.18, now);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
        src.connect(hp);
        hp.connect(ng);
        ng.connect(this.masterGain);
        src.start(now);

        const sub = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        sub.type = "sawtooth";
        sub.frequency.setValueAtTime(132, now);
        sub.frequency.exponentialRampToValueAtTime(38, now + 0.42);
        sg.gain.setValueAtTime(0.16, now);
        sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
        sub.connect(sg);
        sg.connect(this.masterGain);
        sub.start(now);
        sub.stop(now + 0.48);
      } else if (type === "extinguish") {
        // 夜燈熄滅：輕微嘶聲＋低沉幽暗銅鐘尾韻
        const bufLen = Math.floor(this.ctx.sampleRate * 0.36);
        const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          const env = Math.exp(-i / (this.ctx.sampleRate * 0.12));
          ch[i] = (Math.random() * 2 - 1) * env;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const bp = this.ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(1800, now);
        bp.frequency.exponentialRampToValueAtTime(420, now + 0.32);
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.09, now);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        src.connect(bp);
        bp.connect(ng);
        ng.connect(this.masterGain);
        src.start(now);

        [220.0, 146.83].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.12);
          g.gain.setValueAtTime(0.0001, now + idx * 0.12);
          g.gain.linearRampToValueAtTime(0.065, now + idx * 0.12 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 1.05);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start(now + idx * 0.12);
          osc.stop(now + idx * 0.12 + 1.1);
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
    const quota = currentNightCfg ? currentNightCfg.quota : 150;
    nightLabel.textContent = L(
      `第 ${gameState.night} 夜 ‧ 客人 ${cur} / ${total}`,
      `Night ${gameState.night} · Order ${cur}/${total}`
    );
    quotaLabel.textContent = `${formatMoneyShort(nightNet)} / ${formatMoneyShort(quota)}`;
    const pct = Math.max(0, Math.min(100, Math.round((nightNet / Math.max(1, quota)) * 100)));
    quotaFill.style.width = `${pct}%`;
    quotaFill.classList.toggle("met", nightNet >= quota);
    vaultLabel.textContent = formatVaultDisplay(gameState.vault);
    applyMoneyTierClass(vaultLabel, gameState.vault);
    const maxL = CONFIG.maxLanterns || 2;
    const curLanterns = typeof gameState.lanterns === "number" ? gameState.lanterns : maxL;
    renderLanternOrbs(lanternDots, curLanterns);
    if (lanternHudPill) {
      lanternHudPill.classList.toggle("danger", curLanterns <= 1);
      lanternHudPill.title =
        curLanterns <= 1
          ? L(
              "⚠️ 門前夜燈僅剩最後 1 盞（本輪永不免費重燃）！再爆杖、逾時、黑心棄單、未達標或負債打烊將直接停業！",
              "⚠️ Only 1 street lantern left (never relit free)! Another shatter, timeout, walkout, missed goal, or debt closes the shop!"
            )
          : L(
              `門前夜燈（${curLanterns} / ${maxL}）：本輪永不免費重燃；全數熄滅即停業重來`,
              `Street Lanterns (${curLanterns}/${maxL}): never relit free; losing all closes the workshop`
            );
    }
    refreshRankUi();
    manaHudPill.textContent = formatManaPips(richterMana, richterMaxMana);
    syncLanternAtmosphere();
  }

  function setStageBg(imgUrl) {
    const target = imgUrl || ASSETS.shop || "assets/shop_interior.jpg";
    if (!bgA || !bgB || currentBgSrc === target) return;
    currentBgSrc = target;
    const nextLayer = activeBgLayer === "A" ? bgB : bgA;
    const prevLayer = activeBgLayer === "A" ? bgA : bgB;
    const nextKey = activeBgLayer === "A" ? "B" : "A";
    const commitSwap = () => {
      if (currentBgSrc !== target) return;
      nextLayer.classList.add("active");
      prevLayer.classList.remove("active");
      activeBgLayer = nextKey;
    };
    nextLayer.onload = commitSwap;
    nextLayer.src = target;
    if (nextLayer.complete && nextLayer.naturalWidth > 0) {
      commitSwap();
    }
  }

  function syncLanternAtmosphere() {
    if (!stage) return;
    const maxL = CONFIG.maxLanterns || 2;
    const curL = typeof gameState.lanterns === "number" ? gameState.lanterns : maxL;
    stage.classList.toggle("lone-lantern", started && curL === 1);
    stage.classList.toggle("lights-out", started && curL <= 0);
  }

  function triggerFailureVignette(mode) {
    if (!failureVignette) return;
    failureVignette.className = "failure-vignette";
    void failureVignette.offsetWidth;
    failureVignette.className = `failure-vignette ${mode || "shatter"}`;
  }

  function hideIncidentOverlay() {
    if (incidentTimer) {
      clearTimeout(incidentTimer);
      incidentTimer = null;
    }
    if (incidentOverlay) incidentOverlay.classList.add("hidden");
  }

  function showIncidentOverlay(opts) {
    if (!incidentOverlay || !incidentCard) return;
    const o = opts || {};
    if (incidentTimer) clearTimeout(incidentTimer);
    incidentCard.className = "incident-card" + (o.variant ? ` variant-${o.variant}` : "");
    if (incEyebrow) incEyebrow.textContent = o.eyebrow || L("INCIDENT // 工坊事故", "INCIDENT // BENCH FAILURE");
    if (incTitle) incTitle.textContent = o.title || L("委託失敗", "Order Failed");
    if (incSub) incSub.textContent = o.sub || "";

    const lostLantern = typeof o.lanternBefore === "number" && typeof o.lanternAfter === "number" && o.lanternAfter < o.lanternBefore;
    if (incLanternWrap && incLanternRow && incLanternNote) {
      if (lostLantern) {
        const maxL = CONFIG.maxLanterns || 2;
        incLanternRow.innerHTML = "";
        for (let i = 0; i < maxL; i++) {
          const orb = document.createElement("span");
          if (i < o.lanternAfter) {
            orb.className = "inc-lantern-orb lit";
          } else if (i === o.lanternAfter) {
            orb.className = "inc-lantern-orb snuffing";
          } else {
            orb.className = "inc-lantern-orb out";
          }
          incLanternRow.appendChild(orb);
        }
        incLanternNote.textContent =
          o.lanternAfter <= 0
            ? L(
                `🏮 門前夜燈 ${o.lanternBefore} → 0（最後一盞夜燈熄滅……）`,
                `🏮 Street Lanterns ${o.lanternBefore} → 0 (The final lantern goes dark...)`
              )
            : L(
                `🏮 門前夜燈 ${o.lanternBefore} → ${o.lanternAfter}（僅餘最後一盞孤燈）`,
                `🏮 Street Lanterns ${o.lanternBefore} → ${o.lanternAfter} (Only one lone lantern remains)`
              );
        incLanternWrap.classList.remove("hidden");
      } else {
        incLanternWrap.classList.add("hidden");
      }
    }

    incidentOverlay.classList.remove("hidden");
    incidentTimer = setTimeout(() => {
      incidentOverlay.classList.add("hidden");
    }, o.durationMs || 2250);
  }

  function getRichterFailMurmur(kind, remainingLanterns) {
    const entry = RICHTER_FAIL_LINES[kind] || RICHTER_FAIL_LINES.broken;
    if (!entry) return null;
    return remainingLanterns <= 1 ? entry.lone : entry.normal;
  }

  function showToast(text, mode) {
    if (toastTimer) clearTimeout(toastTimer);
    cashToast.textContent = text;
    cashToast.className = "cash-toast show" + (mode ? ` ${mode}` : "");
    toastTimer = setTimeout(() => {
      cashToast.classList.remove("show");
    }, 1850);
  }

  function hideToast() {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    if (cashToast) cashToast.classList.remove("show");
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
    const flashImg = earthMagicFlash.querySelector("img");
    if (flashImg && !flashImg.getAttribute("src") && flashImg.dataset.src) {
      flashImg.src = flashImg.dataset.src;
    }
    earthMagicFlash.classList.remove("active");
    void earthMagicFlash.offsetWidth;
    earthMagicFlash.classList.add("active");
  }

  function triggerShake() {
    stage.classList.remove("shake");
    void stage.offsetWidth;
    stage.classList.add("shake");
  }

  function applyPortraits(leftSpec, rightSpec, opts = {}) {
    const instant = Boolean(opts && opts.instant);
    const updateSlot = (slot, img, spec) => {
      if (!spec || spec === "none") {
        if (instant) {
          slot.style.transition = "none";
          slot.classList.add("hidden");
          slot.classList.remove("dim");
          void slot.offsetWidth;
          slot.style.transition = "";
        } else {
          slot.classList.add("hidden");
          slot.classList.remove("dim");
        }
        return;
      }
      const isDim = spec.endsWith("_dim");
      const key = isDim ? spec.replace("_dim", "") : spec;
      if (ASSETS[key]) swapImageSafely(img, ASSETS[key]);
      slot.classList.remove("hidden");
      slot.classList.toggle("dim", isDim);
    };
    updateSlot(leftPortraitSlot, leftPortraitImg, leftSpec);
    updateSlot(rightPortraitSlot, rightPortraitImg, rightSpec);
  }

  function showDialogueLine(speaker, text) {
    if (typeTimer) clearInterval(typeTimer);
    if (dialogueWrap) dialogueWrap.classList.remove("hidden");
    const spk = speaker || L("旁白", "Narrator");
    speakerTag.textContent = spk;
    fullText = text || "";
    charPos = 0;
    isTyping = true;
    dialogueText.textContent = "";
    nextIndicator.classList.remove("visible");

    historyLog.push({ type: "dialogue", speaker: spk, text: fullText });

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
  function getCardEffectiveEnergy(card, entry) {
    if (!card) return 0;
    return Math.max(0, (card.energy || 0) + (entry && entry.frozen ? 1 : 0));
  }

  function getMaxPurity() {
    return CONFIG.maxPurity || 140;
  }

  function addItemRepair(amount) {
    const before = itemRepair;
    itemRepair = Math.max(0, Math.min(repairTarget, itemRepair + Math.round(amount || 0)));
    return itemRepair - before;
  }

  const QUALITY_ORDER = ["standard", "masterwork", "legendary"];

  function addItemPurity(amount) {
    const before = itemPurity;
    const rounded = Math.round(amount || 0);
    itemPurity = Math.max(0, Math.min(getMaxPurity(), itemPurity + rounded));
    return itemPurity - before;
  }

  function isAnchorProtected() {
    return anchorTurnsLeft > 0;
  }

  function isInForgeZone() {
    return itemPressure >= (CONFIG.forgeZoneMin || 65) && itemPressure < maxPressure;
  }

  function getForgeZonePurityPct() {
    return hasEquipped("oilstone") ? 0.5 : 0.4;
  }

  function getPurityGainMultiplier() {
    let bonus = 0;
    if (isInForgeZone()) bonus += getForgeZonePurityPct();
    if (turnPurityBonus > 0) bonus += turnPurityBonus;
    if (stardustTurnMult) bonus += 0.5;
    return 1 + bonus;
  }

  function getSerendipityChance() {
    if (!isInForgeZone() || itemPurity < 80 || itemPurity >= getMaxPurity() || orderSerendipityLegend) return 0;
    const progress = Math.max(0, Math.min(1, (itemPurity - 80) / Math.max(1, getMaxPurity() - 80)));
    let chance = 0.06 + progress * 0.12; // 6% ~ 18%
    if (hasEquipped("monocle")) chance *= 2;
    if (nightEventBuff && nightEventBuff.serendipityBonus) chance += nightEventBuff.serendipityBonus;
    return Math.min(0.45, chance);
  }

  function tryTriggerSerendipityLegend() {
    const chance = getSerendipityChance();
    if (chance <= 0) return false;
    if (Math.random() < chance) {
      orderSerendipityLegend = true;
      itemPurity = getMaxPurity();
      return true;
    }
    return false;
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

  let lastReshuffledCount = 0;
  let deckViewMode = "workbench"; // 'workbench' | 'prep'

  function triggerDeckReshuffleFx(countMoved) {
    if (countMoved <= 0) return;
    SoundEngine.playSfx("shuffle");
    if (btnWbDrawPile) {
      btnWbDrawPile.classList.remove("reshuffled");
      void btnWbDrawPile.offsetWidth;
      btnWbDrawPile.classList.add("reshuffled");
    }
    if (phase === "workbench") {
      showToast(
        L(`↻ 抽牌堆用盡，重洗 ${countMoved} 張棄牌回抽牌堆`, `↻ Draw pile empty — reshuffled ${countMoved} cards`),
        ""
      );
    }
  }

  function getActiveDeckIds() {
    const ids = [...getBaseDeck()];
    gameState.equippedUpgrades.forEach((upgId) => {
      const upg = getUpgradeById(upgId);
      if (upg && upg.grantCard && CARDS[upg.grantCard]) {
        ids.push(upg.grantCard);
      }
    });
    return ids;
  }

  function buildOrderDeck() {
    const ids = getActiveDeckIds();
    drawPile = shuffleArray(ids);
    handCards = [];
    discardPile = [];
    lastReshuffledCount = 0;
  }

  function drawCards(count) {
    let drawn = 0;
    let reshuffled = 0;
    const maxHand = 6;
    for (let i = 0; i < count; i++) {
      if (handCards.length >= maxHand) break;
      if (drawPile.length === 0) {
        if (discardPile.length === 0) break;
        reshuffled += discardPile.length;
        drawPile = shuffleArray(discardPile);
        discardPile = [];
      }
      const nextId = drawPile.pop();
      if (nextId) {
        handCards.push({ cardId: nextId, frozen: false });
        drawn += 1;
      }
    }
    lastReshuffledCount = reshuffled;
    if (reshuffled > 0) {
      triggerDeckReshuffleFx(reshuffled);
    }
    return drawn;
  }

  function checkQualityMilestone(silentBanner) {
    const tier = getQualityTier(itemPurity);
    const prevIdx = QUALITY_ORDER.indexOf(reachedQualityId);
    const curIdx = QUALITY_ORDER.indexOf(tier.id);
    if (curIdx > prevIdx) {
      reachedQualityId = tier.id;
      let refluxNote = "";
      if (curIdx >= 1 && !engraverManaAwarded && hasEquipped("engraver")) {
        engraverManaAwarded = true;
        const mRes = gainRichterMana(1, L("銘文組回魔", "Engraver"), {
          showToastOnGain: true,
          toastPrefix: L("協會特許銘文組", "Chartered Engraver")
        });
        refluxNote =
          mRes.gained > 0
            ? L(`｜✨銘文回魔 +${mRes.gained} ◆`, ` | ✨Engraver +${mRes.gained} ◆`)
            : L("｜✨魔力已滿", " | ✨Mana Full");
      }
      if (!silentBanner) {
        if (tier.id === "legendary") {
          Particles.triggerLightning();
          flashRune("lightning");
          SoundEngine.playSfx("thunder");
          triggerShake();
          showEpicBanner(
            orderSerendipityLegend
              ? L("SERENDIPITY // 靈光一閃・機緣傳世", "SERENDIPITY // MASTERWORK SPARK")
              : L("ÄUSSERST MIRACLE // 極致鍛鍊・傳世誕生", "ÄUSSERST MIRACLE // TRUE MASTERWORK"),
            L(`✧ 傳世奇蹟達成！（交件結算：匠譽 +2・工資 ×1.55・贈回禮）${refluxNote}`, `✧ Masterwork Reached! (On Delivery: Renown +2 · ×1.55 · Gift)${refluxNote}`),
            "storm"
          );
        } else if (tier.id === "masterwork") {
          flashRune("icefire");
          SoundEngine.playSfx("rune");
          showEpicBanner(
            L("MASTERWORK // 鍛鍊成器・逸品誕生", "FINE CRAFT // ARTISAN GRADE"),
            L(`✦ 逸品成色達成！（交件結算：匠譽 +1・工資 ×1.25）${refluxNote}`, `✦ Fine Craft Reached! (On Delivery: Renown +1 · Fee ×1.25)${refluxNote}`),
            "storm"
          );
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
      setWorkbenchAlert(
        L(
          "🕯️ 蜂蠟暖燈座護持：及時收手穩住爆裂徵兆，魔壓回落至 75（本單限 1 次）！",
          "🕯️ Beeswax Bench Lamp saved the core! Pressure steadied back to 75 (once per order)."
        ),
        "synergy"
      );
      showToast(L("🕯️ 暖燈護持！免爆回落至 75 魔壓", "🕯️ Lamp Shield! Pressure reset to 75"), "synergy");
      return false;
    }
    handleItemBroken();
    return true;
  }

  function clearWorkbenchFailTimer() {
    if (workbenchFailTimer) {
      clearTimeout(workbenchFailTimer);
      workbenchFailTimer = null;
    }
    workbenchActionLocked = false;
  }

  function handleItemBroken() {
    const brokenItem = activeCustomer;
    if (!brokenItem || workbenchActionLocked) return;
    workbenchActionLocked = true;
    lastOrderSucceeded = false;

    const eco = getRarityEco(brokenItem.rarity);
    const indRate = eco.breakIndemnityRate || 0.5;
    const indemnity = Math.max(10, Math.round((brokenItem.suggestPrice * indRate) / 10) * 10);
    const net = -indemnity;
    gameState.vault += net; // 真實扣款（可陷入負債赤字！）
    nightNet += net;
    nightBrokenCount += 1;
    gameState.runBrokenCount = (gameState.runBrokenCount || 0) + 1;
    gameState.runClosureReason = {
      type: "shatter",
      detail: L(
        `因「${brokenItem.itemName}」魔核過載爆裂損毀（重賠 ${formatMoneyShort(indemnity)}）`,
        `"${brokenItem.itemName}" overloaded and shattered (Indemnity -${formatMoneyShort(indemnity)})`
      ),
      night: gameState.night
    };

    const lanternBefore = typeof gameState.lanterns === "number" ? gameState.lanterns : (CONFIG.maxLanterns || 2);
    const remLanterns = changeLanterns(
      -1,
      L(`魔壓爆裂損毀「${brokenItem.itemName}」`, `Core shatter destroyed "${brokenItem.itemName}"`)
    );
    recordOrderHistory(brokenItem.id, "broken", itemPurity);
    pendingRichterAftermathLine = null;
    saveState();
    refreshHud();
    renderWorkbenchMetersAndBlueprint();
    if (wbSvgMount) wbSvgMount.classList.add("in-shatter");
    setWorkbenchAlert(
      L(
        `💥 魔壓突破 ${maxPressure} 上限！魔導具當場爆裂損毀！`,
        `💥 Pressure burst past ${maxPressure}! The magic tool shattered on the bench!`
      ),
      "danger"
    );

    SoundEngine.setBgmMood(remLanterns <= 0 || gameState.night === 4 ? "ambient" : "daily");
    SoundEngine.playSfx("shatter");
    setTimeout(() => SoundEngine.playSfx("extinguish"), 200);
    triggerFailureVignette("shatter");
    triggerShake();

    const debtNote =
      gameState.vault < 0
        ? L(`｜⚠️ 欠款 ${formatMoneyShort(Math.abs(gameState.vault))}`, ` | ⚠️ Debt ${formatMoneyShort(Math.abs(gameState.vault))}`)
        : "";
    showIncidentOverlay({
      variant: "shatter",
      eyebrow: L("INCIDENT // 魔核過載爆裂", "INCIDENT // CORE OVERLOAD SHATTER"),
      title: L(`💥「${brokenItem.itemName}」當場爆裂損毀`, `💥 "${brokenItem.itemName}" Shattered`),
      sub: L(`重賠 ${formatMoneyShort(indemnity)}${debtNote}`, `Indemnity -${formatMoneyShort(indemnity)}${debtNote}`),
      lanternBefore,
      lanternAfter: remLanterns
    });

    historyLog.push({
      type: "choice",
      speaker: L(`修繕爆裂｜${brokenItem.guestName}`, `Shatter | ${brokenItem.guestName}`),
      text: L(
        `${brokenItem.itemName} 魔壓突破上限損毀（賠償 ${Math.round(indRate * 100)}%，淨損 ${formatSignedMoney(net)}，金庫 ${formatVaultDisplay(gameState.vault)}，夜燈剩 ${remLanterns}）`,
        `${brokenItem.itemName} shattered from overload (${Math.round(indRate * 100)}% indemnity, ${formatSignedMoney(net)}, Vault ${formatVaultDisplay(gameState.vault)}, Lanterns ${remLanterns})`
      )
    });

    pendingRichterFailLine = remLanterns > 0 ? getRichterFailMurmur("broken", remLanterns) : null;

    workbenchFailTimer = setTimeout(() => {
      workbenchFailTimer = null;
      workbenchActionLocked = false;
      if (!started) return;
      workbenchOverlay.classList.add("hidden");
      if (wbSvgMount) wbSvgMount.classList.remove("in-shatter");
      phase = "reaction";
      applyPortraits("richter_dim", brokenItem.guestKey);
      showDialogueLine(brokenItem.guestName, brokenItem.reactBroken);
      updateChatButtonVisibility();
    }, 820);
  }

  function handleOrderTimeout() {
    const timedOutItem = activeCustomer;
    if (!timedOutItem || workbenchActionLocked) return;
    workbenchActionLocked = true;
    lastOrderSucceeded = false;

    const breachFee = Math.max(10, Math.round((timedOutItem.suggestPrice * 0.35) / 10) * 10);
    const net = -breachFee;
    gameState.vault += net; // 真實扣款（可陷入負債赤字！）
    nightNet += net;
    nightBrokenCount += 1;
    gameState.runBrokenCount = (gameState.runBrokenCount || 0) + 1;
    gameState.runClosureReason = {
      type: "timeout",
      detail: L(
        `因「${timedOutItem.itemName}」工期逾時未能完修遭退單（誤工賠 ${formatMoneyShort(breachFee)}）`,
        `Missed deadline on "${timedOutItem.itemName}" (Breach fee -${formatMoneyShort(breachFee)})`
      ),
      night: gameState.night
    };

    const lanternBefore = typeof gameState.lanterns === "number" ? gameState.lanterns : (CONFIG.maxLanterns || 2);
    const remLanterns = changeLanterns(
      -1,
      L(`工期逾時未能完修「${timedOutItem.itemName}」`, `Missed deadline on "${timedOutItem.itemName}"`)
    );
    recordOrderHistory(timedOutItem.id, "timeout", itemPurity);
    pendingRichterAftermathLine = null;
    saveState();
    refreshHud();
    if (wbSvgMount) wbSvgMount.classList.add("in-timeout");
    setWorkbenchAlert(
      L(
        `⌛ 已達 ${maxTurns} 回合工期上限仍未完修，遭客人強制退單！`,
        `⌛ Reached the ${maxTurns}-turn deadline unfinished — client canceled the contract!`
      ),
      "danger"
    );

    SoundEngine.setBgmMood(remLanterns <= 0 || gameState.night === 4 ? "ambient" : "daily");
    SoundEngine.playSfx("extinguish");
    triggerFailureVignette("timeout");
    triggerShake();

    const debtNote =
      gameState.vault < 0
        ? L(`｜⚠️ 欠款 ${formatMoneyShort(Math.abs(gameState.vault))}`, ` | ⚠️ Debt ${formatMoneyShort(Math.abs(gameState.vault))}`)
        : "";
    showIncidentOverlay({
      variant: "timeout",
      eyebrow: L("TIMEOUT // 工期逾時失約", "TIMEOUT // DEADLINE MISSED"),
      title: L(`⌛「${timedOutItem.itemName}」未能按時履約`, `⌛ "${timedOutItem.itemName}" Unfinished`),
      sub: L(`誤工賠償 ${formatMoneyShort(breachFee)}${debtNote}`, `Breach Fee -${formatMoneyShort(breachFee)}${debtNote}`),
      lanternBefore,
      lanternAfter: remLanterns
    });

    historyLog.push({
      type: "choice",
      speaker: L(`逾時退單｜${timedOutItem.guestName}`, `Timeout | ${timedOutItem.guestName}`),
      text: L(
        `${timedOutItem.itemName} 未能在 ${maxTurns} 回合工期內完修遭退單（誤工賠 35%，淨損 ${formatSignedMoney(net)}，金庫 ${formatVaultDisplay(gameState.vault)}，夜燈剩 ${remLanterns}）`,
        `${timedOutItem.itemName} missed the ${maxTurns}-turn deadline (35% breach fee, ${formatSignedMoney(net)}, Vault ${formatVaultDisplay(gameState.vault)}, Lanterns ${remLanterns})`
      )
    });

    pendingRichterFailLine = remLanterns > 0 ? getRichterFailMurmur("timeout", remLanterns) : null;

    workbenchFailTimer = setTimeout(() => {
      workbenchFailTimer = null;
      workbenchActionLocked = false;
      if (!started) return;
      workbenchOverlay.classList.add("hidden");
      if (wbSvgMount) wbSvgMount.classList.remove("in-timeout");
      phase = "reaction";
      applyPortraits("richter_dim", timedOutItem.guestKey);
      showDialogueLine(
        timedOutItem.guestName,
        L(
          "「太慢了，利希塔……天都快亮了卻連基本結構都沒修好，誤工賠償我就直接扣下了！」",
          "\"Too slow, Richter... Dawn's nearly here and even the core structure isn't mended. I'm docking the breach fee!\""
        )
      );
      updateChatButtonVisibility();
    }, 820);
  }

  function evaluateMoodAndProfit() {
    const isRepaired = itemRepair >= repairTarget;
    const qTier = getQualityTier(itemPurity);
    const isOldFriend = Boolean(activeCustomer && isGuestEpicComplete(activeCustomer.guestKey));

    let budgetPctMod = 0;
    if (hasEquipped("tea")) budgetPctMod += 15;
    if (teaCardBudgetPct > 0) budgetPctMod += teaCardBudgetPct;
    if (isOldFriend) budgetPctMod += 10;
    if (activeOrderLink && activeOrderLink.goodwillPct) budgetPctMod += activeOrderLink.goodwillPct;
    if (nightEventBuff && nightEventBuff.budgetPct) budgetPctMod += nightEventBuff.budgetPct;
    if (brandyActive) budgetPctMod += 22;
    if (sealWaxActive) budgetPctMod += 15;
    if (bargainUsed) budgetPctMod += 18;
    if (qTier.id === "masterwork") budgetPctMod += 12;
    else if (qTier.id === "legendary") budgetPctMod += 22;

    const effMax = Math.max(
      activeMinPrice,
      Math.round(activeMaxBudget * Math.max(0.5, 1 + budgetPctMod / 100))
    );

    let mood = "happy";
    let emoji = "😊";
    let msg = L("這價錢很公道！", "Fair quote!");
    let dealChance = 100;
    const happyCutoff = hasEquipped("tea")
      ? effMax
      : Math.max(activeMinPrice, effMax - Math.max(1, Math.round(activePriceStep * 0.5)));
    const over = currentPrice - happyCutoff;
    const tenseBand = Math.max(activePriceStep, Math.round(effMax * 0.14));
    const gambleBand = Math.max(activePriceStep * 2, Math.round(effMax * 0.28));

    const rankHaggle = getRankHaggleBonus();
    const haggleBoostTotal =
      (hasEquipped("tea") ? PROB.teaHaggleBoost : 0) +
      rankHaggle +
      (qTier.haggleBoost || 0) +
      (bargainUsed ? 28 : 0) +
      (nightEventBuff && nightEventBuff.haggleMod ? nightEventBuff.haggleMod : 0) +
      (brandyActive ? 22 : 0) +
      (sealWaxActive ? 15 : 0);

    if (over > gambleBand) {
      mood = "angry";
      emoji = "😠";
      msg = L("太黑心了，鐵定翻臉走人！", "Outrageous — guaranteed walkout!");
      dealChance = 0;
    } else if (over > tenseBand) {
      mood = "gamble";
      emoji = "😰";
      dealChance = Math.max(10, Math.min(92, PROB.haggleGambleRate + haggleBoostTotal));
      msg = L("開價偏高！成交要看運氣。", "Steep quote! Risky gamble.");
    } else if (over > 0) {
      mood = "tense";
      emoji = "😐";
      const cap = bargainUsed ? 96 : 100;
      dealChance = Math.max(15, Math.min(cap, PROB.haggleTenseRate + haggleBoostTotal));
      msg =
        dealChance === 100
          ? L("手藝與誠意打動客人，爽快成交！", "Craft & trust won them over!")
          : L("有點貴……有風險嫌貴棄單。", "A bit pricey — slight walkout risk.");
    }

    // 乾淨白話算式：報價 + 成色心意 (+ 算盤 / 舊識 / 夜約 / 特約) = 淨利
    const qualityBonus = Math.round(currentPrice * Math.max(0, qTier.multiplier - 1));
    const abacusBonus = hasEquipped("brass_abacus") ? calcPctValue(10, 5) : 0;
    const bondBonus = isOldFriend ? calcPctValue(10, 5) : 0;
    const eventPctBonus =
      nightEventBuff && nightEventBuff.orderBonusPct
        ? calcPctValue(nightEventBuff.orderBonusPct, 5)
        : 0;
    const commArtisanBonus =
      activeCommissionMod && activeCommissionMod.masterworkBonusPct && qTier.id !== "standard"
        ? calcPctValue(activeCommissionMod.masterworkBonusPct, 5)
        : 0;

    const totalBonus = qualityBonus + abacusBonus + bondBonus + eventPctBonus + commArtisanBonus;
    const estNet = currentPrice + totalBonus;
    return {
      isRepaired,
      qTier,
      effMax,
      mood,
      emoji,
      msg,
      dealChance,
      qualityBonus,
      abacusBonus,
      bondBonus,
      eventBonus: eventPctBonus,
      commBonus: commArtisanBonus,
      totalBonus,
      estNet
    };
  }

  function describeCardLive(card, entry) {
    const parts = [];
    const pMult = getPurityGainMultiplier();
    const rMult = nextRepairMult || 1;
    const isDoubled = doubleNextCard;

    if (card.ventPressureToRepairPct) {
      const rep = Math.round(itemPressure * card.ventPressureToRepairPct * rMult);
      parts.push(L(`清空魔壓 → 修 +${rep}`, `Vent All → Rep +${rep}`));
    } else if (card.repair) {
      if (card.repair > 0) {
        const rep = Math.round(card.repair * rMult);
        parts.push(`${L("修", "Rep")} +${rep}${rMult > 1 ? "▲" : ""}`);
      } else {
        parts.push(`${L("修", "Rep")} ${card.repair}`);
      }
    }
    if (card.purityToRepairPct) {
      const projectedPurity = Math.min(getMaxPurity(), itemPurity + Math.round((card.purity || 0) * pMult));
      const rep = Math.round(projectedPurity * card.purityToRepairPct * rMult);
      parts.push(L(`成色轉修 +${rep}`, `Qual→Rep +${rep}`));
    }
    if (card.pressure) {
      if (card.pressure > 0 && (pressureLockedThisTurn || isAnchorProtected())) {
        parts.push(L("鎖壓(0)", "Lock(0)"));
      } else {
        parts.push(`${L("壓", "Pres")} ${card.pressure > 0 ? `+${card.pressure}` : card.pressure}`);
      }
    }
    if (card.purity) {
      if (card.purity > 0) {
        const pur = Math.round(card.purity * pMult);
        parts.push(`${L("成色", "Qual")} +${pur}${pMult > 1 ? "▲" : ""}`);
      } else {
        parts.push(`${L("成色", "Qual")} ${card.purity}`);
      }
    }
    if (card.purityPerPlayed) {
      const extra = Math.round(card.purityPerPlayed * cardsPlayedThisTurn * pMult);
      parts.push(L(`連牌成色 +${extra}`, `Chain +${extra}Q`));
    }
    if (card.forgeBonusPurity) {
      const bonus = Math.round(card.forgeBonusPurity * pMult);
      parts.push(
        isInForgeZone()
          ? L(`高壓再 +${bonus}★`, `Hi-Pres +${bonus}★`)
          : L(`高壓區再+${card.forgeBonusPurity}`, `Hi-Pres +${card.forgeBonusPurity}`)
      );
    }
    if (card.draw) parts.push(L(`抽 ${card.draw} 牌`, `Draw ${card.draw}`));
    if (card.energyGain) parts.push(`+${card.energyGain}⚡`);
    if (card.nextRepairMult) parts.push(L(`下修 ×${card.nextRepairMult}`, `Next Rep ×${card.nextRepairMult}`));
    if (card.lockPressureTurn) parts.push(L("本回鎖壓", "Lock Pres"));
    if (card.nullifyIntent) parts.push(L("抵消反動", "No Backlash"));
    if (card.doubleNextCard) parts.push(L("下牌連發×2", "Next Card ×2"));
    if (card.budgetBoostPct) parts.push(L(`預算 +${card.budgetBoostPct}%`, `Budget +${card.budgetBoostPct}%`));

    const text = parts.join(" ‧ ");
    return isDoubled && !card.doubleNextCard ? `[×2] ${text}` : text;
  }

  function renderWorkbenchSynergies() {
    const parts = [];
    const curRank = getAssociationRank();
    const rankHaggle = getRankHaggleBonus();
    if (rankHaggle > 0) {
      parts.push(
        `<span class="buff-pill" title="${L(
          `${curRank.fullName}特權：全體客人偏高價成交率 +${rankHaggle}%`,
          `${curRank.fullName}: High-Price deal rate +${rankHaggle}%`
        )}">${curRank.icon} ${L("口碑", "Deal")}+${rankHaggle}%</span>`
      );
    }
    if (curRank.tier >= 2 && !nightFirstSpellDiscountUsed) {
      parts.push(
        `<span class="buff-pill" title="${L(
          "二級匠師特權：本夜首次施展利希塔法術耗魔 -1 ◆",
          "2nd-Class Perk: First Richter spell tonight costs -1 ◆"
        )}">🥈 ${L("首法術-1◆", "1st Spell -1◆")}</span>`
      );
    }
    if (hasEquipped("wax_lamp") && !waxLampShieldUsed) {
      parts.push(
        `<span class="buff-pill" title="${L(
          "蜂蠟暖燈座：本單首次超壓免爆回落至 75",
          "Beeswax Lamp: Prevents 1st shatter this order (resets Pressure to 75)"
        )}">🕯️ ${L("暖燈防爆×1", "Lamp Shield ×1")}</span>`
      );
    }
    if (hasEquipped("oilstone")) {
      parts.push(
        `<span class="buff-pill" title="${L(
          "北境細磨油石：高壓區成色加成升至 +50%",
          "Honing Stone: High-Pressure Quality bonus raised to +50%"
        )}">🪨 ${L("高壓+50%", "Hi-Pres +50%")}</span>`
      );
    }
    if (hasEquipped("brass_abacus")) {
      parts.push(
        `<span class="buff-pill" title="${L(
          "商會黃銅算盤：每筆完修委託工資額外 +10%",
          "Brass Abacus: +10% repair pay on every completed order"
        )}">🧮 ${L("工資+10%", "Pay +10%")}</span>`
      );
    }
    if (hasEquipped("monocle")) {
      parts.push(
        `<span class="buff-pill" title="${L(
          "精密鑑定單片鏡：高壓機緣傳世感應率翻倍",
          "Loupe Monocle: Doubles High-Pressure Masterwork Spark chance"
        )}">🔍 ${L("機緣×2", "Spark ×2")}</span>`
      );
    }
    if (doubleNextCard) parts.push(`<span class="buff-pill">🔥 ${L("下牌連發 ×2", "Next ×2")}</span>`);
    if (nextRepairMult > 1) parts.push(`<span class="buff-pill">🔍 ${L(`下修 ×${nextRepairMult}`, `Next Rep ×${nextRepairMult}`)}</span>`);
    if (turnPurityBonus > 0 || stardustTurnMult) {
      const bonusPct = Math.round(((turnPurityBonus || 0) + (stardustTurnMult ? 0.5 : 0)) * 100);
      parts.push(`<span class="buff-pill">✨ ${L(`本回成色 +${bonusPct}%`, `Qual +${bonusPct}%`)}</span>`);
    }
    if (pressureLockedThisTurn) parts.push(`<span class="buff-pill">🗜️ ${L("本回魔壓鎖定", "Pres Locked")}</span>`);
    if (anchorTurnsLeft > 0) parts.push(`<span class="buff-pill">🪨 ${L(`岩心免反動（剩 ${anchorTurnsLeft} 回）`, `Anchor (${anchorTurnsLeft}t)`)}</span>`);
    if (brandyActive) parts.push(`<span class="buff-pill">🥂 ${L("陳釀議價 +22%", "Brandy +22%")}</span>`);
    if (sealWaxActive) parts.push(`<span class="buff-pill">🕯️ ${L("封蠟 +15%預算", "Wax +15%")}</span>`);
    if (nightEventBuff && nightEventBuff.label) {
      parts.push(`<span class="buff-pill">🌟 ${nightEventBuff.label}</span>`);
    }
    if (activeCommissionMod) {
      parts.push(
        `<span class="buff-pill" title="${activeCommissionMod.riskText} → ${activeCommissionMod.rewardText}">📋 ${L("特約：", "Special: ")}${activeCommissionMod.icon} ${activeCommissionMod.name} (${activeCommissionMod.rewardText})</span>`
      );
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
      ? L(`⏳ 末回（${turnNumber} / ${maxTurns}）`, `⏳ Final (${turnNumber}/${maxTurns})`)
      : L(`第 ${turnNumber} / ${maxTurns} 回合`, `Turn ${turnNumber}/${maxTurns}`);
    wbTurnBadge.classList.toggle("last-turn", isLastTurn);
    if (btnWbDrawPile) {
      btnWbDrawPile.textContent = L(`📚 抽牌 ${drawPile.length}`, `📚 Draw ${drawPile.length}`);
      btnWbDrawPile.classList.toggle("is-empty", drawPile.length === 0);
    }
    if (btnWbDiscardPile) {
      btnWbDiscardPile.textContent = L(`🗂️ 棄牌 ${discardPile.length}`, `🗂️ Disc ${discardPile.length}`);
    }

    // Intent banner
    const intent = INTENTS[currentIntentId] || INTENTS.overload_light;
    if (isLastTurn) {
      wbIntentBanner.className = "wb-intent-banner kind-overload";
      wbIntentText.textContent =
        itemRepair >= repairTarget
          ? L(
              `⏳ 工期最後回合：可打完剩餘手牌後「💰 敲定收銀」交件！`,
              `⏳ Final Turn: Play remaining cards, then click "💰 Close Deal"!`
            )
          : L(
              `⏳ 工期最後回合：務必在本回合推滿修復進度，否則將逾時退單！`,
              `⏳ Final Turn: Fill the Repair bar this turn or suffer a timeout breach!`
            );
      wbIntentBanner.title = L("此為本筆委託最後回合，無法再延展工期！", "This is the final turn for this contract.");
    } else if (intentNullified || isAnchorProtected()) {
      wbIntentBanner.className = "wb-intent-banner nullified";
      wbIntentText.textContent = L(
        `✅ 本回合反動已化解（原：${intent.icon} ${intent.name}）`,
        `✅ Backlash Nullified (was: ${intent.icon} ${intent.name})`
      );
      wbIntentBanner.title = L("本回合結束不會觸發魔導具反動！", "No item backlash will trigger at end of turn!");
    } else {
      wbIntentBanner.className = `wb-intent-banner kind-${intent.kind || "overload"}`;
      wbIntentText.textContent = `${intent.icon} ${intent.name}: ${intent.short}`;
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
        ? L(`${repairTarget} / ${repairTarget}（已完修）`, `${repairTarget}/${repairTarget} (Done)`)
        : `${itemRepair}/${repairTarget} (${repPct}%)`;
    wbRepairFill.style.width = `${repPct}%`;
    wbRepairFill.classList.toggle("done", itemRepair >= repairTarget);

    // 2. Pressure Meter + Forge Zone Band (forgeZoneMin .. maxPressure - 1)
    const fMin = CONFIG.forgeZoneMin || 65;
    const fBonusPct = Math.round(getForgeZonePurityPct() * 100);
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
      const serPct = Math.round(getSerendipityChance() * 100);
      wbForgeZoneTag.classList.toggle("active", inForge);
      wbForgeZoneTag.textContent = inForge
        ? serPct > 0
          ? L(`★ 高壓區：成色+${fBonusPct}%・傳世機緣 ${serPct}%`, `★ Hi-Pres: Qual+${fBonusPct}% · Spark ${serPct}%`)
          : L(`★ 高壓區：成色 +${fBonusPct}%`, `★ Hi-Pres: Qual +${fBonusPct}%`)
        : L(`${fMin}～${maxPressure - 1} 高壓成色+${fBonusPct}%`, `${fMin}–${maxPressure - 1} Qual+${fBonusPct}%`);
    }

    // 3. Purity Meter + 3-Tier Quality (完修 / 逸品 80 / 傳世 140)
    const maxPur = getMaxPurity();
    const qTier = getQualityTier(itemPurity);
    const purPct = Math.min(100, Math.round((itemPurity / maxPur) * 100));
    wbQualityTag.textContent =
      qTier.id === "standard"
        ? L("完修（履約）", "Standard")
        : `${qTier.label} ×${qTier.multiplier}`;
    wbQualityTag.className = `quality-tier-tag tier-${qTier.id}`;
    wbPurityVal.textContent = L(
      `${itemPurity} / ${maxPur}（逸品 80 / 傳世 ${maxPur}）`,
      `${itemPurity}/${maxPur} (Fine 80 / MW ${maxPur})`
    );
    wbPurityFill.style.width = `${purPct}%`;
  }

  function renderWorkbenchHand() {
    wbEnergyPill.textContent = `${L("⚡ 精力", "⚡ AP")} ${"◆".repeat(Math.min(6, turnEnergy))}${"◇".repeat(Math.max(0, maxTurnEnergy - turnEnergy))} ${turnEnergy}/${maxTurnEnergy}`;
    wbEnergyPill.classList.toggle("empty", turnEnergy <= 0);

    const isLastTurn = turnNumber >= maxTurns;
    const isRepaired = itemRepair >= repairTarget;
    if (isLastTurn) {
      if (isRepaired) {
        btnEndTurn.disabled = true;
        btnEndTurn.textContent = L("⏳ 末回・請收銀", "⏳ Close Deal");
        btnEndTurn.classList.remove("timeout-btn", "pulse-suggest");
        btnEndTurn.title = L(
          "已達最後回合且完成修復，請於下方點擊「敲定收銀」交件！",
          "Final turn reached and repaired — click Close Deal below!"
        );
      } else {
        btnEndTurn.disabled = false;
        btnEndTurn.textContent = L("⌛ 逾時放棄退單", "⌛ Forfeit (Timeout)");
        btnEndTurn.classList.add("timeout-btn");
        btnEndTurn.title = L(
          "無法於工期內修完：點擊將賠付誤工違約金並熄滅 1 盞夜燈。",
          "Cannot finish in time: click to forfeit, pay breach fee, and lose 1 lantern."
        );
      }
    } else {
      btnEndTurn.disabled = false;
      btnEndTurn.textContent = L("結束回合 →", "End Turn →");
      btnEndTurn.classList.remove("timeout-btn");
      btnEndTurn.title = L(
        "棄掉剩餘手牌、結算魔導具反動並進入下一回合",
        "Discard remaining hand, endure item backlash, and start next turn"
      );
    }

    wbHandRow.innerHTML = "";
    wbHandRow.classList.toggle("many", handCards.length >= 5);

    if (handCards.length === 0) {
      wbHandRow.innerHTML = isLastTurn
        ? `<div class="hand-empty-note">${
            isRepaired
              ? L("末回手牌已出盡，請點擊下方「💰 敲定收銀」交付成品！", "No cards left on the final turn — click '💰 Close Deal' below!")
              : L("末回手牌已出盡且尚未完修（可施展法術／秘藥補救，或點擊右上角逾時退單）", "No cards left and unfinished — use a spell/elixir or click Forfeit above.")
          }</div>`
        : `<div class="hand-empty-note">${L(
            "本回合手牌已出盡，請點擊右上角「結束回合 →」抽取新牌（或施展法術／秘藥過牌）",
            "Hand empty — click 'End Turn →' to draw a fresh hand (or use spells/elixirs)."
          )}</div>`;
      btnEndTurn.classList.toggle("pulse-suggest", !isLastTurn || !isRepaired);
      return;
    }

    let anyPlayable = false;
    handCards.forEach((entry, idx) => {
      const card = getCardById(entry.cardId);
      if (!card) return;
      const effEnergy = getCardEffectiveEnergy(card, entry);
      const canPlay = turnEnergy >= effEnergy;
      if (canPlay) anyPlayable = true;

      const isBoosted =
        doubleNextCard ||
        (nextRepairMult > 1 && (card.repair || card.ventPressureToRepairPct || card.purityToRepairPct));
      const catMeta = CARD_TYPE_META[card.type] || CARD_TYPE_META.repair;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.handIdx = String(idx);
      btn.dataset.cardId = card.id;
      btn.dataset.cardType = card.type || "repair";
      btn.className =
        `craft-card-btn type-${card.type || "repair"}` +
        (card.fromEquip ? " is-equip-card" : "") +
        (card.forged ? " forged-card" : "") +
        (entry.frozen ? " is-frozen" : "") +
        (isBoosted && canPlay ? " is-boosted" : "");
      btn.disabled = !canPlay;
      btn.title = `${card.icon} ${card.name} (${catMeta.icon} ${catMeta.label})\n${card.desc}${
        entry.frozen ? L("\n❄️ 受寒霜凍結：本回合耗能 +1", "\n❄️ Frozen by Hoarfrost: +1⚡ cost this turn") : ""
      }`;

      const energyCls = entry.frozen ? "frozen" : effEnergy === 0 ? "free" : "";
      const energyLabel = entry.frozen ? `❄️ ${effEnergy}⚡` : `${effEnergy}⚡`;
      const liveDesc = describeCardLive(card, entry);
      const srcCls = card.fromEquip ? "equip" : card.forged ? "forged" : "";
      const srcNote = card.fromEquip
        ? L("✦ 器具牌", "✦ Tool Card")
        : card.forged
          ? L("⚒️ 精煉+", "⚒️ Forged+")
          : L("基礎工法", "Base");
      const boostHint =
        isBoosted && canPlay
          ? doubleNextCard
            ? L("🔥 連發×2", "🔥 Cast ×2")
            : L(`🔍 修復×${nextRepairMult}`, `🔍 Rep ×${nextRepairMult}`)
          : "";

      btn.innerHTML = `
        <div class="cc-top">
          <span class="cc-name">${card.icon} ${card.name}</span>
          <span class="cc-badges">
            <span class="cc-tag">${catMeta.icon} ${catMeta.label}</span>
            <span class="cc-energy ${energyCls}">${energyLabel}</span>
          </span>
        </div>
        <div class="cc-effect">${liveDesc}</div>
        <div class="cc-foot">
          <span class="cc-src ${srcCls}">${srcNote}</span>
          <span class="cc-boost-note">${boostHint}</span>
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
    if (!activeCustomer || phase !== "workbench" || workbenchActionLocked) return;
    const entry = handCards[handIdx];
    if (!entry) return;
    const card = getCardById(entry.cardId);
    if (!card) return;

    const effEnergy = getCardEffectiveEnergy(card, entry);
    if (turnEnergy < effEnergy) return;

    // Commit cost & move card to discard
    turnEnergy -= effEnergy;

    handCards.splice(handIdx, 1);
    discardPile.push(card.id);

    const logNotes = [];

    // Resonance Echo Backlash Check (same 3-color category chained!)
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
      logNotes.push(L(`🌀 同色連出共振反彈 +${resonanceBacklash} 壓！`, `🌀 Same-type resonance +${resonanceBacklash} Pres!`));
    }

    const playedBeforeThis = cardsPlayedThisTurn;
    cardsPlayedThisTurn += 1;
    lastCardTypeThisTurn = card.type;

    const castTimes = doubleNextCard && !card.doubleNextCard ? 2 : 1;
    if (castTimes === 2) {
      doubleNextCard = false;
      logNotes.push(L("🔥 雙倍連發", "🔥 Double Cast"));
    }

    let totalRep = 0;
    let totalPur = 0;
    let totalDraw = 0;

    // 批發黃銅與樹脂箱：每單首張 0⚡ 牌額外抽 1 張牌
    if (hasEquipped("wholesale") && effEnergy === 0 && !wholesaleZeroDrawUsed) {
      wholesaleZeroDrawUsed = true;
      totalDraw += drawCards(1);
      logNotes.push(L("備料箱順手抽1牌", "Crate Draw +1"));
    }

    const prevTierIdx = QUALITY_ORDER.indexOf(getQualityTier(itemPurity).id);

    for (let t = 0; t < castTimes; t++) {
      const pMult = getPurityGainMultiplier();
      const rMult = nextRepairMult || 1;
      const wasInForge = isInForgeZone();
      let didRepair = false;

      if (card.ventPressureToRepairPct) {
        const vented = itemPressure;
        itemPressure = 0;
        const rep = addItemRepair(vented * card.ventPressureToRepairPct * rMult);
        totalRep += rep;
        didRepair = vented > 0;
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

      if (card.forgeBonusPurity && wasInForge) {
        totalPur += addItemPurity(card.forgeBonusPurity * pMult);
        logNotes.push(L("高壓金墨淬成★", "Gilt Hi-Pres ★"));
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
        logNotes.push(`+${card.energyGain}⚡`);
      }
      if (card.nextRepairMult) nextRepairMult = Math.max(nextRepairMult, card.nextRepairMult);
      if (card.lockPressureTurn) pressureLockedThisTurn = true;
      if (card.doubleNextCard) doubleNextCard = true;
      if (card.budgetBoostPct) teaCardBudgetPct += card.budgetBoostPct;
      if (card.nullifyIntent) intentNullified = true;

      if (checkPressureExplosion()) return;
    }

    // 琥珀封釉漆壺：每回合第 3 張牌額外成色 +10
    if (hasEquipped("amber_varnish") && cardsPlayedThisTurn === 3 && !varnishThirdTriggeredThisTurn) {
      varnishThirdTriggeredThisTurn = true;
      totalPur += addItemPurity(10);
      logNotes.push(L("琥珀封釉 成色+10", "Varnish Qual +10"));
    }

    // 高壓機緣靈光（可遇不可求的傳世誕生！）
    if (tryTriggerSerendipityLegend()) {
      logNotes.push(L("✧ 靈光一閃！高壓機緣傳世！", "✧ Serendipity! Masterwork Spark!"));
    }

    const afterTier = getQualityTier(itemPurity);
    const afterTierIdx = QUALITY_ORDER.indexOf(afterTier.id);
    const qualityDropped = afterTierIdx < prevTierIdx;
    if (qualityDropped) {
      logNotes.push(L(`⚠️ 跌回${afterTier.short}`, `⚠️ Dropped to ${afterTier.short}`));
    }

    checkQualityMilestone(false);

    if (card.ventPressureToRepairPct || card.doubleNextCard || card.forgeBonusPurity) {
      SoundEngine.playSfx("rune");
      flashRune();
    } else {
      SoundEngine.playSfx("tap");
    }

    const resBits = [];
    if (totalRep !== 0) resBits.push(`${L("修復", "Rep")} ${totalRep > 0 ? `+${totalRep}` : totalRep}`);
    if (totalPur !== 0) resBits.push(`${L("成色", "Qual")} ${totalPur > 0 ? `+${totalPur}` : totalPur}`);
    if (totalDraw > 0) resBits.push(L(`抽 ${totalDraw} 牌`, `Draw ${totalDraw}`));
    if (logNotes.length) resBits.push(logNotes.join(L("、", ", ")));
    if (waxLampRescuedNow) {
      waxLampRescuedNow = false;
      setWorkbenchAlert(
        L(
          "🕯️ 蜂蠟暖燈座護持：及時收手穩住爆裂徵兆，魔壓回落至 75（本單限 1 次）！",
          "🕯️ Beeswax Bench Lamp saved the core! Pressure steadied back to 75 (once per order)."
        ),
        "synergy"
      );
    } else {
      setWorkbenchAlert(
        L(
          `${card.icon} 打出【${card.name}】${resBits.length ? `：${resBits.join("｜")}` : "！"}`,
          `${card.icon} Played ${card.name}${resBits.length ? `: ${resBits.join(" | ")}` : "!"}`
        ),
        qualityDropped ? "danger" : logNotes.length || totalPur >= 20 ? "synergy" : ""
      );
    }

    renderWorkbenchAll();
  }

  function endWorkbenchTurn() {
    if (!activeCustomer || phase !== "workbench" || workbenchActionLocked) return;
    if (turnNumber >= maxTurns) {
      if (itemRepair >= repairTarget) {
        setWorkbenchAlert(
          L(
            "⏳ 已達工期最後回合且已完修，請點擊下方「💰 敲定收銀」交件！",
            "⏳ Final turn reached & repaired — click '💰 Close Deal' below!"
          ),
          "synergy"
        );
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
      const prevTierIdx = QUALITY_ORDER.indexOf(getQualityTier(itemPurity).id);
      let qualityDropped = false;
      if (intent.pressureDelta > 0 && !pressureLockedThisTurn) {
        itemPressure += intent.pressureDelta;
        notes.push(L(`魔壓 +${intent.pressureDelta}`, `Pres +${intent.pressureDelta}`));
      }
      if (intent.purityDelta) {
        addItemPurity(intent.purityDelta);
        notes.push(L(`成色 ${intent.purityDelta}`, `Qual ${intent.purityDelta}`));
        const afterTier = getQualityTier(itemPurity);
        if (QUALITY_ORDER.indexOf(afterTier.id) < prevTierIdx) {
          qualityDropped = true;
          notes.push(L(`⚠️ 跌回${afterTier.short}`, `⚠️ Dropped to ${afterTier.short}`));
        }
      }
      if (intent.freezeCards > 0 && !hasEquipped("bellows")) {
        pendingFreezeNextTurn = intent.freezeCards;
        notes.push(L(`下回凍結 ${intent.freezeCards} 張手牌`, `Froze ${intent.freezeCards} card next turn`));
      } else if (intent.freezeCards > 0 && hasEquipped("bellows")) {
        notes.push(L("鼓風機驅散寒霜！", "Bellows melted frost!"));
      }
      if (notes.length) {
        endMsg = L(
          `${intent.icon} 魔導具反動【${intent.name}】：${notes.join("、")}！`,
          `${intent.icon} Backlash (${intent.name}): ${notes.join(", ")}!`
        );
        endMode = qualityDropped || intent.pressureDelta >= 20 ? "danger" : "";
      }
      if (checkPressureExplosion()) return;
      SoundEngine.playSfx(intent.pressureDelta >= 20 ? "earth" : "tick");
    } else {
      endMsg = L("✅ 本回合安穩化解魔導具反動，重新整理手牌！", "✅ Item backlash safely negated — drawing new hand!");
      endMode = "synergy";
      SoundEngine.playSfx("tick");
    }

    if (anchorTurnsLeft > 0) anchorTurnsLeft -= 1;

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
    doubleNextCard = false;
    nextRepairMult = 1;
    varnishThirdTriggeredThisTurn = false;
    earthUsedThisTurn = false;
    gazeUsedThisTurn = false;

    drawCards(CONFIG.handSize || 5);
    const reshuffleSuffix =
      lastReshuffledCount > 0
        ? L(`｜↻ 重洗 ${lastReshuffledCount} 張棄牌`, ` | ↻ Reshuffled ${lastReshuffledCount}`)
        : "";
    if (pendingFreezeNextTurn > 0 && handCards.length > 0) {
      const fIdx = Math.floor(Math.random() * handCards.length);
      handCards[fIdx].frozen = true;
      pendingFreezeNextTurn = 0;
    }

    if (waxLampRescuedNow) {
      waxLampRescuedNow = false;
      setWorkbenchAlert(
        L(
          `🕯️ 蜂蠟暖燈座護持：反動瞬間穩住爆裂徵兆，魔壓回落至 75（本單限 1 次）！${reshuffleSuffix}`,
          `🕯️ Beeswax Lamp caught the backlash spike! Pressure reset to 75.${reshuffleSuffix}`
        ),
        "synergy"
      );
    } else if (turnNumber >= maxTurns) {
      setWorkbenchAlert(
        L(
          `${endMsg ? `${endMsg}｜` : ""}⏳ 已進入最後第 ${turnNumber}/${maxTurns} 回合，務必收尾完修並敲定收銀！${reshuffleSuffix}`,
          `${endMsg ? `${endMsg} | ` : ""}⏳ Final Turn (${turnNumber}/${maxTurns}) — finish repairing and Close Deal!${reshuffleSuffix}`
        ),
        "danger"
      );
    } else {
      setWorkbenchAlert(
        `${
          endMsg ||
          L(
            `第 ${turnNumber} / ${maxTurns} 回合開始，已補滿精力並抽取 ${handCards.length} 張手牌。`,
            `Turn ${turnNumber}/${maxTurns} — Energy refilled, drew ${handCards.length} cards.`
          )
        }${reshuffleSuffix}`,
        endMode
      );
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
        btn.textContent = L(`空槽 ${i + 1}`, `Slot ${i + 1}`);
      } else {
        const item = getConsumableById(cid);
        const alreadyActive =
          (cid === "stardust_powder" && stardustTurnMult) ||
          (cid === "earth_anchor" && isAnchorProtected()) ||
          (cid === "imperial_brandy" && brandyActive) ||
          (cid === "pine_resin_pack" && itemPressure === 0 && pressureLockedThisTurn) ||
          (cid === "guild_seal_wax" && sealWaxActive);
        btn.className = "wb-cons-btn";
        btn.dataset.consSlot = String(i);
        btn.dataset.consId = cid;
        btn.disabled = alreadyActive;
        btn.title = item ? `${item.name}: ${item.desc}` : "";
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
    if (!activeCustomer || phase !== "workbench" || workbenchActionLocked) return;
    if (!Array.isArray(gameState.consumables)) return;
    const cid = gameState.consumables[slotIdx];
    const item = getConsumableById(cid);
    if (!item) return;

    if (cid === "stardust_powder" && stardustTurnMult) return;
    if (cid === "earth_anchor" && isAnchorProtected()) return;
    if (cid === "imperial_brandy" && brandyActive) return;
    if (cid === "pine_resin_pack" && itemPressure === 0 && pressureLockedThisTurn) return;
    if (cid === "guild_seal_wax" && sealWaxActive) return;

    gameState.consumables.splice(slotIdx, 1);
    saveState();

    if (cid === "pine_resin_pack") {
      itemPressure = Math.max(0, itemPressure - 32);
      pressureLockedThisTurn = true;
      SoundEngine.playSfx("tap");
      setWorkbenchAlert(
        L(
          "🌲 塗抹北境精煉松脂：魔壓 -32，且本回合後續出牌與反動鎖定不升壓！",
          "🌲 Applied Refined Pine Resin: Pressure -32 and Pressure locked for this turn!"
        ),
        "synergy"
      );
      showToast(L("🌲 北境精煉松脂！魔壓 -32・本回鎖壓", "🌲 Pine Resin! Pres -32 · Locked"), "synergy");
    } else if (cid === "mint_snuff") {
      const mRes = gainRichterMana(1, L("薄荷鼻煙", "Mint Snuff"));
      const drawn = drawCards(2);
      flashRune();
      SoundEngine.playSfx("rune");
      const manaNote =
        mRes.gained > 0
          ? L(`回魔 +${mRes.gained} ◆（${richterMana}/${richterMaxMana}）`, `Mana +${mRes.gained} ◆ (${richterMana}/${richterMaxMana})`)
          : L(`魔力已滿（溢出 ${mRes.overflow} ◆ 流失）`, `Mana Full (${mRes.overflow} ◆ overflow)`);
      setWorkbenchAlert(
        L(`🌿 輕吸薄荷醒神鼻煙：${manaNote}，並補抽 ${drawn} 張手牌！`, `🌿 Peppermint Snuff: ${manaNote}, drew ${drawn} cards!`),
        "synergy"
      );
      showToast(
        L(
          `🌿 薄荷鼻煙！${mRes.gained > 0 ? `回魔 +${mRes.gained} ◆` : "滿魔流失"}・抽 ${drawn} 牌`,
          `🌿 Mint Snuff! ${mRes.gained > 0 ? `Mana +${mRes.gained} ◆` : "Mana Full"} · Draw ${drawn}`
        ),
        "synergy"
      );
    } else if (cid === "guild_seal_wax") {
      sealWaxActive = true;
      SoundEngine.playSfx("bell");
      setWorkbenchAlert(
        L("🕯️ 蓋上協會檢定封蠟：本單客人預算 +15%、偏高價成交率 +15%！", "🕯️ Guild Assay Wax applied: Client budget +15% & High-Price deal +15%!"),
        "synergy"
      );
      showToast(L("🕯️ 協會封蠟生效！預算與議價雙升", "🕯️ Assay Wax! Budget & Deal +15%"), "synergy");
    } else if (cid === "stardust_powder") {
      stardustTurnMult = true;
      flashRune();
      SoundEngine.playSfx("rune");
      setWorkbenchAlert(
        L("🧪 灑上星塵濃縮魔粉：本回合所有工法牌獲得的成色額外 +50%（加算）！", "🧪 Stardust Polish: +50% Quality on all cards played this turn!"),
        "synergy"
      );
      showToast(L("🧪 星塵魔粉！本回合成色 +50%", "🧪 Stardust Polish! Qual +50%"), "synergy");
    } else if (cid === "earth_anchor") {
      anchorTurnsLeft = 2;
      itemPressure = 0;
      intentNullified = true;
      handCards.forEach((h) => (h.frozen = false));
      flashEarthMagic();
      SoundEngine.playSfx("earth");
      triggerShake();
      setWorkbenchAlert(
        L("🪨 矮人岩心定錨啟動：魔壓歸零、解凍全手牌，連續 2 回合免疫反動與共振！", "🪨 Dwarven Core Anchor: Pressure → 0, thawed hand, 2 turns immune to backlash!"),
        "synergy"
      );
      showToast(L("🪨 岩心定錨！魔壓歸零・連 2 回免反動", "🪨 Core Anchor! Pres 0 · 2t Shield"), "synergy");
    } else if (cid === "imperial_brandy") {
      brandyActive = true;
      SoundEngine.playSfx("bell");
      setWorkbenchAlert(
        L("🥂 斟上帝國陳釀白蘭地：本單客人預算 +22%、偏高價成交率 +22%！", "🥂 Imperial Vintage Brandy poured: Client budget +22% & High-Price deal +22%!"),
        "synergy"
      );
      showToast(L("🥂 帝國陳釀生效！開價上限與議價大增", "🥂 Vintage Brandy! Budget & Deal +22%"), "synergy");
    } else if (cid === "mana_vial") {
      const mRes = gainRichterMana(2, L("魔力晶瓶", "Mana Vial"));
      turnEnergy += 1;
      flashRune();
      SoundEngine.playSfx("rune");
      const overNote = mRes.overflow > 0 ? L(`（溢出 ${mRes.overflow} ◆ 流失）`, ` (${mRes.overflow} ◆ overflow)`) : "";
      setWorkbenchAlert(
        L(`🔮 飲下濃縮魔力晶瓶：回魔 +${mRes.gained} ◆${overNote}，且本回合額外 +1 精力！`, `🔮 Condensed Mana Vial: Mana +${mRes.gained} ◆${overNote} and +1⚡ AP this turn!`),
        "synergy"
      );
      showToast(L(`🔮 魔力晶瓶！回魔 +${mRes.gained} ◆・本回 +1⚡`, `🔮 Mana Vial! +${mRes.gained} ◆ · +1⚡`), "synergy");
    } else if (cid === "bottled_lightning") {
      const repGain = addItemRepair(30);
      const purGain = addItemPurity(16);
      Particles.triggerLightning();
      flashRune("lightning");
      SoundEngine.playSfx("thunder");
      triggerShake();
      checkQualityMilestone(false);
      setWorkbenchAlert(
        L(`⚡ 拔開北境封雷瓶：天雷直灌修復 +${repGain}、成色 +${purGain}（零魔壓增幅）！`, `⚡ Northern Bottled Bolt: Repair +${repGain}, Quality +${purGain} (0 Pressure)!`),
        "synergy"
      );
      showToast(L(`⚡ 北境封雷瓶！修復 +${repGain}・成色 +${purGain}`, `⚡ Bottled Bolt! Rep +${repGain} · Qual +${purGain}`), "synergy");
    }

    historyLog.push({
      type: "choice",
      speaker: L("使用臨場秘藥", "Elixir Used"),
      text: L(
        `於「${activeCustomer.itemName}」發動【${item.icon} ${item.name}】— ${item.short}`,
        `Used ${item.icon} ${item.name} on "${activeCustomer.itemName}" — ${item.short}`
      )
    });

    renderWorkbenchAll();
  }

  function renderRichterActions() {
    if (!wbRichterActions || !wbRichterMana) return;
    wbRichterMana.textContent = formatManaPips(richterMana, richterMaxMana);

    wbRichterActions.innerHTML = "";
    const hasFirstSpellPerk = getAssociationRank().tier >= 2 && !nightFirstSpellDiscountUsed;
    RICHTER_ACTIONS.forEach((act) => {
      const baseCost = act.cost || 1;
      const effCost = getEffectiveSpellCost(act);
      const discounted = hasFirstSpellPerk && effCost < baseCost;
      const isArmed =
        (act.id === "earth" && earthUsedThisTurn) ||
        (act.id === "gaze" && gazeUsedThisTurn) ||
        (act.id === "bargain" && bargainUsed);
      const disabled = richterMana < effCost || isArmed;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.richterAction = act.id;
      btn.className = "richter-act-btn" + (isArmed ? " armed" : "");
      btn.disabled = disabled;
      const perkNote = discounted ? L("（二級匠師首法術 -1◆）", " (2nd-Class 1st spell -1◆)") : "";
      btn.title = L(
        `${act.icon} ${act.name}（耗 ${effCost} ◆，免精力${perkNote}）\n${act.desc}`,
        `${act.icon} ${act.name} (Cost ${effCost} ◆, 0⚡${perkNote})\n${act.desc}`
      );

      const costText = isArmed
        ? L("✓ 已施展", "✓ Cast")
        : effCost === 0
          ? L("免費（二級）", "Free (2nd)")
          : discounted
            ? L(`耗 ${effCost} ◆（二級-1）`, `${effCost} ◆ (2nd -1)`)
            : L(`耗 ${effCost} ◆`, `Cost ${effCost} ◆`);

      btn.innerHTML = `
        <span class="ra-top">${act.icon} ${act.name}</span>
        <span class="ra-sub">${act.short}</span>
        <span class="ra-cost ${isArmed || effCost === 0 || discounted ? "free" : ""}">${costText}</span>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        useRichterAction(act.id);
      });
      wbRichterActions.appendChild(btn);
    });
  }

  function useRichterAction(actionId) {
    if (!activeCustomer || phase !== "workbench" || workbenchActionLocked) return;
    const act = RICHTER_ACTIONS.find((a) => a.id === actionId);
    if (!act) return;

    const effCost = getEffectiveSpellCost(act);
    const usedRankDiscount = getAssociationRank().tier >= 2 && !nightFirstSpellDiscountUsed;
    if (richterMana < effCost) return;

    if (actionId === "earth") {
      if (earthUsedThisTurn) return;
      if (!spendRichterMana(effCost)) return;
      earthUsedThisTurn = true;
      if (usedRankDiscount) nightFirstSpellDiscountUsed = true;

      itemPressure = Math.max(0, itemPressure - 40);
      const rep = addItemRepair(14);
      intentNullified = true;
      pressureLockedThisTurn = true;

      flashEarthMagic();
      SoundEngine.playSfx("earth");
      triggerShake();
      setWorkbenchAlert(
        L(
          `🪨 操縱大地（-${effCost} ◆${usedRankDiscount ? " ‧ 二級特權" : ""}）：魔壓 -40・修復 +${rep}・本回免反動！`,
          `🪨 Shape Earth (-${effCost} ◆${usedRankDiscount ? " · 2nd-Class" : ""}): Pres -40 · Rep +${rep} · Backlash blocked!`
        ),
        "synergy"
      );
      showToast(L(`🪨 操縱大地！壓 -40・修 +${rep}`, `🪨 Shape Earth! Pres -40 · Rep +${rep}`), "synergy");
    } else if (actionId === "gaze") {
      if (gazeUsedThisTurn) return;
      if (!spendRichterMana(effCost)) return;
      gazeUsedThisTurn = true;
      if (usedRankDiscount) nightFirstSpellDiscountUsed = true;

      const drawn = drawCards(2);
      turnPurityBonus = Math.max(turnPurityBonus, 0.5);

      flashRune();
      SoundEngine.playSfx("rune");
      setWorkbenchAlert(
        L(
          `👁️ 魔力凝視（-${effCost} ◆${usedRankDiscount ? " ‧ 二級特權" : ""}）：抽 ${drawn} 牌・本回合所有牌成色 +50%！`,
          `👁️ Mana Sight (-${effCost} ◆${usedRankDiscount ? " · 2nd-Class" : ""}): Drew ${drawn} · +50% Quality this turn!`
        ),
        "synergy"
      );
      showToast(L(`👁️ 魔力凝視！抽 ${drawn} 牌・成色 +50%`, `👁️ Mana Sight! Draw ${drawn} · Qual +50%`), "synergy");
    } else if (actionId === "bargain") {
      if (bargainUsed) return;
      if (!spendRichterMana(effCost)) return;
      bargainUsed = true;
      if (usedRankDiscount) nightFirstSpellDiscountUsed = true;

      SoundEngine.playSfx("tick");
      setWorkbenchAlert(
        L(
          `💬 務實周旋（${effCost === 0 ? "免費 ‧ 二級特權" : `-${effCost} ◆`}）：本單客人預算 +18%・偏高價成交率 +28%！`,
          `💬 Pragmatic Pitch (${effCost === 0 ? "Free · 2nd-Class" : `-${effCost} ◆`}): Client budget +18% · High-Price deal +28%!`
        ),
        "synergy"
      );
      showToast(L("💬 務實周旋！預算與議價率提升", "💬 Pragmatic Pitch! Budget & Deal up"), "synergy");
    }

    renderWorkbenchAll();
  }

  function refreshWorkbenchStatus() {
    const ev = evaluateMoodAndProfit();

    wbMoodEmoji.textContent = ev.emoji;
    wbMoodText.textContent = ev.msg;
    wbMoodRow.className = `wb-mood-row ${ev.mood}`;
    wbDealRate.textContent =
      ev.dealChance === 0
        ? L("必棄單 0%", "Walkout 0%")
        : L(`成交率 ${ev.dealChance}%`, `Deal ${ev.dealChance}%`);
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
      const walkoutPenalty = Math.max(10, Math.round((activeSuggestPrice * 0.25) / 10) * 10);
      wbProfitLine.textContent = L(
        `必遭翻臉棄單！（違約退賠 ${formatMoneyShort(walkoutPenalty)}＋夜燈 -1！）`,
        `Guaranteed Walkout! (Penalty -${formatMoneyShort(walkoutPenalty)} + Lantern -1!)`
      );
      wbProfitLine.className = "wb-profit-line negative";
    } else {
      const parts = [];
      if (ev.qualityBonus > 0) parts.push(L(`${ev.qTier.short}心意 +${formatMoneyShort(ev.qualityBonus)}`, `${ev.qTier.short} +${formatMoneyShort(ev.qualityBonus)}`));
      if (ev.abacusBonus > 0) parts.push(L(`算盤 +${formatMoneyShort(ev.abacusBonus)}`, `Abacus +${formatMoneyShort(ev.abacusBonus)}`));
      if (ev.bondBonus > 0) parts.push(L(`舊識 +${formatMoneyShort(ev.bondBonus)}`, `Bond +${formatMoneyShort(ev.bondBonus)}`));
      if (ev.eventBonus > 0) parts.push(L(`夜約 +${formatMoneyShort(ev.eventBonus)}`, `Pact +${formatMoneyShort(ev.eventBonus)}`));
      if (ev.commBonus > 0) parts.push(L(`特約 +${formatMoneyShort(ev.commBonus)}`, `Special +${formatMoneyShort(ev.commBonus)}`));
      const detailStr = parts.length ? ` (${parts.join(L("、", ", "))})` : "";
      const prefix = ev.dealChance < 100 ? L("成交淨利：", "If Deal: ") : L("預估淨利：", "Est. Net: ");
      const failWarn =
        ev.dealChance < 100
          ? L(
              `｜談崩賠 ${formatMoneyShort(Math.max(10, Math.round((activeSuggestPrice * 0.25) / 10) * 10))}`,
              ` | Fail -${formatMoneyShort(Math.max(10, Math.round((activeSuggestPrice * 0.25) / 10) * 10))}`
            )
          : "";
      wbProfitLine.textContent = `${prefix}${formatSignedMoney(ev.estNet)}${detailStr}${failWarn}`;
      wbProfitLine.className = "wb-profit-line" + (ev.estNet < 0 ? " negative" : "");
    }

    btnConfirmWork.disabled = !ev.isRepaired;
    const fMin = CONFIG.forgeZoneMin || 65;
    const fPct = Math.round(getForgeZonePurityPct() * 100);
    if (!ev.isRepaired) {
      const remain = Math.max(0, repairTarget - itemRepair);
      const turnsRem = Math.max(0, maxTurns - turnNumber);
      wbSummaryText.textContent =
        turnsRem === 0
          ? L(
              `⏳ 最後回合！尚差 ${remain} 修復，未完修將逾時退單扣夜燈！`,
              `⏳ Final Turn! Need ${remain} more Repair or suffer a timeout & lose a lantern!`
            )
          : L(
              `尚差 ${remain} 修復（剩 ${turnsRem} 回合｜${fMin}～${maxPressure - 1} 高壓成色 +${fPct}%）`,
              `Need ${remain} Repair (${turnsRem}t left | ${fMin}–${maxPressure - 1} Hi-Pres +${fPct}% Qual)`
            );
      btnConfirmWork.textContent = L("💰 敲定收銀", "💰 Close Deal");
    } else {
      const roughHint =
        itemPurity <= (CONFIG.roughPurityMax || 24)
          ? L("（略顯粗糙但已履約）", " (Rough, contract met)")
          : "";
      wbSummaryText.textContent =
        turnNumber >= maxTurns
          ? L(
              `✓ 已完修（${ev.qTier.label}${roughHint}）！已至最後回合，打完餘牌即可收銀！`,
              `✓ Repaired (${ev.qTier.label}${roughHint})! Final turn — play remaining cards & Close Deal!`
            )
          : L(
              `✓ 已完修（${ev.qTier.label}${roughHint}）！可直接履約收銀，或趁剩餘工期推向逸品／傳世！`,
              `✓ Repaired (${ev.qTier.label}${roughHint})! Cash out now or push for Fine / Masterwork!`
            );
      btnConfirmWork.textContent =
        ev.dealChance === 100
          ? L("💰 敲定收銀（100%）", "💰 Close Deal (100%)")
          : ev.dealChance > 0
            ? L(`🎲 敲定議價（${ev.dealChance}%）`, `🎲 Haggle (${ev.dealChance}%)`)
            : L("⚠️ 放棄收銀（必拒）", "⚠️ Bad Quote (0%)");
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
    hideIncidentOverlay();
    clearWorkbenchFailTimer();
    phase = "workbench";
    if (dialogueWrap) dialogueWrap.classList.add("hidden");
    applyPortraits("none", "none");
    updateChatButtonVisibility();
    SoundEngine.setBgmMood(gameState.night === 4 ? "ambient" : "workbench");
    activeCustomer = customer;
    if (btnWbDrawPile) btnWbDrawPile.classList.remove("reshuffled");
    if (wbSvgMount) wbSvgMount.classList.remove("in-shatter", "in-timeout");

    repairTarget = customer.repairTarget || 40;
    maxTurns = customer.maxTurns || 4;
    itemRepair = 0;
    maxPressure = (CONFIG.baseMaxPressure || 100) + (hasEquipped("grounding") ? 15 : 0);
    const startPresMod = nightEventBuff && nightEventBuff.startPressureDelta ? nightEventBuff.startPressureDelta : 0;
    itemPressure = Math.max(0, Math.min(maxPressure - 20, (customer.startPressure || 18) + startPresMod));
    itemPurity = 0;
    addItemPurity(nightEventBuff && nightEventBuff.startPurity ? nightEventBuff.startPurity : 0);
    reachedQualityId = getQualityTier(itemPurity).id;
    orderSerendipityLegend = false;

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
    doubleNextCard = false;
    nextRepairMult = 1;
    varnishThirdTriggeredThisTurn = false;
    wholesaleZeroDrawUsed = false;

    earthUsedThisTurn = false;
    gazeUsedThisTurn = false;
    bargainUsed = false;
    engraverManaAwarded = false;
    waxLampShieldUsed = false;
    teaCardBudgetPct = 0;
    sealWaxActive = false;
    anchorTurnsLeft = 0;
    brandyActive = false;
    clearManaDeltaTag();

    // Signboard Investment (C): +20% base suggest price & customer budget
    activeRarity = customer.rarity || "common";
    const signFactor = hasInvestment("grand_signboard") ? 1.2 : 1;
    const rawSuggest = customer.suggestPrice * signFactor;
    activePriceStep = getPriceStep(rawSuggest);
    activeSuggestPrice = signFactor > 1 ? snapToStep(rawSuggest, activePriceStep) : customer.suggestPrice;
    activeMaxBudget = signFactor > 1 ? snapToStep(customer.maxBudget * signFactor, activePriceStep) : customer.maxBudget;
    activeMinPrice = snapToStep(customer.minPrice * signFactor, activePriceStep);
    activeMaxPrice = snapToStep(customer.maxPrice * signFactor, activePriceStep);
    currentPrice = activeSuggestPrice;

    const stepStr = formatMoneyShort(activePriceStep);
    btnPriceDown.textContent = `−${stepStr}`;
    btnPriceUp.textContent = `＋${stepStr}`;
    btnPriceDown.setAttribute("aria-label", L(`降價 ${formatMoney(activePriceStep)}`, `Lower quote ${formatMoney(activePriceStep)}`));
    btnPriceUp.setAttribute("aria-label", L(`漲價 ${formatMoney(activePriceStep)}`, `Raise quote ${formatMoney(activePriceStep)}`));

    const rMeta = getRarityMeta(activeRarity);
    workbenchPanel.className = `workbench-panel rarity-${activeRarity}`;
    wbItemThumbBtn.className = `item-thumb-frame rarity-${activeRarity}`;
    swapImageSafely(wbItemThumbImg, customer.itemArt || ASSETS.item_wood_staff || "");
    wbItemThumbImg.alt = customer.itemName;
    wbRarityBadge.className = `rarity-pill rarity-${activeRarity}`;
    wbRarityBadge.textContent = rMeta.badge;

    wbGuestTag.textContent = L(`委託人：${customer.guestName}`, `Client: ${customer.guestName}`);
    wbItemName.textContent = customer.itemName;
    wbItemLore.textContent = customer.itemLore || "";
    wbSvgMount.innerHTML = BLUEPRINTS[customer.blueprint] || BLUEPRINTS.wood_staff || "";

    buildOrderDeck();
    const startDraw = (CONFIG.handSize || 5) + (hasInvestment("desk_rack") ? 1 : 0);
    drawCards(startDraw);

    const fPct = Math.round(getForgeZonePurityPct() * 100);
    setWorkbenchAlert(
      L(
        `第 1 / ${maxTurns} 回合開工（起手 ${handCards.length} 張牌）！修滿即履約；控壓進 ${CONFIG.forgeZoneMin || 65}～${maxPressure - 1} 享成色 +${fPct}%！`,
        `Turn 1/${maxTurns} (opening hand: ${handCards.length})! Fill Repair to deliver; Pressure ${CONFIG.forgeZoneMin || 65}–${maxPressure - 1} grants +${fPct}% Quality!`
      )
    );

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
    swapImageSafely(icArtImg, art || "");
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
    const pctOff = Math.round((1 - nightDiscountRate) * 100);
    const priceLabel = isOnSale
      ? L(
          `今夜 ${fold} 折特惠 ${formatMoney(effCost)}（原價 ${formatMoney(upg.cost)}）`,
          `Tonight ${pctOff}% Off: ${formatMoney(effCost)} (was ${formatMoney(upg.cost)})`
        )
      : L(`售價 ${formatMoney(upg.cost, { full: true })}`, `Price ${formatMoney(upg.cost, { full: true })}`);
    const statusText = equipped
      ? L("已裝備於案頭", "Equipped on Bench")
      : owned
        ? L("已收藏（未上陣）", "Owned (In Storage)")
        : L("未收藏", "Not Owned");
    const card = upg.grantCard ? getCardById(upg.grantCard) : null;
    const cardLine = card
      ? `<div style="margin-top:4px;"><strong>${L("注入工法牌：", "Signature Card: ")}</strong>${card.icon} ${card.name} (${card.energy}⚡) — ${card.desc}</div>`
      : "";
    openItemCardModal({
      rarity: upg.rarity || "r",
      art: upg.art,
      title: upg.name,
      meta: `${rMeta.category} | ${priceLabel} | ${statusText}`,
      effectHtml: `<div><strong>${L("工坊效用：", "Tool Effect: ")}</strong>${upg.desc}</div>${cardLine}${
        upg.artisanNote ? `<div class="ic-effect-syn">📜 ${L("匠師札記：", "Artisan Note: ")}${upg.artisanNote}</div>` : ""
      }`,
      lore: upg.lore || upg.shortLore || ""
    });
  }

  function inspectCustomerItem(customer) {
    const rarity = activeRarity || customer.rarity || "common";
    const eco = getRarityEco(customer.rarity || "common");
    const intentsStr = (customer.intents || [])
      .map((id) => (INTENTS[id] ? `${INTENTS[id].icon}${INTENTS[id].name}` : ""))
      .filter(Boolean)
      .join(" → ");
    const indNote = L(
      ` ｜ 爆裂重賠 ${Math.round((eco.breakIndemnityRate || 0.5) * 100)}%`,
      ` | Shatter Penalty ${Math.round((eco.breakIndemnityRate || 0.5) * 100)}%`
    );
    openItemCardModal({
      rarity,
      art: customer.itemArt || ASSETS.item_wood_staff,
      title: customer.itemName,
      meta: L(
        `委託人：${customer.guestName} ｜ 基準價 ${formatMoney(activeSuggestPrice || customer.suggestPrice, { full: true })} ｜ 修復目標 ${customer.repairTarget}（工期 ${customer.maxTurns || 4} 回合）${indNote}`,
        `Client: ${customer.guestName} | Base ${formatMoney(activeSuggestPrice || customer.suggestPrice, { full: true })} | Target ${customer.repairTarget} (${customer.maxTurns || 4}t)${indNote}`
      ),
      effectHtml: `<div><strong>${L("初始魔壓：", "Start Pressure: ")}</strong>${customer.startPressure} / ${maxPressure}</div><div><strong>${L("反動循環：", "Backlash Cycle: ")}</strong>${intentsStr}</div>`,
      lore: customer.itemCodexLore || customer.itemLore || ""
    });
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
    if (!activeCustomer || workbenchActionLocked) return;
    SoundEngine.playSfx("tick");
    currentPrice = Math.max(activeMinPrice, currentPrice - activePriceStep);
    refreshWorkbenchStatus();
  });

  btnPriceUp.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!activeCustomer || workbenchActionLocked) return;
    SoundEngine.playSfx("tick");
    const ev = evaluateMoodAndProfit();
    const dynamicMaxPrice = Math.max(activeMaxPrice, snapToStep(ev.effMax * 1.4, activePriceStep));
    currentPrice = Math.min(dynamicMaxPrice, currentPrice + activePriceStep);
    refreshWorkbenchStatus();
  });

  btnConfirmWork.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!activeCustomer || workbenchActionLocked) return;
    const ev = evaluateMoodAndProfit();
    if (!ev.isRepaired) return;

    const dealSuccess =
      ev.dealChance === 100
        ? true
        : ev.dealChance === 0
          ? false
          : Math.random() * 100 < ev.dealChance;

    if (!dealSuccess) {
      const cust = activeCustomer;
      workbenchActionLocked = true;
      lastOrderSucceeded = false;

      const walkoutPenalty = Math.max(10, Math.round((activeSuggestPrice * 0.25) / 10) * 10);
      const net = -walkoutPenalty;
      gameState.vault += net;
      nightNet += net;

      const lanternBefore = typeof gameState.lanterns === "number" ? gameState.lanterns : (CONFIG.maxLanterns || 2);
      let remL = lanternBefore;
      let blackheartNote = "";
      if (ev.dealChance === 0) {
        gameState.runClosureReason = {
          type: "reputation",
          detail: L(
            `因對「${cust.guestName}」漫天黑心開價（${formatMoney(currentPrice)}）激怒客人、敗壞口碑`,
            `Outrageous quote (${formatMoney(currentPrice)}) drove "${cust.guestName}" away in fury`
          ),
          night: gameState.night
        };
        remL = changeLanterns(
          -1,
          L(`漫天黑心開價激怒「${cust.guestName}」`, `Outrageous quote enraged "${cust.guestName}"`)
        );
        blackheartNote =
          remL <= 0
            ? L("｜最後一盞夜燈熄滅！", " | Final lantern extinguished!")
            : L(`｜口碑受損夜燈 -1（剩 ${remL}）`, ` | Reputation hit: Lantern -1 (${remL} left)`);
        SoundEngine.playSfx("error");
        setTimeout(() => SoundEngine.playSfx("extinguish"), 180);
        triggerFailureVignette("shatter");
      } else {
        SoundEngine.playSfx("error");
        triggerFailureVignette("timeout");
      }

      recordOrderHistory(cust.id, "walkout", itemPurity);
      pendingRichterAftermathLine = null;
      saveState();
      refreshHud();
      triggerShake();
      SoundEngine.setBgmMood(remL <= 0 || gameState.night === 4 ? "ambient" : "daily");

      showIncidentOverlay({
        variant: "walkout",
        eyebrow:
          ev.dealChance === 0
            ? L("WALKOUT // 黑心開價激怒客人", "WALKOUT // OUTRAGEOUS QUOTE")
            : L("DEAL FAILED // 議價談判破局", "DEAL FAILED // HAGGLE BROKEN"),
        title:
          ev.dealChance === 0
            ? L("😠 客人翻臉拂袖而去", "😠 Client Stormed Out")
            : L("🎲 開價偏高・交易破局", "🎲 High Quote Rejected"),
        sub:
          ev.dealChance === 0
            ? L(`違約退賠 ${formatMoneyShort(walkoutPenalty)}`, `Walkout Fee -${formatMoneyShort(walkoutPenalty)}`)
            : L(
                `成交率 ${ev.dealChance}% 未中｜退賠 ${formatMoneyShort(walkoutPenalty)}`,
                `${ev.dealChance}% Deal Missed | Fee -${formatMoneyShort(walkoutPenalty)}`
              ),
        lanternBefore,
        lanternAfter: remL
      });

      historyLog.push({
        type: "choice",
        speaker: L(`交易破局｜${cust.guestName}`, `Walkout | ${cust.guestName}`),
        text: L(
          `開價 ${formatMoney(currentPrice)}（成交率 ${ev.dealChance}%）遭拒，違約退賠 ${formatMoneyShort(walkoutPenalty)}${blackheartNote}`,
          `Quote ${formatMoney(currentPrice)} (${ev.dealChance}% deal) rejected — penalty -${formatMoneyShort(walkoutPenalty)}${blackheartNote}`
        )
      });

      pendingRichterFailLine =
        remL > 0 ? getRichterFailMurmur(ev.dealChance === 0 ? "walkout_blackheart" : "walkout_haggle", remL) : null;

      workbenchFailTimer = setTimeout(() => {
        workbenchFailTimer = null;
        workbenchActionLocked = false;
        if (!started) return;
        workbenchOverlay.classList.add("hidden");
        phase = "reaction";
        const bondTag = isGuestEpicComplete(cust.guestKey) ? L(" ‧ ✦舊識", " · ✦Regular") : "";
        applyPortraits("richter_dim", cust.guestKey);
        showDialogueLine(`${cust.guestName}${bondTag}`, cust.reactAngry);
        updateChatButtonVisibility();
      }, 820);
      return;
    }

    workbenchOverlay.classList.add("hidden");
    phase = "reaction";

    let reactionLine = activeCustomer.reactHappy;
    const isHighPriceWin = ev.dealChance < 100;
    const isRoughContract = ev.qTier.id === "standard" && itemPurity <= (CONFIG.roughPurityMax || 24);
    const net = ev.estNet;

    // 契約底線 vs 品質浪漫：完修安心履約（過粗被碎念但照付），逸品帶動匠譽與工資 ×1.25，傳世奇蹟更獲珍藏回禮與刻入名作錄！
    let qualityGiftNote = "";
    const renownGain = ev.qTier.renownGain || 0;
    gameState.runMaxPurity = Math.max(gameState.runMaxPurity || 0, itemPurity);
    if (ev.qTier.id === "legendary") {
      nightMasterworks += 1;
      gameState.runMasterworkCount = (gameState.runMasterworkCount || 0) + 1;
      gameState.runLegendCount = (gameState.runLegendCount || 0) + 1;
      addRenown(
        renownGain,
        L(`淬出傳世「${activeCustomer.itemName}」`, `Masterwork "${activeCustomer.itemName}"`)
      );
      const originKey = orderSerendipityLegend ? "serendipity" : "forged";
      const originLabel = orderSerendipityLegend ? L("高壓機緣", "Hi-Pres Spark") : L("極致鍛鍊", "Pure Craft");
      recordMasterpiece({
        itemName: activeCustomer.itemName,
        guestName: activeCustomer.guestName,
        customerId: activeCustomer.id,
        tierId: "legendary",
        origin: originLabel,
        originKey,
        purity: itemPurity
      });
      const highPool = ["stardust_powder", "mana_vial", "bottled_lightning", "earth_anchor"];
      const giftId = highPool[Math.floor(Math.random() * highPool.length)];
      const giftItem = getConsumableById(giftId);
      const giftRes = addConsumable(giftId, true);
      if (giftRes === true && giftItem) {
        qualityGiftNote = L(
          `｜匠譽 +${renownGain}・珍藏回禮 ${giftItem.icon}${giftItem.name}・刻入名作錄！`,
          ` | Renown +${renownGain} · Gift ${giftItem.icon}${giftItem.name} · Engraved!`
        );
      } else if (giftRes && giftRes.overflowCash) {
        qualityGiftNote = L(
          `｜匠譽 +${renownGain}・腰帶已滿折禮 +${formatMoneyShort(giftRes.overflowCash)}・刻入名作錄！`,
          ` | Renown +${renownGain} · Belt Full +${formatMoneyShort(giftRes.overflowCash)} · Engraved!`
        );
      } else {
        qualityGiftNote = L(`｜匠譽 +${renownGain}・刻入名作錄！`, ` | Renown +${renownGain} · Engraved!`);
      }
      reactionLine = activeCustomer.reactLegend || activeCustomer.reactHappy;
    } else if (ev.qTier.id === "masterwork") {
      nightMasterworks += 1;
      gameState.runMasterworkCount = (gameState.runMasterworkCount || 0) + 1;
      addRenown(
        renownGain,
        L(`修出逸品「${activeCustomer.itemName}」`, `Fine Craft "${activeCustomer.itemName}"`)
      );
      recordMasterpiece({
        itemName: activeCustomer.itemName,
        guestName: activeCustomer.guestName,
        customerId: activeCustomer.id,
        tierId: "masterwork",
        origin: L("鍛鍊精工", "Fine Craft"),
        originKey: "fine",
        purity: itemPurity
      });
      qualityGiftNote = L(`｜匠譽 +${renownGain}・收入名作錄`, ` | Renown +${renownGain} · Archived`);
      reactionLine =
        ev.mood === "happy"
          ? activeCustomer.reactMasterwork || activeCustomer.reactHappy
          : activeCustomer.reactTense;
    } else if (isRoughContract && ev.mood === "happy") {
      reactionLine = activeCustomer.reactRough || activeCustomer.reactHappy;
    } else {
      reactionLine = ev.mood === "happy" ? activeCustomer.reactHappy : activeCustomer.reactTense;
    }

    // 特約委託額外結算回饋（緊迫贈耗品 / 講究額外匠譽 / 魔力回饋）
    let commBonusNote = "";
    if (activeCommissionMod) {
      if (activeCommissionMod.grantConsumable) {
        const cid = pickRandomConsumableId();
        const cObj = getConsumableById(cid);
        const cRes = addConsumable(cid, true);
        if (cRes === true && cObj) {
          commBonusNote += L(`｜特約贈禮 ${cObj.icon}${cObj.name}`, ` | Bonus ${cObj.icon}${cObj.name}`);
        } else if (cRes && cRes.overflowCash) {
          commBonusNote += L(`｜特約折禮 +${formatMoneyShort(cRes.overflowCash)}`, ` | Bonus +${formatMoneyShort(cRes.overflowCash)}`);
        }
      }
      if (activeCommissionMod.masterworkExtraRenown && ev.qTier.id !== "standard") {
        addRenown(
          activeCommissionMod.masterworkExtraRenown,
          L(`講究特約「${activeCustomer.itemName}」`, `Fine Order "${activeCustomer.itemName}"`)
        );
        commBonusNote += L(
          `｜講究特約 匠譽 +${activeCommissionMod.masterworkExtraRenown}`,
          ` | Fine Bonus Renown +${activeCommissionMod.masterworkExtraRenown}`
        );
      }
      if (activeCommissionMod.grantMana) {
        const mRes = gainRichterMana(activeCommissionMod.grantMana, L("特約魔力回饋", "Order Feedback"), { silentToast: true });
        if (mRes.gained > 0) {
          commBonusNote += L(`｜特約回魔 +${mRes.gained} ◆`, ` | Order Mana +${mRes.gained} ◆`);
        }
      }
    }

    gameState.repairedCount += 1;
    SoundEngine.playSfx("coin");
    const tierStr =
      ev.qTier.id !== "standard"
        ? ` | ${ev.qTier.label}`
        : isRoughContract
          ? L("｜履約完修", " | Contract Met")
          : "";
    const toastMsg = isHighPriceWin
      ? L(
          `高價成交（${ev.dealChance}%）！${formatSignedMoney(net)}${tierStr}${qualityGiftNote}${commBonusNote}`,
          `High Deal (${ev.dealChance}%)! ${formatSignedMoney(net)}${tierStr}${qualityGiftNote}${commBonusNote}`
        )
      : `${formatSignedMoney(net)}${tierStr}${qualityGiftNote}${commBonusNote}`;
    showToast(toastMsg, ev.qTier.id !== "standard" || isHighPriceWin || commBonusNote ? "synergy" : "");
    historyLog.push({
      type: "choice",
      speaker: L(`收銀完成｜${activeCustomer.guestName}`, `Delivered | ${activeCustomer.guestName}`),
      text: L(
        `${activeCustomer.itemName}（${ev.qTier.label}${isRoughContract ? "・略粗" : ""} ‧ 報價 ${formatMoneyShort(currentPrice)}${ev.totalBonus > 0 ? ` + 加給 ${formatMoneyShort(ev.totalBonus)}` : ""} → 淨利 ${formatSignedMoney(net)}${qualityGiftNote}${commBonusNote}）`,
        `${activeCustomer.itemName} (${ev.qTier.label}${isRoughContract ? " · Rough" : ""} · Quote ${formatMoneyShort(currentPrice)}${ev.totalBonus > 0 ? ` + Bonus ${formatMoneyShort(ev.totalBonus)}` : ""} → Net ${formatSignedMoney(net)}${qualityGiftNote}${commBonusNote})`
      )
    });

    lastOrderSucceeded = true;
    pendingRichterFailLine = null;
    const histStatus =
      ev.qTier.id === "legendary"
        ? "legendary"
        : ev.qTier.id === "masterwork"
          ? "masterwork"
          : isRoughContract
            ? "rough"
            : "delivered";
    recordOrderHistory(activeCustomer.id, histStatus, itemPurity);
    pendingRichterAftermathLine =
      activeOrderLink && activeOrderLink.richterNote ? activeOrderLink.richterNote : null;
    gameState.vault += net;
    nightNet += net;
    saveState();
    refreshHud();
    checkGoldMilestone();
    if ((gameState.lanterns || 0) <= 0 || gameState.night === 4) {
      SoundEngine.setBgmMood("ambient");
    } else {
      SoundEngine.setBgmMood("daily");
    }

    const bondTag = isGuestEpicComplete(activeCustomer.guestKey) ? L(" ‧ ✦舊識", " · ✦Regular") : "";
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
    nightSlots = buildNightSlots(currentNightCfg, nightNum);
    nightQueue = nightSlots.map((s) => (s.mode === "direct" ? s.id : s.options[0].id));
    activeCommissionMod = null;
    customerIdx = 0;
    nightNet = 0;
    lastNightUpkeepPaid = 0;
    nightMasterworks = 0;
    nightBrokenCount = 0;
    pendingClosure = false;
    pendingRichterFailLine = null;
    pendingRichterAftermathLine = null;
    activeOrderLink = null;
    lastNight4EndingRes = null;
    victoryModalShownThisNight = false;
    nightEventBuff = null;
    nightEventPending = nightNum >= 2 && RANDOM_EVENTS.length > 0;
    nightFirstSpellDiscountUsed = false;
    hideIncidentOverlay();
    closeRankInfoModal();
    clearWorkbenchFailTimer();
    setStageBg(ASSETS.shop);

    nightBonusMaxMana = 0;
    richterMaxMana = getEffectiveMaxMana();
    richterMana = richterMaxMana;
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
    if (victoryEndingModal) victoryEndingModal.classList.add("hidden");
    if (eventModal) eventModal.classList.add("hidden");
    if (openingModal) openingModal.classList.add("hidden");
    if (commissionModal) commissionModal.classList.add("hidden");
    if (deckRefineModal) deckRefineModal.classList.add("hidden");
    if (deckViewModal) deckViewModal.classList.add("hidden");
    if (rankInfoModal) rankInfoModal.classList.add("hidden");
    hudBar.classList.remove("hidden");
    dialogueWrap.classList.remove("hidden");

    const upkeepTxt = currentNightCfg.upkeep
      ? L(` ｜ 店租 ${formatMoneyShort(currentNightCfg.upkeep)}`, ` | Rent ${formatMoneyShort(currentNightCfg.upkeep)}`)
      : "";
    showBanner(
      `NIGHT ${String(nightNum).padStart(2, "0")} // ${L("目標", "Goal")} ${formatMoney(currentNightCfg.quota, { full: true })}${upkeepTxt}`,
      currentNightCfg.title
    );

    phase = "nightIntro";
    updateChatButtonVisibility();
    applyPortraits("richter", "none");
    showDialogueLine(L("旁白", "Narrator"), currentNightCfg.openingLine);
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
    if (dialogueWrap) dialogueWrap.classList.add("hidden");
    applyPortraits("none", "none", { instant: true });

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
    const snap10 = (v) => Math.max(10, Math.round(v / 10) * 10);
    const evMoney = {
      small: snap10(3 * evScale),
      med: snap10(5 * evScale),
      bundle: Math.max(200, snap10(10 * evScale)),
      penalty: snap10(4 * evScale),
      jackpot: snap10(12 * evScale)
    };
    const unownedList = UPGRADES.filter((u) => !hasOwned(u.id));
    const peddlerItem =
      evObj.id === "dwarf_peddler" && unownedList.length > 0
        ? unownedList[Math.floor(Math.random() * unownedList.length)]
        : null;
    const peddlerHalfCost = peddlerItem
      ? Math.max(10, Math.round((peddlerItem.cost * 0.6) / 10) * 10)
      : evMoney.bundle;

    const collectorPool = ["bottled_lightning", "earth_anchor", "stardust_powder", "imperial_brandy"];
    const collectorItem =
      evObj.id === "blackmarket_collector"
        ? getConsumableById(collectorPool[Math.floor(Math.random() * collectorPool.length)])
        : null;
    const collectorCost = collectorItem
      ? Math.max(20, Math.round((collectorItem.cost * 0.6) / 10) * 10)
      : evMoney.bundle;

    evBadge.textContent = evObj.badge || L("ALLEY ENCOUNTER // 夜間機緣", "ALLEY ENCOUNTER // NIGHT EVENT");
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
            labelText = L(
              `💰 6 折收購【${rMeta.code} ‧ ${peddlerItem.name}】（${formatMoney(peddlerHalfCost)}）`,
              `💰 Buy [${rMeta.code} · ${peddlerItem.name}] at 40% Off (${formatMoney(peddlerHalfCost)})`
            );
            hintText = L(
              `原價 ${formatMoney(peddlerItem.cost)}！機緣 6 折直接入手（可越過匠譽門檻）：${peddlerItem.desc}`,
              `Normally ${formatMoney(peddlerItem.cost)}! 40% off (bypasses Renown rank gates): ${peddlerItem.desc}`
            );
            if (gameState.vault < peddlerHalfCost) {
              disabled = true;
              hintText += L("（目前金庫不足）", " (Insufficient Vault)");
            }
          } else {
            labelText = L(
              `💰 ${formatMoney(evMoney.bundle)} 收購商隊秘藏盒`,
              `💰 Buy Caravan Secret Box (${formatMoney(evMoney.bundle)})`
            );
            hintText = L(
              `器具已全數收藏！花 ${formatMoney(evMoney.bundle)} 換 1 件隨機消耗品＋今夜開局成色 +12。`,
              `All tools owned! Spend ${formatMoney(evMoney.bundle)} for 1 random elixir + Start Quality +12 tonight.`
            );
            if (gameState.vault < evMoney.bundle) {
              disabled = true;
              hintText += L("（目前金庫不足）", " (Insufficient Vault)");
            }
          }
        } else if (ch.id === "ask_news") {
          hintText = L(
            `穩妥獲得 +${formatMoney(evMoney.med)} 茶資，並摸清今晚相場令偏高價成交率 +10%。`,
            `Safely earn +${formatMoney(evMoney.med)} tip and +10% High-Price deal rate tonight.`
          );
        }
      } else if (evObj.id === "association_notes") {
        if (ch.id === "study_gamble") {
          hintText = L(
            `70% 領悟「今夜開局成色 +16・高壓機緣 +6%」；30% 遭殘壓震傷令今夜魔力 -1 ◆（仍得 +${formatMoney(evMoney.small)} 廢紙回收費）。`,
            `70%: Start Quality +16 & Spark +6% tonight; 30%: Backlash -1 ◆ Mana tonight (still earn +${formatMoney(evMoney.small)} salvage).`
          );
        } else {
          hintText = L(
            `零風險獲得「今夜每單初始魔壓 -10」，並順手收下 +${formatMoney(evMoney.small)} 抄錄費。`,
            `Zero risk: Start Pressure -10 on every order tonight plus +${formatMoney(evMoney.small)} copying fee.`
          );
        }
      } else if (evObj.id === "nameless_chest") {
        if (ch.id === "force_open") {
          hintText = L(
            `65% 直接免費開出 1 件未持有工坊器具（全滿則得 +${formatMoney(evMoney.jackpot)}）；35% 震損工具虧 ${formatMoney(evMoney.penalty)}，但仍撿出 1 份『🌲 北境精煉松脂』。`,
            `65%: Free unowned workshop tool (or +${formatMoney(evMoney.jackpot)} if full); 35%: Tool damage -${formatMoney(evMoney.penalty)}, still salvage 1 '🌲 Refined Pine Resin'.`
          );
        } else {
          hintText = L(
            `安全穩妥回收 +${formatMoney(evMoney.med)} 黃銅零件銀錢，並令今夜偏高價成交率 +10%。`,
            `Safely salvage +${formatMoney(evMoney.med)} brass parts and gain +10% High-Price deal rate tonight.`
          );
        }
      } else if (evObj.id === "denken_gift" && ch.id === "display_window") {
        hintText = L(
          `直接獲贈 +${formatMoney(evMoney.med)} 茶資，並令今夜全體客人預算 +15%、偏高價成交率 +10%（無法恢復已熄滅夜燈）。`,
          `Receive +${formatMoney(evMoney.med)} tip plus +15% client budgets and +10% High-Price deal rate tonight (does not relight lanterns).`
        );
      } else if (evObj.id === "klug_scraps" && ch.id === "send_critique") {
        hintText = L(
          `贏得街頭敬意：獲得 +${formatMoney(evMoney.med)} 顧問費與「匠譽 +1」，且今夜偏高價成交率 +15%！`,
          `Earn alley respect: +${formatMoney(evMoney.med)} fee, Renown +1, and +15% High-Price deal rate tonight!`
        );
      } else if (evObj.id === "blackmarket_collector" && ch.id === "buy_bundle") {
        if (collectorItem) {
          labelText = L(
            `🧪 6 折收購【${collectorItem.icon} ${collectorItem.name}】（${formatMoney(collectorCost)}）`,
            `🧪 Buy [${collectorItem.icon} ${collectorItem.name}] at 40% Off (${formatMoney(collectorCost)})`
          );
          hintText = L(
            `原價 ${formatMoney(collectorItem.cost)}！${collectorItem.short}`,
            `Normally ${formatMoney(collectorItem.cost)}! ${collectorItem.short}`
          );
          if (gameState.vault < collectorCost) {
            disabled = true;
            hintText += L("（目前金庫不足）", " (Insufficient Vault)");
          }
        }
      }

      btn.disabled = disabled;
      btn.innerHTML = `
        <div class="dc-top">
          <span class="dc-name">${labelText}</span>
          <span class="dc-badge">${ch.tag || L("抉擇", "Choice")}</span>
        </div>
        <div class="dc-desc">${hintText}</div>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        resolveRandomEvent(evObj, ch.id, peddlerItem, peddlerHalfCost, evMoney, collectorItem, collectorCost);
      });
      evChoices.appendChild(btn);
    });

    SoundEngine.playSfx("bell");
    eventModal.classList.remove("hidden");
  }

  function resolveRandomEvent(evObj, choiceId, peddlerItem, peddlerHalfCost, evMoney, collectorItem, collectorCost) {
    let summary = "";
    let toastMode = "synergy";
    const m = evMoney || { small: 40, med: 80, bundle: 160, penalty: 60, jackpot: 200 };

    const addConsWithFeedback = (cid) => {
      const c = getConsumableById(cid);
      const res = addConsumable(cid, true);
      if (res === true && c) return `${c.icon}${c.name}`;
      if (res && typeof res === "object" && res.overflowCash) {
        return L(`+${formatMoney(res.overflowCash)}(腰帶已滿折現)`, `+${formatMoney(res.overflowCash)} (belt full)`);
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
          summary = L(
            `機緣 6 折收下【${peddlerItem.name}】（-${formatMoney(peddlerHalfCost)}）！`,
            `Bought ${peddlerItem.name} at 40% off (-${formatMoney(peddlerHalfCost)})!`
          );
        } else if (gameState.vault >= m.bundle) {
          gameState.vault -= m.bundle;
          const c1 = addConsWithFeedback(pickRandomConsumableId());
          nightEventBuff = { label: L("行商秘訣：開局成色+12", "Peddler Tip: Start Qual +12"), startPurity: 12 };
          SoundEngine.playSfx("coin");
          summary = L(`換得 ${c1} 與今夜開局成色 +12！`, `Received ${c1} & Start Quality +12 tonight!`);
        }
      } else if (choiceId === "trade_consumables") {
        const basicPool = ["pine_resin_pack", "mint_snuff", "guild_seal_wax"];
        const id1 = basicPool[Math.floor(Math.random() * basicPool.length)];
        const r1 = addConsWithFeedback(id1);
        SoundEngine.playSfx("rune");
        summary = L(`打磨銅扣換得消耗品：${r1}！`, `Polished clasps in exchange for ${r1}!`);
      } else {
        gameState.vault += m.med;
        nightEventBuff = { label: L("北境相場：偏高價+10%", "Market Intel: Deal +10%"), haggleMod: 10 };
        SoundEngine.playSfx("coin");
        summary = L(
          `獲得 +${formatMoney(m.med)} 茶資，且今夜偏高價成交率 +10%！`,
          `Earned +${formatMoney(m.med)} tip & +10% High-Price deal rate tonight!`
        );
      }
    } else if (evObj.id === "association_notes") {
      if (choiceId === "study_gamble") {
        if (Math.random() < 0.7) {
          nightEventBuff = {
            label: L("殘頁領悟：開局成色+16・機緣+6%", "Draft Insight: Start Qual +16 · Spark +6%"),
            startPurity: 16,
            serendipityBonus: 0.06
          };
          SoundEngine.playSfx("rune");
          flashRune();
          summary = L("解析成功！今夜每單開局成色 +16、高壓機緣 +6%！", "Breakthrough! Start Quality +16 & Spark +6% tonight!");
        } else {
          richterMana = Math.max(0, richterMana - 1);
          gameState.vault += m.small;
          SoundEngine.playSfx("error");
          toastMode = "negative";
          summary = L(
            `殘餘魔壓反震（今夜魔力 -1 ◆），但回收廢紙獲得 +${formatMoney(m.small)}。`,
            `Residual jolt (-1 ◆ Mana tonight), salvaged +${formatMoney(m.small)}.`
          );
        }
      } else {
        gameState.vault += m.small;
        nightEventBuff = { label: L("穩壓陣圖：初始魔壓 -10", "Stabilizer Draft: Start Pres -10"), startPressureDelta: -10 };
        SoundEngine.playSfx("rune");
        summary = L(
          `拆解穩壓陣圖：今夜每單初始魔壓 -10，並得 +${formatMoney(m.small)} 抄錄費！`,
          `Salvaged array: Start Pressure -10 tonight & +${formatMoney(m.small)} fee!`
        );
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
            summary = L(
              `土系開鎖大成功！免費開出【${pick.name}】（市價 ${formatMoney(pick.cost)}）！`,
              `Ward cracked! Found ${pick.name} free (worth ${formatMoney(pick.cost)})!`
            );
          } else {
            gameState.vault += m.jackpot;
            SoundEngine.playSfx("coin");
            summary = L(`開出滿箱銀財 +${formatMoney(m.jackpot)}！`, `Found a silver stash: +${formatMoney(m.jackpot)}!`);
          }
        } else {
          gameState.vault -= m.penalty;
          const r1 = addConsWithFeedback("pine_resin_pack");
          SoundEngine.playSfx("error");
          triggerShake();
          toastMode = "negative";
          summary = L(
            `防盜魔壓震損工具（-${formatMoney(m.penalty)}），但從箱角撿出 ${r1}！`,
            `Ward backlash (-${formatMoney(m.penalty)}), but salvaged ${r1}!`
          );
        }
      } else {
        gameState.vault += m.med;
        nightEventBuff = { label: L("黃銅商情：偏高價+10%", "Brass Trade: Deal +10%"), haggleMod: 10 };
        SoundEngine.playSfx("coin");
        summary = L(
          `拆解黃銅零件獲得 +${formatMoney(m.med)}，且今夜偏高價成交率 +10%！`,
          `Salvaged +${formatMoney(m.med)} brass & +10% High-Price deal rate tonight!`
        );
      }
    } else if (evObj.id === "denken_gift") {
      if (choiceId === "drink_tea") {
        nightBonusMaxMana += 1;
        richterMaxMana = getEffectiveMaxMana();
        richterMana = richterMaxMana;
        SoundEngine.playSfx("rune");
        summary = L(
          `喝下老友醒神茶：今夜魔限 +1 ◆ 並補滿魔力（${richterMana}/${richterMaxMana}）！`,
          `Steeped Denken's tea: Max Mana +1 ◆ & Mana refilled (${richterMana}/${richterMaxMana})!`
        );
      } else {
        gameState.vault += m.med;
        nightEventBuff = {
          label: L("故人茶香：預算+15%・議價+10%", "Court Tea: Budget +15% · Deal +10%"),
          budgetPct: 15,
          haggleMod: 10
        };
        summary = L(
          `茶罐招客生輝！獲贈 +${formatMoney(m.med)} 且今夜客人預算 +15%、偏高價成交率 +10%！`,
          `Window display drew regulars! +${formatMoney(m.med)}, Budgets +15% & Deal +10% tonight!`
        );
        SoundEngine.playSfx("bell");
      }
    } else if (evObj.id === "klug_scraps") {
      if (choiceId === "refine_cores") {
        const r1 = addConsWithFeedback("stardust_powder");
        nightEventBuff = {
          label: L("晶核解析：開局成色+10・機緣+10%", "Scrap Insight: Start Qual +10 · Spark +10%"),
          startPurity: 10,
          serendipityBonus: 0.10
        };
        SoundEngine.playSfx("rune");
        flashRune("icefire");
        summary = L(
          `煉出 ${r1}，且今夜開局成色 +10、高壓機緣傳世率 +10%！`,
          `Refined ${r1} + Start Quality +10 & Spark chance +10% tonight!`
        );
      } else {
        gameState.vault += m.med;
        addRenown(1, L("白塔晶核改良批註", "White Tower Critique"));
        nightEventBuff = { label: L("匠師批註：偏高價+15%", "Artisan Critique: Deal +15%"), haggleMod: 15 };
        SoundEngine.playSfx("coin");
        summary = L(
          `獲得 +${formatMoney(m.med)} 顧問費與「匠譽 +1」，且今夜偏高價成交率 +15%！`,
          `Earned +${formatMoney(m.med)} fee, Renown +1 & +15% High-Price deal rate tonight!`
        );
      }
    } else if (evObj.id === "blackmarket_collector") {
      if (choiceId === "buy_bundle") {
        if (collectorItem && gameState.vault >= collectorCost) {
          gameState.vault -= collectorCost;
          const r1 = addConsWithFeedback(collectorItem.id);
          SoundEngine.playSfx("coin");
          summary = L(
            `以 6 折（${formatMoney(collectorCost)}）收購稀罕消耗品：${r1}！`,
            `Bought rare elixir at 40% off (${formatMoney(collectorCost)}): ${r1}!`
          );
        }
      } else {
        nightEventBuff = { label: L("夜巷客源約：每單+15%", "Alley Pact: Orders +15%"), orderBonusPct: 15 };
        SoundEngine.playSfx("coin");
        summary = L(
          "簽下夜巷客源約：今夜每完修 1 件委託額外 +15% 引薦加給！",
          "Signed Alley Pact: +15% referral bonus on every completed order tonight!"
        );
      }
    }

    historyLog.push({
      type: "choice",
      speaker: L(`夜間機緣｜${evObj.title}`, `Alley Event | ${evObj.title}`),
      text: summary
    });
    saveState();
    refreshHud();
    checkGoldMilestone();
    eventModal.classList.add("hidden");
    showToast(`${evObj.icon || "🌙"} ${summary}`, toastMode);
    presentCurrentCustomer();
  }

  function openCommissionModal(slot) {
    if (!commissionModal || !commGrid || !slot || !slot.options || slot.options.length < 2) {
      const fallbackId = slot && slot.options && slot.options[0] ? slot.options[0].id : nightQueue[customerIdx];
      enterCustomerIntro(CUSTOMERS[fallbackId], null);
      return;
    }
    phase = "commission";
    hideEpicBanner();
    updateChatButtonVisibility();
    if (dialogueWrap) dialogueWrap.classList.add("hidden");
    applyPortraits("none", "none", { instant: true });
    refreshHud();

    const total = Math.max(1, nightSlots.length);
    if (commEyebrow) {
      commEyebrow.textContent = L(
        `NIGHT ${String(gameState.night).padStart(2, "0")} // 第 ${customerIdx + 1} / ${total} 單・櫃檯委託抉擇`,
        `NIGHT ${String(gameState.night).padStart(2, "0")} // ORDER ${customerIdx + 1}/${total} · COUNTER BOARD`
      );
    }
    if (commTitle) {
      commTitle.textContent = L(
        "櫃檯擺著兩份委託，今晚想接哪一單？",
        "Two commissions sit on the counter—which will you take?"
      );
    }
    if (commStatusStrip) {
      const maxL = CONFIG.maxLanterns || 2;
      const curL = typeof gameState.lanterns === "number" ? gameState.lanterns : maxL;
      const quota = currentNightCfg ? currentNightCfg.quota : 150;
      commStatusStrip.innerHTML = `
        <span class="comm-stat-pill">🏮 ${L("夜燈", "Lanterns")} ${curL}/${maxL}</span>
        <span class="comm-stat-pill">◆ ${L("魔力", "Mana")} ${richterMana}/${richterMaxMana}</span>
        <span class="comm-stat-pill">💰 ${formatMoneyShort(nightNet)} / ${formatMoneyShort(quota)}</span>
      `;
    }

    commGrid.innerHTML = "";
    slot.options.forEach((opt, optIdx) => {
      const baseCust = CUSTOMERS[opt.id];
      if (!baseCust) return;
      const preview = applyCommissionMod(baseCust, opt.mod);
      const isSpecial = Boolean(opt.mod);
      const firstIntentId = Array.isArray(preview.intents) && preview.intents[0] ? preview.intents[0] : "overload_light";
      const firstIntent = INTENTS[firstIntentId] || INTENTS.overload_light;
      const itemImg = preview.itemArt || ASSETS.item_wood_staff || "";
      const signboardMult = hasInvestment("grand_signboard") ? 1.2 : 1;
      const displaySuggest = Math.round((preview.suggestPrice * signboardMult) / 10) * 10;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "comm-opt-card" + (isSpecial ? " special" : "");
      btn.dataset.commIdx = String(optIdx);
      btn.dataset.commKind = isSpecial ? "special" : "standard";

      const clauseHtml = isSpecial
        ? `<div class="comm-clause-box"><strong>${opt.mod.icon} ${L(`特約【${opt.mod.name}】`, `Special: ${opt.mod.name}`)}</strong>: ${opt.mod.riskText} → <strong>${opt.mod.rewardText}</strong></div>`
        : `<div class="comm-clause-box normal">📋 <strong>${L("常規契約", "Standard Contract")}</strong>: ${L("無額外附加條件，適合穩健收銀與保守控壓。", "No extra hazards — ideal for steady pay and safe pressure control.")}</div>`;

      btn.innerHTML = `
        <div class="comm-card-top">
          <span class="comm-kind-pill">${isSpecial ? `${opt.mod.icon} ${L("特約委託", "Special Order")}` : L("📋 標準委託", "📋 Standard Order")}</span>
          <span class="comm-price-pill">${L("預估", "Est.")} ${formatMoney(displaySuggest)}</span>
        </div>
        <div class="comm-item-row">
          <img class="comm-thumb" src="${itemImg}" alt="${preview.itemName}" loading="lazy" decoding="async" />
          <div class="comm-item-meta">
            <span class="comm-guest">${preview.guestName}</span>
            <strong class="comm-item-name">${preview.itemName}</strong>
          </div>
        </div>
        <div class="comm-stats-grid">
          <div class="comm-stat-box">🔧 ${L("修復", "Rep")} ${preview.repairTarget}</div>
          <div class="comm-stat-box">⏳ ${L(`工期 ${preview.maxTurns} 回`, `${preview.maxTurns} Turns`)}</div>
          <div class="comm-stat-box">🔥 ${L("初壓", "Pres")} ${preview.startPressure}</div>
        </div>
        <div class="comm-intent-line">${L("首回反動：", "Turn 1 Backlash: ")}${firstIntent.icon} ${firstIntent.name} (${firstIntent.short})</div>
        ${clauseHtml}
        <div class="comm-cta-line">${isSpecial ? L("接下特約委託 →", "Accept Special Order →") : L("接下標準委託 →", "Accept Standard Order →")}</div>
      `;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        slot.chosen = opt;
        nightQueue[customerIdx] = opt.id;
        commissionModal.classList.add("hidden");
        SoundEngine.playSfx("tick");
        historyLog.push({
          type: "choice",
          speaker: L("櫃檯接單", "Order Taken"),
          text: isSpecial
            ? L(
                `接下特約委託【${opt.mod.icon} ${opt.mod.name}】：${preview.guestName}「${preview.itemName}」（${opt.mod.riskText} → ${opt.mod.rewardText}）`,
                `Accepted Special [${opt.mod.icon} ${opt.mod.name}]: ${preview.guestName} "${preview.itemName}" (${opt.mod.riskText} → ${opt.mod.rewardText})`
              )
            : L(
                `接下標準委託：${preview.guestName}「${preview.itemName}」`,
                `Accepted Standard Order: ${preview.guestName} "${preview.itemName}"`
              )
        });
        enterCustomerIntro(preview, opt.mod);
      });
      commGrid.appendChild(btn);
    });

    commissionModal.classList.remove("hidden");
  }

  function enterCustomerIntro(customer, mod) {
    if (!customer) {
      checkEndOfNightVignette();
      return;
    }
    activeCustomer = customer;
    activeCommissionMod = mod || null;
    activeOrderLink = resolveOrderLink(customer.id);
    pendingRichterAftermathLine = null;
    chattedThisVisit = false;
    lastOrderSucceeded = false;
    phase = "intro";
    refreshHud();
    SoundEngine.playSfx("bell");
    const bondTag = isGuestEpicComplete(customer.guestKey) ? L(" ‧ ✦舊識", " · ✦Regular") : "";
    const modTag = activeCommissionMod ? ` ‧ ${activeCommissionMod.icon}${activeCommissionMod.name}` : "";
    const introText = (activeOrderLink && activeOrderLink.introLine) || customer.introLine;
    applyPortraits("richter_dim", customer.guestKey);
    if (customer.itemArt) prefetchImage(customer.itemArt);
    showDialogueLine(`${customer.guestName}${bondTag}${modTag}`, introText);
    updateChatButtonVisibility();
  }

  function presentCurrentCustomer() {
    hideEpicBanner();
    const slot = nightSlots[customerIdx];
    if (!slot) {
      checkEndOfNightVignette();
      return;
    }
    if (slot.mode === "choice" && !slot.chosen) {
      openCommissionModal(slot);
      return;
    }
    const picked = slot.chosen || { id: slot.id, mod: null };
    const baseCustomer = CUSTOMERS[picked.id];
    enterCustomerIntro(applyCommissionMod(baseCustomer, picked.mod), picked.mod);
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
      speaker: L(`客史攀談｜${chr.name}〈${act.title}〉`, `Chronicle | ${chr.name} — ${act.title}`),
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
        showToast(
          L(`✦ 客史終幕完成｜【${chronicle.epicTitle}】`, `✦ Chronicle Complete | ${chronicle.epicTitle}`),
          "synergy"
        );
      } else {
        showToast(
          L(`📖 客史手札＋1｜${chronicle.name}〈${act.title}〉`, `📖 Chronicle +1 | ${chronicle.name}: ${act.title}`),
          "synergy"
        );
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
    hideIncidentOverlay();
    SoundEngine.setBgmMood("badEnding", { restart: true });
    Particles.setMode("rain");
    setStageBg(ASSETS.shopClosed);
    syncLanternAtmosphere();

    lastClosureResult = evaluateAndUnlockClosureEnding();
    const cl = lastClosureResult && lastClosureResult.closure ? lastClosureResult.closure : null;
    if (cl && Array.isArray(cl.preludeLines) && cl.preludeLines.length) {
      const lines = cl.preludeLines.map((txt, idx) => ({
        speaker: idx === 0 ? L("奧伊薩斯特・深夜雨巷", "Äußerst · Rainy Midnight Alley") : L("利希塔", "Richter"),
        left: "richter_dim",
        right: "none",
        sfx: idx === 0 ? "extinguish" : null,
        text: txt
      }));
      startVignette(lines);
    } else if (VIGNETTES.shopClosed) {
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
    const passed = currentNightCfg ? nightNet >= currentNightCfg.quota : false;
    if (passed && gameState.night === 4 && !victoryModalShownThisNight && victoryEndingModal) {
      openVictoryEndingModal();
      return;
    }
    openNightEndOverlay();
  }

  function checkEndOfNightVignette() {
    if ((gameState.lanterns || 0) <= 0) {
      triggerShopClosure();
      return;
    }

    // B 退場底線：每夜打烊固定扣除工坊店租與夜燈油費（一級特許享協會 50% 店租補貼）
    const baseUpkeep = currentNightCfg && currentNightCfg.upkeep ? currentNightCfg.upkeep : 0;
    const upkeep = getEffectiveNightUpkeep(currentNightCfg);
    const hasSubsidy = upkeep > 0 && upkeep < baseUpkeep;
    lastNightUpkeepPaid = upkeep;
    if (upkeep > 0) {
      gameState.vault -= upkeep;
      historyLog.push({
        type: "choice",
        speaker: L("打烊固定開銷", "Closing Upkeep"),
        text: L(
          `繳納第 ${gameState.night} 夜店租與夜燈油費 -${formatMoney(upkeep)}${hasSubsidy ? `（原 ${formatMoneyShort(baseUpkeep)} ‧ 🥇一級特權 5 折）` : ""}（結餘 ${formatVaultDisplay(gameState.vault)}）`,
          `Paid Night ${gameState.night} rent & lamp oil -${formatMoney(upkeep)}${hasSubsidy ? ` (was ${formatMoneyShort(baseUpkeep)} · 🥇1st-Class 50% off)` : ""} (Vault ${formatVaultDisplay(gameState.vault)})`
        )
      });
    }

    const passed = nightNet >= currentNightCfg.quota;
    if (!passed) {
      // 未達標懲罰：熄滅 1 盞夜燈 ＋ 扣除滯納罰款（25% 目標額）
      const overdueFine = Math.max(20, Math.round((currentNightCfg.quota * 0.25) / 10) * 10);
      const shortAmt = Math.max(0, currentNightCfg.quota - nightNet);
      const lanternBefore = typeof gameState.lanterns === "number" ? gameState.lanterns : (CONFIG.maxLanterns || 2);
      gameState.vault -= overdueFine;
      gameState.runClosureReason = {
        type: "debt",
        detail: L(
          `第 ${gameState.night} 夜淨利尚差 ${formatMoneyShort(shortAmt)} 未達目標（滯納罰金 ${formatMoneyShort(overdueFine)}）`,
          `Missed Night ${gameState.night} goal by ${formatMoneyShort(shortAmt)} (Late fine -${formatMoneyShort(overdueFine)})`
        ),
        night: gameState.night
      };
      const remaining = changeLanterns(
        -1,
        L(
          `第 ${gameState.night} 夜未達目標（滯納罰金 ${formatMoneyShort(overdueFine)}）`,
          `Missed Night ${gameState.night} goal (Fine -${formatMoneyShort(overdueFine)})`
        )
      );
      saveState();
      refreshHud();
      SoundEngine.playSfx("extinguish");
      triggerFailureVignette("timeout");
      showIncidentOverlay({
        variant: "timeout",
        eyebrow: L("QUOTA MISSED // 今夜未達目標", "QUOTA MISSED // GOAL FALLSHORT"),
        title: L(`🕯️ 第 ${gameState.night} 夜未能達標`, `🕯️ Night ${gameState.night} Goal Missed`),
        sub: L(
          `店租 ${formatMoneyShort(upkeep)} ＋ 滯納 ${formatMoneyShort(overdueFine)}`,
          `Rent ${formatMoneyShort(upkeep)} + Fine ${formatMoneyShort(overdueFine)}`
        ),
        lanternBefore,
        lanternAfter: remaining,
        durationMs: 2100
      });
      if (remaining <= 0) {
        triggerShopClosure();
        return;
      }
    }

    // 破產結算：若扣完店租與罰金後金庫處於赤字負債（vault < 0），商會查封強制額外熄滅 1 盞夜燈！
    if (gameState.vault < 0) {
      const debtAmt = Math.abs(gameState.vault);
      const lanternBefore = typeof gameState.lanterns === "number" ? gameState.lanterns : (CONFIG.maxLanterns || 2);
      gameState.runClosureReason = {
        type: "debt",
        detail: L(
          `第 ${gameState.night} 夜打烊無力償清欠款 ${formatMoneyShort(debtAmt)}（遭商會查封熄燈）`,
          `Night ${gameState.night} closed in ${formatMoneyShort(debtAmt)} debt (Guild Foreclosure)`
        ),
        night: gameState.night
      };
      const remaining = changeLanterns(
        -1,
        L(
          `打烊無力償清欠款 ${formatMoneyShort(debtAmt)}（商會查封）`,
          `Closing insolvency: ${formatMoneyShort(debtAmt)} debt (Guild Foreclosure)`
        )
      );
      saveState();
      refreshHud();
      SoundEngine.playSfx("extinguish");
      triggerFailureVignette("shatter");
      showIncidentOverlay({
        variant: "shatter",
        eyebrow: L("INSOLVENCY // 金庫赤字查封", "INSOLVENCY // GUILD FORECLOSURE"),
        title: L(`🧾 打烊欠款 ${formatMoneyShort(debtAmt)} 遭商會查封`, `🧾 Closed in ${formatMoneyShort(debtAmt)} Debt`),
        sub: L("餘額不足償付店租與賠償", "Insufficient funds for rent & penalties"),
        lanternBefore,
        lanternAfter: remaining,
        durationMs: 2100
      });
      if (remaining <= 0) {
        triggerShopClosure();
        return;
      }
    }

    saveState();
    refreshHud();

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
    if (passed && gameState.night === 4) {
      setStageBg(ASSETS.shopDawn);
      Particles.setMode("fog");
      SoundEngine.setBgmMood("daily");
      if (!gameState.seenMilestones.includes("bossClear") && VIGNETTES.bossClear) {
        gameState.seenMilestones.push("bossClear");
        saveState();
        startVignette(VIGNETTES.bossClear);
        return;
      }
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
      showToast(L(`+${formatMoney(item.bonusCash)}（老友茶資）`, `+${formatMoney(item.bonusCash)} (Old Friend's Tea Tip)`), "");
    }
    applyPortraits(item.left || "richter_dim", item.right || "none");
    showDialogueLine(item.speaker, item.text);
  }

  function renderEndingToolsInto(targetEl) {
    if (!targetEl) return;
    const eqIds = Array.isArray(gameState.equippedUpgrades) ? gameState.equippedUpgrades : [];
    if (eqIds.length === 0) {
      targetEl.innerHTML = `<span>${L("本輪案頭器具：", "Bench Tools This Run:")}</span><span class="ending-tool-chip">🕯️ ${L("雙手與基礎工法牌", "Bare Hands & Starter Deck")}</span>`;
      return;
    }
    const chips = eqIds
      .map((id) => {
        const u = getUpgradeById(id);
        if (!u) return "";
        const imgHtml = u.art ? `<img src="${u.art}" alt="${u.name}" loading="lazy" decoding="async" />` : "";
        return `<span class="ending-tool-chip">${imgHtml}${u.name}</span>`;
      })
      .filter(Boolean)
      .join("");
    targetEl.innerHTML = `<span>${L("陪你走過本輪的案頭器具：", "Tools That Carried This Run:")}</span>${chips}`;
  }

  function openClosureModal() {
    phase = "closure";
    if (SoundEngine.bgmMood !== "badEnding") {
      SoundEngine.setBgmMood("badEnding", { restart: true });
    }
    hideEpicBanner();
    hideIncidentOverlay();
    hideToast();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    if (victoryEndingModal) victoryEndingModal.classList.add("hidden");
    applyPortraits("none", "none", { instant: true });
    setStageBg(ASSETS.shopClosed);

    const res = lastClosureResult || evaluateAndUnlockClosureEnding();
    const cl = res && res.closure ? res.closure : null;
    if (closureCgImg) swapImageSafely(closureCgImg, ASSETS.shopClosed || "assets/cg_shop_closed.jpg");
    if (closureEyebrow) {
      closureEyebrow.textContent = cl
        ? `${cl.badge}${res.isNew ? " ‧ NEW!" : ""}`
        : L("BAD END // 門前夜燈全熄", "BAD END // LIGHTS OUT");
    }
    if (closureRunPill) {
      closureRunPill.textContent = L(
        `止步第 ${gameState.night} 夜 ‧ 第 ${gameState.legacyRuns || 1} 回開業`,
        `Halted on Night ${gameState.night} · Run #${gameState.legacyRuns || 1}`
      );
    }
    if (closureTitle) {
      closureTitle.textContent = cl
        ? `${cl.icon} ${cl.title}`
        : L("🕯️ 巷弄舊店暫別奧伊薩斯特街頭", "🕯️ Corner Shop Closes for the Night");
    }
    const reasonDetail =
      gameState.runClosureReason && gameState.runClosureReason.detail
        ? gameState.runClosureReason.detail
        : L("門前兩盞夜燈全數熄滅，小店無力支撐至明夜", "Both front lanterns went dark before dawn");
    if (closureCauseBar) {
      closureCauseBar.textContent = L(`熄燈原因：${reasonDetail}`, `Cause of Closure: ${reasonDetail}`);
    }
    closureSummary.textContent = cl
      ? cl.epilogue
      : L(
          `第 ${gameState.legacyRuns || 1} 回開業的兩盞夜燈全數熄滅。`,
          `Both lanterns extinguished on Run #${gameState.legacyRuns || 1}.`
        );

    if (closureStatsGrid) {
      const vaultText = formatVaultDisplay(gameState.vault);
      const vaultCls = gameState.vault < 0 ? " debt" : "";
      const maxPur = gameState.runMaxPurity || 0;
      const mwCnt = gameState.runMasterworkCount || 0;
      closureStatsGrid.innerHTML = `
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("本輪完修委託", "Orders Filled")}</span>
          <span class="ending-stat-val">${L(`${gameState.repairedCount || 0} 件`, `${gameState.repairedCount || 0}`)}</span>
        </div>
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("最高成色 / 逸傳", "Peak Qual / Fine+")}</span>
          <span class="ending-stat-val">${L(`${maxPur} / ${mwCnt} 件`, `${maxPur} / ${mwCnt}`)}</span>
        </div>
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("累積匠譽", "Guild Renown")}</span>
          <span class="ending-stat-val">✦ ${gameState.renown || 0}</span>
        </div>
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("收攤金庫", "Closing Vault")}</span>
          <span class="ending-stat-val${vaultCls}">${vaultText}</span>
        </div>
      `;
    }
    renderEndingToolsInto(closureToolsRow);
    const mpCount = (gameState.masterpieces || []).length;
    const endCount = (gameState.unlockedEndings || []).length;
    const clCount = (gameState.unlockedClosures || []).length;
    const chrCount = getTotalChronicleProgress().unlocked;
    if (closureLegacyNote) {
      closureLegacyNote.textContent = L(
        `金庫、器具與擴建將歸零重來；跨輪永久留存：🏆 名作錄 ${mpCount} 件 ‧ 🏅 通關結局 ${endCount}/${WORKSHOP_ENDINGS.length} ‧ 🌧️ 雨夜殘頁 ${clCount}/${CLOSURE_ENDINGS.length} ‧ 📖 熟客情誼 ${chrCount} 幕。`,
        `Vault, tools & expansions reset; kept forever across runs: 🏆 Masterworks ${mpCount} · 🏅 Endings ${endCount}/${WORKSHOP_ENDINGS.length} · 🌧️ Closures ${clCount}/${CLOSURE_ENDINGS.length} · 📖 Chronicles ${chrCount} acts.`
      );
    }

    historyLog.push({
      type: "choice",
      speaker: L("🌧️ 雨夜殘頁收錄", "🌧️ Closure Recorded"),
      text: L(
        `止步第 ${gameState.night} 夜【${cl ? `${cl.icon} ${cl.title}` : "歇業暫別"}】— ${reasonDetail}`,
        `Halted on Night ${gameState.night} [${cl ? `${cl.icon} ${cl.title}` : "Shop Closed"}] — ${reasonDetail}`
      )
    });
    closureModal.classList.remove("hidden");
  }

  function openVictoryEndingModal() {
    if (!victoryEndingModal) {
      openNightEndOverlay();
      return;
    }
    victoryModalShownThisNight = true;
    phase = "victoryEnding";
    hideEpicBanner();
    hideIncidentOverlay();
    hideToast();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    closureModal.classList.add("hidden");
    applyPortraits("none", "none", { instant: true });
    setStageBg(ASSETS.shopDawn);

    lastNight4EndingRes = evaluateAndUnlockRunEnding();
    const endObj = lastNight4EndingRes && lastNight4EndingRes.ending ? lastNight4EndingRes.ending : null;
    if (victoryCgImg) swapImageSafely(victoryCgImg, ASSETS.shopDawn || "assets/cg_shop_dawn.jpg");
    if (victoryEyebrow) {
      victoryEyebrow.textContent = endObj
        ? `${endObj.badge}${lastNight4EndingRes.isNew ? " ‧ NEW!" : ""}`
        : L("ENDING // 契約達陣", "ENDING // CONTRACT KEPT");
    }
    if (victoryRunPill) {
      victoryRunPill.textContent = L(
        `突破第 4 夜特級評鑑 ‧ 第 ${gameState.legacyRuns || 1} 回開業`,
        `Cleared Night 4 Grand Audit · Run #${gameState.legacyRuns || 1}`
      );
    }
    if (victoryTitle) {
      victoryTitle.textContent = endObj
        ? `${endObj.icon} ${endObj.title}`
        : L("⚒️ 奧伊薩斯特的守約修繕師", "⚒️ Honest Repairman of Äußerst");
    }
    if (victoryEpilogue) {
      victoryEpilogue.textContent = endObj ? endObj.epilogue : "";
    }
    if (victoryStatsGrid) {
      const maxPur = gameState.runMaxPurity || 0;
      const mwCnt = gameState.runMasterworkCount || 0;
      const legCnt = gameState.runLegendCount || 0;
      const qualityTxt =
        legCnt > 0
          ? L(`${mwCnt} 逸 / ${legCnt} 傳世`, `${mwCnt} Fine / ${legCnt} MW`)
          : L(`${maxPur} / ${mwCnt} 逸品`, `${maxPur} / ${mwCnt} Fine`);
      victoryStatsGrid.innerHTML = `
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("4 夜總完修", "4-Night Orders")}</span>
          <span class="ending-stat-val">${L(`${gameState.repairedCount || 0} 件`, `${gameState.repairedCount || 0}`)}</span>
        </div>
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("品質紀錄", "Craft Record")}</span>
          <span class="ending-stat-val gold">${qualityTxt}</span>
        </div>
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("累積匠譽", "Guild Renown")}</span>
          <span class="ending-stat-val gold">✦ ${gameState.renown || 0}</span>
        </div>
        <div class="ending-stat-card">
          <span class="ending-stat-label">${L("突破金庫", "Dawn Vault")}</span>
          <span class="ending-stat-val gold">${formatVaultDisplay(gameState.vault)}</span>
        </div>
      `;
    }
    renderEndingToolsInto(victoryToolsRow);
    const mpCount = (gameState.masterpieces || []).length;
    const endCount = (gameState.unlockedEndings || []).length;
    const clCount = (gameState.unlockedClosures || []).length;
    if (victoryLegacyNote) {
      victoryLegacyNote.textContent = L(
        `本輪榮譽已永久刻入工坊史冊：🏅 通關結局 ${endCount}/${WORKSHOP_ENDINGS.length} ‧ 🏆 名作錄 ${mpCount} 件 ‧ 🌧️ 雨夜殘頁 ${clCount}/${CLOSURE_ENDINGS.length}。可續闖第 5 夜無盡營業，或帶著新開業方針展開下一輪！`,
        `Engraved permanently in workshop annals: 🏅 Endings ${endCount}/${WORKSHOP_ENDINGS.length} · 🏆 Masterworks ${mpCount} · 🌧️ Closures ${clCount}/${CLOSURE_ENDINGS.length}. Continue to Endless Night 5+ or start a fresh opening policy!`
      );
    }
    SoundEngine.playSfx("bell");
    victoryEndingModal.classList.remove("hidden");
  }

  function renderMasterpiecesInto(targetEl) {
    if (!targetEl) return;
    const list = Array.isArray(gameState.masterpieces) ? gameState.masterpieces : [];
    const unlockedEnds = Array.isArray(gameState.unlockedEndings) ? gameState.unlockedEndings : [];
    const unlockedClos = Array.isArray(gameState.unlockedClosures) ? gameState.unlockedClosures : [];
    if (neMasterpieceCount) {
      neMasterpieceCount.textContent = L(
        `${list.length} 件名作 ‧ ${unlockedEnds.length}/${WORKSHOP_ENDINGS.length} 結局`,
        `${list.length} Works · ${unlockedEnds.length}/${WORKSHOP_ENDINGS.length} Endings`
      );
    }
    if (tabLogMasterpieces) {
      tabLogMasterpieces.textContent = L(`🏆 名作與結局（${list.length}）`, `🏆 Archive (${list.length})`);
    }
    targetEl.innerHTML = "";

    // 1. Collectible 4-Night Workshop Endings Shelf
    if (WORKSHOP_ENDINGS.length > 0) {
      const shelf = document.createElement("div");
      shelf.className = "endings-shelf";
      shelf.innerHTML = `
        <div class="endings-shelf-head">
          <span>${L("🏅 奧伊薩斯特工坊結局收藏（突破第 4 夜解鎖，跨輪永久留存）", "🏅 Äußerst Workshop Endings (Clear Night 4 to unlock · Kept forever)")}</span>
          <span>${unlockedEnds.length} / ${WORKSHOP_ENDINGS.length}</span>
        </div>
      `;
      const row = document.createElement("div");
      row.className = "endings-chip-row";
      WORKSHOP_ENDINGS.forEach((endObj) => {
        const isUnl = unlockedEnds.includes(endObj.id);
        const chip = document.createElement("div");
        chip.className = "ending-chip" + (isUnl ? " unlocked" : "");
        chip.title = isUnl ? endObj.epilogue : L(`達成條件：${endObj.condition}`, `Condition: ${endObj.condition}`);
        chip.innerHTML = `
          <span class="ending-chip-name">${isUnl ? `${endObj.icon} ${endObj.title}` : L("🔒 ？？？", "🔒 ???")}</span>
          <span class="ending-chip-cond">${endObj.condition}</span>
        `;
        row.appendChild(chip);
      });
      shelf.appendChild(row);
      targetEl.appendChild(shelf);
    }

    // 1b. Collectible Rainy Closure Fragments Shelf (5 Cause-Specific Bad Endings)
    if (CLOSURE_ENDINGS.length > 0) {
      const cShelf = document.createElement("div");
      cShelf.className = "closures-shelf";
      cShelf.innerHTML = `
        <div class="closures-shelf-head">
          <span>${L("🌧️ 雨夜殘頁・歇業終局紀錄（兩盞夜燈全熄時依原因收錄）", "🌧️ Rainy Closure Fragments (Recorded by cause when all lanterns go out)")}</span>
          <span>${unlockedClos.length} / ${CLOSURE_ENDINGS.length}</span>
        </div>
      `;
      const cRow = document.createElement("div");
      cRow.className = "closures-chip-row";
      CLOSURE_ENDINGS.forEach((clObj) => {
        const isUnl = unlockedClos.includes(clObj.id);
        const chip = document.createElement("div");
        chip.className = "closure-end-chip" + (isUnl ? " unlocked" : "");
        chip.title = isUnl ? `${clObj.epilogue}\n(${clObj.condition})` : L(`觸發條件：${clObj.condition}`, `Trigger: ${clObj.condition}`);
        chip.innerHTML = `
          <span class="end-chip-title">${isUnl ? `${clObj.icon} ${clObj.title}` : L("🔒 未觸發", "🔒 Locked")}</span>
          <span>${clObj.badge.replace("BAD END // ", "")}</span>
        `;
        cRow.appendChild(chip);
      });
      cShelf.appendChild(cRow);
      targetEl.appendChild(cShelf);
    }

    // 2. Permanent Masterpieces List
    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "mp-empty";
      empty.textContent = L(
        "尚未留下名作紀錄——當你在案頭以鍛鍊或高壓機緣雕琢出「✦ 逸品」或「✧ 傳世」時，將永久銘刻於此。",
        "No archived works yet—deliver ✦ Fine or ✧ Masterwork pieces to engrave them permanently here."
      );
      targetEl.appendChild(empty);
      return;
    }
    list.forEach((mp) => {
      const card = document.createElement("div");
      const isLeg = mp.tierId === "legendary";
      card.className = "mp-entry" + (isLeg ? " legendary" : "");
      const tierTag = isLeg ? L("✧ 傳世", "✧ Masterwork") : L("✦ 逸品", "✦ Fine");
      const custObj = mp.customerId && CUSTOMERS[mp.customerId] ? CUSTOMERS[mp.customerId] : null;
      const dispItem = custObj ? custObj.itemName : mp.itemName;
      const dispGuest = custObj ? custObj.guestName : mp.guestName;
      const dispOrigin =
        mp.originKey === "serendipity"
          ? L("高壓機緣", "Hi-Pres Spark")
          : mp.originKey === "forged"
            ? L("極致鍛鍊", "Pure Craft")
            : mp.originKey === "fine"
              ? L("鍛鍊精工", "Fine Craft")
              : mp.origin || L("鍛鍊精工", "Fine Craft");
      const resolvedTools = Array.isArray(mp.toolIds) && mp.toolIds.length
        ? mp.toolIds.map((tid) => (getUpgradeById(tid) ? getUpgradeById(tid).name : "")).filter(Boolean)
        : Array.isArray(mp.tools) ? mp.tools : [];
      const toolsStr = resolvedTools.length
        ? L(` ｜ 案頭：${resolvedTools.join("・")}`, ` | Bench: ${resolvedTools.join(" · ")}`)
        : "";
      card.innerHTML = `
        <div class="mp-entry-head">
          <span>${tierTag} ${dispItem}</span>
          <span class="mp-origin-badge">${dispOrigin}</span>
        </div>
        <div class="mp-entry-meta">${L(
          `第 ${mp.night} 夜 ‧ 委託人 ${dispGuest} ‧ 成色 ${mp.purity}/${getMaxPurity()}${toolsStr}`,
          `Night ${mp.night} · ${dispGuest} · Quality ${mp.purity}/${getMaxPurity()}${toolsStr}`
        )}</div>
      `;
      targetEl.appendChild(card);
    });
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
        btnQuickGoShop.textContent = L("← 返回盤點擴建", "← Back to Prep");
        btnQuickGoShop.dataset.targetTab = "prep";
      } else {
        btnQuickGoShop.textContent = L("🧰 挑選器具秘藥 →", "🧰 Tools & Elixirs →");
        btnQuickGoShop.dataset.targetTab = "shop";
      }
      btnQuickGoShop.classList.remove("hidden");
    }
    if (activeTab === "chronicles") {
      if (neMasterpiecesMount) renderMasterpiecesInto(neMasterpiecesMount);
      if (neChroniclesMount) renderChroniclesInto(neChroniclesMount);
    }
    const stageEl = document.querySelector(".ne-tab-stage");
    if (stageEl) stageEl.scrollTop = 0;
  }

  function renderNightEndTabPills() {
    const invCount = Array.isArray(gameState.investments) ? gameState.investments.length : 0;
    if (neTabPrepStatus) {
      neTabPrepStatus.textContent = L(`${invCount} / ${INVESTMENTS.length} 擴建`, `${invCount}/${INVESTMENTS.length}`);
      neTabPrepStatus.className = "ne-tab-pill ok";
    }
    if (neTabShopStatus) {
      const hasSale = Boolean(nightDiscountId && !hasOwned(nightDiscountId));
      const maxSlots = getMaxEquippedSlots();
      const slotTxt = L(`${gameState.equippedUpgrades.length}/${maxSlots} 槽`, `${gameState.equippedUpgrades.length}/${maxSlots}`);
      neTabShopStatus.textContent = hasSale ? L(`${slotTxt} ‧ 🏷️特惠`, `${slotTxt} · 🏷️Sale`) : slotTxt;
      neTabShopStatus.className = "ne-tab-pill" + (hasSale ? " sale" : "");
    }
    if (neTabChronStatus) {
      const mpCount = (gameState.masterpieces || []).length;
      const cp = getTotalChronicleProgress();
      neTabChronStatus.textContent =
        mpCount > 0
          ? L(`${mpCount} 名作 ‧ ${cp.unlocked} 幕`, `${mpCount} Works · ${cp.unlocked}`)
          : L(`${cp.unlocked} / ${cp.total} 幕`, `${cp.unlocked}/${cp.total}`);
      neTabChronStatus.className = "ne-tab-pill";
    }
  }

  function purchaseInvestment(invId) {
    const inv = getInvestmentById(invId);
    if (!inv || hasInvestment(invId)) return;
    if (inv.requires && !hasInvestment(inv.requires)) return;
    if ((gameState.renown || 0) < (inv.minRenown || 0)) return;
    if (gameState.vault < inv.cost) return;

    gameState.vault -= inv.cost;
    if (!Array.isArray(gameState.investments)) gameState.investments = [];
    gameState.investments.push(invId);
    richterMaxMana = getEffectiveMaxMana();
    saveState();
    SoundEngine.playSfx("coin");
    flashRune();
    showToast(
      L(`🛠️ 工坊擴建完成！【${inv.name}】— ${inv.short}`, `🛠️ Expanded: ${inv.name} — ${inv.short}`),
      "synergy"
    );
    historyLog.push({
      type: "choice",
      speaker: L("工坊硬體投資", "Workshop Expansion"),
      text: L(
        `花費 ${formatMoney(inv.cost)} 擴建【${inv.name}】（${inv.short}）`,
        `Spent ${formatMoney(inv.cost)} on ${inv.name} (${inv.short})`
      )
    });
    renderLoadoutAndUpgrades();
  }

  function describeStaticCardNumbers(card) {
    if (!card) return "";
    const parts = [];
    if (card.repair) parts.push(`${L("修", "Rep")} ${card.repair > 0 ? `+${card.repair}` : card.repair}`);
    if (card.pressure) parts.push(`${L("壓", "Pres")} ${card.pressure > 0 ? `+${card.pressure}` : card.pressure}`);
    if (card.purity) parts.push(`${L("成色", "Qual")} ${card.purity > 0 ? `+${card.purity}` : card.purity}`);
    if (card.draw) parts.push(L(`抽 ${card.draw} 牌`, `Draw ${card.draw}`));
    return parts.join(" ‧ ");
  }

  function closeDeckRefineModal() {
    if (deckRefineModal) deckRefineModal.classList.add("hidden");
  }

  function closeDeckViewModal() {
    if (deckViewModal) deckViewModal.classList.add("hidden");
  }

  function describeCardStaticFull(card) {
    if (!card) return "";
    const parts = [];
    if (card.ventPressureToRepairPct) {
      parts.push(
        L(
          `清空魔壓 → 轉修復 (${Math.round(card.ventPressureToRepairPct * 100)}%)`,
          `Vent All → Rep (${Math.round(card.ventPressureToRepairPct * 100)}%)`
        )
      );
    } else if (card.repair) {
      parts.push(`${L("修", "Rep")} ${card.repair > 0 ? `+${card.repair}` : card.repair}`);
    }
    if (card.purityToRepairPct) {
      parts.push(
        L(
          `成色轉修 (${Math.round(card.purityToRepairPct * 100)}%)`,
          `Qual→Rep (${Math.round(card.purityToRepairPct * 100)}%)`
        )
      );
    }
    if (card.pressure) parts.push(`${L("壓", "Pres")} ${card.pressure > 0 ? `+${card.pressure}` : card.pressure}`);
    if (card.purity) parts.push(`${L("成色", "Qual")} ${card.purity > 0 ? `+${card.purity}` : card.purity}`);
    if (card.purityPerPlayed) parts.push(L(`連牌成色 +${card.purityPerPlayed}/張`, `Chain +${card.purityPerPlayed}Q/card`));
    if (card.forgeBonusPurity) parts.push(L(`高壓區再 +${card.forgeBonusPurity}`, `Hi-Pres +${card.forgeBonusPurity}Q`));
    if (card.draw) parts.push(L(`抽 ${card.draw} 牌`, `Draw ${card.draw}`));
    if (card.energyGain) parts.push(`+${card.energyGain}⚡`);
    if (card.nextRepairMult) parts.push(L(`下修 ×${card.nextRepairMult}`, `Next Rep ×${card.nextRepairMult}`));
    if (card.lockPressureTurn) parts.push(L("本回鎖壓", "Lock Pres"));
    if (card.nullifyIntent) parts.push(L("抵消反動", "No Backlash"));
    if (card.doubleNextCard) parts.push(L("下牌連發×2", "Next Card ×2"));
    if (card.budgetBoostPct) parts.push(L(`預算 +${card.budgetBoostPct}%`, `Budget +${card.budgetBoostPct}%`));
    return parts.join(" ‧ ");
  }

  function sortCardIdsForDisplay(ids) {
    const typeRank = { repair: 0, tune: 1, forge: 2 };
    return [...ids].sort((a, b) => {
      const ca = getCardById(a);
      const cb = getCardById(b);
      const ta = ca ? (typeRank[ca.type] ?? 9) : 9;
      const tb = cb ? (typeRank[cb.type] ?? 9) : 9;
      if (ta !== tb) return ta - tb;
      const ea = ca && ca.fromEquip ? 1 : 0;
      const eb = cb && cb.fromEquip ? 1 : 0;
      if (ea !== eb) return eb - ea; // 器具專屬牌置前方便辨識
      const fa = ca && ca.forged ? 1 : 0;
      const fb = cb && cb.forged ? 1 : 0;
      if (fa !== fb) return fb - fa;
      return String(a).localeCompare(String(b));
    });
  }

  let activeDeckViewTab = "draw";

  function renderDeckViewTab(tabId) {
    if (!deckViewModal || !dvCardGrid) return;
    const isWb = deckViewMode === "workbench";
    const activeTab = isWb ? tabId || "draw" : "full";
    activeDeckViewTab = activeTab;

    const fullWbIds = isWb
      ? [...drawPile, ...handCards.map((h) => h.cardId), ...discardPile]
      : getActiveDeckIds();

    if (dvTabBar) dvTabBar.classList.toggle("hidden", !isWb);
    if (isWb) {
      if (dvTabDraw) {
        dvTabDraw.textContent = L(`📚 抽牌堆 (${drawPile.length})`, `📚 Draw (${drawPile.length})`);
        dvTabDraw.classList.toggle("active", activeTab === "draw");
      }
      if (dvTabDiscard) {
        dvTabDiscard.textContent = L(`🗂️ 棄牌堆 (${discardPile.length})`, `🗂️ Discard (${discardPile.length})`);
        dvTabDiscard.classList.toggle("active", activeTab === "discard");
      }
      if (dvTabFull) {
        dvTabFull.textContent = L(`🃏 本單牌庫 (${fullWbIds.length})`, `🃏 Full Deck (${fullWbIds.length})`);
        dvTabFull.classList.toggle("active", activeTab === "full");
      }
    }

    let rawIds = [];
    if (!isWb) {
      if (dvEyebrow) dvEyebrow.textContent = L("ACTIVE DECK // 本夜出戰牌庫", "ACTIVE DECK // FULL LOADOUT");
      if (dvTitle) dvTitle.textContent = L(`🃏 出戰牌庫（共 ${fullWbIds.length} 張）`, `🃏 Active Deck (${fullWbIds.length} Cards)`);
      if (dvSubNote) {
        dvSubNote.textContent = L(
          "包含目前的基礎工法牌（含已鍛打精煉 + 版）與案頭已上陣器具注入的專屬牌。",
          "Includes your current base deck (with Forged + upgrades) plus signature cards from equipped tools."
        );
      }
      rawIds = sortCardIdsForDisplay(fullWbIds);
    } else if (activeTab === "draw") {
      if (dvEyebrow) dvEyebrow.textContent = L("DRAW PILE // 抽牌堆檢視", "DRAW PILE // REMAINING CARDS");
      if (dvTitle) dvTitle.textContent = L(`📚 抽牌堆（剩餘 ${drawPile.length} 張）`, `📚 Draw Pile (${drawPile.length} Left)`);
      if (dvSubNote) {
        dvSubNote.textContent = L(
          "依牌類排序顯示（不顯示實際抽牌順序）；抽牌堆用盡時將自動把棄牌堆重洗回抽牌堆。",
          "Sorted by card type (actual draw order stays hidden). Discard pile reshuffles here automatically when empty."
        );
      }
      rawIds = sortCardIdsForDisplay(drawPile);
    } else if (activeTab === "discard") {
      if (dvEyebrow) dvEyebrow.textContent = L("DISCARD PILE // 棄牌堆檢視", "DISCARD PILE // USED CARDS");
      if (dvTitle) dvTitle.textContent = L(`🗂️ 棄牌堆（共 ${discardPile.length} 張）`, `🗂️ Discard Pile (${discardPile.length} Cards)`);
      if (dvSubNote) {
        dvSubNote.textContent = L(
          "已打出或回合結束棄置的牌；待抽牌堆用盡後會整堆重洗回抽牌堆。",
          "Played and end-of-turn discarded cards; reshuffled into Draw Pile once it runs empty."
        );
      }
      rawIds = sortCardIdsForDisplay(discardPile);
    } else {
      if (dvEyebrow) dvEyebrow.textContent = L("ORDER DECK // 本單完整牌庫", "ORDER DECK // FULL LIST");
      if (dvTitle) dvTitle.textContent = L(`🃏 本單完整牌庫（共 ${fullWbIds.length} 張）`, `🃏 Order Deck (${fullWbIds.length} Cards)`);
      if (dvSubNote) {
        dvSubNote.textContent = L(
          `抽牌堆 ${drawPile.length} 張 ＋ 手牌 ${handCards.length} 張 ＋ 棄牌堆 ${discardPile.length} 張。`,
          `Draw ${drawPile.length} + Hand ${handCards.length} + Discard ${discardPile.length}.`
        );
      }
      rawIds = sortCardIdsForDisplay(fullWbIds);
    }

    // 3-color breakdown badge
    let cRep = 0;
    let cTune = 0;
    let cForge = 0;
    rawIds.forEach((id) => {
      const c = getCardById(id);
      if (!c) return;
      if (c.type === "tune") cTune += 1;
      else if (c.type === "forge") cForge += 1;
      else cRep += 1;
    });
    if (dvColorStats) {
      dvColorStats.textContent = L(
        `🔧 修補 ${cRep} ‧ ✨ 調壓 ${cTune} ‧ 🔥 淬鍊 ${cForge}`,
        `🔧 Mend ${cRep} · ✨ Vent ${cTune} · 🔥 Temper ${cForge}`
      );
    }

    dvCardGrid.innerHTML = "";
    if (rawIds.length === 0) {
      dvCardGrid.innerHTML = `<div class="dv-empty">${
        activeTab === "draw"
          ? L(
              "抽牌堆目前已空，下次抽牌時將自動重洗棄牌堆！",
              "Draw pile is empty — Discard pile will reshuffle automatically on your next draw!"
            )
          : L("目前沒有卡牌。", "No cards in this pile.")
      }</div>`;
      return;
    }

    // Group identical cards with ×N count badge
    const grouped = [];
    const seen = new Map();
    rawIds.forEach((id) => {
      if (seen.has(id)) {
        seen.get(id).count += 1;
      } else {
        const entry = { id, count: 1 };
        seen.set(id, entry);
        grouped.push(entry);
      }
    });

    grouped.forEach(({ id, count }) => {
      const card = getCardById(id);
      if (!card) return;
      const catMeta = CARD_TYPE_META[card.type] || CARD_TYPE_META.repair;
      const srcUpg = card.fromEquip ? getUpgradeById(card.fromEquip) : null;
      const srcLabel = srcUpg
        ? L(`✦ 器具：${srcUpg.name}`, `✦ Tool: ${srcUpg.name}`)
        : card.forged
          ? L("⚒️ 基礎牌（精煉+）", "⚒️ Base (Forged+)")
          : L("基礎工法牌", "Base Technique");
      const srcCls = srcUpg ? "" : card.forged ? " forged" : " base";

      const item = document.createElement("div");
      item.className =
        `dv-card-item type-${card.type || "repair"}` +
        (card.fromEquip ? " is-equip" : card.forged ? " is-forged" : "");
      item.innerHTML = `
        <div class="dv-card-top">
          <span class="dv-card-name">${card.icon} ${card.name}<span class="refine-count-badge">×${count}</span></span>
          <span class="dv-card-right">
            <span class="dv-card-tag">${catMeta.icon} ${catMeta.label}</span>
            <span class="dv-card-energy">${card.energy}⚡</span>
          </span>
        </div>
        <div class="dv-card-eff">${describeCardStaticFull(card)}</div>
        <div class="dv-card-foot">
          <span class="dv-card-src${srcCls}">${srcLabel}</span>
        </div>
      `;
      dvCardGrid.appendChild(item);
    });
  }

  function openDeckViewModal(mode, initialTab) {
    if (!deckViewModal) return;
    deckViewMode = mode || "workbench";
    renderDeckViewTab(initialTab || (deckViewMode === "workbench" ? "draw" : "full"));
    deckViewModal.classList.remove("hidden");
  }

  function refineBaseCard(deckIdx, action) {
    if (nightDeckRefinesUsed >= getMaxDeckRefinesPerNight()) return;
    const base = getBaseDeck();
    if (deckIdx < 0 || deckIdx >= base.length) return;
    const card = getCardById(base[deckIdx]);
    if (!card) return;

    if (action === "forge") {
      const nextId = card.upgradeTo;
      const nextCard = nextId ? getCardById(nextId) : null;
      const cost = DECK_REFINE.forgeCost || 120;
      if (!nextCard || gameState.vault < cost) return;
      gameState.vault -= cost;
      base[deckIdx] = nextId;
      gameState.baseDeck = base;
      gameState.runRefineCount = (gameState.runRefineCount || 0) + 1;
      nightDeckRefinesUsed += 1;
      saveState();
      SoundEngine.playSfx("rune");
      flashRune();
      showToast(
        L(`⚒️ 鍛打精煉完成！【${card.name}】→【${nextCard.name}】`, `⚒️ Forged! ${card.name} → ${nextCard.name}`),
        "synergy"
      );
      historyLog.push({
        type: "choice",
        speaker: L("工坊牌庫鍛打", "Deck Forge"),
        text: L(
          `花費 ${formatMoney(cost)} 將【${card.name}】鍛打精煉為【${nextCard.name}】（${describeStaticCardNumbers(nextCard)}）`,
          `Spent ${formatMoney(cost)} to forge ${card.name} → ${nextCard.name} (${describeStaticCardNumbers(nextCard)})`
        )
      });
    } else if (action === "trim") {
      const cost = DECK_REFINE.trimCost || 100;
      const minSize = DECK_REFINE.minBaseDeckSize || 5;
      if (base.length <= minSize || gameState.vault < cost) return;
      gameState.vault -= cost;
      base.splice(deckIdx, 1);
      gameState.baseDeck = base;
      gameState.runRefineCount = (gameState.runRefineCount || 0) + 1;
      nightDeckRefinesUsed += 1;
      saveState();
      SoundEngine.playSfx("tap");
      showToast(
        L(`🗑️ 已汰除【${card.name}】！基礎牌庫縮減至 ${base.length} 張`, `🗑️ Trimmed ${card.name}! Base deck down to ${base.length} cards`),
        "synergy"
      );
      historyLog.push({
        type: "choice",
        speaker: L("工坊牌庫汰除", "Deck Trim"),
        text: L(
          `花費 ${formatMoney(cost)} 將【${card.name}】移出本輪牌庫（基礎牌剩 ${base.length} 張）`,
          `Spent ${formatMoney(cost)} to trim ${card.name} (${base.length} base cards left)`
        )
      });
    }
    closeDeckRefineModal();
    renderLoadoutAndUpgrades();
  }

  function openDeckRefineModal() {
    if (!deckRefineModal || !deckRefineGrid) return;
    const maxRef = getMaxDeckRefinesPerNight();
    if (nightDeckRefinesUsed >= maxRef) return;
    const base = getBaseDeck();
    const forgeCost = DECK_REFINE.forgeCost || 120;
    const trimCost = DECK_REFINE.trimCost || 100;
    const minSize = DECK_REFINE.minBaseDeckSize || 5;
    const remRef = Math.max(0, maxRef - nightDeckRefinesUsed);

    if (refineVaultPill) {
      refineVaultPill.textContent = L(
        `金庫：${formatVaultDisplay(gameState.vault)} ｜ 基礎牌 ${base.length} 張 ｜ 今夜剩 ${remRef}/${maxRef} 次`,
        `Vault: ${formatVaultDisplay(gameState.vault)} | Base ${base.length} | ${remRef}/${maxRef} left`
      );
    }
    if (refineHint) {
      refineHint.textContent = L(
        `⚒️ 鍛打精煉（${formatMoney(forgeCost)}）：升級基礎牌為強化 + 版；🗑️ 汰除移出（${formatMoney(trimCost)}）：永久移出本輪牌庫（最少留 ${minSize} 張），讓器具牌更常抽到！`,
        `⚒️ Forge (${formatMoney(forgeCost)}): Upgrade 1 base card to + version; 🗑️ Trim (${formatMoney(trimCost)}): Remove 1 card permanently (min ${minSize} base cards) so tool cards draw faster!`
      );
    }

    deckRefineGrid.innerHTML = "";
    const grouped = [];
    const seenMap = new Map();
    base.forEach((cardId, idx) => {
      if (seenMap.has(cardId)) {
        seenMap.get(cardId).count += 1;
      } else {
        const entry = { cardId, firstIdx: idx, count: 1 };
        seenMap.set(cardId, entry);
        grouped.push(entry);
      }
    });

    grouped.forEach(({ cardId, firstIdx, count }) => {
      const card = getCardById(cardId);
      if (!card) return;
      const nextCard = card.upgradeTo ? getCardById(card.upgradeTo) : null;
      const canForge = Boolean(nextCard) && gameState.vault >= forgeCost;
      const canTrim = base.length > minSize && gameState.vault >= trimCost;
      const row = document.createElement("div");
      row.className = `refine-row-card type-${card.type || "repair"}` + (card.forged ? " is-forged" : "");
      row.dataset.refineIdx = String(firstIdx);

      const nextLine = nextCard
        ? `<div class="refine-card-next">→ ${L("精煉後：", "Forged: ")}${describeStaticCardNumbers(nextCard)}</div>`
        : `<div class="refine-card-next">${L("✓ 已達鍛打精煉上限", "✓ Already Forged+")}</div>`;

      row.innerHTML = `
        <div class="refine-card-top">
          <span class="refine-card-name">${card.icon} ${card.name}<span class="refine-count-badge">×${count}</span></span>
          <span class="refine-card-cost">${card.energy}⚡</span>
        </div>
        <div class="refine-card-eff">${L("目前：", "Now: ")}${describeStaticCardNumbers(card)}</div>
        ${nextLine}
        <div class="refine-card-btns">
          <button type="button" class="refine-act-btn forge" data-act="forge" ${canForge ? "" : "disabled"}>${
            nextCard
              ? L(`⚒️ 鍛打 1 張（${formatMoneyShort(forgeCost)}）`, `⚒️ Forge (${formatMoneyShort(forgeCost)})`)
              : L("✓ 已精煉", "✓ Max")
          }</button>
          <button type="button" class="refine-act-btn trim" data-act="trim" ${canTrim ? "" : "disabled"}>${
            base.length <= minSize
              ? L(`下限 ${minSize} 張`, `Min ${minSize}`)
              : L(`🗑️ 汰除 1 張（${formatMoneyShort(trimCost)}）`, `🗑️ Trim (${formatMoneyShort(trimCost)})`)
          }</button>
        </div>
      `;
      const fBtn = row.querySelector('[data-act="forge"]');
      const tBtn = row.querySelector('[data-act="trim"]');
      if (fBtn) {
        fBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          refineBaseCard(firstIdx, "forge");
        });
      }
      if (tBtn) {
        tBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          refineBaseCard(firstIdx, "trim");
        });
      }
      deckRefineGrid.appendChild(row);
    });

    deckRefineModal.classList.remove("hidden");
  }

  function renderNightEndOverviewTab() {
    const nextCfg = getNightConfig(nextNightToPlay);
    const nextAmb = getAmbianceById(nextCfg.ambiance || "rain");
    if (nnAmbianceBadge) nnAmbianceBadge.textContent = `${nextAmb.icon} ${nextAmb.name}`;
    if (nnTitle) nnTitle.textContent = nextCfg.title;
    if (nnQuotaTag) {
      const effUpkeep = getEffectiveNightUpkeep(nextCfg);
      const isHalfRent = nextCfg.upkeep && effUpkeep < nextCfg.upkeep;
      const uTxt = effUpkeep
        ? L(
            ` ｜ 店租：${formatMoneyShort(effUpkeep)}${isHalfRent ? "（🥇5折）" : ""}`,
            ` | Rent: ${formatMoneyShort(effUpkeep)}${isHalfRent ? " (🥇50%)" : ""}`
          )
        : "";
      nnQuotaTag.textContent = `${L("目標：", "Goal: ")}${formatMoney(nextCfg.quota)}${uTxt}`;
    }
    if (nnSubtitle) nnSubtitle.textContent = nextCfg.subtitle;

    const baseList = getBaseDeck();
    const forgedCount = baseList.filter((id) => CARDS[id] && CARDS[id].forged).length;
    const eqCards = gameState.equippedUpgrades
      .map((id) => {
        const upg = getUpgradeById(id);
        const c = upg && upg.grantCard ? getCardById(upg.grantCard) : null;
        return c ? `${c.icon}${c.name}` : "";
      })
      .filter(Boolean);
    const totalDeck = baseList.length + eqCards.length;
    const forgeTag = forgedCount > 0 ? L(`（含 ${forgedCount} 張精煉+）`, ` (${forgedCount}+)`) : "";
    if (nnDeckSummary) {
      nnDeckSummary.textContent =
        eqCards.length > 0
          ? L(
              `🃏 出戰牌庫（${totalDeck} 張）：基礎 ${baseList.length} 張${forgeTag} ＋ 器具牌（${eqCards.join("、")}） ▸ 檢視`,
              `🃏 Active Deck (${totalDeck}): Base ${baseList.length}${forgeTag} + Tool (${eqCards.join(", ")}) ▸ View`
            )
          : L(
              `🃏 出戰牌庫（${totalDeck} 張）：基礎 ${baseList.length} 張${forgeTag} ▸ 點擊檢視`,
              `🃏 Active Deck (${totalDeck}): Base ${baseList.length}${forgeTag} ▸ Inspect`
            );
    }

    if (btnOpenDeckRefine) {
      const maxRef = getMaxDeckRefinesPerNight();
      const remRef = Math.max(0, maxRef - nightDeckRefinesUsed);
      const exhausted = remRef <= 0;
      btnOpenDeckRefine.disabled = exhausted;
      btnOpenDeckRefine.classList.toggle("used", exhausted);
      btnOpenDeckRefine.textContent = exhausted
        ? L("✓ 今夜已完成牌庫整理", "✓ Deck Refined Tonight")
        : maxRef > 1
          ? L(`🔨 整理基礎牌庫（剩 ${remRef}/${maxRef} 次 ‧ 🥇）`, `🔨 Refine Deck (${remRef}/${maxRef} · 🥇)`)
          : L("🔨 整理基礎牌庫（1 次）", "🔨 Refine Deck (1)");
    }

    if (nnGoldGoalBadge) {
      const silverFloat = Math.max(0, Math.floor((gameState.vault || 0) / SILVER_UNIT));
      const reached = gameState.goldMilestoneReached || gameState.vault >= GOLD_UNIT;
      nnGoldGoalBadge.classList.toggle("reached", reached);
      nnGoldGoalBadge.textContent = reached
        ? L("👑 已達成第一枚金幣（100 銀）！", "👑 First Gold Earned (100s)!")
        : L(`👑 距第一枚金幣：${silverFloat} / 100 銀`, `👑 First Gold: ${silverFloat}/100s`);
    }

    if (neUpkeepNote) {
      const hasHalf = getAssociationRank().tier >= 3;
      neUpkeepNote.textContent =
        lastNightUpkeepPaid > 0
          ? L(
              `今夜已繳店租＆燈油：-${formatMoneyShort(lastNightUpkeepPaid)}${hasHalf ? "（🥇一級5折）" : ""}`,
              `Paid Rent & Oil: -${formatMoneyShort(lastNightUpkeepPaid)}${hasHalf ? " (🥇50% Off)" : ""}`
            )
          : L("打烊須預留明夜店租週轉金", "Keep silver reserved for tomorrow's rent");
    }

    // 4-Track Paid Workshop Investments (C) — Crystal I seamlessly evolves to Crystal II!
    if (neInvestmentsGrid) {
      neInvestmentsGrid.innerHTML = "";
      const visibleTracks = [
        "desk_rack",
        hasInvestment("mana_crystal_1") ? "mana_crystal_2" : "mana_crystal_1",
        "extra_slot",
        "grand_signboard"
      ];
      const curRenown = gameState.renown || 0;
      visibleTracks.forEach((invId) => {
        const inv = getInvestmentById(invId);
        if (!inv) return;
        const owned = hasInvestment(inv.id);
        const renownNeed = inv.minRenown || 0;
        const renownMet = curRenown >= renownNeed;
        const canAfford = gameState.vault >= inv.cost;
        const card = document.createElement("div");
        card.dataset.investId = inv.id;
        card.className = "invest-card" + (owned ? " owned" : !renownMet ? " locked" : "");

        const rankReqLabel = getRankShortNameByMinRenown(renownNeed);
        const reqHtml =
          renownNeed > 0
            ? `<span class="invest-req-pill ${renownMet ? "met" : ""}">${L(`需${rankReqLabel}`, `Needs ${rankReqLabel}`)}</span>`
            : `<span class="invest-req-pill met">${L("自由擴建", "Open")}</span>`;

        const footHtml = owned
          ? `<span class="invest-done-tag">${L("✓ 已擴建啟用", "✓ Active")}</span>`
          : `<button type="button" class="invest-buy-btn" data-buy-invest="${inv.id}" ${!renownMet || !canAfford ? "disabled" : ""}>${
              !renownMet
                ? L(`🔒 需${rankReqLabel}`, `🔒 Needs ${rankReqLabel}`)
                : L(`投資擴建（${formatMoney(inv.cost)}）`, `Expand (${formatMoney(inv.cost)})`)
            }</button>`;

        card.innerHTML = `
          <div class="invest-head">
            <span class="invest-title">${inv.icon} ${inv.name}</span>
            ${reqHtml}
          </div>
          <div class="invest-desc">${inv.short}</div>
          <div class="invest-foot">${footHtml}</div>
        `;
        const buyBtn = card.querySelector("[data-buy-invest]");
        if (buyBtn) {
          buyBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            purchaseInvestment(inv.id);
          });
        }
        neInvestmentsGrid.appendChild(card);
      });
    }
  }

  function refreshNightEndHeader() {
    if (!currentNightCfg) return;
    const passed = nightNet >= currentNightCfg.quota;
    const nextCfg = getNightConfig(nextNightToPlay);
    nightEndBadge.textContent = passed
      ? L(
          `NIGHT ${String(gameState.night).padStart(2, "0")} CLEARED // 達標晉級`,
          `NIGHT ${String(gameState.night).padStart(2, "0")} CLEARED // GOAL MET`
        )
      : L(
          `NIGHT ${String(gameState.night).padStart(2, "0")} FAILED // 招牌動搖・重整再戰`,
          `NIGHT ${String(gameState.night).padStart(2, "0")} FAILED // REGROUP`
        );
    nightEndTitle.textContent = passed
      ? gameState.night === 4
        ? L("🏆 特級評鑑夜突破！解鎖無盡營業", "🏆 Grand Audit Cleared! Endless Mode Unlocked")
        : L(`第 ${gameState.night} 夜達標！整備迎戰明夜`, `Night ${gameState.night} Cleared! Prep for Tomorrow`)
      : L(
          `第 ${gameState.night} 夜未達目標（尚差 ${formatMoney(currentNightCfg.quota - nightNet)}）`,
          `Night ${gameState.night} Short by ${formatMoney(currentNightCfg.quota - nightNet)}`
        );
    nightEndTitle.classList.toggle("failed", !passed);
    neNightQuota.textContent = `${formatSignedMoney(nightNet, true)} / ${formatMoneyShort(currentNightCfg.quota)}`;
    btnNextNight.textContent = passed
      ? L(
          `▶ 挑戰第 ${nextNightToPlay} 夜（目標 ${formatMoney(nextCfg.quota)}）`,
          `▶ Start Night ${nextNightToPlay} (Goal ${formatMoney(nextCfg.quota)})`
        )
      : L(`↻ 調整器具牌組・重戰第 ${gameState.night} 夜`, `↻ Retry Night ${gameState.night}`);
  }

  function openNightEndOverlay() {
    phase = "nightEnd";
    hideEpicBanner();
    hideIncidentOverlay();
    hideToast();
    updateChatButtonVisibility();
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    closureModal.classList.add("hidden");
    if (victoryEndingModal) victoryEndingModal.classList.add("hidden");
    applyPortraits("none", "none", { instant: true });

    const passed = nightNet >= currentNightCfg.quota;
    SoundEngine.setBgmMood(passed ? "daily" : "ambient");
    nextNightToPlay = passed ? gameState.night + 1 : gameState.night;

    refreshNightEndHeader();
    neVaultTotal.textContent = formatVaultDisplay(gameState.vault);
    applyMoneyTierClass(neVaultTotal, gameState.vault);
    refreshRankUi();
    renderLanternOrbs(neLanternStatus, gameState.lanterns);

    // 第 4 夜突破：頒發奧伊薩斯特工坊結局卡片並顯示「開啟下一輪新方針」重玩鈕！
    lastRunEndingId = null;
    if (passed && gameState.night === 4) {
      const endRes = lastNight4EndingRes || evaluateAndUnlockRunEnding();
      lastNight4EndingRes = endRes;
      if (endRes && endRes.ending && neEndingBanner) {
        lastRunEndingId = endRes.ending.id;
        if (neEndingBadge) neEndingBadge.textContent = `${endRes.ending.badge}${endRes.isNew ? " ‧ NEW!" : ""}`;
        if (neEndingTitle) neEndingTitle.textContent = `${endRes.ending.icon} ${endRes.ending.title}`;
        if (neEndingDesc) neEndingDesc.textContent = endRes.ending.epilogue;
        neEndingBanner.classList.remove("hidden");
        historyLog.push({
          type: "choice",
          speaker: L("🏅 工坊結局達成", "🏅 Ending Unlocked"),
          text: L(
            `解鎖結局【${endRes.ending.icon} ${endRes.ending.title}】— ${endRes.ending.condition}`,
            `Unlocked [${endRes.ending.icon} ${endRes.ending.title}] — ${endRes.ending.condition}`
          )
        });
      }
    } else if (neEndingBanner) {
      neEndingBanner.classList.add("hidden");
    }
    if (btnNewRunFromEnd) {
      btnNewRunFromEnd.classList.toggle("hidden", !(passed && gameState.night >= 4));
    }

    nightDiscountRate = PROB.caravanDiscountRate;
    saveState();

    shopRerollsUsed = 0;
    nightDeckRefinesUsed = 0;
    rollSerendipitousShopOffers();
    renderLoadoutAndUpgrades();
    setNightEndTab("prep");
    nightEndOverlay.classList.add("active");
  }

  function toggleEquip(upgId) {
    if (!hasOwned(upgId)) return;
    const maxSlots = getMaxEquippedSlots();
    if (hasEquipped(upgId)) {
      gameState.equippedUpgrades = gameState.equippedUpgrades.filter((x) => x !== upgId);
      SoundEngine.playSfx("tick");
    } else {
      if (gameState.equippedUpgrades.length >= maxSlots) {
        SoundEngine.playSfx("error");
        showToast(
          L(`案頭 ${maxSlots} 個槽位已滿！請先卸下一件器具`, `All ${maxSlots} bench slots full! Unequip a tool first.`),
          "negative"
        );
        return;
      }
      gameState.equippedUpgrades.push(upgId);
      SoundEngine.playSfx("rune");
    }
    saveState();
    renderLoadoutAndUpgrades();
  }

  function renderLoadoutAndUpgrades() {
    const maxSlots = getMaxEquippedSlots();
    neVaultTotal.textContent = formatVaultDisplay(gameState.vault);
    applyMoneyTierClass(neVaultTotal, gameState.vault);
    refreshRankUi();
    loadoutSlotsLabel.textContent = L(
      `案頭配置槽（${gameState.equippedUpgrades.length} / ${maxSlots}）— 每件器具提供 1 條白話被動＋注入 1 張專屬牌`,
      `Bench Slots (${gameState.equippedUpgrades.length}/${maxSlots}) — Each tool grants 1 passive + 1 signature card`
    );
    renderNightEndOverviewTab();
    renderNightEndTabPills();

    const discountFold = Math.round(nightDiscountRate * 10);
    const pctOff = Math.round((1 - nightDiscountRate) * 100);
    const saleUpg = nightDiscountId && !hasOwned(nightDiscountId) ? getUpgradeById(nightDiscountId) : null;
    if (saleUpg) {
      const saleCost = getUpgradeEffectiveCost(saleUpg);
      neSynergyHint.textContent = L(
        `🏷️ 今夜特惠：【${saleUpg.name}】${discountFold} 折（${formatMoney(saleCost)}）`,
        `🏷️ Sale: ${saleUpg.name} (${pctOff}% off · ${formatMoney(saleCost)})`
      );
    } else {
      neSynergyHint.textContent = L("點縮圖看典藏卡", "Click art for Codex");
    }

    equippedSlotsRow.innerHTML = "";
    for (let i = 0; i < maxSlots; i++) {
      const id = gameState.equippedUpgrades[i];
      const chip = document.createElement("span");
      if (id) {
        const upg = getUpgradeById(id);
        const rarity = upg.rarity || "r";
        chip.className = `slot-chip filled rarity-${rarity}`;
        chip.title = L("點擊卸下此器具（點擊縮圖檢視典藏卡）", "Click to unequip (click thumbnail for Codex)");

        const miniImg = document.createElement("img");
        miniImg.className = "slot-mini-img";
        miniImg.loading = "lazy";
        miniImg.decoding = "async";
        miniImg.src = upg.art || "";
        miniImg.alt = upg.name;
        miniImg.title = L("檢視器具典藏卡", "Inspect Codex Card");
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
        chip.textContent = L(`空槽位 ${i + 1}`, `Empty ${i + 1}`);
      }
      equippedSlotsRow.appendChild(chip);
    }

    activeSynergiesBox.innerHTML = "";
    if (gameState.equippedUpgrades.length === 0) {
      activeSynergiesBox.innerHTML = `<span class="syn-empty">${L(
        "尚未裝備器具；買入並上陣後，此處將顯示案頭生效被動",
        "No tools equipped yet — equip owned tools below to activate passives"
      )}</span>`;
    } else {
      gameState.equippedUpgrades.forEach((id) => {
        const u = getUpgradeById(id);
        if (!u) return;
        const el = document.createElement("span");
        el.className = "passive-chip";
        el.textContent = `${u.icon} ${u.passiveShort || u.name}`;
        activeSynergiesBox.appendChild(el);
      });
    }

    const curRenown = gameState.renown || 0;
    const unownedAll = UPGRADES.filter((u) => !hasOwned(u.id));
    const lockedByRenown = unownedAll.filter((u) => (u.minRenown || 0) > curRenown);
    const currentOffers = nightShopOfferIds
      .map((id) => getUpgradeById(id))
      .filter((u) => u && !hasOwned(u.id) && (u.minRenown || 0) <= curRenown);

    if (btnRerollShop) {
      const rerollCost = getShopRerollCost(nextNightToPlay);
      const maxRerolls = getMaxShopRerollsPerNight();
      const remRerolls = Math.max(0, maxRerolls - shopRerollsUsed);
      const canReroll = remRerolls > 0 && gameState.vault >= rerollCost;
      btnRerollShop.disabled = !canReroll;
      const countSuffix = maxRerolls > 1 && remRerolls > 0 ? ` (${remRerolls}/${maxRerolls})` : "";
      btnRerollShop.textContent =
        remRerolls <= 0
          ? L("✓ 今夜已換貨", "✓ Restocked")
          : rerollCost === 0
            ? L(`🔍 免費換貨（🥉三級）${countSuffix}`, `🔍 Free Restock (🥉)${countSuffix}`)
            : L(`🔍 換貨 ${formatMoneyShort(rerollCost)}${countSuffix}`, `🔍 Restock ${formatMoneyShort(rerollCost)}${countSuffix}`);
      btnRerollShop.title =
        rerollCost === 0
          ? L(
              `三級特許特權：今夜首次換貨免費！（剩 ${remRerolls}/${maxRerolls} 次）`,
              `3rd-Class Perk: First restock tonight is free! (${remRerolls}/${maxRerolls} left)`
            )
          : L(
              `花 ${formatMoney(rerollCost)} 換一批行腳商貨源（剩 ${remRerolls}/${maxRerolls} 次）`,
              `Spend ${formatMoney(rerollCost)} to refresh caravan stock (${remRerolls}/${maxRerolls} left)`
            );
    }

    upgradeGrid.innerHTML = "";
    if (currentOffers.length === 0) {
      upgradeGrid.innerHTML =
        unownedAll.length === 0
          ? `<div class="upgrade-all-owned">${L(
              `🏆 全套 ${UPGRADES.length} 件工坊器具皆已收入收藏！可隨時於下方調整案頭配置。`,
              `🏆 All ${UPGRADES.length} workshop tools collected! Swap your bench loadout below anytime.`
            )}</div>`
          : lockedByRenown.length === unownedAll.length
            ? `<div class="upgrade-all-owned">${L(
                `🔒 剩餘 ${lockedByRenown.length} 件皆為商隊壓箱珍品——多修出「✦ 逸品／✧ 傳世」累積匠譽（目前 ✦${curRenown}），商隊才會亮出貨源！`,
                `🔒 ${lockedByRenown.length} prestige tools remain locked — earn Renown (now ✦${curRenown}) via Fine / Masterwork craft to unlock them!`
              )}</div>`
            : `<div class="upgrade-all-owned">${L(
                "✨ 今夜到貨皆已收購！可點右上角「🔍 換貨」或等待明晚新商隊。",
                "✨ Tonight's caravan stock sold out! Use '🔍 Restock' above or wait for tomorrow."
              )}</div>`;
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
        thumbBtn.title = L(`檢視「${upg.name}」典藏卡`, `Inspect ${upg.name} Codex Card`);
        thumbBtn.innerHTML = `<img src="${upg.art || ""}" alt="${upg.name}" loading="lazy" decoding="async" /><span class="thumb-zoom-dot" aria-hidden="true">🔍</span>`;
        thumbBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          inspectUpgradeCard(upg);
        });

        const saleBadge = isOnSale
          ? `<span class="discount-pill">${L(`🏷️ ${discountFold}折`, `🏷️ -${pctOff}%`)}</span>`
          : "";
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
          ? `${L("🏷️ 特惠購入", "🏷️ Sale")} ${formatMoney(effCost)} <span class="upg-old-price">${formatMoneyShort(upg.cost)}</span>`
          : L(`購入器具（${formatMoney(upg.cost)}）`, `Buy Tool (${formatMoney(upg.cost)})`);
        btn.disabled = !canAfford;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const finalCost = getUpgradeEffectiveCost(upg);
          if (hasOwned(upg.id) || gameState.vault < finalCost) return;
          gameState.vault -= finalCost;
          grantEquipmentById(upg.id);
          saveState();
          SoundEngine.playSfx("coin");
          showToast(L(`✓ 購入【${upg.name}】並納入收藏！`, `✓ Purchased ${upg.name}!`), "synergy");
          renderLoadoutAndUpgrades();
        });

        card.appendChild(btn);
        upgradeGrid.appendChild(card);
      });
      if (lockedByRenown.length > 0) {
        const hintEl = document.createElement("div");
        hintEl.className = "upg-renown-banner";
        hintEl.style.gridColumn = "1 / -1";
        const nextNeed = Math.min(...lockedByRenown.map((u) => u.minRenown || 1));
        const rankNeedLbl = getRankShortNameByMinRenown(nextNeed);
        hintEl.textContent = L(
          `🔒 商隊壓箱尚有 ${lockedByRenown.length} 件名匠／傳承器具未亮出（晉升「${rankNeedLbl}」即解鎖下一批；目前 ✦${curRenown}）`,
          `🔒 ${lockedByRenown.length} higher-tier tools held in reserve (reach ${rankNeedLbl} to unlock next tier; now ✦${curRenown})`
        );
        upgradeGrid.appendChild(hintEl);
      }
    }

    if (ownedCountBadge) ownedCountBadge.textContent = `${gameState.ownedUpgrades.length} / ${UPGRADES.length}`;
    if (ownedShelfRow) {
      ownedShelfRow.innerHTML = "";
      if (gameState.ownedUpgrades.length === 0) {
        ownedShelfRow.innerHTML = `<span class="lower-empty">${L(
          "尚未收藏器具；可由今夜商隊貨架或夜間機緣入手",
          "No tools owned yet — buy from the caravan or find them in alley events"
        )}</span>`;
      } else {
        gameState.ownedUpgrades.forEach((id) => {
          const upg = getUpgradeById(id);
          if (!upg) return;
          const eq = hasEquipped(id);
          const chip = document.createElement("button");
          chip.type = "button";
          chip.dataset.ownedEquip = id;
          chip.className = `owned-mini-chip rarity-${upg.rarity || "r"}` + (eq ? " equipped" : "");
          chip.title = eq
            ? L("點擊卸下此器具（點擊縮圖看典藏卡）", "Click to unequip (click icon for Codex)")
            : L("點擊裝備上陣（點擊縮圖看典藏卡）", "Click to equip (click icon for Codex)");

          const img = document.createElement("img");
          img.className = "owned-mini-img";
          img.loading = "lazy";
          img.decoding = "async";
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
          stSpan.textContent = eq ? L("✓上陣", "✓On") : L("+裝備", "+Use");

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
    if (neBeltCount) neBeltCount.textContent = L(`腰帶 ${belt.length} / ${maxC}`, `Belt ${belt.length}/${maxC}`);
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
          </div>
          <div class="cons-short">${item.short}</div>
        `;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cons-buy-btn";
        b.dataset.buyConsumable = item.id;
        const consCost = getConsumableCost(item, nextNightToPlay);
        if (offer.bought) {
          b.textContent = L("✓ 已收入腰帶", "✓ In Belt");
          b.disabled = true;
        } else if (belt.length >= maxC) {
          b.textContent = L("腰帶已滿（3/3）", "Belt Full (3/3)");
          b.disabled = true;
        } else {
          b.textContent = L(`購入（${formatMoney(consCost)}）`, `Buy (${formatMoney(consCost)})`);
          b.disabled = gameState.vault < consCost;
          b.addEventListener("click", (e) => {
            e.stopPropagation();
            if (offer.bought || gameState.vault < consCost || gameState.consumables.length >= maxC) return;
            gameState.vault -= consCost;
            addConsumable(item.id, false);
            nightConsumableOffers[idx].bought = true;
            saveState();
            SoundEngine.playSfx("coin");
            showToast(L(`🎒 已裝入臨場腰帶：【${item.icon} ${item.name}】`, `🎒 Added to Belt: ${item.icon} ${item.name}`), "synergy");
            renderLoadoutAndUpgrades();
          });
        }
        card.appendChild(b);
        consumableShopRow.appendChild(card);
      });
    }
    if (neBeltPreview) {
      if (belt.length === 0) {
        neBeltPreview.innerHTML = `<span class="lower-empty">${L(
          "目前腰帶空著（工作台隨時可消耗使用）",
          "Belt empty (use consumables anytime on the bench)"
        )}</span>`;
      } else {
        neBeltPreview.innerHTML =
          `<span>${L("腰帶攜帶：", "Belt: ")}</span>` +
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
      phase === "closure" ||
      phase === "victoryEnding" ||
      phase === "event" ||
      phase === "commission"
    ) {
      return;
    }
    if (!logModal.classList.contains("hidden")) return;
    if (!itemCardModal.classList.contains("hidden")) return;
    if (!closureModal.classList.contains("hidden")) return;
    if (victoryEndingModal && !victoryEndingModal.classList.contains("hidden")) return;
    if (eventModal && !eventModal.classList.contains("hidden")) return;
    if (openingModal && !openingModal.classList.contains("hidden")) return;
    if (commissionModal && !commissionModal.classList.contains("hidden")) return;
    if (deckRefineModal && !deckRefineModal.classList.contains("hidden")) return;
    if (deckViewModal && !deckViewModal.classList.contains("hidden")) return;
    if (rankInfoModal && !rankInfoModal.classList.contains("hidden")) return;

    if (isTyping) {
      finishTypingNow();
      return;
    }

    hideIncidentOverlay();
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
      if (pendingRichterFailLine) {
        const murmur = pendingRichterFailLine;
        pendingRichterFailLine = null;
        phase = "failAftermath";
        updateChatButtonVisibility();
        applyPortraits("richter", "none");
        showDialogueLine(L("利希塔", "Richter"), murmur);
        return;
      }
      if (pendingRichterAftermathLine) {
        const note = pendingRichterAftermathLine;
        pendingRichterAftermathLine = null;
        phase = "orderAftermath";
        updateChatButtonVisibility();
        applyPortraits("richter", "none");
        showDialogueLine(L("利希塔", "Richter"), note);
        return;
      }
      customerIdx += 1;
      if (customerIdx < nightQueue.length) presentCurrentCustomer();
      else checkEndOfNightVignette();
    } else if (phase === "failAftermath" || phase === "orderAftermath") {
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
  function openOpeningModal(withSound) {
    pendingOpeningSound = Boolean(withSound);
    if (!openingModal || !openingGrid || !OPENING_POLICIES.length) {
      launchNewRunWithPolicy("standard", pendingOpeningSound);
      return;
    }
    openingGrid.innerHTML = "";
    OPENING_POLICIES.forEach((pol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opening-opt-btn";
      btn.dataset.openingId = pol.id;
      btn.innerHTML = `
        <div class="opening-opt-top">
          <span class="opening-opt-name">${pol.icon} ${pol.name}</span>
          <span class="opening-opt-tag">${pol.tag}</span>
        </div>
        <div class="opening-opt-summary">${pol.summary}</div>
        <div class="opening-opt-desc">${pol.desc}</div>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openingModal.classList.add("hidden");
        launchNewRunWithPolicy(pol.id, pendingOpeningSound);
      });
      openingGrid.appendChild(btn);
    });
    closureModal.classList.add("hidden");
    if (victoryEndingModal) victoryEndingModal.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    if (dialogueWrap) dialogueWrap.classList.add("hidden");
    applyPortraits("none", "none", { instant: true });
    if (pendingOpeningSound) {
      SoundEngine.bgmMood = "title";
      SoundEngine.setEnabled(true);
    } else {
      SoundEngine.setEnabled(false);
    }
    openingModal.classList.remove("hidden");
  }

  function launchNewRunWithPolicy(policyId, withSound) {
    const prevSaved = loadState();
    const carryMasterpieces = prevSaved && Array.isArray(prevSaved.masterpieces) ? prevSaved.masterpieces : [];
    const carryChronicles = prevSaved && prevSaved.guestChronicles ? prevSaved.guestChronicles : {};
    const carryEndings = prevSaved && Array.isArray(prevSaved.unlockedEndings) ? prevSaved.unlockedEndings : [];
    const carryClosures = prevSaved && Array.isArray(prevSaved.unlockedClosures) ? prevSaved.unlockedClosures : [];
    const nextRun = prevSaved && typeof prevSaved.legacyRuns === "number" ? prevSaved.legacyRuns + 1 : 1;

    const freshBaseDeck = [...STARTER_DECK];
    let startVault = CONFIG.startingVault;
    const startOwned = [];
    const startEquipped = [];
    const startConsumables = [];
    let policyToast = "";

    if (policyId === "old_crate") {
      startVault = 10;
      const nTools = UPGRADES.filter((u) => u.rarity === "n");
      if (nTools.length) {
        const pick = nTools[Math.floor(Math.random() * nTools.length)];
        startOwned.push(pick.id);
        startEquipped.push(pick.id);
        policyToast = L(
          `🧰 舊箱尋寶開業！帶著【${pick.name}】上陣，金庫 10 銅起步`,
          `🧰 Backroom Crate! Equipped ${pick.name}, starting with 10c`
        );
      }
    } else if (policyId === "patron_advance") {
      startVault = 150;
      const idx = freshBaseDeck.indexOf("mana_tune");
      if (idx >= 0) freshBaseDeck.splice(idx, 1);
      policyToast = L(
        "📜 熟客預付週轉！帶著 1 銀 50 銅起步（牌庫 9 張，少 1 張逆流洩壓）",
        "📜 Regular's Advance! Starting with 1s 50c (9-card deck, -1 Backflow Vent)"
      );
    } else if (policyId === "alchemy_stash") {
      startVault = 40;
      const midCons = CONSUMABLES.filter((c) => (c.cost || 0) >= 200 && (c.cost || 0) <= 480);
      const pool = midCons.length ? midCons : CONSUMABLES;
      if (pool.length) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        startConsumables.push(pick.id);
        policyToast = L(
          `⚗️ 壓箱消耗品開業！帶著【${pick.icon} ${pick.name}】與 40 銅起步`,
          `⚗️ Hidden Elixir! Starting with ${pick.icon} ${pick.name} & 40c`
        );
      }
    } else {
      policyToast = L(
        `🕯️ 第 ${nextRun} 回開業！帶著 60 銅與 10 張基礎牌撥亮兩盞夜燈`,
        `🕯️ Run #${nextRun}! Two lanterns lit with 60c & 10 starter cards`
      );
    }

    gameState = {
      night: 1,
      vault: startVault,
      repairedCount: 0,
      renown: 0,
      lanterns: CONFIG.maxLanterns || 2,
      investments: [],
      masterpieces: carryMasterpieces,
      unlockedEndings: carryEndings,
      unlockedClosures: carryClosures,
      baseDeck: freshBaseDeck,
      runRefineCount: 0,
      runLegendCount: 0,
      runMasterworkCount: 0,
      runMaxPurity: 0,
      runBrokenCount: 0,
      runClosureReason: null,
      runOpeningId: policyId || "standard",
      goldMilestoneReached: false,
      ownedUpgrades: startOwned,
      equippedUpgrades: startEquipped,
      seenMilestones: [],
      guestChronicles: carryChronicles,
      orderHistory: {},
      consumables: startConsumables,
      seenEventIds: [],
      legacyRuns: nextRun
    };
    saveState();

    started = true;
    historyLog = [];
    SoundEngine.setEnabled(withSound);
    titleScreen.classList.remove("active");
    SoundEngine.playSfx("bell");
    startNight(1);
    if (policyToast) showToast(policyToast, "synergy");
  }

  function startGameSession(useExistingSave, withSound) {
    if (useExistingSave) {
      const saved = loadState();
      if (saved) gameState = saved;
      started = true;
      historyLog = [];
      SoundEngine.setEnabled(withSound);
      titleScreen.classList.remove("active");
      startNight(gameState.night);
    } else {
      openOpeningModal(withSound);
    }
  }

  function returnToTitle() {
    started = false;
    phase = "idle";
    SoundEngine.setBgmMood("title");
    updateChatButtonVisibility();
    if (typeTimer) clearInterval(typeTimer);
    isTyping = false;
    clearWorkbenchFailTimer();
    hideIncidentOverlay();
    hideToast();
    pendingRichterFailLine = null;
    pendingRichterAftermathLine = null;
    activeOrderLink = null;
    workbenchOverlay.classList.add("hidden");
    nightEndOverlay.classList.remove("active");
    closureModal.classList.add("hidden");
    if (victoryEndingModal) victoryEndingModal.classList.add("hidden");
    if (eventModal) eventModal.classList.add("hidden");
    if (openingModal) openingModal.classList.add("hidden");
    if (commissionModal) commissionModal.classList.add("hidden");
    if (deckRefineModal) deckRefineModal.classList.add("hidden");
    if (deckViewModal) deckViewModal.classList.add("hidden");
    if (rankInfoModal) rankInfoModal.classList.add("hidden");
    hudBar.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    epicBanner.classList.add("hidden");
    setStageBg(ASSETS.shop);
    syncLanternAtmosphere();
    Particles.setMode("rain");
    applyPortraits("none", "none", { instant: true });
    logModal.classList.add("hidden");
    closeItemCardModal();
    refreshTitleScreenSave();
    syncTitleBgmButton();
    titleScreen.classList.add("active");
  }

  function renderChroniclesInto(targetEl) {
    if (!targetEl) return;
    const prog = getTotalChronicleProgress();
    if (tabLogChronicles) {
      tabLogChronicles.textContent = L(
        `📖 客史手札（${prog.unlocked} / ${prog.total}）`,
        `📖 Chronicles (${prog.unlocked}/${prog.total})`
      );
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
      const epicSubtitle =
        unlocked > 0
          ? L(`《${chr.epicTitle}》`, `"${chr.epicTitle}"`)
          : L(`${chr.role}（尚未攀談）`, `${chr.role} (Not yet spoken)`);

      let actsHtml = "";
      chr.acts.forEach((act, idx) => {
        if (idx < unlocked) {
          actsHtml += `<div class="chr-act"><div class="chr-act-title">${act.title}</div><div>${act.note}</div></div>`;
        } else {
          actsHtml += `<div class="chr-act locked">${L(
            `第 ${idx + 1} 幕 ‧ ……尚待下次重逢時順口攀談`,
            `Act ${idx + 1} · Chat when you meet again to unlock`
          )}</div>`;
        }
      });

      const epilogueHtml = completed
        ? `<div class="chr-epilogue">${L(`「${chr.epilogue}」`, `"${chr.epilogue}"`)}<div class="chr-bond">✦ ${chr.bondNote}</div></div>`
        : "";

      card.innerHTML = `
        <div class="chr-head">
          <img class="chr-avatar" src="${ASSETS[chr.guestKey] || ""}" alt="${chr.name}" loading="lazy" decoding="async" />
          <div class="chr-meta">
            <div class="chr-name-row">
              <span class="chr-name">${chr.name}${completed ? L(" ‧ 舊識", " · Regular") : ""}</span>
              <span class="chr-dots" title="${L(`已拼湊 ${unlocked} / ${totalActs} 幕`, `Unlocked ${unlocked}/${totalActs} acts`)}">${dots}</span>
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
    const tab = tabName || "ledger";
    if (tabLogLedger) tabLogLedger.classList.toggle("active", tab === "ledger");
    if (tabLogMasterpieces) tabLogMasterpieces.classList.toggle("active", tab === "masterpieces");
    if (tabLogChronicles) tabLogChronicles.classList.toggle("active", tab === "chronicles");
    if (logBody) logBody.classList.toggle("hidden", tab !== "ledger");
    if (masterpiecesLogBody) masterpiecesLogBody.classList.toggle("hidden", tab !== "masterpieces");
    if (chroniclesBody) chroniclesBody.classList.toggle("hidden", tab !== "chronicles");
    if (tab === "chronicles") {
      renderChroniclesInto(chroniclesBody);
      chroniclesBody.scrollTop = 0;
    } else if (tab === "masterpieces") {
      renderMasterpiecesInto(masterpiecesLogBody);
      masterpiecesLogBody.scrollTop = 0;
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
    renderMasterpiecesInto(masterpiecesLogBody);
    renderChroniclesInto(chroniclesBody);
    setLogTab(initialTab || "ledger");
    logModal.classList.remove("hidden");
  }

  // Event Listeners
  if (btnTitleBgm) {
    btnTitleBgm.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!soundEnabled) {
        SoundEngine.bgmMood = "title";
        SoundEngine.setEnabled(true);
      } else {
        SoundEngine.setEnabled(false);
      }
    });
  }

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
    closeDeckRefineModal();
    closeDeckViewModal();
    closeRankInfoModal();
    startNight(nextNightToPlay);
  });

  if (renownHudPill) {
    renownHudPill.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      openRankInfoModal();
    });
  }

  if (neRankStatCard) {
    neRankStatCard.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      openRankInfoModal();
    });
    neRankStatCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        SoundEngine.playSfx("tick");
        openRankInfoModal();
      }
    });
  }

  if (btnCloseRankModal) {
    btnCloseRankModal.addEventListener("click", (e) => {
      e.stopPropagation();
      closeRankInfoModal();
    });
  }

  if (rankInfoModal) {
    rankInfoModal.addEventListener("click", (e) => {
      e.stopPropagation();
      if (e.target === rankInfoModal) closeRankInfoModal();
    });
  }

  if (btnWbDrawPile) {
    btnWbDrawPile.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      openDeckViewModal("workbench", "draw");
    });
  }

  if (btnWbDiscardPile) {
    btnWbDiscardPile.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      openDeckViewModal("workbench", "discard");
    });
  }

  if (nnDeckSummary) {
    nnDeckSummary.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      openDeckViewModal("prep", "full");
    });
  }

  [dvTabDraw, dvTabDiscard, dvTabFull].forEach((tabBtn) => {
    if (!tabBtn) return;
    tabBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      renderDeckViewTab(tabBtn.dataset.dvTab);
    });
  });

  if (btnCloseDeckView) {
    btnCloseDeckView.addEventListener("click", (e) => {
      e.stopPropagation();
      closeDeckViewModal();
    });
  }

  if (deckViewModal) {
    deckViewModal.addEventListener("click", (e) => {
      e.stopPropagation();
      if (e.target === deckViewModal) closeDeckViewModal();
    });
  }

  if (btnOpenDeckRefine) {
    btnOpenDeckRefine.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      openDeckRefineModal();
    });
  }

  if (btnCloseDeckRefine) {
    btnCloseDeckRefine.addEventListener("click", (e) => {
      e.stopPropagation();
      closeDeckRefineModal();
    });
  }

  if (btnCancelOpening) {
    btnCancelOpening.addEventListener("click", (e) => {
      e.stopPropagation();
      if (openingModal) openingModal.classList.add("hidden");
      if (!started) {
        titleScreen.classList.add("active");
      } else if (phase === "nightEnd") {
        nightEndOverlay.classList.add("active");
        const passed = currentNightCfg ? nightNet >= currentNightCfg.quota : true;
        SoundEngine.setBgmMood(passed ? "daily" : "ambient");
      } else if (phase === "closure") {
        closureModal.classList.remove("hidden");
        SoundEngine.setBgmMood("badEnding");
      } else if (phase === "victoryEnding" && victoryEndingModal) {
        victoryEndingModal.classList.remove("hidden");
        SoundEngine.setBgmMood("daily");
      }
    });
  }

  if (btnVictoryToPrep) {
    btnVictoryToPrep.addEventListener("click", (e) => {
      e.stopPropagation();
      if (victoryEndingModal) victoryEndingModal.classList.add("hidden");
      SoundEngine.playSfx("tick");
      openNightEndOverlay();
    });
  }

  if (btnVictoryNewRun) {
    btnVictoryNewRun.addEventListener("click", (e) => {
      e.stopPropagation();
      openOpeningModal(soundEnabled);
    });
  }

  if (victoryEndingModal) {
    victoryEndingModal.addEventListener("click", (e) => e.stopPropagation());
  }

  if (btnNewRunFromEnd) {
    btnNewRunFromEnd.addEventListener("click", (e) => {
      e.stopPropagation();
      closeDeckRefineModal();
      openOpeningModal(soundEnabled);
    });
  }

  if (btnRerollShop) {
    btnRerollShop.addEventListener("click", (e) => {
      e.stopPropagation();
      const maxRerolls = getMaxShopRerollsPerNight();
      const cost = getShopRerollCost(nextNightToPlay);
      if (shopRerollsUsed >= maxRerolls || gameState.vault < cost) return;
      gameState.vault -= cost;
      shopRerollsUsed += 1;
      rollSerendipitousShopOffers(nightShopOfferIds);
      saveState();
      SoundEngine.playSfx(cost === 0 ? "bell" : "coin");
      showToast(
        cost === 0
          ? L(
              "🔍 🥉三級特權免費換貨！商隊端出了一批新貨源",
              "🔍 🥉 3rd-Class Free Restock! Caravan brought fresh stock"
            )
          : L(
              "🔍 已託熟人換來一批新商隊器具與秘藥！",
              "🔍 Refreshed caravan tools & elixirs!"
            ),
        "synergy"
      );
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

  if (tabLogMasterpieces) {
    tabLogMasterpieces.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      setLogTab("masterpieces");
    });
  }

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
    openOpeningModal(soundEnabled);
  });

  btnClosureTitle.addEventListener("click", (e) => {
    e.stopPropagation();
    returnToTitle();
  });

  closureModal.addEventListener("click", (e) => e.stopPropagation());
  if (eventModal) eventModal.addEventListener("click", (e) => e.stopPropagation());
  if (openingModal) openingModal.addEventListener("click", (e) => e.stopPropagation());
  if (commissionModal) commissionModal.addEventListener("click", (e) => e.stopPropagation());
  if (deckRefineModal) {
    deckRefineModal.addEventListener("click", (e) => {
      e.stopPropagation();
      if (e.target === deckRefineModal) closeDeckRefineModal();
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
      if (rankInfoModal && !rankInfoModal.classList.contains("hidden")) {
        closeRankInfoModal();
        return;
      }
      if (deckViewModal && !deckViewModal.classList.contains("hidden")) {
        closeDeckViewModal();
        return;
      }
      if (deckRefineModal && !deckRefineModal.classList.contains("hidden")) {
        closeDeckRefineModal();
        return;
      }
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
        (!victoryEndingModal || victoryEndingModal.classList.contains("hidden")) &&
        (!eventModal || eventModal.classList.contains("hidden")) &&
        (!openingModal || openingModal.classList.contains("hidden")) &&
        (!commissionModal || commissionModal.classList.contains("hidden")) &&
        (!deckRefineModal || deckRefineModal.classList.contains("hidden")) &&
        (!deckViewModal || deckViewModal.classList.contains("hidden")) &&
        (!rankInfoModal || rankInfoModal.classList.contains("hidden")) &&
        workbenchOverlay.classList.contains("hidden") &&
        !nightEndOverlay.classList.contains("active")
      ) {
        e.preventDefault();
        advanceStage();
      }
    }
  });

  function refreshAllUiForLocale() {
    I18N.translateStaticDom();
    hideToast();
    hideEpicBanner();
    if (epicBannerSub) epicBannerSub.textContent = "";
    if (epicBannerText) epicBannerText.textContent = "";
    if (bannerTimer) {
      clearTimeout(bannerTimer);
      bannerTimer = null;
    }
    if (sectionBanner) {
      sectionBanner.classList.add("hidden");
      if (sectionBannerSub) sectionBannerSub.textContent = "";
      if (sectionBannerText) sectionBannerText.textContent = "";
    }
    if (btnSound) {
      btnSound.textContent = soundEnabled ? L("音效：開", "SFX: On") : L("音效：關", "SFX: Off");
      btnSound.title = soundEnabled
        ? L("背景音樂與工坊音效已開啟（按 M 或點擊切換）", "Music & SFX On (press M or click to toggle)")
        : L("背景音樂與工坊音效已靜音（按 M 或點擊切換）", "Music & SFX Muted (press M or click to toggle)");
    }
    syncTitleBgmButton();
    refreshTitleScreenSave();
    if (started) {
      if (currentNightCfg && NIGHT_CONFIGS[gameState.night]) {
        const src = NIGHT_CONFIGS[gameState.night];
        currentNightCfg.title = src.title;
        currentNightCfg.subtitle = src.subtitle;
        currentNightCfg.openingLine = src.openingLine;
      }
      if (activeCustomer && activeCustomer.id && CUSTOMERS[activeCustomer.id]) {
        const srcC = CUSTOMERS[activeCustomer.id];
        ["guestName", "itemName", "itemLore", "itemCodexLore", "introLine", "reactHappy", "reactTense", "reactAngry", "reactBroken", "reactRough", "reactMasterwork", "reactLegend"].forEach((f) => {
          if (srcC[f] !== undefined) activeCustomer[f] = srcC[f];
        });
      }
      if (pendingRichterAftermathLine && activeOrderLink && activeOrderLink.richterNote) {
        pendingRichterAftermathLine = activeOrderLink.richterNote;
      }
      if (phase === "intro" && activeCustomer) {
        const bondTag = isGuestEpicComplete(activeCustomer.guestKey) ? L(" ‧ ✦舊識", " · ✦Regular") : "";
        const modTag = activeCommissionMod ? ` ‧ ${activeCommissionMod.icon}${activeCommissionMod.name}` : "";
        const introText = (activeOrderLink && activeOrderLink.introLine) || activeCustomer.introLine;
        speakerTag.textContent = `${activeCustomer.guestName}${bondTag}${modTag}`;
        if (typeTimer) clearInterval(typeTimer);
        isTyping = false;
        fullText = introText || "";
        dialogueText.textContent = fullText;
        nextIndicator.classList.add("visible");
      } else if (phase === "orderAftermath" && activeOrderLink && activeOrderLink.richterNote) {
        speakerTag.textContent = L("利希塔", "Richter");
        if (typeTimer) clearInterval(typeTimer);
        isTyping = false;
        fullText = activeOrderLink.richterNote;
        dialogueText.textContent = fullText;
        nextIndicator.classList.add("visible");
      }
      refreshHud();
      updateChatButtonVisibility();
      if (phase === "workbench" && activeCustomer) {
        const rMeta = getRarityMeta(activeRarity);
        wbRarityBadge.textContent = rMeta.badge;
        wbGuestTag.textContent = L(`委託人：${activeCustomer.guestName}`, `Client: ${activeCustomer.guestName}`);
        wbItemName.textContent = activeCustomer.itemName;
        wbItemLore.textContent = activeCustomer.itemLore || "";
        const stepStr = formatMoneyShort(activePriceStep);
        btnPriceDown.textContent = `−${stepStr}`;
        btnPriceUp.textContent = `＋${stepStr}`;
        btnPriceDown.setAttribute("aria-label", L(`降價 ${formatMoney(activePriceStep)}`, `Lower quote ${formatMoney(activePriceStep)}`));
        btnPriceUp.setAttribute("aria-label", L(`漲價 ${formatMoney(activePriceStep)}`, `Raise quote ${formatMoney(activePriceStep)}`));
        setWorkbenchAlert(
          L(
            `第 ${turnNumber}/${maxTurns} 回合（手牌 ${handCards.length} 張）｜修滿即履約；控壓進 65～99 享成色 +40%！`,
            `Turn ${turnNumber}/${maxTurns} (${handCards.length} cards) | Fill Repair to complete; Pressure 65–99 gives +40% Quality!`
          ),
          ""
        );
        renderWorkbenchAll();
      } else if (phase === "nightEnd") {
        refreshNightEndHeader();
        renderLoadoutAndUpgrades();
        if (nePaneChronicles && nePaneChronicles.classList.contains("active")) {
          if (neMasterpiecesMount) renderMasterpiecesInto(neMasterpiecesMount);
          if (neChroniclesMount) renderChroniclesInto(neChroniclesMount);
        }
      } else if (phase === "commission" && nightSlots[customerIdx]) {
        openCommissionModal(nightSlots[customerIdx]);
      } else if (phase === "closure") {
        openClosureModal();
      } else if (phase === "victoryEnding") {
        openVictoryEndingModal();
      }
      if (rankInfoModal && !rankInfoModal.classList.contains("hidden")) openRankInfoModal();
      if (deckViewModal && !deckViewModal.classList.contains("hidden")) renderDeckViewTab(activeDeckViewTab);
      if (deckRefineModal && !deckRefineModal.classList.contains("hidden")) openDeckRefineModal();
      if (openingModal && !openingModal.classList.contains("hidden")) openOpeningModal(pendingOpeningSound);
      if (logModal && !logModal.classList.contains("hidden")) {
        renderMasterpiecesInto(masterpiecesLogBody);
        renderChroniclesInto(chroniclesBody);
      }
    } else if (openingModal && !openingModal.classList.contains("hidden")) {
      openOpeningModal(pendingOpeningSound);
    }
  }

  if (btnLangZh) {
    btnLangZh.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      I18N.setLang("zh");
    });
  }
  if (btnLangEn) {
    btnLangEn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      I18N.setLang("en");
    });
  }
  if (btnLangHud) {
    btnLangHud.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundEngine.playSfx("tick");
      I18N.toggleLang();
    });
  }
  I18N.onChange(refreshAllUiForLocale);

  I18N.translateStaticDom();
  if (btnSound) {
    btnSound.textContent = soundEnabled ? L("音效：開", "SFX: On") : L("音效：關", "SFX: Off");
  }
  syncTitleBgmButton();
  refreshTitleScreenSave();
})();
