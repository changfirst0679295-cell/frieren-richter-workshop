/**
 * ============================================================================
 * 《奧伊薩斯特夜燈工坊》— v2.5 銅銀經濟 × 契約品質 × 極簡牌組資料檔 (story.js)
 * ----------------------------------------------------------------------------
 * - 1 金 = 100 銀 = 10,000 銅；第 1～4 夜紮實停留在 銅 → 銀，金幣留給長線殿堂目標
 * - 3 大直覺牌類（🔧 修補 / ✨ 調壓 / 🔥 淬鍊）與 3 階成色（完修 / 逸品 / 傳世）
 * - 12 件單一白話特性的工坊器具（SR/SSR 須累積匠譽口碑方可開啟商隊壓箱貨）
 * - 4 項花錢投資的工坊硬體擴建（取代免費自動職級升級）
 * ============================================================================
 */

window.STORY_ASSETS = {
  shop: "assets/shop_interior.jpg",
  shopClosed: "assets/cg_shop_closed.jpg",
  shopDawn: "assets/cg_shop_dawn.jpg",
  repair: "assets/cg_staff_repair.jpg",
  earthMagic: "assets/cg_earth_magic.jpg",
  richter: "assets/richter_portrait.jpg",
  lukas: "assets/guest_lukas.jpg",
  albrecht: "assets/guest_albrecht.jpg",
  denken: "assets/guest_denken.jpg",
  laufen: "assets/guest_laufen.jpg",
  marcus: "assets/guest_marcus.jpg",
  clara: "assets/guest_clara.jpg",
  klug: "assets/guest_klug.jpg",
  eq_monocle: "assets/eq_monocle.jpg",
  eq_wholesale: "assets/eq_wholesale.jpg",
  eq_grounding: "assets/eq_grounding.jpg",
  eq_tea: "assets/eq_tea.jpg",
  eq_bellows: "assets/eq_bellows.jpg",
  eq_engraver: "assets/eq_engraver.jpg",
  eq_wax_lamp: "assets/eq_wax_lamp.jpg",
  eq_oilstone: "assets/eq_oilstone.jpg",
  eq_brass_abacus: "assets/eq_brass_abacus.jpg",
  eq_earth_clamp: "assets/eq_earth_clamp.jpg",
  eq_amber_varnish: "assets/eq_amber_varnish.jpg",
  eq_tuning_fork: "assets/eq_tuning_fork.jpg",
  item_wood_staff: "assets/item_wood_staff.jpg",
  item_brass_lantern: "assets/item_brass_lantern.jpg",
  item_reading_wand: "assets/item_reading_wand.jpg",
  item_gilded_staff: "assets/item_gilded_staff.jpg",
  item_ancient_relic: "assets/item_ancient_relic.jpg",
  item_pocket_watch: "assets/item_pocket_watch.jpg",
  item_mage_brooch: "assets/item_mage_brooch.jpg",
  item_brass_compass: "assets/item_brass_compass.jpg",
  item_rune_quill: "assets/item_rune_quill.jpg",
  item_arcane_bangle: "assets/item_arcane_bangle.jpg",
  item_grimoire_case: "assets/item_grimoire_case.jpg"
};

window.RARITY_META = {
  n: { code: "N", stars: "★", badge: "N ‧ ★ 常備", category: "街角工坊常備器具" },
  r: { code: "R", stars: "★★", badge: "R ‧ ★★ 精工", category: "工坊精工器具" },
  sr: { code: "SR", stars: "★★★", badge: "SR ‧ ★★★ 名匠", category: "名匠特製魔導具" },
  ssr: { code: "SSR", stars: "★★★★", badge: "SSR ‧ ★★★★ 傳承", category: "奧伊薩斯特傳承珍品" },
  common: { code: "★", stars: "★", badge: "★ 一般委託", category: "街角日常修繕件" },
  rare: { code: "★★", stars: "★★", badge: "★★ 協會急件", category: "高壓過載風險件" },
  epic: { code: "★★★", stars: "★★★", badge: "★★★ 北境高危", category: "北境雙層霜蝕件" },
  legendary: { code: "★★★★", stars: "★★★★", badge: "★★★★ 傳說特級", category: "宮廷／協會特級古物" }
};

window.RARITY_ECONOMY = {
  // 底層統一以整數「銅幣 (copper)」計價：1 銀幣 = 100 銅幣、1 金幣 = 100 銀幣 = 10,000 銅幣
  // 第 1～4 夜全面停留在 銅幣 → 銀幣，杜絕跨夜通膨斷層；金幣保留為長線殿堂里程碑！
  common: {
    priceStep: 10,     // ±10 銅
    breakIndemnityRate: 0.50
  },
  rare: {
    priceStep: 20,     // ±20 銅
    breakIndemnityRate: 0.65
  },
  epic: {
    priceStep: 30,     // ±30 銅
    breakIndemnityRate: 0.75
  },
  legendary: {
    priceStep: 50,     // ±50 銅
    breakIndemnityRate: 0.85
  }
};

window.NIGHT_ECONOMY_SCALE = {
  // 依「將挑戰的下一夜」平緩縮放換貨費與事件金額（單位：銅／基數；消耗品採規格外固定銀幣定價）
  prepByNextNight: { 1: 10, 2: 20, 3: 35, 4: 60, 5: 100 },
  eventByNight: { 1: 10, 2: 20, 3: 40, 4: 75, 5: 120 }
};

window.WORKSHOP_CONFIG = {
  startingVault: 60,        // 60 銅起步（初期週轉金）
  copperPerSilver: 100,     // 1 銀 = 100 銅
  copperPerGold: 10000,     // 1 金 = 100 銀 = 10,000 銅（未來章節／長線大目標）
  baseEquippedSlots: 3,     // 起始 3 格案頭器具槽（投資擴建可達 4 格）
  maxEquippedSlots: 4,
  baseMaxMana: 3,           // 起始 3 ◆ 魔力（投資魔力結晶座可達 4 → 5 ◆）
  maxLanterns: 2,           // 僅 2 盞永久門前夜燈，本輪永不免費重燃！
  maxConsumables: 3,
  shopOfferCount: 3,
  shopRerollBaseCost: 3,
  baseTurnEnergy: 3,
  handSize: 5,              // 每回抽 5 張對 3⚡ 精力，強制棄留取捨
  baseMaxPressure: 100,
  forgeZoneMin: 65,         // 高壓區 65～99：出牌成色 +40% 且可感應機緣傳世
  maxPurity: 140,           // 成色硬上限 140
  roughPurityMax: 24,       // 成色 < 25 屬粗修履約（客人會碎念但仍守約付款）
  storageKey: "frieren_richter_deck_v6"
};

// 工坊牌庫整理定價（每夜打烊限 1 次：鍛打精煉或汰除瘦身二選一）
window.DECK_REFINE_CONFIG = {
  forgeCost: 120,           // 1 銀 20 銅：鍛打 1 張基礎牌為精煉 + 版
  trimCost: 100,            // 1 銀：永久汰除 1 張基礎牌，讓器具牌與核心牌更常上手
  minBaseDeckSize: 5        // 基礎牌最少保留 5 張
};

// 開局「開業方針」（每次新開一輪 4 選 1，純白話起步條件，打破第 1 夜千篇一律）
window.OPENING_POLICIES = [
  {
    id: "standard",
    icon: "🕯️",
    name: "街角白手起家",
    tag: "標準起步",
    summary: "金庫 60 銅・完整 10 張基礎工法牌",
    desc: "最純粹的奧伊薩斯特起步：手邊只有基本工具與六十枚銅幣，一步一腳印打起招牌。"
  },
  {
    id: "old_crate",
    icon: "🧰",
    name: "舊箱尋寶開業",
    tag: "器具起步",
    summary: "隨機 1 件 N 階器具直接上陣・金庫僅 10 銅",
    desc: "開門前從後倉翻出一件還能用的老器具先擺上案頭，但手頭幾乎沒有現金週轉。"
  },
  {
    id: "patron_advance",
    icon: "📜",
    name: "熟客預付週轉",
    tag: "資金起步",
    summary: "金庫 1 銀 50 銅・起手少 1 張「逆流洩壓」（9 張牌庫）",
    desc: "老熟客先墊了一筆開業週轉金，但調壓備件還沒送到，前期控壓得更加留神。"
  },
  {
    id: "alchemy_stash",
    icon: "⚗️",
    name: "壓箱消耗品開業",
    tag: "規格外起步",
    summary: "隨機 1 件規格外消耗品（2 銀～4 銀 80 銅）＋ 金庫 40 銅",
    desc: "櫃底留著一瓶平時捨不得碰的昂貴魔導消耗品，留到關鍵夜或當水喝都隨你決定。"
  }
];

// 櫃檯委託看板「特約條款」（每夜二選一時附於右側特約委託，高風險 × 明確高回報）
window.COMMISSION_MODS = [
  {
    id: "rush_pressure",
    icon: "🔥",
    name: "高壓急件",
    riskText: "初始魔壓 +14",
    rewardText: "完修工資 +35%",
    startPressureDelta: 14,
    priceMult: 1.35
  },
  {
    id: "tight_deadline",
    icon: "⏳",
    name: "緊迫工期",
    riskText: "工期 -1 回合（最低 3 回）",
    rewardText: "工資 +20% ＋ 完修贈 1 件消耗品",
    turnDelta: -1,
    priceMult: 1.2,
    grantConsumable: true
  },
  {
    id: "artisan_request",
    icon: "💎",
    name: "講究成色",
    riskText: "修復目標 +12%",
    rewardText: "達「✦ 逸品 (80+)」工資再 +30% 且額外匠譽 +1",
    repairMult: 1.12,
    masterworkBonusPct: 30,
    masterworkExtraRenown: 1
  },
  {
    id: "mana_surge_order",
    icon: "⚡",
    name: "魔力回饋",
    riskText: "初始魔壓 +10・修復目標 +10%",
    rewardText: "完修工資 +20% 且立刻回魔 +2 ◆",
    startPressureDelta: 10,
    repairMult: 1.1,
    priceMult: 1.2,
    grantMana: 2
  }
];

// 第 4 夜特級評鑑突破後的「奧伊薩斯特工坊結局卡片」（6 種永久收藏，跨輪保留）
window.WORKSHOP_ENDINGS = [
  {
    id: "ending_lone_lantern",
    icon: "🔥",
    title: "暴風雨夜的孤燈守約人",
    badge: "ENDING // 背水一戰",
    condition: "僅剩 1 盞門前夜燈的絕境下突破第 4 夜特級評鑑",
    epilogue: "另一盞銅燈早已在風雨中熄滅，但利希塔還是咬著牙把最後一件古物準時交到了客人手裡。整條小巷的人都記住了那盞撐到天亮的孤燈。"
  },
  {
    id: "ending_legendary",
    icon: "✧",
    title: "可遇不可求的傳世工坊",
    badge: "ENDING // 奇蹟留名",
    condition: "單輪內淬出至少 1 件「✧ 傳世」奇蹟並突破第 4 夜",
    epilogue: "沒有招牌廣告，卻連宮廷法師都開始低聲打聽小巷深處那位能修出傳世光澤的土魔法師——可遇不可求的手藝，真的在這盞夜燈下誕生了。"
  },
  {
    id: "ending_rich_artisan",
    icon: "👑",
    title: "銀幣與算盤的精算匠師",
    badge: "ENDING // 富足銀庫",
    condition: "突破第 4 夜時金庫結餘達 30 銀以上（或達成第一枚金幣）",
    epilogue: "每一枚銅板與銀幣都算得滴水不漏。店租、燈油與商隊進貨全數結清後，木箱裡仍沉甸甸地疊滿了擦得發亮的奧伊薩斯特銀幣。"
  },
  {
    id: "ending_sculpted_deck",
    icon: "🔨",
    title: "千錘百鍊的極簡工坊",
    badge: "ENDING // 手感化境",
    condition: "本輪整理基礎牌庫（鍛打／汰除）達 3 次以上並突破第 4 夜",
    epilogue: "案頭上早已不見多餘的雜物與多餘的動作。歷經四夜反覆淬打與去蕪存菁，每一道手法都恰如其分地落在杖芯最準確的位置。"
  },
  {
    id: "ending_steady_lantern",
    icon: "🕯️",
    title: "街角長明的安穩夜燈",
    badge: "ENDING // 零失誤完修",
    condition: "兩盞門前夜燈完好無損、全程零爆裂通關第 4 夜",
    epilogue: "四個夜晚無一毀損、無一失約。對奧伊薩斯特往來的魔法使而言，這間從未熄燈的修繕工坊，就是最踏實的去處。"
  },
  {
    id: "ending_contract_keeper",
    icon: "⚒️",
    title: "奧伊薩斯特的守約修繕師",
    badge: "ENDING // 契約達陣",
    condition: "順利突破第 4 夜協會特級評鑑夜",
    epilogue: "「修魔導具不是什麼偉大的英雄事蹟，只是把答應客人的東西好好修回能用。」利希塔撥亮燈芯，準備迎接下一個雨夜。"
  }
];

// 兩盞門前夜燈全熄後的「雨夜殘頁／歇業終局（5 種，依真實死因分化，跨輪永久收藏）」
window.CLOSURE_ENDINGS = [
  {
    id: "closure_night4_fall",
    icon: "🌧️",
    title: "評鑑夜門前的一步之遙",
    badge: "BAD END // 折戟特級夜",
    condition: "撐進第 4 夜特級評鑑夜，卻在最後關頭熄滅兩盞門前夜燈",
    epilogue: "離宮廷與協會的認可只差最後幾步。暴風雨拍打著緊閉的木窗，利希塔把沒能收尾的黃銅尺放回帆布捲裡，靜靜聽著雨聲落滿整條小巷。",
    preludeLines: [
      "暴風雨拍打著緊閉的哥德木窗，門前最後一盞銅燈在狂風裡晃了兩下，終究化作一縷淡灰煙。",
      "「……就差最後一步啊。」利希塔沒有再點火，只是把案頭微溫的器具一一擦淨，整齊捲進帆布工具包裡。"
    ]
  },
  {
    id: "closure_shatter",
    icon: "💥",
    title: "碎晶與焦木的雨夜",
    badge: "BAD END // 過載爆裂",
    condition: "因魔核過載爆裂損毀委託物而熄滅最後一盞夜燈",
    epilogue: "過度逼近高壓刀口，碎裂的不只是客人的魔導具，還有街坊對這盞夜燈的託付。淡淡的焦味在雨夜裡散不去，今晚只好先拉上木門栓了。",
    preludeLines: [
      "空氣裡仍殘留著魔晶爆裂後的焦味，屋簷下最後一盞銅燈也隨著冷風暗了下去。",
      "「魔壓估錯了半拍，這就是代價。」利希塔吹熄案頭殘燭，把掃淨的木屑倒進鐵桶，安靜地拉上了門栓。"
    ]
  },
  {
    id: "closure_debt",
    icon: "🧾",
    title: "商會封條與空銅箱",
    badge: "BAD END // 負債查封",
    condition: "因打烊欠款查封或未達單夜目標而熄滅最後一盞夜燈",
    epilogue: "手藝並沒有輸給對街光鮮的新派工坊，卻輸給了按時塞進門縫的店租帳單與商會催繳信。空蕩蕩的銅幣箱扣上時，在雨夜裡格外清脆。",
    preludeLines: [
      "帳本最後一頁的赤字怎麼算也填不平，催繳鐘聲遠去後，門前最後一盞銅燈悄然燒盡了燈油。",
      "「修得了魔導具，卻修不好這本入不敷出的帳啊……」利希塔合上舊帳本，把鑰匙平放在空櫃檯上。"
    ]
  },
  {
    id: "closure_timeout",
    icon: "⌛",
    title: "天亮前的未完之約",
    badge: "BAD END // 工期失約",
    condition: "因工期逾時未能按約完修而熄滅最後一盞夜燈",
    epilogue: "窗外泛起微弱的冷灰時，杖芯仍差最後幾道工序。在講究契約的奧伊薩斯特，沒能在時限內交件的修繕師，留不住下一晚的燈火。",
    preludeLines: [
      "遠處鐘樓敲過破曉前的鐘響，工作台上的裂口卻沒能趕在約定前合攏，最後一盞銅燈在濕冷空氣中暗了下來。",
      "「沒能按時交件，說什麼都只是藉口。」利希塔將沒畫完的圖樣折起收進懷裡，轉身推開通往雨巷的後門。"
    ]
  },
  {
    id: "closure_reputation",
    icon: "🚪",
    title: "冷清的空櫃檯",
    badge: "BAD END // 口碑盡失",
    condition: "因漫天黑心開價激怒客人、口碑崩毀而熄滅最後一盞夜燈",
    epilogue: "算盤撥得太響、要價太狠，反而把願意在雨夜推開木門的魔法使全趕去了別條街。沒了客人的修繕店，燈火也就失去了亮著的理由。",
    preludeLines: [
      "重重的摔門聲在雨巷裡迴盪許久，此後整夜再沒有腳步停在門前，最後一盞銅燈在冷風中慢慢熄滅。",
      "「……要價太貪心了。」利希塔望著空無一人的櫃檯，走出屋簷默默摘下了門外的木牌。"
    ]
  }
];

// 單筆委託失敗後，客人離店時利希塔的克制獨白（依失誤類型與是否僅剩孤燈區分）
window.RICHTER_FAIL_LINES = {
  broken: {
    normal: "「……魔壓估錯了半拍。掃乾淨桌面吧，這筆重賠得靠後頭幾單硬賺回來。」",
    lone: "「……屋簷下只剩最後一盞燈了。再爆一次，這間店今晚就得收攤了。」"
  },
  timeout: {
    normal: "「工期算太緊了……在奧伊薩斯特失約一次，店裡就少一分信任。」",
    lone: "「門前只剩最後一盞孤燈。接下來的委託，寧可穩穩完修也絕不能再逾時。」"
  },
  walkout_blackheart: {
    normal: "「……開價過頭了。做生意可以務實，但不能把客人的信任一次耗光。」",
    lone: "「口碑已經掉到谷底，門前只剩最後一盞燈了……接下來報價得收斂點。」"
  },
  walkout_haggle: {
    normal: "「談崩了嗎……好不容易修好的東西卻沒換成銅銀，下回報價還是別賭過頭了。」",
    lone: "「……偏偏在只剩一盞燈的時候議價失手。這筆退賠可不能再重演了。」"
  }
};

window.PROB_CONFIG = {
  haggleTenseRate: 80,
  haggleGambleRate: 45,
  teaHaggleBoost: 18,
  caravanDiscountRate: 0.8
};

// 3 階直覺成色（契約底線 × 鍛鍊成器 × 機緣奇蹟）
window.QUALITY_TIERS = [
  {
    id: "legendary",
    minPurity: 140,
    label: "✧ 傳世",
    short: "傳世",
    multiplier: 1.55,
    haggleBoost: 18,
    renownGain: 2
  },
  {
    id: "masterwork",
    minPurity: 80,
    label: "✦ 逸品",
    short: "逸品",
    multiplier: 1.25,
    haggleBoost: 10,
    renownGain: 1
  },
  {
    id: "standard",
    minPurity: 0,
    label: "完修",
    short: "完修",
    multiplier: 1.0,
    haggleBoost: 0,
    renownGain: 0
  }
];

// 大陸魔法協會「工坊評級與實戰特權（以匠譽累積晉升，與花銀幣的硬體擴建分軌）」
window.ASSOCIATION_RANKS = [
  {
    tier: 0,
    id: "unranked",
    minRenown: 0,
    icon: "🕯️",
    shortLabel: "街角小店",
    fullName: "無評級・街角修繕小店",
    perkBrief: "基礎起步｜商隊提供 N 階與基礎 R 階器具",
    perkList: [
      "尚無協會特權；修出「✦ 逸品 (+1)／✧ 傳世 (+2)」即可累積匠譽晉升評級"
    ],
    unlockNote: "N 階器具、手牌架與魔力結晶座 I"
  },
  {
    tier: 1,
    id: "rank_3",
    minRenown: 2,
    icon: "🥉",
    shortLabel: "三級特許",
    fullName: "三級協會登錄工坊",
    perkBrief: "偏高價成交率 +6%・打烊首次商隊換貨免費",
    perkList: [
      "街坊信任：全體客人偏高價成交率 +6%",
      "協會商路：每夜打烊首次「🔍 換貨」免費（0 銅）",
      "開放權限：進階 R 器具（虎鉗／漆壺）與「加寬器具配置槽」擴建"
    ],
    unlockNote: "進階 R 器具＋第 4 格器具槽"
  },
  {
    tier: 2,
    id: "rank_2",
    minRenown: 5,
    icon: "🥈",
    shortLabel: "二級匠師",
    fullName: "二級公認修繕匠師",
    perkBrief: "偏高價升至 +8%・每夜首個利希塔法術耗魔 -1 ◆",
    perkList: [
      "老練魔力操控：每夜首次施展利希塔法術耗魔 -1 ◆（大地/凝視 2→1◆、周旋免費）",
      "口碑進階：偏高價成交率升至 +8%，並繼承打烊首次換貨免費",
      "開放權限：商隊亮出 4 件 SR 名匠器具，並開放「魔力結晶座 II」擴建"
    ],
    unlockNote: "SR 名匠器具＋魔力結晶座 II"
  },
  {
    tier: 3,
    id: "rank_1",
    minRenown: 9,
    icon: "🥇",
    shortLabel: "一級特許",
    fullName: "一級特許殿堂工坊",
    perkBrief: "偏高價 +10%（✦9 後每點再 +2%）・店租減半・每夜牌庫整理 2 次",
    perkList: [
      "一級魔法使減租特權：每夜打烊固定店租由協會補貼 50%（直接減半）",
      "工坊精煉雙配額：每夜打烊可整理基礎牌庫 2 次（鍛打／汰除）",
      "殿堂口碑餘韻：偏高價成交率升至 +10%，超越 ✦9 後每多 1 點匠譽再 +2%（總計上限 +20%）",
      "開放權限：商隊亮出 SSR 傳承珍品，並開放「奧伊薩斯特招牌翻新」擴建"
    ],
    unlockNote: "SSR 傳承珍品＋招牌翻新擴建"
  }
];

// 3 大直覺牌類色系（供工作台與「秘傳共振：同類連出」一眼辨識）
window.CARD_TYPE_META = {
  repair: { id: "repair", icon: "🔧", label: "修補" },
  tune: { id: "tune", icon: "✨", label: "調壓" },
  forge: { id: "forge", icon: "🔥", label: "淬鍊" }
};

// 純視覺與日常氛圍（移除複雜備料／奇觀子規則，焦點 100% 歸還魔導具本體！）
window.NIGHT_AMBIANCES = {
  rain: { id: "rain", icon: "🌧️", name: "奧伊薩斯特秋雨夜", particleMode: "rain" },
  storm: { id: "storm", icon: "⛈️", name: "遠雷微雨夜", particleMode: "storm" },
  snow: { id: "snow", icon: "❄️", name: "北境初雪夜", particleMode: "snow" },
  fog: { id: "fog", icon: "🔮", name: "星霧深宵夜", particleMode: "fog" }
};

// 魔導具每回合預告反動意圖（清楚顯示於工作台藍圖上方）
window.ITEM_INTENTS = {
  mana_leak: {
    id: "mana_leak",
    icon: "💧",
    name: "魔力滲漏",
    kind: "leak",
    short: "回合結束成色 -6",
    desc: "破損縫隙持續散逸靈光：回合結束時成色 -6。",
    purityDelta: -6,
    pressureDelta: 0
  },
  overload_light: {
    id: "overload_light",
    icon: "⚡",
    name: "微弱脈衝",
    kind: "overload",
    short: "回合結束魔壓 +14",
    desc: "老舊魔導晶核輕微跳動：回合結束時魔壓 +14。",
    pressureDelta: 14,
    purityDelta: 0
  },
  overload_pulse: {
    id: "overload_pulse",
    icon: "⚡",
    name: "過載脈衝",
    kind: "overload",
    short: "回合結束魔壓 +24",
    desc: "過載迴路蠢動欲裂：回合結束時魔壓 +24！留意別突破上限。",
    pressureDelta: 24,
    purityDelta: 0
  },
  overload_heavy: {
    id: "overload_heavy",
    icon: "🔥",
    name: "暴走高壓",
    kind: "overload",
    short: "回合結束魔壓 +32",
    desc: "高階古核劇烈澎湃：回合結束時魔壓 +32！務必及時泄壓或鎮壓。",
    pressureDelta: 32,
    purityDelta: 0
  },
  frost_lock: {
    id: "frost_lock",
    icon: "❄️",
    name: "寒霜凝結",
    kind: "frost",
    short: "魔壓 +16・凍結下回 1 張手牌",
    desc: "北境魔霜沿案頭蔓延：回合結束魔壓 +16，並凍結下回合 1 張手牌（耗能 +1）。",
    pressureDelta: 16,
    purityDelta: 0,
    freezeCards: 1
  },
  resonance_echo: {
    id: "resonance_echo",
    icon: "🌀",
    name: "秘傳共振",
    kind: "resonance",
    short: "同色牌連出魔壓 +18・結束 +12",
    desc: "帝國雙頻魔晶共鳴：本回合連續打出 2 張同色類別牌（🔧修補／✨調壓／🔥淬鍊）將反彈魔壓 +18；回合結束魔壓 +12。",
    pressureDelta: 12,
    purityDelta: 0,
    sameTypeBacklash: 18
  },
  surge_drain: {
    id: "surge_drain",
    icon: "🌩️",
    name: "古核虹吸",
    kind: "overload",
    short: "回合結束魔壓 +22・成色 -10",
    desc: "百年古杖的深層魔壓倒捲：回合結束時魔壓 +22 且成色 -10。",
    pressureDelta: 22,
    purityDelta: -10
  }
};

// 起始牌庫組成（共 10 張：5 種雙面刃基礎工法 ×2，每回抽 5 張對 3⚡ 精力）
window.STARTER_DECK_IDS = [
  "resin_patch",
  "resin_patch",
  "brass_band",
  "brass_band",
  "mana_tune",
  "mana_tune",
  "heavy_forge",
  "heavy_forge",
  "pressure_spark",
  "pressure_spark"
];

// 工坊工法牌庫（統一收斂為 3 大直覺分類：repair 🔧修補 / tune ✨調壓 / forge 🔥淬鍊）
window.CRAFT_CARDS = {
  // === 基礎工坊工法（5 種，張張雙面刃；可於打烊時鍛打精煉為 + 版或汰除瘦身） ===
  resin_patch: {
    id: "resin_patch",
    icon: "🔧",
    name: "粗塗樹脂",
    energy: 1,
    type: "repair",
    tag: "修補",
    repair: 14,
    pressure: -10,
    purity: -6,
    upgradeTo: "resin_patch_p",
    desc: "速補裂口並降壓，但粗糙補痕會損耗成色 -6。"
  },
  resin_patch_p: {
    id: "resin_patch_p",
    icon: "🔧",
    name: "粗塗樹脂+",
    forged: true,
    energy: 1,
    type: "repair",
    tag: "修補",
    repair: 18,
    pressure: -14,
    purity: -2,
    desc: "鍛打精煉：速補裂口提速至 +18、降壓 -14，成色損耗減至 -2。"
  },
  brass_band: {
    id: "brass_band",
    icon: "🔩",
    name: "黃銅緊箍",
    energy: 1,
    type: "repair",
    tag: "修補",
    repair: 16,
    pressure: 16,
    purity: 4,
    upgradeTo: "brass_band_p",
    desc: "紮實固緊結構並推升魔壓 +16，順勢邁入高壓區。"
  },
  brass_band_p: {
    id: "brass_band_p",
    icon: "🔩",
    name: "黃銅緊箍+",
    forged: true,
    energy: 1,
    type: "repair",
    tag: "修補",
    repair: 21,
    pressure: 12,
    purity: 8,
    desc: "鍛打精煉：精準咬合接口，修復 +21、成色 +8，魔壓控於 +12。"
  },
  mana_tune: {
    id: "mana_tune",
    icon: "✨",
    name: "逆流洩壓",
    energy: 1,
    type: "tune",
    tag: "調壓",
    repair: -4,
    pressure: -28,
    purity: 6,
    upgradeTo: "mana_tune_p",
    desc: "大幅降壓 -28 並理順成色，但鬆開接口會倒退修復 -4。"
  },
  mana_tune_p: {
    id: "mana_tune_p",
    icon: "✨",
    name: "逆流洩壓+",
    forged: true,
    energy: 1,
    type: "tune",
    tag: "調壓",
    repair: 0,
    pressure: -34,
    purity: 12,
    desc: "鍛打精煉：俐落洩壓 -34 且不再倒退修復，同時理順成色 +12！"
  },
  heavy_forge: {
    id: "heavy_forge",
    icon: "⚒️",
    name: "岩脈重敲",
    energy: 2,
    type: "forge",
    tag: "淬鍊",
    repair: 24,
    pressure: 22,
    purity: 14,
    upgradeTo: "heavy_forge_p",
    desc: "耗費 2⚡ 全力重鍛：大幅推高修復與成色，魔壓劇增 +22。"
  },
  heavy_forge_p: {
    id: "heavy_forge_p",
    icon: "⚒️",
    name: "岩脈重敲+",
    forged: true,
    energy: 2,
    type: "forge",
    tag: "淬鍊",
    repair: 32,
    pressure: 18,
    purity: 22,
    desc: "鍛打精煉：千錘百鍊重鍛，修復 +32、成色 +22，魔壓壓低至 +18。"
  },
  pressure_spark: {
    id: "pressure_spark",
    icon: "🔥",
    name: "催壓淬光",
    energy: 0,
    type: "forge",
    tag: "淬鍊",
    pressure: 18,
    purity: 10,
    draw: 1,
    upgradeTo: "pressure_spark_p",
    desc: "0⚡ 強催魔壓 +18，換取成色 +10 並抽 1 牌。"
  },
  pressure_spark_p: {
    id: "pressure_spark_p",
    icon: "🔥",
    name: "催壓淬光+",
    forged: true,
    energy: 0,
    type: "forge",
    tag: "淬鍊",
    pressure: 14,
    purity: 16,
    draw: 2,
    desc: "鍛打精煉：0⚡ 順手推壓 +14、成色 +16 並一次抽 2 牌！"
  },

  // === 12 件器具專屬牌（裝備進案頭即注入牌庫） ===
  card_wax_lamp: {
    id: "card_wax_lamp",
    icon: "🕯️",
    name: "暖燈細修",
    fromEquip: "wax_lamp",
    energy: 0,
    type: "repair",
    tag: "修補",
    repair: 8,
    pressure: -8,
    purity: -3,
    desc: "0⚡ 夜修救急並降壓 -8，倉促修口略損成色 -3。"
  },
  card_oilstone: {
    id: "card_oilstone",
    icon: "🪨",
    name: "細磨修口",
    fromEquip: "oilstone",
    energy: 1,
    type: "forge",
    tag: "淬鍊",
    repair: 5,
    pressure: 6,
    purity: 10,
    purityPerPlayed: 4,
    desc: "細磨接口喚出光澤；本回合每已出 1 張牌成色再 +4。"
  },
  card_brass_abacus: {
    id: "card_brass_abacus",
    icon: "🧮",
    name: "精算估價",
    fromEquip: "brass_abacus",
    energy: 0,
    type: "tune",
    tag: "調壓",
    pressure: 6,
    purity: 6,
    draw: 1,
    budgetBoostPct: 8,
    desc: "0⚡ 承壓 +6 細算行情：抽 1 牌、成色 +6，並令本單客人預算 +8%。"
  },
  card_monocle: {
    id: "card_monocle",
    icon: "🔍",
    name: "透視弱點",
    fromEquip: "monocle",
    energy: 0,
    type: "forge",
    tag: "淬鍊",
    pressure: 10,
    draw: 2,
    nextRepairMult: 1.5,
    desc: "承壓 +10 探出裂紋：抽 2 牌且下張牌修復 ×1.5。"
  },
  card_wholesale: {
    id: "card_wholesale",
    icon: "📦",
    name: "備料補給",
    fromEquip: "wholesale",
    energy: 0,
    type: "repair",
    tag: "修補",
    pressure: 12,
    energyGain: 1,
    draw: 1,
    desc: "急趕備料（魔壓 +12）：本回合 +1⚡ 精力並抽 1 牌。"
  },
  card_earth_clamp: {
    id: "card_earth_clamp",
    icon: "🗜️",
    name: "虎鉗定型",
    fromEquip: "earth_clamp",
    energy: 1,
    type: "tune",
    tag: "調壓",
    repair: 13,
    pressure: -6,
    lockPressureTurn: true,
    desc: "咬死杖身：本回合後續施工與反動皆不再上升魔壓。"
  },
  card_amber_varnish: {
    id: "card_amber_varnish",
    icon: "🍯",
    name: "琥珀封光",
    fromEquip: "amber_varnish",
    energy: 1,
    type: "forge",
    tag: "淬鍊",
    purity: 11,
    purityToRepairPct: 0.30,
    desc: "成色 +11，並將目前成色的 30% 轉為修復進度。"
  },
  card_grounding: {
    id: "card_grounding",
    icon: "⚡",
    name: "接地卸壓",
    fromEquip: "grounding",
    energy: 1,
    type: "tune",
    tag: "調壓",
    ventPressureToRepairPct: 0.50,
    purity: 8,
    desc: "清空全部魔壓，將卸除魔壓的 50% 直接轉為修復。"
  },
  card_tea: {
    id: "card_tea",
    icon: "🍵",
    name: "歇息品茗",
    fromEquip: "tea",
    energy: 1,
    type: "tune",
    tag: "調壓",
    pressure: -18,
    draw: 2,
    budgetBoostPct: 10,
    desc: "降壓 -18、抽 2 牌，並讓客人本單預算 +10%。"
  },
  card_tuning_fork: {
    id: "card_tuning_fork",
    icon: "🔔",
    name: "諧波校頻",
    fromEquip: "tuning_fork",
    energy: 1,
    type: "tune",
    tag: "調壓",
    purity: 12,
    nullifyIntent: true,
    desc: "完全抵消本回合魔導具反動，並獲得成色 +12。"
  },
  card_bellows: {
    id: "card_bellows",
    icon: "🔥",
    name: "炙風淬火",
    fromEquip: "bellows",
    energy: 2,
    type: "forge",
    tag: "淬鍊",
    repair: 6,
    pressure: 12,
    doubleNextCard: true,
    desc: "鼓風助燃：本回合打出的下一張工法牌連發 2 次。"
  },
  card_engraver: {
    id: "card_engraver",
    icon: "✨",
    name: "金墨落款",
    fromEquip: "engraver",
    energy: 2,
    type: "forge",
    tag: "淬鍊",
    repair: 28,
    pressure: 14,
    purity: 14,
    forgeBonusPurity: 24,
    desc: "修復 +28、成色 +14；身處高壓區（65+）成色再 +24。"
  }
};

// 12 件工坊器具：每件只留 1 條白話被動 ＋ 1 張專屬牌；SR / SSR 需「匠譽」開門、銀幣下單！
window.SHOP_UPGRADES = [
  // ===== N ‧ ★ 街角常備（銅～1銀，無匠譽門檻，3 件） =====
  {
    id: "wax_lamp",
    icon: "🕯️",
    art: "assets/eq_wax_lamp.jpg",
    rarity: "n",
    minRenown: 0,
    name: "蜂蠟暖燈座",
    cost: 80, // 80 銅
    grantCard: "card_wax_lamp",
    passiveShort: "每單首次超壓免爆（回落至 75）",
    desc: "被動：每單首次超壓免爆（回落至 75）。牌庫加入「🕯️ 暖燈細修（0⚡）」。",
    artisanNote: "深夜趕工最踏實的案頭伴，能在魔壓越線前的剎那照清裂口收住力道。",
    shortLore: "「不刺眼也不晃影的蜂蠟桌燈，深夜趕工最踏實的伴。」",
    lore: "奧伊薩斯特市集隨處可見的舊黃銅蜂蠟燈座，換上厚實刻紋玻璃罩後光線溫潤穩定。哪怕深夜趕工一時魔壓失控，也能及時看清裂口收住力道。"
  },
  {
    id: "oilstone",
    icon: "🪨",
    art: "assets/eq_oilstone.jpg",
    rarity: "n",
    minRenown: 0,
    name: "北境細磨油石",
    cost: 100, // 1 銀
    grantCard: "card_oilstone",
    passiveShort: "高壓區成色加成由 +40% 提升至 +50%",
    desc: "被動：高壓區（65+）出牌成色加成提升至 +50%。牌庫加入「🪨 細磨修口（1⚡）」。",
    artisanNote: "磨平每一道毫米級的木銅接口，高壓淬火時光澤便會自然浮現。",
    shortLore: "「磨過無數銅環與木刺的北境青頁細油石。」",
    lore: "取自北境河床的細緻青灰油石，配一瓶淡琥珀色保養油。雖然沒有華麗魔導術式，但讓每道接口貼合到毫米不差的紮實手藝，往往就是喚出逸品的起點。"
  },
  {
    id: "brass_abacus",
    icon: "🧮",
    art: "assets/eq_brass_abacus.jpg",
    rarity: "n",
    minRenown: 0,
    name: "商會黃銅算盤",
    cost: 120, // 1 銀 20 銅
    grantCard: "card_brass_abacus",
    passiveShort: "每單工資 +10%、每夜商隊換貨 +1 次",
    desc: "被動：每筆完修委託工資額外 +10%，且每夜商隊換貨次數 +1（最多 2 次）。牌庫加入「🧮 精算估價（0⚡）」。",
    artisanNote: "開小店不能只靠蠻幹，一把撥得清清楚楚的好算盤，能幫你多留出擴建工坊的本錢。",
    shortLore: "「利希塔用來算清每一筆行情與帳目的響亮算盤。」",
    lore: "中央商會帳房流出的胡桃木黃銅算盤，珠聲清脆。擺在櫃檯旁本身就是一種無聲宣示——在這間店裡，每一枚銅幣與銀幣的相場都會算得清清楚楚。"
  },
  // ===== R ‧ ★★ 精工（2銀40銅～3銀60銅，部分需匠譽 1，4 件） =====
  {
    id: "monocle",
    icon: "🔍",
    art: "assets/eq_monocle.jpg",
    rarity: "r",
    minRenown: 0,
    name: "精密鑑定單片鏡",
    cost: 240, // 2 銀 40 銅
    grantCard: "card_monocle",
    passiveShort: "高壓區「靈光一閃」機緣傳世率翻倍",
    desc: "被動：高壓區感應到機緣傳世的機率翻倍。牌庫加入「🔍 透視弱點（0⚡）」。",
    artisanNote: "看得見古物內裡最隱微的殘響，自然更容易在刀口上遇見可遇不可求的靈光。",
    shortLore: "「看穿髮絲般魔力裂紋的黃銅折射鏡。」",
    lore: "奧伊薩斯特北區光學工坊手工打磨的雙層魔晶鏡片，鏡框刻有微縮刻度。只要舉到夜燈前，連杖芯最隱蔽的裂縫與沉睡古紋都會無所遁形。"
  },
  {
    id: "wholesale",
    icon: "📦",
    art: "assets/eq_wholesale.jpg",
    rarity: "r",
    minRenown: 0,
    name: "批發黃銅與樹脂箱",
    cost: 280, // 2 銀 80 銅
    grantCard: "card_wholesale",
    passiveShort: "每單首張 0⚡ 牌額外抽 1 張牌",
    desc: "被動：每筆委託打出的首張 0⚡ 牌額外抽 1 牌。牌庫加入「📦 備料補給（0⚡）」。",
    artisanNote: "備料順手就能省下翻找時間，讓緊湊工期裡多出一口喘息餘裕。",
    shortLore: "「精算每一枚銅板成本的商會直供料箱。」",
    lore: "與北境商隊簽約定期補貨的橡木備料箱，塞滿了琥珀樹膠、退火黃銅環與分裝魔粉。利希塔常說：『魔法使總想著宏偉術式，但讓店活下來的永遠是順手備料。』"
  },
  {
    id: "earth_clamp",
    icon: "🗜️",
    art: "assets/eq_earth_clamp.jpg",
    rarity: "r",
    minRenown: 2,
    name: "土紋精密虎鉗",
    cost: 320, // 3 銀 20 銅
    grantCard: "card_earth_clamp",
    passiveShort: "明夜起魔力上限 +1 ◆",
    desc: "被動：明夜起整夜魔力上限 +1 ◆。牌庫加入「🗜️ 虎鉗定型（1⚡）」。",
    artisanNote: "需要些許街坊匠譽（三級特許 ✦2），商隊才願讓出這副以土系魔紋精鑄的重型虎鉗。",
    shortLore: "「刻有土系定型紋的精鑄鐵鉗，如大地般咬牢杖身。」",
    lore: "利希塔親手以鍛鐵與土系魔紋改造的工作台虎鉗，能分擔大半魔力維持負荷，讓法師騰出更多魔力餘裕牢牢定住暴動的魔導具。"
  },
  {
    id: "amber_varnish",
    icon: "🍯",
    art: "assets/eq_amber_varnish.jpg",
    rarity: "r",
    minRenown: 2,
    name: "琥珀封釉漆壺",
    cost: 360, // 3 銀 60 銅
    grantCard: "card_amber_varnish",
    passiveShort: "每回合第 3 張牌額外成色 +10",
    desc: "被動：每回合打出第 3 張牌時，額外獲得成色 +10。牌庫加入「🍯 琥珀封光（1⚡）」。",
    artisanNote: "行腳商只在聽說你的逸品名聲（三級特許 ✦2）後才拿出的南境秘製封釉，能替佳作鎖住溫潤寶光。",
    shortLore: "「薄刷一層便能讓舊杖泛起如新琥珀光的秘製封釉。」",
    lore: "以南境松脂與微光魔粉慢火熬製的琥珀封釉漆，能將累積在杖體上的魔力光華收束成堅固表層，為每件精工覆上溫潤寶光。"
  },
  // ===== SR ‧ ★★★ 名匠壓箱貨（6銀～9銀，需匠譽 ≥ 5 解鎖，4 件） =====
  {
    id: "grounding",
    icon: "⚡",
    art: "assets/eq_grounding.jpg",
    rarity: "sr",
    minRenown: 5,
    name: "導流接地銅板",
    cost: 600, // 6 銀
    grantCard: "card_grounding",
    passiveShort: "魔壓上限由 100 升至 115",
    desc: "被動：魔壓上限提高至 115（高壓區更寬裕）。牌庫加入「⚡ 接地卸壓（1⚡）」。",
    artisanNote: "商隊壓箱名匠器具（需匠譽 ≥ 5）：把狂躁高壓導入地基並反轉為修復動能。",
    shortLore: "「以土系脈紋將暴走魔力導入地底的鎮壓板。」",
    lore: "以厚實紅銅鍛打、親手蝕刻土魔法導流陣的專用工作墊板。面對隨時可能爆裂的高壓魔杖，能一口氣把狂躁魔壓導入地基並轉化為修復動能。"
  },
  {
    id: "tea",
    icon: "🍵",
    art: "assets/eq_tea.jpg",
    rarity: "sr",
    minRenown: 5,
    name: "奧伊薩斯特紅茶壺",
    cost: 700, // 7 銀
    grantCard: "card_tea",
    passiveShort: "客人預算 +15%、偏高價成交率 +18%",
    desc: "被動：客人預算 +15%、偏高價成交率 +18%。牌庫加入「🍵 歇息品茗（1⚡）」。",
    artisanNote: "商隊壓箱名匠器具（需匠譽 ≥ 5）：寒雨夜裡一盞熱茶，最能軟化挑剔客人的錢袋。",
    shortLore: "「寒雨夜裡一杯溫茶，總能軟化挑剔法師的錢袋。」",
    lore: "釉色沉穩的宮廷骨瓷茶壺與金邊茶杯，配以南境輸入的佛手柑乾葉。等件時端上一盞熱氣裊裊的紅茶，就連最吝嗇的學院派法師也會心甘情願多掏幾枚銀幣。"
  },
  {
    id: "tuning_fork",
    icon: "🔔",
    art: "assets/eq_tuning_fork.jpg",
    rarity: "sr",
    minRenown: 5,
    name: "白銀調頻音叉",
    cost: 800, // 8 銀
    grantCard: "card_tuning_fork",
    passiveShort: "免疫「秘傳共振」同色連出反彈",
    desc: "被動：完全免疫秘傳共振的同色連出反彈。牌庫加入「🔔 諧波校頻（1⚡）」。",
    artisanNote: "商隊壓箱名匠器具（需匠譽 ≥ 5）：輕敲杖首即可聽出帝國雙頻魔晶的諧波斷點。",
    shortLore: "「一敲便能聽出帝國多頻魔晶諧波斷點的純銀音叉。」",
    lore: "為應對帝國流入的新型共振魔晶而特製的純銀音叉。輕敲杖首聽取共鳴餘韻，便能精準化解反動波並拉升成品成色。"
  },
  {
    id: "bellows",
    icon: "🔥",
    art: "assets/eq_bellows.jpg",
    rarity: "sr",
    minRenown: 5,
    name: "鍛爐快熱鼓風機",
    cost: 900, // 9 銀
    grantCard: "card_bellows",
    passiveShort: "手牌免疫「寒霜凝結」凍結",
    desc: "被動：手牌完全免疫寒霜凍結。牌庫加入「🔥 炙風淬火（2⚡）」。",
    artisanNote: "商隊壓箱名匠器具（需匠譽 ≥ 5）：北境矮人紅晶爐風，一舉驅散萬年魔霜。",
    shortLore: "「熔解北境高原萬年魔霜的高壓熱風爐具。」",
    lore: "鑲有矮人式黃銅風閥與耐火紅晶的加壓鼓風機。一推風柄便能湧出炙流驅散手牌寒霜，更能讓下一道工序以雙倍火候一次淬成。"
  },
  // ===== SSR ‧ ★★★★ 傳承壓箱珍品（16 銀，需匠譽 ≥ 9 解鎖，1 件） =====
  {
    id: "engraver",
    icon: "✨",
    art: "assets/eq_engraver.jpg",
    rarity: "ssr",
    minRenown: 9,
    name: "協會特許銘文組",
    cost: 1600, // 16 銀
    grantCard: "card_engraver",
    passiveShort: "每單達成逸品／傳世時立刻回魔 +1 ◆",
    desc: "被動：每單首次達成逸品或傳世時立刻汲回魔力 +1 ◆。牌庫加入「✨ 金墨落款（2⚡）」。",
    artisanNote: "唯達一級特許（匠譽 ≥ 9）方能向行腳商求得的壓箱珍品，落款剎那便有機會見證傳世。",
    shortLore: "「唯獲協會一級特許的殿堂工坊方能落款的金墨刻組。」",
    lore: "天鵝絨襯盒內整齊收著祕銀雕刀、星塵金墨與大陸魔法協會核發的蠟封印章。在火候足備的魔導具柄端落下一道微光銘印，便能將成色推往傳世之境。"
  }
];

// 工坊硬體擴建投資（C：取代免費自動升級，必須以銀幣親自規劃投資！）
window.WORKSHOP_INVESTMENTS = [
  {
    id: "desk_rack",
    icon: "🛠️",
    name: "擴寬案頭手牌架",
    cost: 250, // 2 銀 50 銅
    minRenown: 0,
    short: "每單第 1 回合起手抽牌 5 → 6 張",
    desc: "加寬工作台工具架：每筆委託首回起手多抽 1 張手牌，開局節奏更從容。"
  },
  {
    id: "mana_crystal_1",
    icon: "🔮",
    name: "增設魔力結晶座 I",
    cost: 500, // 5 銀
    minRenown: 0,
    short: "整夜魔力上限 3 → 4 ◆",
    desc: "在工作台旁鑲嵌穩壓魔晶座：整夜可用魔力上限提升至 4 ◆。"
  },
  {
    id: "mana_crystal_2",
    icon: "💎",
    name: "增設魔力結晶座 II",
    cost: 1200, // 12 銀
    minRenown: 5,
    requires: "mana_crystal_1",
    short: "整夜魔力上限 4 → 5 ◆",
    desc: "擴充高純度雙晶導流座（需先裝設結晶座 I 且達二級匠師 ✦5）：魔力上限升至 5 ◆。"
  },
  {
    id: "extra_slot",
    icon: "🧰",
    name: "加寬器具配置槽",
    cost: 900, // 9 銀
    minRenown: 2,
    short: "案頭同時可裝器具 3 → 4 格",
    desc: "改裝實木案頭掛架（需達三級特許 ✦2）：可同時裝備 4 件工坊器具與 4 張專屬牌！"
  },
  {
    id: "grand_signboard",
    icon: "🪧",
    name: "奧伊薩斯特招牌翻新",
    cost: 1400, // 14 銀
    minRenown: 9,
    short: "全委託基本工資與客人預算 +20%",
    desc: "重漆門面並掛上協會一級特許木牌（需達一級特許 ✦9）：所有委託基本工資與客人預算提高 20%。"
  }
];

// 3 招固定直覺招牌法術（無繁雜 Lv.1~3 熟練次數表，一眼看懂！）
window.RICHTER_ACTIONS = [
  {
    id: "earth",
    icon: "🪨",
    name: "操縱大地",
    cost: 2,
    short: "壓-40・修+14・本回免反動",
    desc: "耗 2 ◆（免精力）：立刻魔壓 -40、修復 +14，並鎖定本回合免受一切反動與升壓！"
  },
  {
    id: "gaze",
    icon: "👁️",
    name: "魔力凝視",
    cost: 2,
    short: "抽2牌・本回成色+50%",
    desc: "耗 2 ◆（免精力）：立刻抽 2 張牌，且本回合所有工法牌獲得的成色 +50%！"
  },
  {
    id: "bargain",
    icon: "💬",
    name: "務實周旋",
    cost: 1,
    short: "預算+18%・偏高價+28%",
    desc: "耗 1 ◆（免精力・每單限 1 次）：本單客人預算 +18%，偏高價成交率額外 +28%！"
  }
];

window.WORKSHOP_CONSUMABLES = [
  // 只標註客觀性能（免精力即時生效），不預設用途標籤；屬規格外資源，定價皆達同階物品一半以上！
  {
    id: "pine_resin_pack",
    icon: "🌲",
    name: "北境精煉松脂",
    cost: 160,
    short: "免精力｜魔壓 -32・本回魔壓鎖定",
    desc: "免精力即時生效：立刻降低魔壓 32，且本回合後續出牌與反動不再上升魔壓。"
  },
  {
    id: "mint_snuff",
    icon: "🌿",
    name: "薄荷醒神鼻煙",
    cost: 200,
    short: "免精力｜魔力 +1 ◆・抽 2 牌",
    desc: "免精力即時生效：回復魔力 +1 ◆（不超過上限），並立刻補抽 2 張手牌。"
  },
  {
    id: "guild_seal_wax",
    icon: "🕯️",
    name: "協會檢定封蠟",
    cost: 240,
    short: "免精力｜本單預算 +15%・偏高價 +15%",
    desc: "免精力即時生效：本單客人預算上限 +15%、偏高價成交率 +15%。"
  },
  {
    id: "mana_vial",
    icon: "🔮",
    name: "濃縮魔力晶瓶",
    cost: 380,
    short: "免精力｜魔力 +2 ◆・本回精力 +1⚡",
    desc: "免精力即時生效：回復魔力 +2 ◆（不超過上限），且本回合額外獲得 +1⚡ 精力。"
  },
  {
    id: "earth_anchor",
    icon: "🪨",
    name: "矮人岩心定錨",
    cost: 420,
    short: "免精力｜魔壓歸零・解凍・連 2 回免反動",
    desc: "免精力即時生效：魔壓歸零並解凍全手牌，連續 2 回合免疫反動與共振。"
  },
  {
    id: "stardust_powder",
    icon: "🧪",
    name: "星塵濃縮魔粉",
    cost: 450,
    short: "免精力｜本回全牌成色 +50%（加算）",
    desc: "免精力即時生效：本回合所有工法牌獲得的成色 +50%（與高壓區加算）。"
  },
  {
    id: "imperial_brandy",
    icon: "🥂",
    name: "帝國陳釀白蘭地",
    cost: 480,
    short: "免精力｜本單預算 +22%・偏高價 +22%",
    desc: "免精力即時生效：本單客人預算上限 +22%、偏高價成交率 +22%。"
  },
  {
    id: "bottled_lightning",
    icon: "⚡",
    name: "北境封雷瓶",
    cost: 650,
    short: "免精力｜修復 +30・成色 +16・零魔壓",
    desc: "免精力即時生效：零魔壓直接注入修復 +30 與成色 +16。"
  }
];

window.RANDOM_EVENTS = [
  {
    id: "dwarf_peddler",
    icon: "🧳",
    badge: "ALLEY ENCOUNTER // 夜間機緣",
    title: "避雨的矮人行腳商",
    story:
      "開店前夕，一名背著厚重紅銅貨箱的矮人行商躲進屋簷避雨。他急著趕在宵禁前出城，壓低聲音問你要不要 6 折收下箱底的一件工坊器具，或是幫他順手打磨銅扣換一瓶行旅消耗品。",
    choices: [
      {
        id: "buy_half_equip",
        label: "💰 6 折收購箱底器具（機緣撿漏）",
        hint: "以 6 折價收下 1 件目前未持有的工坊器具（可越過匠譽提前撿漏！）。",
        tag: "機緣器具"
      },
      {
        id: "trade_consumables",
        label: "🔧 免費替他打磨銅扣換一瓶消耗品",
        hint: "不花銅銀，換取 1 件隨身消耗品（松脂／鼻煙／封蠟隨機其一）裝入腰帶。",
        tag: "以工換物"
      },
      {
        id: "ask_news",
        label: "☕ 泡杯熱茶閒聊北境行市",
        hint: "穩妥收下一筆茶資，並摸清今晚相場令偏高價成交率 +10%。",
        tag: "茶資／相場"
      }
    ]
  },
  {
    id: "association_notes",
    icon: "📜",
    badge: "ARCANE FRAGMENT // 協會殘頁",
    title: "廢棄術式草稿的微光",
    story:
      "路過的見習魔法使在協會後巷撿到一疊沾著雨水的實驗室淘汰稿，紙頁間仍殘留著高階穩壓陣的微弱魔力脈動。你正猶豫要不要花點心神把裡頭的訣竅拆出來。",
    choices: [
      {
        id: "study_gamble",
        label: "👁️ 強行解析殘頁（70% 大成 / 30% 反震）",
        hint: "70% 領悟「今夜開局自帶成色 +16・高壓機緣 +6%」；30% 遭殘壓震傷令今夜魔力 -1 ◆。",
        tag: "風險博弈"
      },
      {
        id: "pragmatic_sort",
        label: "📐 務實拆解實用的穩壓陣圖",
        hint: "零風險獲得「今夜每單初始魔壓 -10」，並順手收下一筆抄錄費。",
        tag: "穩壓增益"
      }
    ]
  },
  {
    id: "nameless_chest",
    icon: "🏺",
    badge: "FORTUNE GAMBLE // 巷口奇匣",
    title: "無名古銅鎖匣",
    story:
      "商隊卸貨時留下一只無人認領的生鏽古銅小匣，貼耳能聽見裡頭器具的清脆魔鳴，但鎖芯纏著不穩定的防盜魔壓。要以土系魔力硬拆，還是只拆外殼賣銅？",
    choices: [
      {
        id: "force_open",
        label: "🪨 以土魔法強拆古鎖（65% 免費器具 / 35% 震損）",
        hint: "65% 直接開出 1 件未持有工坊器具；35% 震損工具須付修繕費，但仍撿出 1 份『🌲 北境精煉松脂』。",
        tag: "孤注一擲"
      },
      {
        id: "salvage_safe",
        label: "🔩 務實拆下外殼黃銅零件",
        hint: "安全回收一筆黃銅零件銀錢，並令今夜偏高價成交率 +10%。",
        tag: "零風險"
      }
    ]
  },
  {
    id: "denken_gift",
    icon: "☕",
    badge: "OLD FRIEND // 故人捎物",
    title: "鄧肯遣人送來的醒神茶罐",
    story:
      "宮廷侍從冒雨送來一只刻有老友落款的錫製茶罐，便條上只寫著：「奧伊薩斯特的夜越來越長了，別硬撐壞了手。」你可以自己泡來提神，或擺上櫥窗招攬路過的法師。",
    choices: [
      {
        id: "drink_tea",
        label: "🍵 獨自泡一壺濃郁醒神茶",
        hint: "今夜魔力上限暫時 +1 ◆ 並立刻補滿今夜魔力，整夜法術餘裕更寬鬆。",
        tag: "魔限補滿"
      },
      {
        id: "display_window",
        label: "🏮 擺上櫥窗招攬街坊與協會熟客",
        hint: "收下一筆茶資，並令今夜全體客人預算 +15%、偏高價成交率 +10%（無法恢復已熄滅夜燈）。",
        tag: "茶資／預算"
      }
    ]
  },
  {
    id: "klug_scraps",
    icon: "⚡",
    badge: "RIVAL CHALLENGE // 白塔試探",
    title: "克勞送來的報廢晶核籃",
    story:
      "對街白塔工坊的學徒拎來一籃殘破魔晶，傳話說這些都是新式制式陣判定「無法標準化修復」的廢核——「克勞先生說，前輩若真拆得出門道，便全歸舊店了。」",
    choices: [
      {
        id: "refine_cores",
        label: "✨ 連夜以老派土法精煉殘核",
        hint: "提煉 1 份『🧪 星塵濃縮魔粉』，並令今夜開局成色 +10、高壓機緣傳世率 +10%！",
        tag: "精煉＋機緣"
      },
      {
        id: "send_critique",
        label: "💬 附上一紙二級匠師改良批註回敬",
        hint: "贏得街頭敬意：直接賺取顧問銀錢並獲得「匠譽 +1」，今夜偏高價成交率 +15%！",
        tag: "匠譽＋議價"
      }
    ]
  },
  {
    id: "blackmarket_collector",
    icon: "🌙",
    badge: "NIGHT BROKER // 夜巷掮客",
    title: "披著灰斗篷的魔導收集家",
    story:
      "雨幕裡一位北境收集家輕敲後門，眼神銳利地打量著你案上的手藝。他願以 6 折讓出一件箱底稀罕消耗品，或者直接簽一紙今夜的夜巷客源約，替你引薦出手闊綽的熟門客。",
    choices: [
      {
        id: "buy_bundle",
        label: "🧪 6 折收購一件高階消耗品",
        hint: "以 6 折優惠銀錢直接買下 1 件稀罕高階消耗品裝入腰帶（需付現銀）。",
        tag: "折價稀品"
      },
      {
        id: "sell_reputation",
        label: "💰 簽下今夜夜巷客源約",
        hint: "零花費獲得今夜增益「每完修 1 件委託額外 +15% 引薦加給」！",
        tag: "今夜增收"
      }
    ]
  }
];

window.ITEM_BLUEPRINTS = {
  wood_staff: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8c623d"/>
          <stop offset="100%" stop-color="#4e331e"/>
        </linearGradient>
      </defs>
      <path d="M46 168 L266 62" stroke="url(#woodGrad)" stroke-width="18" stroke-linecap="round"/>
      <path d="M266 62 C290 46 318 60 308 86 C300 106 274 96 282 78" fill="none" stroke="#a6794d" stroke-width="11" stroke-linecap="round"/>
    </svg>
  `,
  brass_lantern: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <circle cx="180" cy="44" r="16" fill="none" stroke="#c8a258" stroke-width="6"/>
      <path d="M138 68 L222 68 L208 54 L152 54 Z" fill="#9a7838" stroke="#e4c37b" stroke-width="2"/>
      <rect x="142" y="68" width="76" height="94" rx="4" fill="rgba(240,192,102,0.12)" stroke="#c8a258" stroke-width="4"/>
      <line x1="164" y1="68" x2="164" y2="162" stroke="#b69049" stroke-width="3"/>
      <line x1="196" y1="68" x2="196" y2="162" stroke="#b69049" stroke-width="3"/>
      <polygon points="180,92 192,116 180,138 168,116" fill="#f5c96b" opacity="0.88"/>
      <rect x="132" y="162" width="96" height="18" rx="4" fill="#8b6b31" stroke="#e4c37b" stroke-width="2"/>
    </svg>
  `,
  reading_wand: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="164" x2="256" y2="74" stroke="#6f4e37" stroke-width="13" stroke-linecap="round"/>
      <ellipse cx="148" cy="123" rx="9" ry="7" fill="#c7a86e"/>
      <path d="M248 78 L272 67 L268 83 Z" fill="#c7a86e"/>
      <polygon points="270,68 312,40 296,80" fill="#a8d8ea" stroke="#e5f6fc" stroke-width="2"/>
    </svg>
  `,
  gilded_staff: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <line x1="42" y1="176" x2="252" y2="74" stroke="#313954" stroke-width="15" stroke-linecap="round"/>
      <line x1="48" y1="173" x2="248" y2="76" stroke="#d4b475" stroke-width="4" stroke-dasharray="14 8"/>
      <circle cx="264" cy="68" r="24" fill="none" stroke="#f0cf85" stroke-width="6"/>
      <polygon points="264,28 282,58 264,86 246,58" fill="#5e5a68" stroke="#f0cf85" stroke-width="2.5"/>
    </svg>
  `,
  ancient_relic_staff: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <line x1="38" y1="180" x2="244" y2="74" stroke="#472838" stroke-width="16" stroke-linecap="round"/>
      <line x1="44" y1="177" x2="240" y2="76" stroke="#f2d594" stroke-width="3"/>
      <path d="M236 78 C246 34 294 24 316 58 C326 84 296 112 262 100" fill="none" stroke="#d4b475" stroke-width="6" stroke-linecap="round"/>
      <polygon points="276,42 294,68 276,94 258,68" fill="#c98cf5" stroke="#f6e6ff" stroke-width="2.5"/>
      <circle cx="150" cy="122" r="11" fill="#231a29" stroke="#d4b475" stroke-width="3"/>
    </svg>
  `,
  pocket_watch: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <circle cx="180" cy="40" r="14" fill="none" stroke="#d4a66a" stroke-width="5"/>
      <rect x="171" y="50" width="18" height="14" rx="3" fill="#b4834c" stroke="#edd09a" stroke-width="2"/>
      <circle cx="180" cy="124" r="60" fill="#251d18" stroke="#c79558" stroke-width="8"/>
      <circle cx="180" cy="124" r="48" fill="#182230" stroke="#e4c686" stroke-width="2" stroke-dasharray="4 6"/>
      <circle cx="180" cy="124" r="16" fill="none" stroke="#85d2ef" stroke-width="2" opacity="0.8"/>
      <line x1="180" y1="124" x2="180" y2="90" stroke="#f6d88b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="180" y1="124" x2="208" y2="136" stroke="#88e0ff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="180" cy="124" r="5" fill="#f6d88b"/>
    </svg>
  `,
  mage_brooch: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <line x1="96" y1="112" x2="264" y2="112" stroke="#b9935a" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="180" cy="112" rx="64" ry="44" fill="#26202a" stroke="#cda463" stroke-width="7"/>
      <ellipse cx="180" cy="112" rx="52" ry="33" fill="none" stroke="#ecd198" stroke-width="2" stroke-dasharray="8 5"/>
      <path d="M180 78 L204 112 L180 146 L156 112 Z" fill="#63b5d9" stroke="#d8f6ff" stroke-width="2.5"/>
      <circle cx="116" cy="112" r="7" fill="#d8b06c"/>
      <circle cx="244" cy="112" r="7" fill="#d8b06c"/>
    </svg>
  `,
  brass_compass: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="94" y="102" width="22" height="20" rx="4" fill="#a88042" stroke="#e4c27d" stroke-width="2"/>
      <circle cx="180" cy="112" r="62" fill="#1b222c" stroke="#c99f54" stroke-width="9"/>
      <circle cx="180" cy="112" r="49" fill="none" stroke="#dec07c" stroke-width="1.8"/>
      <line x1="180" y1="64" x2="180" y2="160" stroke="#7a6c4e" stroke-width="1.5"/>
      <line x1="132" y1="112" x2="228" y2="112" stroke="#7a6c4e" stroke-width="1.5"/>
      <polygon points="180,74 191,112 180,150 169,112" fill="#77d6f2" stroke="#effcff" stroke-width="2"/>
      <circle cx="180" cy="112" r="6" fill="#f5d282"/>
    </svg>
  `,
  rune_quill: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <path d="M62 168 L244 68 C278 46 312 42 308 66 C300 96 254 118 196 124 Z" fill="#dce4ee" stroke="#f5f8fc" stroke-width="2" opacity="0.9"/>
      <line x1="56" y1="172" x2="292" y2="56" stroke="#b99352" stroke-width="6" stroke-linecap="round"/>
      <polygon points="44,178 76,154 84,168" fill="#f0cb78" stroke="#fff2c8" stroke-width="2"/>
      <rect x="252" y="132" width="44" height="46" rx="8" fill="#1c2a44" stroke="#c8a258" stroke-width="3.5"/>
      <rect x="260" y="122" width="28" height="12" rx="3" fill="#b48a46"/>
      <ellipse cx="274" cy="155" rx="13" ry="12" fill="#4aa4f0" opacity="0.75"/>
    </svg>
  `,
  arcane_bangle: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="180" cy="114" rx="92" ry="48" fill="none" stroke="#d9b266" stroke-width="15"/>
      <ellipse cx="180" cy="114" rx="92" ry="48" fill="none" stroke="#fff0c0" stroke-width="3" stroke-dasharray="14 8"/>
      <polygon points="180,54 194,68 180,82 166,68" fill="#70e0ef" stroke="#ebfcff" stroke-width="2"/>
      <circle cx="96" cy="112" r="10" fill="#82d2f5" stroke="#fff2cb" stroke-width="2.5"/>
      <circle cx="264" cy="112" r="10" fill="#a88bf5" stroke="#fff2cb" stroke-width="2.5"/>
    </svg>
  `,
  grimoire_case: `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="92" y="46" width="176" height="128" rx="10" fill="#231c2e" stroke="#c5d2e4" stroke-width="6"/>
      <rect x="104" y="58" width="152" height="104" rx="6" fill="none" stroke="#d8b56c" stroke-width="2.5"/>
      <path d="M92 72 L118 46 M268 72 L242 46 M92 148 L118 174 M268 148 L242 174" stroke="#8fd8f7" stroke-width="5" stroke-linecap="round"/>
      <polygon points="180,80 206,110 180,140 154,110" fill="#7e4cc4" stroke="#f4d88c" stroke-width="3"/>
      <circle cx="180" cy="110" r="10" fill="#f4d88c"/>
    </svg>
  `
};

// 遞進式 4 大關卡設定（1 金 = 100 銀 = 10,000 銅；第 1～4 夜紮實停留在銅→銀，並帶固定店租燈油維持費！）
window.NIGHT_CONFIGS = {
  1: {
    title: "第 1 夜｜秋雨暖身",
    subtitle: "★ 街角日常（銅幣小件 50～90 銅・工期 3 回合・打烊店租 40 銅）",
    ambiance: "rain",
    quota: 150,  // 1 銀 50 銅
    upkeep: 40,  // 40 銅店租燈油
    openingLine: "秋雨初落，奧伊薩斯特街角的小店點起兩盞夜燈。今晚先從尋常懷錶、胸針、羅盤與木杖起步，穩紮穩打完成契約並賺滿 1 銀 50 銅（打烊還要付 40 銅店租與燈油）吧。",
    orderPool: ["lukas_pocket", "lukas_1", "clara_brooch", "clara_quill_n1", "marcus_compass", "marcus_1", "marcus_charm_n1", "laufen_cloakpin", "albrecht_inkpen", "clara_1"]
  },
  2: {
    title: "第 2 夜｜協會交流會前夕",
    subtitle: "★★ 協會急件（銀幣過載件 1 銀 20 銅～2 銀・打烊店租 1 銀）",
    ambiance: "storm",
    quota: 350,  // 3 銀 50 銅
    upkeep: 100, // 1 銀店租燈油
    openingLine: "明早大陸魔法協會舉辦交流會，大批帶著鍍金杖、疾風手環與星象懷錶的法師湧上門——每件皆開始伴隨劇烈過載與共振反動，今晚須穩住 3 銀 50 銅業績並留足 1 銀店租！",
    orderPool: ["albrecht_1", "albrecht_wand_n2", "marcus_2", "lukas_lantern_n2", "clara_2", "laufen_bangle", "laufen_watchlid_n2", "lukas_compass2", "klug_watch_n2", "denken_watch"]
  },
  3: {
    title: "第 3 夜｜北境寒流暴雪",
    subtitle: "★★★ 北境高危（霜蝕重件 2 銀 50 銅～3 銀 80 銅・打烊店租 2 銀 20 銅）",
    ambiance: "snow",
    quota: 700,  // 7 銀
    upkeep: 220, // 2 銀 20 銅店租燈油
    openingLine: "北境高原突襲大雪，連夜趕回城裡的護衛與法師帶回了重型暖爐燈與秘銀法書匣。寒霜會凍結手牌、高壓隨時爆裂，兼顧預算規劃與匠譽口碑突破 7 銀大關吧！",
    orderPool: ["lukas_3", "marcus_3", "marcus_alder_n3", "laufen_2", "albrecht_3", "clara_3", "klug_grimoire_n3", "denken_compass_n3"]
  },
  4: {
    title: "第 4 夜｜協會特級評鑑夜（BOSS）",
    subtitle: "★★★★ 特級古物（單件 5～8 銀・全反動壓境・目標 16 銀・店租 4 銀 50 銅）",
    ambiance: "fog",
    quota: 1600, // 16 銀
    upkeep: 450, // 4 銀 50 銅店租燈油
    openingLine: "奧伊薩斯特一級魔法使與宮廷法師們聽聞了這間夜燈工坊的名聲——今晚三件皆是沉甸甸的特級古物，善用你的器具牌組與工坊擴建衝破 16 銀特級評鑑吧！",
    orderPool: ["albrecht_boss", "clara_boss", "laufen_boss", "klug_boss"],
    finaleOrder: "denken_boss"
  }
};

window.ENDLESS_HIGH_POOL = [
  "lukas_3",
  "marcus_3",
  "marcus_alder_n3",
  "laufen_2",
  "albrecht_3",
  "clara_3",
  "klug_grimoire_n3",
  "denken_compass_n3",
  "albrecht_boss",
  "clara_boss",
  "laufen_boss",
  "klug_boss",
  "denken_boss"
];

window.CUSTOMERS_DB = {
  // ===== Night 1 (Warmup — ★ Common: 60 銅 ～ 1 銀 20 銅) =====
  lukas_1: {
    guestKey: "lukas",
    guestName: "見習魔法使・盧卡斯",
    itemName: "裂開的赤楊木練習杖",
    rarity: "common",
    itemArt: "assets/item_wood_staff.jpg",
    itemLore: "「杖身纏滿麻繩與蠟痕，是北方商道見習法師最樸實的起步杖。」",
    itemCodexLore: "以中央諸國常見的赤楊木削製而成，握柄已被汗水與練習時的火苗熏得發亮。雖沒有昂貴魔晶，但木紋裡留著使用者細心保養的痕跡。",
    blueprint: "wood_staff",
    stability: 3,
    introLine: "「利希塔先生！明早要隨商隊北上，練習杖卻裂了……拜託幫我補好！」",
    suggestPrice: 60,
    maxBudget: 80,
    minPrice: 30,
    maxPrice: 160,
    faults: [
      { x: 34, y: 63, label: "表層裂縫", needTool: "resin" },
      { x: 64, y: 40, label: "木紋內芯", needTool: "brass" }
    ],
    reactHappy: "「太結實了！這下隨商隊出發就安心多了！」",
    reactTense: "「唔、有點貴……不過能修好還是幫了大忙！」",
    reactAngry: "「這價錢太誇張了……我真的付不起！」",
    reactBroken: "「哇啊——木杖整個斷掉了！？明天我該怎麼辦啊……」"
  },
  marcus_1: {
    guestKey: "marcus",
    guestName: "商隊護衛・馬庫斯",
    itemName: "凹陷的黃銅防風魔導燈",
    rarity: "common",
    itemArt: "assets/item_brass_lantern.jpg",
    itemLore: "「熬過十數次山道夜雨的厚重銅燈，燈罩留著礫石撞擊痕。」",
    itemCodexLore: "北方馬車隊標準配備的魔導照明燈，外框以厚實黃銅鉚接防風，燈心內嵌一顆低耗能暖黃晶核。只要晶核不裂，便能在荒野連亮三夜。",
    blueprint: "brass_lantern",
    stability: 3,
    introLine: "「老闆，北邊大風把提燈銅框撞凹了，晶核也閃個不停，明早趕路用啊。」",
    suggestPrice: 90,
    maxBudget: 110,
    minPrice: 40,
    maxPrice: 220,
    faults: [
      { x: 40, y: 24, label: "變形銅框", needTool: "brass" },
      { x: 52, y: 56, label: "不穩晶核", needTool: "mana" }
    ],
    reactHappy: "「手藝真俐落！光線穩得跟新的一樣！」",
    reactTense: "「嗯，手藝不錯就是小貴了點。拿去吧。」",
    reactAngry: "「修個舊提燈這麼黑心，我找別人去！」",
    reactBroken: "「喂喂，你把裡面的魔晶弄爆了啊老闆！這筆我可不付！」"
  },
  clara_1: {
    guestKey: "clara",
    guestName: "見習女魔法使・克拉拉",
    itemName: "碎裂的水晶讀書杖",
    rarity: "common",
    itemArt: "assets/item_reading_wand.jpg",
    itemLore: "「前端鑲著冰藍棱晶的細巧短杖，專為深夜抄寫術式設計。」",
    itemCodexLore: "奧伊薩斯特魔法學院學生人手一支的照明與檢索短杖，木柄輕巧、棱晶能發出不刺眼的微藍冷光，只是抗摔能力一向堪憂。",
    blueprint: "reading_wand",
    stability: 3,
    introLine: "「對、對不起這麼晚打擾！我把明天筆記考用的結晶杖摔出裂紋了……」",
    suggestPrice: 120,
    maxBudget: 150,
    minPrice: 60,
    maxPrice: 300,
    faults: [
      { x: 29, y: 65, label: "杖身刮痕", needTool: "resin" },
      { x: 53, y: 47, label: "鬆脫接環", needTool: "brass" },
      { x: 78, y: 26, label: "結晶微裂", needTool: "mana" }
    ],
    reactHappy: "「魔力變得好順暢！明天考試一定沒問題了！」",
    reactTense: "「好貴……這週點心錢沒了，但還是謝謝您……」",
    reactAngry: "「這價錢我還是跟同學借備用的好了……」",
    reactBroken: "「咦！？水晶整個碎成粉末了……完蛋了……」"
  },
  lukas_pocket: {
    guestKey: "lukas",
    guestName: "見習魔法使・盧卡斯",
    itemName: "停擺的銅殼魔力懷錶",
    rarity: "common",
    itemArt: "assets/item_pocket_watch.jpg",
    itemLore: "「錶蓋刮花的小巧紅銅懷錶，用來測算商隊夜班換崗與魔力潮汐。」",
    itemCodexLore: "中央諸國行腳商人與見習法師愛用的平價魔導懷錶，內置一枚微弱計時發條與螢光錶盤，雖不值幾枚銅幣，卻是趕路不誤時辰的小幫手。",
    blueprint: "pocket_watch",
    stability: 3,
    introLine: "「利希塔先生！我這只便宜的銅殼懷錶摔停了，明早集合怕睡過頭，能順手幫我調一下嗎？」",
    suggestPrice: 50,
    maxBudget: 70,
    minPrice: 20,
    maxPrice: 140,
    faults: [
      { x: 40, y: 56, label: "裂紋錶鏡", needTool: "resin" },
      { x: 60, y: 58, label: "卡死游絲", needTool: "brass" }
    ],
    reactHappy: "「滴答滴答又開始走了！只要幾十枚銅板真是太划算啦！」",
    reactTense: "「嗚、都快比買新的貴了……不過走得好準！」",
    reactAngry: "「修只舊銅錶收這麼貴，我還是看太陽算時間好了！」",
    reactBroken: "「啊——發條直接彈飛出來了！？這下真得遲到了……」"
  },
  clara_brooch: {
    guestKey: "clara",
    guestName: "見習女魔法使・克拉拉",
    itemName: "黯淡的學院銅紋胸針",
    rarity: "common",
    itemArt: "assets/item_mage_brooch.jpg",
    itemLore: "「刻有奧伊薩斯特桂冠徽記的銅質防寒胸針，中央淡藍小晶微弱閃爍。」",
    itemCodexLore: "魔法學院新生入學配發的制式斗篷胸針，鑲有一顆低出力暖流小晶石，能在秋雨夜裡替單薄法袍帶來些許暖意。",
    blueprint: "mage_brooch",
    stability: 3,
    introLine: "「利希塔先生，我淋完雨後學院發的防寒胸針就不發熱了，別針也有點鬆……」",
    suggestPrice: 70,
    maxBudget: 90,
    minPrice: 30,
    maxPrice: 180,
    faults: [
      { x: 36, y: 52, label: "鬆脫銅針", needTool: "brass" },
      { x: 50, y: 50, label: "受潮暖晶", needTool: "mana" }
    ],
    reactHappy: "「哇，一下子就暖烘烘的！這下晚上走回宿舍不怕著涼了！」",
    reactTense: "「稍微超出零用錢了……但還是謝謝您！」",
    reactAngry: "「這價錢我回學院請學姊幫我換顆新晶石算了……」",
    reactBroken: "「咦！？暖晶直接裂成兩半了……嗚嗚……」"
  },
  marcus_compass: {
    guestKey: "marcus",
    guestName: "商隊護衛・馬庫斯",
    itemName: "失準的北境商道指南針",
    rarity: "common",
    itemArt: "assets/item_brass_compass.jpg",
    itemLore: "「外殼佈滿磕碰痕跡的黃銅魔導羅盤，指針因磁擾而呆滯不動。」",
    itemCodexLore: "跑北境山道不可或缺的簡易抗魔指南針，以黃銅密閉防雪、內灌穩壓魔油。只要清掉受潮鏽垢並重校指針，又能再走上好幾個冬季。",
    blueprint: "brass_compass",
    stability: 3,
    introLine: "「老闆，這顆跑山道用的舊銅羅盤受潮卡死了，指針亂指一通，幫我順手修順吧。」",
    suggestPrice: 80,
    maxBudget: 100,
    minPrice: 40,
    maxPrice: 200,
    faults: [
      { x: 34, y: 50, label: "鏽蝕銅軸", needTool: "brass" },
      { x: 50, y: 52, label: "失準磁針", needTool: "mana" },
      { x: 66, y: 50, label: "滲水膠圈", needTool: "resin" }
    ],
    reactHappy: "「指針穩穩指向正北！這銅板花得值！」",
    reactTense: "「嗯，手藝是沒話說，就是貴了幾枚銅板。」",
    reactAngry: "「修顆舊羅盤還開這價，我去市集重買一顆還比較省！」",
    reactBroken: "「喂喂，指針整個折斷卡死啦老闆！」"
  },
  laufen_cloakpin: {
    guestKey: "laufen",
    guestName: "高速魔法使・拉歐芬",
    itemName: "鬆脫的疾風斗篷扣",
    rarity: "common",
    itemArt: "assets/item_mage_brooch.jpg",
    itemLore: "「能壓住高速移動時狂風吹掀斗篷的輕巧銅扣，扣環已被勾歪。」",
    itemCodexLore: "拉歐芬為了在屋頂間施展高速移動而不被斗篷遮住視線，特地請匠師加裝微弱附著魔紋的斗篷扣，雖是日常小物卻幾乎天天在風裡挨撞。",
    blueprint: "mage_brooch",
    stability: 3,
    introLine: "「嘿嘿打擾啦！剛才從鐘樓屋頂跳下來的時候斗篷扣被煙囪勾歪了，趕著回去吃晚餐，幫我快修一下嘛！」",
    suggestPrice: 100,
    maxBudget: 130,
    minPrice: 50,
    maxPrice: 250,
    faults: [
      { x: 36, y: 52, label: "彎折扣舌", needTool: "brass" },
      { x: 64, y: 52, label: "刮花桂冠", needTool: "resin" }
    ],
    reactHappy: "「耶！扣起來超牢固！這枚銀幣給你不用找囉～」",
    reactTense: "「唔、甜點錢少了一點點，不過修得好快！」",
    reactAngry: "「咦——一個小斗篷扣這麼貴，老爺爺知道會唸我的啦！」",
    reactBroken: "「哇啊——扣環斷成兩截了！回家斗篷要飛起來啦！」"
  },
  albrecht_inkpen: {
    guestKey: "albrecht",
    guestName: "學院派・艾伯特",
    itemName: "漏墨的魔紋羽毛筆",
    rarity: "common",
    itemArt: "assets/item_rune_quill.jpg",
    itemLore: "「雪白梟羽配鎏金筆尖的術式抄寫筆，筆舌龜裂正滲出藍光魔墨。」",
    itemCodexLore: "奧伊薩斯特魔法使繪製精密魔力術式草稿時愛用的導魔羽毛筆，金尖刻有微細導墨槽，能讓稀釋魔墨均勻附著於羊皮紙上。",
    blueprint: "rune_quill",
    stability: 3,
    introLine: "「咳……別多問！這支抄術式用的導魔羽筆忽然漏墨弄髒了手稿，趕緊替我修好，別讓人看見我進這間小店。」",
    suggestPrice: 110,
    maxBudget: 140,
    minPrice: 50,
    maxPrice: 260,
    faults: [
      { x: 22, y: 74, label: "龜裂金尖", needTool: "brass" },
      { x: 50, y: 52, label: "導墨羽管", needTool: "resin" },
      { x: 76, y: 68, label: "失壓墨囊", needTool: "mana" }
    ],
    reactHappy: "「哼，出墨比原本還滑順。算你這巷弄小店還有兩把刷子。」",
    reactTense: "「區區一支羽筆竟敢收這麼貴……拿去拿去！」",
    reactAngry: "「荒謬！這價錢都能去大道買全新的了！」",
    reactBroken: "「你把我的鎏金筆尖壓劈叉了！？真是浪費時間！」"
  },
  marcus_charm_n1: {
    guestKey: "marcus",
    guestName: "商隊護衛・馬庫斯",
    itemName: "舊銅製商隊防寒胸針",
    rarity: "common",
    itemArt: "assets/item_mage_brooch.jpg",
    itemLore: "「別針內側刻著極淺的商隊編號，暖晶小到只夠護住一雙拿杖的年輕手。」",
    itemCodexLore: "北境商隊早年配給新進護衛的粗銅防寒扣，正面早被砂礫磨平，扣針卻被人細心打磨過免得勾破單薄的見習法袍。",
    blueprint: "mage_brooch",
    stability: 3,
    introLine: "「老闆，幫我把這枚舊胸針的暖晶調亮些……別問給誰的。隊裡有剛上北路的毛頭小子，天還沒亮手就凍得直抖，拿杖都不穩。」",
    suggestPrice: 75,
    maxBudget: 100,
    minPrice: 40,
    maxPrice: 170,
    faults: [
      { x: 36, y: 52, label: "鈍化銅針", needTool: "brass" },
      { x: 50, y: 50, label: "衰弱暖晶", needTool: "mana" }
    ],
    reactHappy: "「暖度剛剛好，不燙手也不扎衣領。老闆手藝穩，這點銅板收好！」",
    reactTense: "「嘖，替小子添置舊物還花得比預想貴……拿去吧。」",
    reactAngry: "「修枚壓箱底的舊銅扣還開這種價，我回商隊另想辦法！」",
    reactBroken: "「喂喂，暖晶怎麼直接炸裂了！？這下明天拿什麼塞給那小子……」"
  },
  clara_quill_n1: {
    guestKey: "clara",
    guestName: "見習女魔法使・克拉拉",
    itemName: "借來的舊銀紋羽筆",
    rarity: "common",
    itemArt: "assets/item_rune_quill.jpg",
    itemLore: "「雪白梟羽配暗銀筆箍，筆舌沾著一股罕見的普魯士藍高級魔墨氣味。」",
    itemCodexLore: "原屬於奧伊薩斯特名門學院生的抄寫羽筆，筆桿末端原本的家徽似乎被人刻意用銼刀磨淡了，只留下一道冷冽的藍墨槽痕。",
    blueprint: "rune_quill",
    stability: 3,
    introLine: "「利希塔先生，這支羽筆是今早忽然擺在我書桌上的，沒有署名卻好用得不得了……可我不小心摔歪了筆尖，得趕緊修好還給人家！」",
    suggestPrice: 65,
    maxBudget: 85,
    minPrice: 30,
    maxPrice: 150,
    faults: [
      { x: 22, y: 74, label: "歪斜銀尖", needTool: "brass" },
      { x: 50, y: 52, label: "微裂羽管", needTool: "resin" }
    ],
    reactHappy: "「出墨比剛拿到時還細緻！這下能堂堂正正放回書桌還給好心人了！」",
    reactTense: "「唔、有點貴……但這是借來的貴重東西，絕不能馬虎！」",
    reactAngry: "「這價錢我真的掏不出來啦……只好硬著頭皮去查是誰的筆再道歉了……」",
    reactBroken: "「咦！？銀尖整個斷掉了……這可是不知哪位前輩的貴重筆啊……」"
  },

  // ===== Night 2 (Hazard: ⚡ Overload Priority — ★★ Rare: 9 銀 ～ 12 銀) =====
  albrecht_1: {
    guestKey: "albrecht",
    guestName: "學院派・艾伯特",
    itemName: "過載燒焦的鍍金紋章杖",
    rarity: "rare",
    itemArt: "assets/item_gilded_staff.jpg",
    itemLore: "「名門定製的深藍金紋禮杖，頂端黑晶因強催高階術式而燙手。」",
    itemCodexLore: "雕有家族紋章與鍍金絲線的昂貴禮儀戰杖，導魔速率極快卻缺乏餘壓緩衝。一旦頂端黑晶積蓄過載魔力，未先穩壓便動錘只會引爆整條迴路。",
    blueprint: "gilded_staff",
    stability: 2,
    introLine: "「餵！這把鍍金杖頂端過載發燙了，明早交流會急用。別搞砸了，先穩壓還是先修漆你自己看著辦！」",
    suggestPrice: 1200,
    maxBudget: 1400,
    minPrice: 500,
    maxPrice: 2800,
    faults: [
      { x: 28, y: 67, label: "金漆剝落", needTool: "resin" },
      { x: 52, y: 48, label: "握把護箍", needTool: "brass" },
      { x: 74, y: 24, label: "過載黑晶", needTool: "mana", overload: true }
    ],
    reactHappy: "「哼，穩壓得無可挑剔！這袋銀幣賞你了。」",
    reactTense: "「嘖，居然敢開這種價……看在趕得上交流會的份上！」",
    reactAngry: "「當本少爺是盤子嗎！？不修了！」",
    reactBroken: "「你竟然直接把我的家族紋章杖弄爆了！？賠償金給我掏出來！」"
  },
  marcus_2: {
    guestKey: "marcus",
    guestName: "商隊領隊・馬庫斯",
    itemName: "過載商隊哨戒魔導燈",
    rarity: "rare",
    itemArt: "assets/item_brass_lantern.jpg",
    itemLore: "「可同時驅霧與警戒魔獸的強化哨燈，核心正發出危險嗡鳴。」",
    itemCodexLore: "商隊領隊專用的高輸出哨戒燈，為了穿透山谷濃霧硬塞進雙倍魔晶能量，導致核心長期處於臨界過載狀態，修繕前必須先安撫晶核。",
    blueprint: "brass_lantern",
    stability: 2,
    introLine: "「老闆，這盞哨戒燈魔力過載一直冒火花，不先把核心穩下來恐怕一敲外框就會爆啊！」",
    suggestPrice: 900,
    maxBudget: 1100,
    minPrice: 400,
    maxPrice: 2200,
    faults: [
      { x: 39, y: 24, label: "鬆脫吊環", needTool: "brass" },
      { x: 51, y: 52, label: "暴走魔晶", needTool: "mana", overload: true },
      { x: 55, y: 78, label: "底座縫隙", needTool: "resin" }
    ],
    reactHappy: "「果然還是找你最穩！以後整支商隊都來報到！」",
    reactTense: "「嗯，價錢硬了點，但命比較值錢。」",
    reactAngry: "「老主顧也開這種天價，告辭啦！」",
    reactBroken: "「轟的一聲全毀了……老闆，這筆商會賠償咱們可得照規矩算！」"
  },
  clara_2: {
    guestKey: "clara",
    guestName: "三級合格・克拉拉",
    itemName: "過載高階研究結晶杖",
    rarity: "rare",
    itemArt: "assets/item_reading_wand.jpg",
    itemLore: "「學院研究室借出的高純度棱晶短杖，殘留著實驗暴走的電弧。」",
    itemCodexLore: "由大陸魔法協會三級以上研究員使用的精密解析杖，杖首棱晶對魔力波動極度敏感。若不先疏導殘餘高壓，細微震動就足以震碎晶體。",
    blueprint: "reading_wand",
    stability: 2,
    introLine: "「利希塔先生救命！老師借我的研究杖實驗過載一直在嗡嗡響，感覺先碰別的地方就會炸掉！」",
    suggestPrice: 1000,
    maxBudget: 1200,
    minPrice: 400,
    maxPrice: 2400,
    faults: [
      { x: 29, y: 65, label: "護套磨損", needTool: "resin" },
      { x: 53, y: 47, label: "金銅接頭", needTool: "brass" },
      { x: 78, y: 26, label: "過載導晶", needTool: "mana", overload: true }
    ],
    reactHappy: "「呼——完全安靜下來了！這是研究室核撥的整袋銀幣酬勞！」",
    reactTense: "「薪水少一半了……但總比被老師罵好！」",
    reactAngry: "「這麼貴我真的付不起啦……」",
    reactBroken: "「啊啊啊——老師的研究杖炸開了！！協會規定要照價賠工料費的啦……」"
  },
  laufen_bangle: {
    guestKey: "laufen",
    guestName: "高速魔法使・拉歐芬",
    itemName: "過載疾風魔力手環",
    rarity: "rare",
    itemArt: "assets/item_arcane_bangle.jpg",
    itemLore: "「嵌著海藍風晶的金銀細環，因連續施展高速移動正噼啪閃著過載電弧。」",
    itemCodexLore: "輔助「高速移動」時穩定身形與風阻的高精度魔導手環，內環刻有極細的引風魔紋。若不先疏導殘餘過載風壓，直接敲擊環扣會震碎全部風晶。",
    blueprint: "arcane_bangle",
    stability: 2,
    introLine: "「痛痛痛！剛剛為了躲雨連放了五次高速移動，風晶手環整個過載發燙啦！拜託快幫我穩住它！」",
    suggestPrice: 1100,
    maxBudget: 1300,
    minPrice: 500,
    maxPrice: 2600,
    faults: [
      { x: 30, y: 50, label: "鬆動環扣", needTool: "brass" },
      { x: 50, y: 32, label: "過載風晶", needTool: "mana", overload: true },
      { x: 70, y: 52, label: "表層裂釉", needTool: "resin" }
    ],
    reactHappy: "「哇！戴起來像一陣輕風一樣涼爽！這袋銀幣給你！」",
    reactTense: "「唔、這次收好多銀幣喔……但總比手環炸掉好！」",
    reactAngry: "「太貴啦！我去請老爺爺幫我挑新的還比較划算！」",
    reactBroken: "「嗚哇——海藍風晶碎成粉末了啦……得扣工料賠償費喔……」"
  },
  lukas_compass2: {
    guestKey: "lukas",
    guestName: "北境見習・盧卡斯",
    itemName: "過載魔獸偵測羅盤",
    rarity: "rare",
    itemArt: "assets/item_brass_compass.jpg",
    itemLore: "「商隊公用的進階魔力偵測羅盤，因誤闖高濃度魔域而指針狂轉發燙。」",
    itemCodexLore: "比普通指南針高出一階的商隊魔獸警報羅盤，內藏高靈敏度感應魔晶，一旦掃描到複數魔獸便會蓄積過載壓力，必須優先穩壓方能拆修。",
    blueprint: "brass_compass",
    stability: 2,
    introLine: "「利希塔先生！商隊交給我保管的魔獸偵測羅盤在城外忽然過載狂轉，再不穩壓晶核就要燒毀了——商隊會出銀幣報銷！」",
    suggestPrice: 850,
    maxBudget: 1050,
    minPrice: 400,
    maxPrice: 2100,
    faults: [
      { x: 34, y: 50, label: "歪斜銅鉸", needTool: "brass" },
      { x: 50, y: 52, label: "暴走感應針", needTool: "mana", overload: true },
      { x: 66, y: 50, label: "焦黑封膠", needTool: "resin" }
    ],
    reactHappy: "「警報指針完全平穩下來了！真是太感謝您，這是商隊核發的銀幣！」",
    reactTense: "「多出來的幾枚銀幣我自己貼好了……能保住商隊公物最要緊！」",
    reactAngry: "「這價錢商隊帳房絕對不會讓我報帳的啦……」",
    reactBroken: "「完蛋了——商隊的進階羅盤炸壞了！照約得先賠一筆違約銀幣……」"
  },
  denken_watch: {
    guestKey: "denken",
    guestName: "宮廷魔法使・鄧肯",
    itemName: "滯停的宮廷星象懷錶",
    rarity: "rare",
    itemArt: "assets/item_pocket_watch.jpg",
    itemLore: "「帝國宮廷工坊早年打造的舊銀星象懷錶，逆轉的指針裡蓄滿危險餘壓。」",
    itemCodexLore: "鄧肯年輕時便隨身攜帶的宮廷星象魔導錶，能同步推演大陸北境魔力流向。因歷經多場激戰導致核心齒輪蓄積過載魔力，連一般錶匠都不敢輕易開蓋。",
    blueprint: "pocket_watch",
    stability: 2,
    introLine: "「晚安啊，利希塔。老夫這只戴了三十年的星象懷錶忽然逆走過載，宮廷工坊排期太長——今晚就交給你試試手藝吧。」",
    suggestPrice: 1300,
    maxBudget: 1550,
    minPrice: 600,
    maxPrice: 3000,
    faults: [
      { x: 50, y: 22, label: "磨損錶冠", needTool: "brass" },
      { x: 40, y: 56, label: "微裂星鏡", needTool: "resin" },
      { x: 60, y: 58, label: "逆轉過載核", needTool: "mana", overload: true }
    ],
    reactHappy: "「呵呵，這清脆的滴答聲跟三十年前一模一樣。這筆銀幣賞你了！」",
    reactTense: "「嗯，對老熟人也絲毫不客氣地開價啊。不過手藝值這袋銀幣。」",
    reactAngry: "「喂喂，只修一只舊懷錶就想敲老夫這麼大一筆，未免太貪心啦。」",
    reactBroken: "「唉，這只老懷錶還是扛不住過載嗎……宮廷古物的損毀費可得照規矩扣下。」"
  },
  lukas_lantern_n2: {
    guestKey: "lukas",
    guestName: "北境見習・盧卡斯",
    itemName: "代送的領隊備用哨燈",
    rarity: "rare",
    itemArt: "assets/item_brass_lantern.jpg",
    itemLore: "「提環纏著防滑麻布的厚銅哨燈，燈罩內壁留著領隊常用的雙層鉚釘痕。」",
    itemCodexLore: "原本是馬庫斯收在貨箱裡壓箱底的備用守夜哨燈，如今塞進了見習生手裡。燈座仍沾著山道松脂味，核心卻因久放未洩壓而嗡嗡過載。",
    blueprint: "brass_lantern",
    stability: 2,
    introLine: "「利希塔先生！馬庫斯大叔嘴上嫌我笨手笨腳，昨晚卻硬把這盞備用哨燈塞給我值第一班夜哨——結果晶核一亮就過載了！」",
    suggestPrice: 140,
    maxBudget: 175,
    minPrice: 60,
    maxPrice: 300,
    faults: [
      { x: 39, y: 24, label: "緊繃銅環", needTool: "brass" },
      { x: 51, y: 52, label: "過載舊晶核", needTool: "mana", overload: true },
      { x: 55, y: 78, label: "乾裂松脂封", needTool: "resin" }
    ],
    reactHappy: "「光線變得好穩！這下今晚換我守夜，絕不會讓大叔看扁了！」",
    reactTense: "「唔、銀幣貼了一大半……不過總比弄壞大叔的備用燈好！」",
    reactAngry: "「這價錢我真付不出來，回去恐怕得挨馬庫斯大叔一頓臭罵了……」",
    reactBroken: "「哇啊——大叔的備用哨燈晶核炸掉了！？商隊規定我得先賠損毀費……」"
  },
  albrecht_wand_n2: {
    guestKey: "albrecht",
    guestName: "學院派・艾伯特",
    itemName: "「無主」的舊學院讀書杖",
    rarity: "rare",
    itemArt: "assets/item_reading_wand.jpg",
    itemLore: "「細巧冰藍讀書杖，握柄殘留淡淡薰衣草油味與一道普魯士藍墨漬。」",
    itemCodexLore: "看似尋常的學院制式短杖，前端導晶卻因強行疊加高階檢索術式而過載。握把纏著半圈細麻布，正是手小的新生防滑常用的綁法。",
    blueprint: "reading_wand",
    stability: 2,
    introLine: "「咳……我在學院長廊撿到某個笨手笨腳學妹掉的讀書杖。過載成這樣擺著礙眼，先替我穩壓補好，錢從我帳上扣就是，別多嘴。」",
    suggestPrice: 150,
    maxBudget: 190,
    minPrice: 70,
    maxPrice: 320,
    faults: [
      { x: 29, y: 65, label: "磨損麻纏", needTool: "resin" },
      { x: 53, y: 47, label: "歪斜銀箍", needTool: "brass" },
      { x: 78, y: 26, label: "過載冰棱晶", needTool: "mana", overload: true }
    ],
    reactHappy: "「哼，穩壓得還算像樣。銀幣拿去——記得別跟任何人說這杖是我送來的。」",
    reactTense: "「區區一根學生讀書杖也收這麼貴……算了，拿去！」",
    reactAngry: "「撿來的東西還想坑我這筆銀幣？算我多管閒事！」",
    reactBroken: "「你把棱晶弄碎了！？這下我怎麼放回人家桌上……損毀費給我照規矩賠！」"
  },
  klug_watch_n2: {
    guestKey: "klug",
    guestName: "白塔新銳匠師・克勞",
    itemName: "白塔退修的過載校時錶",
    rarity: "rare",
    itemArt: "assets/item_pocket_watch.jpg",
    itemLore: "「白塔新式檢測儀標記為『規格外無法校準』的舊帝國校時懷錶，游絲暗藏非標諧振。」",
    itemCodexLore: "原由貴族送去對街白塔工坊速修的古式計時錶，因每枚齒輪皆為手工削切、公差全不合制式量規，連新派共鳴台都無法讀準頻率。",
    blueprint: "pocket_watch",
    stability: 2,
    introLine: "「別誤會，利希塔前輩。這只舊校時錶的齒輪公差全是非標手工件，白塔排程不值得為它重算陣列——既然前輩自詡手感老道，這筆銀幣就讓您接手吧。」",
    suggestPrice: 170,
    maxBudget: 215,
    minPrice: 80,
    maxPrice: 360,
    faults: [
      { x: 50, y: 22, label: "非標銅軸", needTool: "brass" },
      { x: 40, y: 56, label: "老化封膠", needTool: "resin" },
      { x: 60, y: 58, label: "異頻過載核", needTool: "mana", overload: true }
    ],
    reactHappy: "「……居然真的靠手工穩住了非標游絲的諧振。銀幣照付，前輩這雙手確實有兩分道理。」",
    reactTense: "「嗯，老派工坊的開價倒是比新派還不客氣。既已校準，銀幣收下吧。」",
    reactAngry: "「這種開價未免太高估舊時代手藝了。這件我收回另找人處理。」",
    reactBroken: "「看來連前輩的老派手感也壓不住異頻過載啊。照街市規矩，這筆損毀賠償我得記帳了。」"
  },
  laufen_watchlid_n2: {
    guestKey: "laufen",
    guestName: "高速魔法使・拉歐芬",
    itemName: "偷拿來的舊銀星象錶殼",
    rarity: "rare",
    itemArt: "assets/item_pocket_watch.jpg",
    itemLore: "「內蓋刻著細小『威澤』舊紋章的備用銀錶殼，絞鏈鬆動卻帶著殘餘宮廷魔壓。」",
    itemCodexLore: "鄧肯收在書桌抽屜深處的備用銀質星象殼，邊緣被拇指摩挲得發亮。每回北風轉冷時，老爺爺總會對著這枚舊殼安靜出神許久。",
    blueprint: "pocket_watch",
    stability: 2,
    introLine: "「噓——小聲點！這是趁老爺爺打盹偷偷摸出來的備用銀錶殼。最近他老看著北邊發呆，要是發現殼蓋裂了肯定嘴硬不修……拜託快幫我補好！」",
    suggestPrice: 130,
    maxBudget: 165,
    minPrice: 60,
    maxPrice: 280,
    faults: [
      { x: 50, y: 22, label: "鬆動銀絞鏈", needTool: "brass" },
      { x: 40, y: 56, label: "細裂殼縫", needTool: "resin" },
      { x: 60, y: 58, label: "殘餘宮廷壓", needTool: "mana", overload: true }
    ],
    reactHappy: "「哇，喀嗒一聲合得天衣無縫！趁老爺爺醒來前我要高速移動塞回抽屜，謝啦大叔！」",
    reactTense: "「唔、私房甜點銀幣快見底了……不過只要老爺爺沒發現就值啦！」",
    reactAngry: "「咦——我私房錢真的沒帶那麼多啦！趁還沒被發現先偷放回去好了！」",
    reactBroken: "「嗚哇——錶殼整個裂開了啦！？這下老爺爺一定會發現的……賠償銀幣先扣吧……」"
  },

  // ===== Night 3 (Hazard: ❄️×2 Double Frost + ⚡ Overload — ★★★ Epic: 1 金 40 銀 ～ 1 金 80 銀) =====
  lukas_3: {
    guestKey: "lukas",
    guestName: "北境護衛・盧卡斯",
    itemName: "霜蝕結冰的北境戰杖",
    rarity: "epic",
    itemArt: "assets/item_wood_staff.jpg",
    itemLore: "「歷經北境暴雪侵蝕的硬木戰杖，杖體結出兩層頑固青白魔霜。」",
    itemCodexLore: "歷經數次北境護衛任務後改裝加固的赤楊木戰杖。高原暴雪的魔力寒氣滲入木纖維形成雙層霜殼，普通鑿擊需耗費雙倍工序，唯有炙風鼓風機方能一擊貫穿。",
    blueprint: "wood_staff",
    stability: 2,
    introLine: "「利希塔先生！北邊暴雪把我的戰杖凍出兩層厚重霜蝕，魔力也堵住了——這次北境商隊撥了好幾枚銀幣的修繕補貼！」",
    suggestPrice: 250,
    maxBudget: 310,
    minPrice: 120,
    maxPrice: 540,
    faults: [
      { x: 28, y: 66, label: "深層霜裂", needTool: "resin", frost: true },
      { x: 53, y: 47, label: "凍僵銅箍", needTool: "brass", frost: true },
      { x: 77, y: 28, label: "阻塞迴路", needTool: "mana", overload: true }
    ],
    reactHappy: "「寒氣全清乾淨了！這手藝簡直神乎其技，商隊撥的銀幣全給您！」",
    reactTense: "「有點超出補貼……不過還是謝謝您保住這把杖！」",
    reactAngry: "「商隊給的銀幣補貼真的沒那麼高啦……」",
    reactBroken: "「在寒氣裡直接脆裂了嗎……商隊會照約扣損毀賠償的……」"
  },
  marcus_3: {
    guestKey: "marcus",
    guestName: "北境領隊・馬庫斯",
    itemName: "結霜重型商隊暖爐燈",
    rarity: "epic",
    itemArt: "assets/item_brass_lantern.jpg",
    itemLore: "「維繫整支北境商隊體溫的重型魔導暖燈，裡熱外凍處於破裂邊緣。」",
    itemCodexLore: "內置加熱陣式的特大型黃銅爐燈。外框被高原凍雨封成厚冰，內部熱晶卻因排熱受阻而激烈過載，是考驗工坊功力的典型高危委託。",
    blueprint: "brass_lantern",
    stability: 2,
    introLine: "「暴風雪把整台暖爐燈凍成冰塊，魔晶還在亂閃過載！老闆，全隊今晚取暖就靠它了，銀幣好談！」",
    suggestPrice: 340,
    maxBudget: 420,
    minPrice: 160,
    maxPrice: 720,
    faults: [
      { x: 39, y: 24, label: "凍裂爐框", needTool: "brass", frost: true },
      { x: 51, y: 52, label: "過載熱晶", needTool: "mana", overload: true },
      { x: 55, y: 78, label: "冰封底閥", needTool: "resin", frost: true }
    ],
    reactHappy: "「暖烘烘的！老闆你救了整支商隊一命，這袋銀幣拿好！」",
    reactTense: "「嘶……夠狠的銀幣價碼，但這場暴雪沒它可不行。」",
    reactAngry: "「趁雪打劫也得有個限度吧老闆！」",
    reactBroken: "「完了，熱晶整個爆掉……這筆重型爐具的賠償費可是不小數目啊。」"
  },
  laufen_2: {
    guestKey: "laufen",
    guestName: "高速魔法使・拉歐芬",
    itemName: "寒流過載夜巡提燈",
    rarity: "epic",
    itemArt: "assets/item_brass_lantern.jpg",
    itemLore: "「隨高速移動魔法切開雪夜寒風的輕量銅燈，燈殼凝結銳利霜刃。」",
    itemCodexLore: "鄧肯為拉歐芬特別訂製的防風夜巡提燈。由於使用「高速移動」時迎面撞上極寒雪流，外環瞬間冰結而燈核劇烈震盪，卻也帶來豐厚的銀幣酬金。",
    blueprint: "brass_lantern",
    stability: 2,
    introLine: "「呼好冷！我在雪夜屋頂高速移動時提燈結了厚冰還過載了，老爺爺給了我幾枚沉甸甸的銀幣叫我拿來給你修！」",
    suggestPrice: 300,
    maxBudget: 370,
    minPrice: 150,
    maxPrice: 660,
    faults: [
      { x: 39, y: 24, label: "冰結銅環", needTool: "brass", frost: true },
      { x: 51, y: 52, label: "暴走燈核", needTool: "mana", overload: true },
      { x: 55, y: 78, label: "龜裂油槽", needTool: "resin" }
    ],
    reactHappy: "「亮晶晶又超保暖！老爺爺果然沒推薦錯人！」",
    reactTense: "「唔、老爺爺給的銀幣零用錢都花光啦，不過修得真好！」",
    reactAngry: "「咦——連老爺爺的銀幣袋都不夠付嗎！？那我先拿回去了！」",
    reactBroken: "「嗚哇——宮廷訂製燈核裂開了……得付一筆料錢賠給工坊了啦！」"
  },
  albrecht_3: {
    guestKey: "albrecht",
    guestName: "學院派・艾伯特",
    itemName: "寒霜侵蝕的秘銀法書匣",
    rarity: "epic",
    itemArt: "assets/item_grimoire_case.jpg",
    itemLore: "「封存家族古代術式抄本的秘銀護匣，四角凝結厚霜且防盜鎖正狂暴過載。」",
    itemCodexLore: "以秘銀鑲邊與耐魔黑革製成的貴重古書護匣，曾隨艾伯特前往北境收集文獻。歸途中遭遇極寒暴雪，導致雙處銀角結出深層魔霜，中樞防盜魔鎖亦陷入過載。",
    blueprint: "grimoire_case",
    stability: 2,
    introLine: "「利希塔！這只裝著古抄本的秘銀法書匣在北境凍出雙層魔霜，防盜鎖還過載了——修好我以厚銀重謝，千萬別碰壞裡頭的書！」",
    suggestPrice: 380,
    maxBudget: 460,
    minPrice: 180,
    maxPrice: 800,
    faults: [
      { x: 32, y: 34, label: "秘銀霜角", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "過載防盜鎖", needTool: "mana", overload: true },
      { x: 68, y: 70, label: "凍裂革縫", needTool: "resin", frost: true }
    ],
    reactHappy: "「魔鎖解得絲毫不差、古抄本完好無損！這幾枚銀幣你當之無愧！」",
    reactTense: "「嘖，趁火打劫的本事倒是一流……但看在救回古書的份上！」",
    reactAngry: "「再怎麼貴也不能這樣漫天要價！我找協會首席去！」",
    reactBroken: "「防盜鎖把整只秘銀匣炸裂了！？照名門契約你得賠付違約金！」"
  },
  clara_3: {
    guestKey: "clara",
    guestName: "三級合格・克拉拉",
    itemName: "霜封解析星紋羽筆組",
    rarity: "epic",
    itemArt: "assets/item_rune_quill.jpg",
    itemLore: "「協會北境測繪專用星紋羽筆與魔墨匣，筆管結霜且墨囊殘壓劇烈震盪。」",
    itemCodexLore: "大陸魔法協會核發給北境結界測繪員的秘銀羽筆套組，能將暴雪中的高維魔力線直接拓印成圖。歷經零下寒風後墨匣雙重冰封，唯有老練匠師方能復原。",
    blueprint: "rune_quill",
    stability: 2,
    introLine: "「利希塔先生！我剛從北境雪原測繪回來，協會配發的星紋羽筆組被魔霜凍死、墨囊還過載了——這次協會撥了整筆銀幣預算！」",
    suggestPrice: 280,
    maxBudget: 350,
    minPrice: 130,
    maxPrice: 600,
    faults: [
      { x: 22, y: 74, label: "霜結金尖", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "凍裂羽管", needTool: "resin", frost: true },
      { x: 76, y: 68, label: "過載星墨囊", needTool: "mana", overload: true }
    ],
    reactHappy: "「星紋魔墨又重新發光了！協會核撥的銀幣全額交給您！」",
    reactTense: "「預算幾乎壓線用光了……但比繳不出測繪報告好太多了！」",
    reactAngry: "「這、這超出協會銀幣核銷額度太多，我真的簽不下去啦！」",
    reactBroken: "「星墨囊炸開染毀整組筆匣了……協會會照價扣損毀賠償的……」"
  },
  marcus_alder_n3: {
    guestKey: "marcus",
    guestName: "北境領隊・馬庫斯",
    itemName: "替新人搶救的霜裂赤楊杖",
    rarity: "epic",
    itemArt: "assets/item_wood_staff.jpg",
    itemLore: "「纏滿舊麻繩的赤楊木杖，杖腰凍出深邃霜裂，卻仍牢牢綁著一枚溫熱舊銅扣。」",
    itemCodexLore: "這根木杖本該由那個年輕見習生親自抱來。暴雪夜裡他為護住商隊車輪硬扛了魔獸一擊，連夜被送進醫館，馬庫斯便頂著風雪替他把斷杖搶了回來。",
    blueprint: "wood_staff",
    stability: 2,
    introLine: "「老闆，別管我身上的雪了——盧卡斯那小子在雪谷替車隊擋了一記凍裂術，人躺醫館還念著他的破木杖。開價多少我出，天亮前別讓它真斷了！」",
    suggestPrice: 320,
    maxBudget: 395,
    minPrice: 150,
    maxPrice: 680,
    faults: [
      { x: 28, y: 66, label: "雪谷深霜裂", needTool: "resin", frost: true },
      { x: 53, y: 47, label: "凍縮舊銅箍", needTool: "brass", frost: true },
      { x: 77, y: 28, label: "逆衝殘魔核", needTool: "mana", overload: true }
    ],
    reactHappy: "「好傢伙，比上回還結實！天亮前我悄悄擺回他床頭——銀幣全收著，別跟我客氣！」",
    reactTense: "「嘶，夠狠的價碼……算了，只要那小子醒來還能笑得出聲，值！」",
    reactAngry: "「替小子救把舊木杖還趁雪敲竹槓，太不地道了老闆！」",
    reactBroken: "「終究還是凍透斷了嗎……算了，照規矩扣損毀費吧，天亮我再想辦法跟小子說。」"
  },
  klug_grimoire_n3: {
    guestKey: "klug",
    guestName: "白塔新銳匠師・克勞",
    itemName: "白塔卡死的雙頻法書匣",
    rarity: "epic",
    itemArt: "assets/item_grimoire_case.jpg",
    itemLore: "「白塔新派陣列反而激化共振的帝國雙頻法書匣，銀扣凍死且雙脈交衝。」",
    itemCodexLore: "原本信誓旦旦接下高價急件的白塔工坊，卻在暴雪夜裡踢到了鐵板。克勞獨自披雪穿過無人長街，把裝著銀幣的布袋與這只卡死的法書匣輕輕推上了案台。",
    blueprint: "grimoire_case",
    stability: 2,
    introLine: "「……門外沒人看見。我試了三套白塔最新制式陣列，反倒讓這只帝國書匣的雙頻鎖死得更緊。天亮前要交回協會——多加的銀幣算我買前輩閉嘴。」",
    suggestPrice: 360,
    maxBudget: 445,
    minPrice: 170,
    maxPrice: 760,
    faults: [
      { x: 32, y: 34, label: "凍死銀書扣", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "交衝雙頻鎖", needTool: "mana", overload: true },
      { x: 68, y: 70, label: "霜脆黑革縫", needTool: "resin", frost: true }
    ],
    reactHappy: "「……連古書封皮都沒留下一絲壓痕。這袋銀幣是您應得的，利希塔前輩——今晚的事，承情了。」",
    reactTense: "「價碼確實配得上這份封口費。書匣保住了，銀幣全數付清。」",
    reactAngry: "「就算我低頭來求救，也不代表會任人漫天開價。告辭！」",
    reactBroken: "「……連這張老案台也壓不住雙頻反震嗎。損毀違約金照協會條款結算吧。」"
  },
  denken_compass_n3: {
    guestKey: "denken",
    guestName: "宮廷魔法使・鄧肯",
    itemName: "北境威澤古道魔導羅盤",
    rarity: "epic",
    itemArt: "assets/item_brass_compass.jpg",
    itemLore: "「刻度不是指北而是直指北境黃金封城『威澤』的舊帝國羅盤，霜氣深蝕銅軸。」",
    itemCodexLore: "帝國宮廷早年為北境遠征軍打造的定域魔導羅盤，盤面細紋與鄧肯懷中那只舊銀星象錶出自同一位老匠師之手，如今正為了漫長歸途重新喚醒。",
    blueprint: "brass_compass",
    stability: 2,
    introLine: "「雪越下越深了啊，利希塔。這顆專指北境威澤古道的舊羅盤在箱底沉睡太久，軸心結霜又蓄滿逆壓——趁出發前，替老夫把方向校準吧。」",
    suggestPrice: 350,
    maxBudget: 430,
    minPrice: 160,
    maxPrice: 740,
    faults: [
      { x: 34, y: 50, label: "霜鎖黃銅軸", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "逆壓定域針", needTool: "mana", overload: true },
      { x: 66, y: 50, label: "凍裂魔油封", needTool: "resin", frost: true }
    ],
    reactHappy: "「呵呵，指針穩穩鎖回北方那座故城了。這筆銀幣老夫付得心甘情願。」",
    reactTense: "「嗯，臨行前的舊羅盤也不給老頭子打個折啊。不過這份準度值這袋銀幣。」",
    reactAngry: "「喂喂，就算老夫急著啟程北上，也不能開出這麼離譜的價碼吧。」",
    reactBroken: "「可惜了，終究沒能捱過這場北境寒流……宮廷舊具的損耗費照規矩扣下吧。」"
  },

  // ===== Night 4 (BOSS NIGHT: Association Master Audit — ★★★★ Legendary: 5 銀 ～ 8 銀！) =====
  albrecht_boss: {
    guestKey: "albrecht",
    guestName: "協會特派・艾伯特",
    itemName: "【特級】協會雙晶試作杖",
    rarity: "legendary",
    itemArt: "assets/item_gilded_staff.jpg",
    itemLore: "「大陸魔法協會秘製的雙核心試驗戰杖，同時奔湧著兩道狂暴過載流。」",
    itemCodexLore: "由大陸魔法協會工坊秘鑄的雙晶試作品，試圖在一柄紋章杖內並聯兩座高壓增幅核。因雙核互相干擾又沾染北境霜蝕，被選作奧伊薩斯特特級評鑑夜的首道試煉。",
    blueprint: "gilded_staff",
    stability: 2,
    introLine: "「大陸魔法協會點名評鑑你的工坊！這把雙晶試作杖同時有雙重過載與霜蝕結晶，修得好協會重銀酬金絕不虧待你！」",
    suggestPrice: 550,
    maxBudget: 680,
    minPrice: 250,
    maxPrice: 1200,
    faults: [
      { x: 28, y: 67, label: "霜蝕金紋", needTool: "brass", frost: true },
      { x: 52, y: 48, label: "副晶過載", needTool: "mana", overload: true },
      { x: 74, y: 24, label: "主晶過載", needTool: "mana", overload: true }
    ],
    reactHappy: "「不可思議……連協會首席工匠都束手無策的雙晶迴路居然被你穩住了！這袋銀幣全額奉上！」",
    reactTense: "「哼，果然趁機獅子大開口……但這份工藝值這袋銀幣。」",
    reactAngry: "「就算協會買單也不能這樣胡亂開價！評鑑取消！」",
    reactBroken: "「雙晶連鎖爆裂了……協會試作杖的違約賠償可不是開玩笑的！」"
  },
  clara_boss: {
    guestKey: "clara",
    guestName: "考官助理・克拉拉",
    itemName: "【特級】古法陣解析魔杖",
    rarity: "legendary",
    itemArt: "assets/item_reading_wand.jpg",
    itemLore: "「封印著神話時代殘缺解析陣的考官特藏杖，凝霜厚重且晶壓極危。」",
    itemCodexLore: "一級魔法使測驗考官私藏的古陣解析魔杖，曾用於解析北境迷宮的古代結界。杖體被雙處古老寒霜深封，高壓古晶隨時可能反噬，唯有老練工匠方能化險為夷。",
    blueprint: "reading_wand",
    stability: 2,
    introLine: "「利希塔先生！考官大人特別撥出五銀幣以上的特級預算，託我把這把被北境古霜封住、又嚴重過載的解析杖拿來請您出手！」",
    suggestPrice: 500,
    maxBudget: 620,
    minPrice: 250,
    maxPrice: 1100,
    faults: [
      { x: 29, y: 65, label: "古霜硬殼", needTool: "resin", frost: true },
      { x: 53, y: 47, label: "凍裂接環", needTool: "brass", frost: true },
      { x: 78, y: 26, label: "高壓古晶", needTool: "mana", overload: true }
    ],
    reactHappy: "「考官大人看到這個穩壓精度一定會嚇一跳的！這是協會核撥的整袋銀幣酬金！」",
    reactTense: "「特級經費剛好見底了……但修得太完美了，謝謝您！」",
    reactAngry: "「這、這超出協會銀幣核銷上限太多了，我沒辦法簽單啦！」",
    reactBroken: "「神話古晶碎掉了……協會的損毀賠償條款該怎麼辦啊……」"
  },
  laufen_boss: {
    guestKey: "laufen",
    guestName: "高速魔法使・拉歐芬",
    itemName: "【特級】帝國秘傳疾風秘匣",
    rarity: "legendary",
    itemArt: "assets/item_grimoire_case.jpg",
    itemLore: "「封存帝國失傳高速移動古卷的秘銀重匣，同時激盪雙重風壓過載與百年寒霜。」",
    itemCodexLore: "鄧肯輾轉自帝國舊都收藏而來的頂級秘銀法匣，據傳封印著先代大法師對高速移動術式的原始註解。匣身受雙重風壓過載與寒霜交纏，修繕風險極高，酬金亦極為豐厚。",
    blueprint: "grimoire_case",
    stability: 2,
    introLine: "「利希塔大叔！老爺爺說今晚是特級評鑑夜，讓我把這只沉甸甸的帝國疾風秘匣也抱來給你大顯身手——預算有足足六銀幣喔！」",
    suggestPrice: 600,
    maxBudget: 740,
    minPrice: 300,
    maxPrice: 1300,
    faults: [
      { x: 32, y: 34, label: "百年霜角", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "主風鎖過載", needTool: "mana", overload: true },
      { x: 68, y: 70, label: "副迴路過載", needTool: "mana", overload: true }
    ],
    reactHappy: "「哇啊——秘匣打開的時候居然吹出一陣溫暖的清風！這袋銀幣老爺爺說全賞給你！」",
    reactTense: "「哇，大叔開價真的好狠喔……不過修得無可挑剔，老爺爺不會介意的！」",
    reactAngry: "「咦——這比老爺爺準備的整袋銀幣還誇張啦，我先抱回去問問他！」",
    reactBroken: "「嗚哇——帝國秘匣的魔鎖爆開了……這筆宮廷級損耗賠償超痛的啦！」"
  },
  klug_boss: {
    guestKey: "klug",
    guestName: "白塔匠師・克勞",
    itemName: "【特級】帝國雙環共振手環",
    rarity: "legendary",
    itemArt: "assets/item_arcane_bangle.jpg",
    itemLore: "「帝國審計官送交白塔的雙環共鳴手環，兩枚逆向風晶正與百年霜脈互咬。」",
    itemCodexLore: "原本掛在白塔特級評鑑名錄上的帝國雙環古具，克勞卻在評鑑夜親手將它送過長街，指名交由對面那張沾滿土系松脂與鑿痕的老案台穩壓。",
    blueprint: "arcane_bangle",
    stability: 2,
    introLine: "「這回我從正門走進來了，利希塔前輩。這對帝國雙環手環是協會分給白塔的評鑑件——但我知道這條街上能不拆原紋就穩住它的人，只有你。」",
    suggestPrice: 650,
    maxBudget: 800,
    minPrice: 300,
    maxPrice: 1400,
    faults: [
      { x: 30, y: 50, label: "百年霜脈環", needTool: "brass", frost: true },
      { x: 50, y: 32, label: "逆向主風晶", needTool: "mana", overload: true },
      { x: 70, y: 52, label: "副環共振核", needTool: "mana", overload: true }
    ],
    reactHappy: "「……雙環波紋像湖面一樣平靜。協會這份特級銀幣我分文不留，全數歸這間夜燈工坊！」",
    reactTense: "「連同街同行都照原價往上加啊……罷了，這雙手確實值這份特級酬勞。」",
    reactAngry: "「哪怕我真心敬重前輩的手藝，這報價也超出協會審計上限太多了。」",
    reactBroken: "「雙環共振還是炸開了……看來這件帝國古具真不是人力能輕易碰的，賠償照協會規矩來吧。」"
  },
  denken_boss: {
    guestKey: "denken",
    guestName: "宮廷魔法使・鄧肯",
    itemName: "【傳說】宮廷古遺物魔杖",
    rarity: "legendary",
    itemArt: "assets/item_ancient_relic.jpg",
    itemLore: "「帝國宮廷歷代大法師傳承的新月紫晶古杖，沉睡著百年魔壓與霜痕。」",
    itemCodexLore: "帝國宮廷秘藏數十年的傳說級古遺物魔杖，以深緋黑木為脊、純金雕琢新月冠座，中央懸浮一枚會自主呼吸的星紫魔晶。能親手穩住此杖，便足以在奧伊薩斯特立下匠名。",
    blueprint: "ancient_relic_staff",
    stability: 2,
    introLine: "「壓軸就交給老夫吧，利希塔。這把宮廷傳承古杖積了數十年的過載與寒霜——修得好便奉上整整八銀幣宮廷重酬，讓我見識一下你這間工坊真正的底氣！」",
    suggestPrice: 800,
    maxBudget: 980,
    minPrice: 400,
    maxPrice: 1700,
    faults: [
      { x: 26, y: 68, label: "百年霜蝕", needTool: "brass", frost: true },
      { x: 48, y: 50, label: "中樞過載", needTool: "mana", overload: true },
      { x: 76, y: 27, label: "古核暴走", needTool: "mana", overload: true }
    ],
    reactHappy: "「哈哈哈！精彩絕倫！這把百年古杖從未像今晚這樣順手——這袋宮廷銀幣重賞你當之無愧！」",
    reactTense: "「呵呵，連老朋友都毫不手軟地開高價啊。但這手藝確實值這袋銀幣。」",
    reactAngry: "「喂喂，就算老夫宮廷家底厚實，這銀幣數目也太離譜啦。」",
    reactBroken: "「可惜了……百年古杖的魔力負荷果然非同小可，宮廷損耗費得先扣下了。重整配置改日再試吧。」"
  }
};

// 33 件委託物件的牌組魔壓博弈參數（修復目標、工期回合上限、初始魔壓與每回合反動輪換）
(function attachCraftProfiles() {
  const PROFILES = {
    // ★ 一般委託（工期 3 回合：32～42 修復目標，14～24 初始壓）
    lukas_pocket:    { repairTarget: 32, maxTurns: 3, startPressure: 14, intents: ["mana_leak", "overload_light"] },
    lukas_1:         { repairTarget: 34, maxTurns: 3, startPressure: 16, intents: ["overload_light", "mana_leak"] },
    clara_brooch:    { repairTarget: 34, maxTurns: 3, startPressure: 18, intents: ["mana_leak", "overload_light"] },
    clara_quill_n1:  { repairTarget: 34, maxTurns: 3, startPressure: 18, intents: ["overload_light", "mana_leak"] },
    marcus_compass:  { repairTarget: 38, maxTurns: 3, startPressure: 20, intents: ["overload_light", "mana_leak"] },
    marcus_1:        { repairTarget: 38, maxTurns: 3, startPressure: 20, intents: ["overload_light", "mana_leak"] },
    marcus_charm_n1: { repairTarget: 36, maxTurns: 3, startPressure: 18, intents: ["mana_leak", "overload_light"] },
    laufen_cloakpin: { repairTarget: 40, maxTurns: 3, startPressure: 22, intents: ["mana_leak", "overload_light"] },
    albrecht_inkpen: { repairTarget: 40, maxTurns: 3, startPressure: 22, intents: ["overload_light", "mana_leak"] },
    clara_1:         { repairTarget: 42, maxTurns: 3, startPressure: 24, intents: ["mana_leak", "overload_light"] },
    // ★★ 協會急件（工期 4 回合：58～70 修復目標，28～36 初始壓）
    lukas_compass2:  { repairTarget: 58, maxTurns: 4, startPressure: 28, intents: ["overload_pulse", "mana_leak", "overload_pulse"] },
    laufen_watchlid_n2: { repairTarget: 58, maxTurns: 4, startPressure: 28, intents: ["overload_pulse", "mana_leak", "overload_pulse"] },
    marcus_2:        { repairTarget: 60, maxTurns: 4, startPressure: 30, intents: ["overload_pulse", "resonance_echo", "mana_leak"] },
    lukas_lantern_n2:{ repairTarget: 60, maxTurns: 4, startPressure: 30, intents: ["overload_pulse", "mana_leak", "resonance_echo"] },
    clara_2:         { repairTarget: 62, maxTurns: 4, startPressure: 32, intents: ["resonance_echo", "overload_pulse", "mana_leak"] },
    albrecht_wand_n2:{ repairTarget: 62, maxTurns: 4, startPressure: 32, intents: ["resonance_echo", "overload_pulse", "mana_leak"] },
    laufen_bangle:   { repairTarget: 64, maxTurns: 4, startPressure: 34, intents: ["overload_pulse", "resonance_echo", "overload_pulse"] },
    albrecht_1:      { repairTarget: 66, maxTurns: 4, startPressure: 35, intents: ["resonance_echo", "overload_pulse", "mana_leak"] },
    klug_watch_n2:   { repairTarget: 66, maxTurns: 4, startPressure: 34, intents: ["resonance_echo", "overload_pulse", "surge_drain"] },
    denken_watch:    { repairTarget: 70, maxTurns: 4, startPressure: 36, intents: ["overload_pulse", "resonance_echo", "surge_drain"] },
    // ★★★ 北境高危（工期 4 回合：88～102 修復目標，36～44 初始壓）
    lukas_3:         { repairTarget: 88, maxTurns: 4, startPressure: 36, intents: ["frost_lock", "overload_pulse", "overload_heavy"] },
    clara_3:         { repairTarget: 92, maxTurns: 4, startPressure: 38, intents: ["frost_lock", "resonance_echo", "overload_heavy"] },
    laufen_2:        { repairTarget: 94, maxTurns: 4, startPressure: 40, intents: ["overload_heavy", "frost_lock", "resonance_echo"] },
    marcus_alder_n3: { repairTarget: 94, maxTurns: 4, startPressure: 40, intents: ["frost_lock", "overload_heavy", "overload_pulse"] },
    denken_compass_n3:{ repairTarget: 96, maxTurns: 4, startPressure: 42, intents: ["frost_lock", "resonance_echo", "overload_heavy"] },
    marcus_3:        { repairTarget: 98, maxTurns: 4, startPressure: 42, intents: ["frost_lock", "overload_heavy", "surge_drain"] },
    klug_grimoire_n3:{ repairTarget: 100, maxTurns: 4, startPressure: 42, intents: ["resonance_echo", "frost_lock", "surge_drain"] },
    albrecht_3:      { repairTarget: 102, maxTurns: 4, startPressure: 44, intents: ["resonance_echo", "frost_lock", "overload_heavy"] },
    // ★★★★ 傳說特級（工期 5 回合：108～126 修復目標，46～52 初始壓）
    clara_boss:      { repairTarget: 108, maxTurns: 5, startPressure: 46, intents: ["frost_lock", "resonance_echo", "overload_heavy", "surge_drain"] },
    albrecht_boss:   { repairTarget: 112, maxTurns: 5, startPressure: 48, intents: ["overload_heavy", "resonance_echo", "frost_lock", "surge_drain"] },
    klug_boss:       { repairTarget: 116, maxTurns: 5, startPressure: 50, intents: ["resonance_echo", "overload_heavy", "surge_drain", "frost_lock"] },
    laufen_boss:     { repairTarget: 118, maxTurns: 5, startPressure: 50, intents: ["resonance_echo", "overload_heavy", "surge_drain", "frost_lock"] },
    denken_boss:     { repairTarget: 126, maxTurns: 5, startPressure: 52, intents: ["overload_heavy", "frost_lock", "surge_drain", "resonance_echo"] }
  };
  // Night 1 & Night 2 grounded Copper-Silver pricing & per-guest Rough/Masterwork/Legend reactions
  const PRICE_PATCH = {
    // Night 1 (50～90 銅)
    lukas_pocket:    { suggestPrice: 50,  maxBudget: 70,  minPrice: 30,  maxPrice: 120 },
    lukas_1:         { suggestPrice: 60,  maxBudget: 80,  minPrice: 30,  maxPrice: 140 },
    clara_brooch:    { suggestPrice: 65,  maxBudget: 85,  minPrice: 30,  maxPrice: 150 },
    clara_quill_n1:  { suggestPrice: 65,  maxBudget: 85,  minPrice: 30,  maxPrice: 150 },
    marcus_compass:  { suggestPrice: 70,  maxBudget: 90,  minPrice: 40,  maxPrice: 160 },
    marcus_1:        { suggestPrice: 75,  maxBudget: 100, minPrice: 40,  maxPrice: 170 },
    marcus_charm_n1: { suggestPrice: 75,  maxBudget: 100, minPrice: 40,  maxPrice: 170 },
    laufen_cloakpin: { suggestPrice: 80,  maxBudget: 105, minPrice: 40,  maxPrice: 180 },
    albrecht_inkpen: { suggestPrice: 85,  maxBudget: 110, minPrice: 40,  maxPrice: 190 },
    clara_1:         { suggestPrice: 90,  maxBudget: 115, minPrice: 50,  maxPrice: 200 },
    // Night 2 (1 銀 20 銅 ～ 2 銀)
    lukas_compass2:    { suggestPrice: 120, maxBudget: 150, minPrice: 60,  maxPrice: 260 },
    laufen_watchlid_n2:{ suggestPrice: 130, maxBudget: 165, minPrice: 60,  maxPrice: 280 },
    marcus_2:          { suggestPrice: 140, maxBudget: 175, minPrice: 60,  maxPrice: 300 },
    lukas_lantern_n2:  { suggestPrice: 140, maxBudget: 175, minPrice: 60,  maxPrice: 300 },
    clara_2:           { suggestPrice: 150, maxBudget: 190, minPrice: 70,  maxPrice: 320 },
    albrecht_wand_n2:  { suggestPrice: 150, maxBudget: 190, minPrice: 70,  maxPrice: 320 },
    laufen_bangle:     { suggestPrice: 160, maxBudget: 200, minPrice: 80,  maxPrice: 340 },
    klug_watch_n2:     { suggestPrice: 170, maxBudget: 215, minPrice: 80,  maxPrice: 360 },
    albrecht_1:        { suggestPrice: 180, maxBudget: 225, minPrice: 80,  maxPrice: 380 },
    denken_watch:      { suggestPrice: 200, maxBudget: 250, minPrice: 100, maxPrice: 420 }
  };
  const ROUGH_BY_GUEST = {
    lukas: "「嗯，確實修好能用了……就是補口摸起來有點粗，下次手可以別這麼趕嗎？工資照合約全額給您！」",
    clara: "「呼、幸好趕上用了……雖然接縫稍微有點粗糙，不過契約就是修好，酬勞我照付喔！」",
    marcus: "「哈哈，補得挺豪邁啊老闆，手感略澀但夠結實能撐路。銀貨兩訖，拿去吧！」",
    albrecht: "「嘖……這粗製濫造的補痕真是礙眼。罷了，既已照約修回可用狀態，工錢我不會少你一枚銅板。」",
    laufen: "「唔、看起來有點趕工的痕跡耶，不過魔力確實通了～說好修好就付錢，給你囉！」",
    denken: "「呵呵，這手藝今日顯得急了些，略顯粗糙啊。不過既然履約修穩了，這份銀幣老夫照規矩奉上。」",
    klug: "「……接縫的平整度離白塔量規差得遠呢，前輩。罷了，既已穩住核心、照約履成，這筆銀幣我不會少給一分。」"
  };
  const MASTERWORK_BY_GUEST = {
    lukas: "「哇……這手感跟光澤簡直比新品還順手！這份小禮物是我隨身帶著的，請務必收下！」",
    clara: "「這、這已經是逸品等級的手藝了吧！？我一定要把這間小店介紹給協會的朋友，這份心意請您收下！」",
    marcus: "「好傢伙！這沉穩的魔力流一看就是名匠之作！走南闖北這麼多年難得一見，這點東西留給老闆急用！」",
    albrecht: "「……竟然修出了如此溫潤的逸品光華？算我先前看走眼了，奧伊薩斯特的匠名你當之無愧。」",
    laufen: "「好厲害！摸起來暖呼呼又超順暢，老爺爺看到一定會大吃一驚的！這個送你當回禮～」",
    denken: "「哦？竟能雕琢出這般火候的逸品……利希塔，你這雙手越來越有老匠師的份量了。」",
    klug: "「這……沒有重刻魔紋，光靠土系穩壓與手工倒角就壓出如此清澈的逸品共鳴？前輩，今晚是我輸了。」"
  };
  const LEGEND_BY_GUEST = {
    lukas: "「天啊……這把魔導具好像活過來了一樣發著微光！？我這輩子從沒見過這種傳世奇蹟，請一定要讓我替您把這段故事傳出去！」",
    clara: "「這、這股清澈得不可思議的殘響……難道就是書裡說的可遇不可求的『傳世』！？今晚真是太不可思議了！」",
    marcus: "「老天爺……我在北境跑了三十年商道，頭一回親眼看見傳世級的魔導具在掌心誕生！這份手藝足當刻進城裡傳說！」",
    albrecht: "「……無話可說。這已超越單純的修繕契約，是在這個時代幾乎見不到的傳世奇蹟。我會把今晚親眼所見如實寫進協會紀要。」",
    laufen: "「哇啊——剛才那道靈光是真的嗎！？好像連時間都慢下來了一秒！大叔你剛才做出傳世奇蹟了耶！！」",
    denken: "「……久違的光芒啊。沒想到在這條秋雨巷弄裡，老夫還能親眼見證一件可遇不可求的傳世之作誕生。利希塔，這件作品值得永遠留名。」",
    klug: "「……不可能……白塔三台儀器都測不出的隱藏諧振，竟然在您這張舊木桌上活過來了？原來所謂傳世，從來不是靠制式手冊算得出來的……」"
  };
  Object.entries(window.CUSTOMERS_DB).forEach(([id, c]) => {
    const p = PROFILES[id] || { repairTarget: 40, maxTurns: 4, startPressure: 20, intents: ["overload_light", "mana_leak"] };
    c.repairTarget = p.repairTarget;
    c.maxTurns = p.maxTurns || 4;
    c.startPressure = p.startPressure;
    c.intents = p.intents;
    if (PRICE_PATCH[id]) {
      Object.assign(c, PRICE_PATCH[id]);
    }
    c.reactRough = ROUGH_BY_GUEST[c.guestKey] || ROUGH_BY_GUEST.marcus;
    c.reactMasterwork = MASTERWORK_BY_GUEST[c.guestKey] || MASTERWORK_BY_GUEST.marcus;
    c.reactLegend = LEGEND_BY_GUEST[c.guestKey] || LEGEND_BY_GUEST.denken;
  });
})();

// 跨委託隱性人物脈絡與對話回響（不加任何額外標籤，純靠細節、口耳相傳與利希塔的隻言片語讓玩家自行推敲）
window.ORDER_LINKS = {
  // ===== 弧線 A：北境商道（盧卡斯 ⇄ 馬庫斯） =====
  marcus_charm_n1: [
    {
      id: "from_lukas_fine",
      requires: ["lukas_1", "lukas_pocket"],
      match: "fine",
      introLine: "「老闆，隊裡有個剛上北路的毛頭小子，回營地一路都在誇你補得比新的還順手……少廢話，幫我把這枚舊防寒胸針的暖晶調亮些，別問給誰的。」",
      richterNote: "「……『剛上北路的毛頭小子』啊。別針磨得這麼鈍怕勾破法袍，看來那根赤楊木杖的主人，在商隊裡有人暗地裡照看著。」",
      goodwillPct: 8
    },
    {
      id: "from_lukas_bad",
      requires: ["lukas_1", "lukas_pocket"],
      match: "bad",
      introLine: "「老闆，剛才隊裡那個毛頭小子臉色發白地從這條巷子回去……別讓我這枚舊防寒胸針也跟著遭殃，穩著手替我調好暖晶。」",
      richterNote: "「……剛才把人家新人的行頭搞砸，領隊倒還肯拿枚舊胸針來試探。手得更穩些才行。」"
    },
    {
      id: "from_lukas_any",
      requires: ["lukas_1", "lukas_pocket"],
      match: "delivered",
      introLine: "「老闆，幫我把這枚舊銅胸針的暖晶調亮些……別問給誰的。隊裡有剛上北路的毛頭小子，天還沒亮手就凍得直抖，拿杖都不穩。」",
      richterNote: "「……『天沒亮手就凍得直抖』啊。剛才那把赤楊木杖的握柄上，確實還留著冷汗印子。」"
    }
  ],
  lukas_1: [
    {
      id: "from_marcus_charm",
      requires: ["marcus_charm_n1"],
      match: "delivered",
      introLine: "「利希塔先生！馬庫斯大叔剛才把這枚暖烘烘的舊銅胸針丟給我，嘴上說是貨箱佔位的破銅爛鐵……對了，我的赤楊木練習杖也裂了，能幫我補好嗎？」",
      richterNote: "「……領口那枚舊銅扣上的松脂都還沒乾透呢。嘴上說著嫌棄，手腳倒比誰都勤快。」",
      goodwillPct: 8
    }
  ],
  lukas_lantern_n2: [
    {
      id: "from_marcus_fine",
      requires: ["marcus_1", "marcus_charm_n1"],
      match: "fine",
      introLine: "「利希塔先生！馬庫斯大叔昨夜在營火旁破天荒誇了您一句『手藝夠穩』，今天就把這盞備用哨燈塞給我值第一班夜哨——結果晶核一亮就過載了！」",
      richterNote: "「……提環裡那道雙層鉚釘痕，跟馬庫斯那盞舊防風燈是同一把錘子敲出來的。看來那孩子真算進隊裡了。」",
      goodwillPct: 8
    },
    {
      id: "from_marcus_bad",
      requires: ["marcus_1", "marcus_charm_n1"],
      match: "bad",
      introLine: "「那個……利希塔先生，馬庫斯大叔把備用哨燈交給我，卻叮嚀我站在櫃檯邊盯緊一點別再把晶核弄炸了……拜託這次一定要穩住啊！」"
    },
    {
      id: "from_n1_any",
      requires: ["lukas_1", "marcus_1", "marcus_charm_n1"],
      match: "delivered",
      introLine: "「利希塔先生！您上次補好的傢伙一路上穩得不得了，馬庫斯大叔昨晚還硬把這盞備用哨燈塞給我值夜哨——結果一開燈晶核就嗡嗡過載了！」",
      richterNote: "「……燈座還留著北境山道的松脂味。老護衛肯把自己的備用哨燈交出去，代表這小子過關了。」"
    }
  ],
  marcus_2: [
    {
      id: "from_lukas_fine",
      requires: ["lukas_1", "lukas_lantern_n2"],
      match: "fine",
      introLine: "「哈哈，老闆！隊裡那小子一路上逢人就誇你修的傢伙多順手，昨晚頭一回自己守夜也沒出岔子。來，我這盞哨戒燈核心在冒火花，也照樣交給你了！」",
      goodwillPct: 8
    },
    {
      id: "from_lukas_bad",
      requires: ["lukas_1", "lukas_pocket"],
      match: "bad",
      introLine: "「老闆，盧卡斯那小子昨晚兩手空空臉色慘白地回營，害我只好把備用件借他……今晚我這盞哨戒燈過載冒火花，你手可得比昨晚穩點啊。」"
    },
    {
      id: "from_lukas_any",
      requires: ["lukas_1", "lukas_lantern_n2"],
      match: "delivered",
      introLine: "「老闆，那小子帶去北路的木杖跟燈具在冰雹裡連聲悶響都沒發出來——今晚換我這盞過載哨戒燈冒火花，照你的老規矩穩住它吧！」"
    }
  ],
  lukas_compass2: [
    {
      id: "from_marcus_compass_fine",
      requires: ["marcus_compass"],
      match: "fine",
      introLine: "「利希塔先生！馬庫斯大叔說他那顆舊山道羅盤修完後比新買的還準，剛才偵測羅盤一在城外狂轉，他立刻叫我抱來找您——商隊會出銀幣報銷！」",
      goodwillPct: 8
    },
    {
      id: "from_marcus_n1",
      requires: ["marcus_compass", "marcus_charm_n1"],
      match: "delivered",
      introLine: "「利希塔先生！馬庫斯大叔說商隊的羅盤別給大道上那些花俏店家亂拆，直接抱來兩盞夜燈這兒就對了——這顆偵測羅盤在城外過載狂轉了！」"
    }
  ],
  marcus_alder_n3: [
    {
      id: "from_lukas_fine",
      requires: ["lukas_1"],
      match: "fine",
      introLine: "「老闆，別管我身上的雪了——盧卡斯那小子在雪谷替車隊擋了一記凍裂術，多虧你當初替他打實的那道黃銅箍才沒當場震碎！人躺醫館還念著這根杖，天亮前幫我救回來！」",
      richterNote: "「……赤楊木本來撐不住北境魔獸那一爪，撐住的也不是我打的銅箍。那小子在雪谷裡沒鬆手，這根杖就不該在今夜斷掉。」",
      goodwillPct: 10
    },
    {
      id: "from_lukas_any",
      requires: ["lukas_1", "lukas_lantern_n2", "lukas_compass2"],
      match: "delivered",
      introLine: "「老闆，別管我身上的雪了——盧卡斯那小子在雪谷護住車輪挨了一記寒霜，人送進醫館睜眼只問你替他修過的那根木杖還在不在。開價多少我出，別讓它真斷了！」",
      richterNote: "「……杖腰上還繫著那枚早就磨平編號的舊銅胸針，摸起來尚有餘溫。天亮後，這根杖還得陪他走下一趟北路。」"
    }
  ],
  lukas_3: [
    {
      id: "from_marcus_rescue",
      requires: ["marcus_alder_n3"],
      match: "delivered",
      introLine: "「利希塔先生！我在醫館醒來，就看見這根赤楊木杖好端端靠在床頭，馬庫斯大叔還裝作什麼都不知道……結果剛走回城又凍出雙層魔霜了，拜託再幫我一次！」",
      richterNote: "「……同一根赤楊木杖短短幾天兩度上我的案台，倒一次比一次沉手。商隊那位老護衛，恐怕快沒什麼能教他的了。」",
      goodwillPct: 8
    },
    {
      id: "from_marcus_lamps",
      requires: ["marcus_2", "marcus_3"],
      match: "fine",
      introLine: "「利希塔先生！多虧您修好的哨燈和暖爐燈，整支商隊才撐過昨晚的暴雪——馬庫斯大叔說我的戰杖也凍透了，特地撥了商隊銀幣叫我來找您！」",
      goodwillPct: 8
    }
  ],

  // ===== 弧線 B：學院與白塔（克拉拉 ⇄ 艾伯特 ⇄ 克勞） =====
  clara_quill_n1: [
    {
      id: "from_albrecht_ink",
      requires: ["albrecht_inkpen"],
      match: "delivered",
      introLine: "「利希塔先生，這支銀紋羽筆今早無聲無息擺在我書桌上，蘸出來的藍墨跟高年級用的高級貨一樣細……可我一緊張摔歪了筆尖，能幫我趕緊補好嗎？」",
      richterNote: "「……筆舌裡殘著一模一樣的普魯士藍魔墨，筆尾家徽還被人拿細銼刀磨淡了。城裡嘴硬心軟的貴族少爺，原來比想像中多一個。」"
    }
  ],
  albrecht_inkpen: [
    {
      id: "from_clara_quill",
      requires: ["clara_quill_n1"],
      match: "delivered",
      introLine: "「咳……別多問！原本那支慣用的銀紋羽筆『莫名其妙不見了』，害我只好翻出這支漏墨的舊羽筆抄手稿——趕緊替我修好，別讓人看見我進這裡。」",
      richterNote: "「……『莫名其妙不見的銀紋筆』啊。剛才有個小姑娘才抱著一支磨掉家徽、沾著普魯士藍墨的筆急急忙忙來修過。這事還是爛在肚子裡吧。」"
    }
  ],
  albrecht_wand_n2: [
    {
      id: "from_clara_fine",
      requires: ["clara_1", "clara_quill_n1"],
      match: "fine",
      introLine: "「咳……聽說某個笨手笨腳的學妹前晚在這裡把結晶修得比新品還順手。我在學院長廊『剛好撿到』她掉的讀書杖，過載成這樣擺著礙眼，錢記我帳上，別多嘴。」",
      richterNote: "「……杖柄留著淡淡薰衣草油味，還纏著前天我親手幫那姑娘繞緊的細麻線。說是長廊撿的，大概連他自己都不信。」",
      goodwillPct: 8
    },
    {
      id: "from_clara_bad",
      requires: ["clara_1", "clara_quill_n1"],
      match: "bad",
      introLine: "「哼……聽說前晚有個學妹從這條巷子哭著跑回宿舍。這支我在長廊撿到的讀書杖也過載了——你最好給我專心穩壓，別再重演前晚的蠢事。」"
    },
    {
      id: "from_clara_any",
      requires: ["clara_1", "clara_brooch", "clara_quill_n1"],
      match: "delivered",
      introLine: "「咳……我在學院長廊撿到某個粗心學妹掉的讀書杖，裡頭的解析術式過載得亂七八糟。先替我穩壓補好，錢從我帳上扣，問也別多問。」",
      richterNote: "「……握把那圈防滑細麻布配薰衣草護手油味，分明是那位見習女法師的杖。嘴上刻薄，掏銀幣倒挺乾脆。」"
    }
  ],
  clara_2: [
    {
      id: "from_albrecht_wand",
      requires: ["albrecht_wand_n2"],
      match: "delivered",
      introLine: "「利希塔先生！我前天掉的讀書杖今天一早居然自己回到書桌上，不只修好了，杖柄還帶著您案台那股淡淡松脂味……所以我老師的研究杖一過載，我立刻就跑來找您了！」",
      richterNote: "「……聞得出我案台的松脂味，倒沒認出替她付銀幣的人是誰。有些事，不點破反而走得長遠。」",
      goodwillPct: 8
    },
    {
      id: "from_albrecht_staff_fine",
      requires: ["albrecht_1"],
      match: "fine",
      introLine: "「利希塔先生！連平時最挑剔的艾伯特學長今天在走廊都忍不住說他的鍍金杖穩得不可思議——老師借我的研究杖實驗過載了，拜託一定要救救它！」",
      goodwillPct: 8
    }
  ],
  albrecht_1: [
    {
      id: "from_inkpen_fine",
      requires: ["albrecht_inkpen"],
      match: "fine",
      introLine: "「哼，昨晚那支魔紋羽筆出墨倒是順手得讓我意外。既然巷弄小店真有幾分底氣，我這把明早交流會急用的過載鍍金紋章杖，就讓你試試手吧！」",
      goodwillPct: 8
    },
    {
      id: "from_clara_exam_fine",
      requires: ["clara_1", "clara_quill_n1"],
      match: "fine",
      introLine: "「餵！學院裡那個見習小姑娘考完筆試就逢人吹捧這間夜燈小店——我這把鍍金杖頂端過載發燙了，明早交流會急用，倒要親眼看看你是不是浪得虛名！」"
    }
  ],
  klug_watch_n2: [
    {
      id: "from_academy_fine",
      requires: ["albrecht_1", "clara_2"],
      match: "fine",
      introLine: "「今晚好幾位學院法師繞過白塔櫥窗、逕直拐進這條小巷呢，利希塔前輩。這只非標手工齒輪的舊校時錶白塔懶得重算陣列——前輩既有口碑，這筆銀幣就讓您露一手吧。」",
      richterNote: "「……嘴上說是白塔排程忙才丟過來，齒輪軸裡卻留著白塔測振儀試了三次才卡死的刮痕。年輕人面子薄啊。」",
      goodwillPct: 8
    },
    {
      id: "from_n1_academy",
      requires: ["albrecht_inkpen", "clara_1", "clara_quill_n1"],
      match: "delivered",
      introLine: "「別誤會，利希塔前輩。聽說學院那邊的舊羽筆跟短杖最近都往這裡送——這只齒輪全是非標手工件的舊校時錶白塔不值得為它重校陣列，就交給您試試手感吧。」",
      richterNote: "「……非標手工齒輪本來就不是套進制式模具就能壓平的東西。白塔那套快是快，可這條街上多的是活了幾十年的老毛病。」"
    }
  ],
  klug_grimoire_n3: [
    {
      id: "from_watch_fine",
      requires: ["klug_watch_n2"],
      match: "fine",
      introLine: "「……門外沒人看見。前晚那只校時錶我用白塔最高倍鏡驗過，找不出一道多餘鑿痕。這只雙頻帝國法書匣被我的制式陣列鎖得更死了——天亮前要交回協會，銀幣我加倍，只求前輩穩住它。」",
      richterNote: "「……白塔的招牌燈在暴雪裡還亮得刺眼，店主卻一個人頂著雪走進了我的後門。也罷，今夜的銀幣收了，這事就當沒發生過。」",
      goodwillPct: 10
    },
    {
      id: "from_watch_bad",
      requires: ["klug_watch_n2"],
      match: "bad",
      introLine: "「……別提那只校時錶了。天亮前這只雙頻帝國法書匣必須交回協會，白塔三套陣列全鎖死了——整條街上今晚只剩您這盞燈還亮著，拜託穩住手。」"
    },
    {
      id: "from_watch_any",
      requires: ["klug_watch_n2"],
      match: "delivered",
      introLine: "「……門外沒人看見。看過您穩住那只舊校時錶後，我就知道今晚能拆開這只凍死雙頻法書匣的人只剩這裡了。多加的銀幣算我買前輩閉嘴。」",
      richterNote: "「……肯在暴雪夜裡放下身段替客人保住古書，對街那個小子倒也不算只看利潤的商人。」"
    }
  ],
  albrecht_3: [
    {
      id: "from_klug_grimoire",
      requires: ["klug_grimoire_n3"],
      match: "delivered",
      introLine: "「利希塔……協會另一只雙頻古書匣今天一早由白塔送回，封口卻偏偏飄著你案台上那股北境松脂味。別裝傻，我這只凍出雙層魔霜的家族秘銀匣也直接交給你了！」",
      richterNote: "「……看來我案台上的松脂味比想像中還藏不住。不過貴族少爺既沒捅破，我也懶得多嘴。」",
      goodwillPct: 8
    },
    {
      id: "from_clara_survey",
      requires: ["clara_3"],
      match: "delivered",
      introLine: "「利希塔！克拉拉剛從北境測繪回來，那組星紋羽筆亮得跟新鑄的一樣——這只裝著古抄本的秘銀法書匣也在暴雪裡凍住了，修好我以厚銀重謝！」",
      goodwillPct: 8
    }
  ],
  clara_3: [
    {
      id: "from_albrecht_help",
      requires: ["albrecht_wand_n2", "albrecht_3"],
      match: "delivered",
      introLine: "「利希塔先生！出發去北境測繪前，艾伯特學長忽然往我行囊塞了條圍巾，還夾著一張寫了您店址的紙條……這組星紋羽筆在暴雪裡凍死了，協會撥了整筆銀幣預算！」",
      richterNote: "「……學院裡那位傲氣的少爺，看來終於懂得把好話留到該幫人的時候了。」",
      goodwillPct: 8
    }
  ],
  albrecht_boss: [
    {
      id: "from_klug_scent",
      requires: ["klug_grimoire_n3"],
      match: "fine",
      introLine: "「大陸魔法協會點名評鑑你的工坊——實話說吧，白塔今早交回那只古書匣內側留著你獨有的土系倒角痕，評鑑官一眼就認出來了。穩住這把雙晶試作杖，協會重銀絕不虧待！」",
      goodwillPct: 8
    },
    {
      id: "from_clara_report",
      requires: ["clara_2", "clara_3"],
      match: "fine",
      introLine: "「克拉拉那份北境測繪報告一字未改便過了考官審核，她在評鑑會議上力薦你的工坊！今晚這把協會雙晶試作杖有雙重過載與霜蝕，別讓我替你丟臉！」",
      goodwillPct: 8
    }
  ],
  clara_boss: [
    {
      id: "from_albrecht_cosign",
      requires: ["albrecht_wand_n2", "albrecht_3"],
      match: "delivered",
      introLine: "「利希塔先生！我跟艾伯特學長一起用同一罐普魯士藍墨水聯名向考官推薦了您——考官大人特批了五銀幣以上預算，託我請您穩住這把古法陣解析杖！」",
      richterNote: "「……又是那罐普魯士藍魔墨。兩個人一個嘴硬、一個心細，倒把這間巷角小店推上了協會特級評鑑台。」",
      goodwillPct: 8
    }
  ],
  klug_boss: [
    {
      id: "from_grimoire_fine",
      requires: ["klug_grimoire_n3"],
      match: "fine",
      introLine: "「這回我從正門走進來了，利希塔前輩。協會評審誇讚暴雪夜那只法書匣是今年最完美的穩壓件——這份功勞我不能佔。這對帝國雙環評鑑手環，本就該放在您這張木案上。」",
      richterNote: "「……肯把評鑑夜的功勞親手送回街對面，白塔這招牌往後大概也會越走越穩吧。今晚這兩盞夜燈，總算沒白亮。」",
      goodwillPct: 10
    },
    {
      id: "from_klug_prev",
      requires: ["klug_grimoire_n3", "klug_watch_n2"],
      match: "delivered",
      introLine: "「這回我大搖大擺從正門走進來了，利希塔前輩。街坊愛怎麼傳就怎麼傳——這對帝國雙環共振手環是協會給的評鑑件，這條街上只有您能不毀原紋穩住它。」",
      richterNote: "「……從後門躲雪到從正門進來，也不過隔了兩三個夜晚。時代在轉，好手藝倒始終靠得住。」"
    }
  ],

  // ===== 弧線 C：走向威澤之前（拉歐芬 ⇄ 鄧肯） =====
  denken_watch: [
    {
      id: "from_laufen_lid_fine",
      requires: ["laufen_watchlid_n2"],
      match: "fine",
      introLine: "「晚安啊，利希塔。今早老夫拉開抽屜，發現收著的威澤舊銀錶殼竟合得嚴絲合縫，還飄著淡淡松脂與土系焊縫的味道——那丫頭藏不住事，索性連本體也交給你這位共犯吧。」",
      richterNote: "「……原來老爺子早就發現孫女偷拿錶殼出來修了。兩個人一個瞞著擔心、一個笑著裝不知道，倒也像這座城裡的日常。」",
      goodwillPct: 10
    },
    {
      id: "from_laufen_lid_any",
      requires: ["laufen_watchlid_n2"],
      match: "delivered",
      introLine: "「晚安啊，利希塔。老夫抽屜裡那枚備用銀錶殼今早莫名帶著你店裡的松脂氣——既已幫拉歐芬補了殼，這只真正逆走過載的星象懷錶本體，也一併拜託你了。」",
      richterNote: "「……沒拆穿那丫頭的心意，反倒把真正的本體抱來給我修。老狐狸終究是老狐狸。」"
    },
    {
      id: "from_laufen_pin_fine",
      requires: ["laufen_cloakpin"],
      match: "fine",
      introLine: "「晚安啊，利希塔。拉歐芬這週從鐘樓跳下來總算沒再把斗篷扣扯飛，看來你這張老案台確實靠得住——今晚這只戴了三十年的過載星象懷錶，就交給你試試手藝吧。」",
      goodwillPct: 8
    }
  ],
  laufen_watchlid_n2: [
    {
      id: "from_denken_watch",
      requires: ["denken_watch"],
      match: "delivered",
      introLine: "「噓——小聲點！老爺爺自從您修好他的星象懷錶後天天聽著滴答聲微笑，可他抽屜裡這枚刻著威澤紋章的備用銀殼卻裂了……趁他打盹偷抱出來，拜託快幫我補好！」",
      richterNote: "「……內蓋上刻著『威澤』的舊紋章，邊緣早被拇指摩挲得發亮。老頭子大概早就動了北上的念頭，連這丫頭都感覺到了吧。」"
    }
  ],
  denken_compass_n3: [
    {
      id: "from_watch_and_lid_fine",
      requires: ["denken_watch", "laufen_watchlid_n2"],
      match: "fine",
      introLine: "「雪越下越深了啊，利希塔。懷錶修得跟三十年前一樣清脆，連拉歐芬偷抱來的那枚舊銀殼都妥帖如新——這顆同位老匠人鑄的威澤古道羅盤，北上之前老夫只放心交給你。」",
      richterNote: "「……指針不指正北，偏偏死死鎖著北方那座黃金封城的方向。能替他把這根針校直，也算盡了一點老朋友的本分。」",
      goodwillPct: 10
    },
    {
      id: "from_laufen_worry",
      requires: ["laufen_2", "laufen_watchlid_n2"],
      match: "delivered",
      introLine: "「雪越下越深了啊，利希塔。拉歐芬這兩天在屋頂跑得特別勤，其實是假裝沒察覺老夫在整理北上的行裝……趁天亮前，替我把這顆指往威澤古道的舊羅盤校準吧。」",
      richterNote: "「……嘴上說著只是校準舊羅盤，手卻把銅蓋擦得一塵不染。這趟北境之路，老頭子是鐵了心要走了。」"
    },
    {
      id: "from_watch_any",
      requires: ["denken_watch"],
      match: "delivered",
      introLine: "「雪越下越深了啊，利希塔。你修好的那只星象懷錶分秒未差——今晚該輪到箱底這顆同工坊鑄的威澤古道羅盤醒過來了，軸心結霜又蓄滿逆壓，麻煩你了。」",
      goodwillPct: 8
    }
  ],
  laufen_2: [
    {
      id: "from_denken_compass",
      requires: ["denken_compass_n3"],
      match: "delivered",
      introLine: "「……呼，外面好冷喔。剛才我看到老爺爺書桌上那顆指往北邊威澤的舊羅盤擦得發亮，他果然真的準備要走了……大叔，幫我把這盞夜巡提燈修亮一點吧，我想再多陪他走一段。」",
      richterNote: "「……平日裡跳脫得像陣風的丫頭，一提起北邊就安靜了下來。把燈核調得再穩一點吧，至少今晚別讓風吹熄。」"
    },
    {
      id: "from_watchlid_secret",
      requires: ["laufen_watchlid_n2", "denken_watch"],
      match: "delivered",
      introLine: "「嘿嘿，老爺爺都沒提抽屜裡銀錶殼的事，反倒在房門口多擺了一盤甜派，又把這袋銀幣交給我——說是暴雪夜屋頂太冷，要你幫我把冰結過載的夜巡提燈修穩！」"
    }
  ],
  laufen_boss: [
    {
      id: "from_weise_prep",
      requires: ["denken_compass_n3", "laufen_2"],
      match: "delivered",
      introLine: "「利希塔大叔……老爺爺說他走往北邊威澤以前，希望我的高速移動能靠自己越過任何一場暴雪。這只沉甸甸的帝國疾風秘匣，他說整座城裡只有你這盞夜燈前開得動。」",
      goodwillPct: 8
    }
  ],
  denken_boss: [
    {
      id: "from_full_weise_kit",
      requires: ["denken_compass_n3", "denken_watch"],
      match: "fine",
      introLine: "「壓軸就交給老夫吧，利希塔。懷錶滴答如昔、威澤古道羅盤也穩穩指北——動身之前，只剩這把壓箱底的百年宮廷古杖還沒過你這雙手。奉上整整八銀幣，讓我安心上路吧！」",
      richterNote: "「……懷錶、羅盤，再加上這把壓箱底的宮廷古杖——老頭子把臨行前最後三件家當全都交給了這間巷口小店。好啊，那就陪你把最後一程點亮。」",
      goodwillPct: 10
    },
    {
      id: "from_klug_respect",
      requires: ["klug_boss", "klug_grimoire_n3"],
      match: "delivered",
      introLine: "「呵呵，連對街白塔那位眼高於頂的年輕匠師今晚都低頭向這盞夜燈致意了呢。壓軸就交給老夫吧，利希塔——這把百年宮廷古杖，正好替你今夜的評鑑畫下句點！」",
      goodwillPct: 8
    },
    {
      id: "from_weise_any",
      requires: ["denken_compass_n3", "laufen_watchlid_n2", "denken_watch"],
      match: "delivered",
      introLine: "「呵呵，從丫頭偷抱來的舊銀殼、懷錶到北境羅盤，老夫這趟上路的行頭倒有一半都過了你的案台。壓軸就拿這把百年宮廷古杖試試你工坊真正的底氣吧！」"
    }
  ]
};

window.MILESTONE_VIGNETTES = {
  night1Clear: [
    {
      left: "richter_dim",
      right: "laufen",
      speaker: "拉歐芬",
      sfx: "bell",
      text: "「恭喜第一晚達標～！老爺爺說接下來協會交流會前夕會有一堆高壓過載魔杖上門，每一單都論『銀幣』起跳，記得留點週轉金付店租，再挑器具或擴建案頭喔！」"
    },
    {
      left: "richter_dim",
      right: "denken",
      speaker: "鄧肯",
      text: "「這六十枚銅幣算老夫投資你的起步茶資。不過利希塔，對街剛開了一間白塔新工坊，城裡年輕一輩可正盯著我們這條巷子呢。」",
      bonusCash: 60
    },
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      sfx: "bell",
      text: "「打擾了，利希塔前輩。我是剛在對街掛牌的克勞——前輩的老派手感令人敬佩，只是如今奧伊薩斯特流行的是新派精密速修。往後的夜晚，還請多多指教了。」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「……門前的兩盞夜燈我點了這麼多年，還輪不到新招牌來替我熄燈。走著瞧吧。」"
    }
  ],
  night2Clear: [
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      sfx: "bell",
      text: "「沒想到交流會這批高壓急件，前輩竟然全都穩穩壓住了……看來我有些小覷舊時代匠師的底蘊了。」"
    },
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      text: "「不過明晚北境寒流抵城，結霜與帝國共振魔晶會同時湧上門。前輩這把老手藝，可別被寒霜凍僵了。」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「……人類的魔法本來就是拿來解析與改寫的。不管是寒霜還是共振，拆開來修就是了。」"
    }
  ],
  bossClear: [
    {
      left: "richter_dim",
      right: "denken",
      speaker: "鄧肯",
      sfx: "rune",
      text: "「16 銀幣的特級評鑑目標穩穩達陣……利希塔，你不只守住了老招牌，還把這間夜燈工坊修出了奧伊薩斯特少見的匠師氣度。」"
    },
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      text: "「……是我看淺了。您面對最棘手的宮廷古物依舊冷靜控壓、游刃有餘。只要這盞夜燈還亮著，奧伊薩斯特就永遠有您的一席之地。」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「別說得那麼誇張。距離存滿一整枚『金幣』還早得很呢——只要明天還有客人推門進來，我就繼續把每把杖穩穩修好而已。」"
    }
  ],
  shopClosed: [
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      sfx: "bell",
      text: "「……門前最後一盞夜燈也熄了嗎。利希塔前輩，奧伊薩斯特的寒夜向來不留情面。」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「……少說教了，小鬼。店面關了能換條街再開，但這幾晚練出來的手感與熟客情誼我可全都帶著。下次掛燈的時候，可沒這麼便宜你。」"
    }
  ]
};

window.GUEST_CHRONICLES = {
  lukas: {
    guestKey: "lukas",
    name: "盧卡斯",
    role: "北境赤楊木之約",
    epicTitle: "從赤楊木開始的北境之路",
    bondNote: "老熟客信任：盧卡斯日後委託預算寬容 +10%，完修加贈 +10% 估值北境茶資。",
    epilogue:
      "那柄曾裂成兩半的赤楊木練習杖，最終陪著一個發抖的少年走過了三冬北境暴雪，成了山道上所有見習法師口中「最可靠的那盞背影」。",
    acts: [
      {
        title: "第一幕 ‧ 出發前的顫抖",
        note: "盧卡斯坦承第一次隨商隊北上其實怕得發抖，那根赤楊木杖是家鄉老木匠用村口最後一棵赤楊削成的。",
        lines: [
          {
            left: "richter",
            right: "lukas_dim",
            speaker: "利希塔",
            text: "「你這根赤楊木杖的握柄都被掌汗磨亮了，看來出發前練到很晚啊。」"
          },
          {
            left: "richter_dim",
            right: "lukas",
            speaker: "盧卡斯",
            text: "「其實……我很怕北境的魔獸。這把杖是村口最後一棵赤楊削的，如果裂了，總覺得連退路都會跟著斷掉。」"
          },
          {
            left: "richter",
            right: "lukas_dim",
            speaker: "利希塔",
            text: "「木頭裂了能補，手抖只要握穩就沒事。活著回來再來找我換黃銅箍吧。」"
          }
        ]
      },
      {
        title: "第二幕 ‧ 暴雪夜裡的微光",
        note: "北境山谷遇上雪崩時，同隊昂貴的新式杖當場脆裂，反倒是那根打滿補丁的老木杖扛住了結界；他也順口提到帝國新型多頻魔晶正流入商道。",
        lines: [
          {
            left: "richter_dim",
            right: "lukas",
            speaker: "盧卡斯",
            text: "「利希塔先生！上次在北境雪谷遇上魔獸突襲，同隊的新式禮杖冷到直接脆裂，反倒是您替我打箍的老木杖硬生生扛住了防禦結界！」"
          },
          {
            left: "richter_dim",
            right: "lukas",
            speaker: "盧卡斯",
            text: "「對了，商隊裡最近都在聊，帝國那邊流進來一批新型『多頻魔晶杖』，聽說照舊法一敲會整條反震——您可千萬留神。」"
          },
          {
            left: "richter",
            right: "lukas_dim",
            speaker: "利希塔",
            text: "「……能撐過北境暴雪不是杖有多稀奇，是你沒鬆手。這消息我記下了。」"
          }
        ]
      },
      {
        title: "終幕 ‧ 獨當一面的護衛",
        note: "曾經發抖的見習生如今已能護著新人穿過雪原，仍把那根修補無數次的老赤楊木杖視作最珍貴的夥伴。",
        lines: [
          {
            left: "richter_dim",
            right: "lukas",
            speaker: "盧卡斯",
            text: "「馬庫斯大叔說我今年已經能自己帶新人走北路了。以前總想著存錢換名貴魔杖才算合格……」"
          },
          {
            left: "richter_dim",
            right: "lukas",
            speaker: "盧卡斯",
            text: "「現在才懂，陪自己撐過最冷那晚的杖，就是這輩子最好的杖。謝謝您一直替我守住它。」"
          },
          {
            left: "richter",
            right: "lukas_dim",
            speaker: "利希塔",
            text: "「……別說得像我要收攤了一樣。下次走完北境，記得再把杖帶來上油。」"
          }
        ]
      }
    ]
  },
  clara: {
    guestKey: "clara",
    name: "克拉拉",
    role: "夜燈下的筆記本",
    epicTitle: "穿過考場長夜的微藍棱光",
    bondNote: "老熟客信任：克拉拉日後委託預算寬容 +10%，完修加贈 +10% 估值協會謝禮。",
    epilogue:
      "從差點放棄測驗的見習女孩，到在大陸魔法協會替後來者引路的考官助理，那道柔和的微藍棱光始終映著奧伊薩斯特巷口最安穩的一盞夜燈。",
    acts: [
      {
        title: "第一幕 ‧ 差點放棄的深夜",
        note: "連考兩次筆記測驗失利的克拉拉，捨不得換掉陪伴她熬夜的老讀書杖，拒絕了對街刺眼的制式廉價品。",
        lines: [
          {
            left: "richter_dim",
            right: "clara",
            speaker: "克拉拉",
            text: "「其實我已經落榜兩次了……室友都說去對街新工坊買一根便宜的制式讀書杖就好，可是我怎麼也丟不下這把……」"
          },
          {
            left: "richter",
            right: "clara_dim",
            speaker: "利希塔",
            text: "「制式量產杖的光太白太刺眼，熬夜抄術式反而傷眼。妳這根舊棱晶的冷光色溫剛剛好。」"
          },
          {
            left: "richter_dim",
            right: "clara",
            speaker: "克拉拉",
            text: "「……謝謝您！今晚回去我會把最後一章魔力迴路全部背完的！」"
          }
        ]
      },
      {
        title: "第二幕 ‧ 三級徽章的重量",
        note: "合格成為三級魔法使後，克拉拉在面試中談起裂痕如何教會她感知魔力流向，並透露協會內近來對工坊品評越發嚴苛。",
        lines: [
          {
            left: "richter_dim",
            right: "clara",
            speaker: "克拉拉",
            text: "「利希塔先生！我考上三級了！面試官問我為什麼還在用修補過的舊杖，我回答——補過的裂紋反而會提醒自己魔力該往哪裡流。」"
          },
          {
            left: "richter_dim",
            right: "clara",
            speaker: "克拉拉",
            text: "「對了，協會裡最近都在拿對街白塔工坊的亮面成品做品評比較，大家的眼光忽然變得好挑剔……請您多保重。」"
          },
          {
            left: "richter",
            right: "clara_dim",
            speaker: "利希塔",
            text: "「挑剔是好事，能逼出真本事。恭喜妳合格了，克拉拉。」"
          }
        ]
      },
      {
        title: "終幕 ‧ 替後來者指路",
        note: "站上一級測驗考官助理位置的克拉拉，總在深夜把弄裂法杖的緊張考生指引向這條點著暖燈的小巷。",
        lines: [
          {
            left: "richter_dim",
            right: "clara",
            speaker: "克拉拉",
            text: "「現在換我坐在考場走廊替考生點檢裝備了。每當有新人哭著說法杖裂了怎麼辦，我就會指指這條巷子……」"
          },
          {
            left: "richter_dim",
            right: "clara",
            speaker: "克拉拉",
            text: "「我告訴他們，只要巷口那盞夜燈還亮著，就永遠有辦法把裂痕變成新的力量。」"
          },
          {
            left: "richter",
            right: "clara_dim",
            speaker: "利希塔",
            text: "「……少幫我拉一堆三更半夜哭著上門的麻煩客人。不過，這次幹得不錯。」"
          }
        ]
      }
    ]
  },
  marcus: {
    guestKey: "marcus",
    name: "馬庫斯",
    role: "雪線上的提燈人",
    epicTitle: "北境商道的第三十七盞燈",
    bondNote: "老熟客信任：馬庫斯日後委託預算寬容 +10%，完修加贈 +10% 估值商隊賞金。",
    epilogue:
      "跨越無數暴雪與峽谷的北境商道上，一盞屢次修補卻從未熄滅的黃銅提燈，串起了老領隊與新護衛之間無聲的託付。",
    acts: [
      {
        title: "第一幕 ‧ 山道上的老規矩",
        note: "馬庫斯談起北境商道的鐵律：貨車可以棄，但領頭那盞防風黃銅燈絕不能在白霧裡熄滅。",
        lines: [
          {
            left: "richter",
            right: "marcus_dim",
            speaker: "利希塔",
            text: "「這盞黃銅燈底盤已經補過三回焊點了，商隊明明買得起全新的吧？」"
          },
          {
            left: "richter_dim",
            right: "marcus",
            speaker: "馬庫斯",
            text: "「哈哈，走北境商道有個規矩——貨箱能丟，領頭燈不能滅。這盞燈陪我熬過三十七趟雪谷，早就成了全隊回家的記號啦。」"
          }
        ]
      },
      {
        title: "第二幕 ‧ 白塔不願接的舊銅",
        note: "馬庫斯直言對街白塔工坊嫌舊銅燈不合制式直接拒修，還笑勸利希塔別在低價速修戰裡輸給這群只看規格的年輕人。",
        lines: [
          {
            left: "richter_dim",
            right: "marcus",
            speaker: "馬庫斯",
            text: "「上禮拜貪近去了趟對街白塔工坊，那裡的小伙子看一眼就說這舊銅框不合制式，勸我直接買他們促銷的新燈！」"
          },
          {
            left: "richter_dim",
            right: "marcus",
            speaker: "馬庫斯",
            text: "「聽說他們最近靠制式速修陣壓低了半條街的行價，老闆你可千萬撐住，真倒了我們這幫老粗上哪修寶貝去？」"
          },
          {
            left: "richter",
            right: "marcus_dim",
            speaker: "利希塔",
            text: "「放心。制式陣修不了的活，就是我這間舊店的飯碗。」"
          }
        ]
      },
      {
        title: "終幕 ‧ 交棒給下一代",
        note: "跑完今年最後一趟冬路後，馬庫斯打算把那盞修過無數次的防風黃銅燈正式託付給年輕護衛盧卡斯。",
        lines: [
          {
            left: "richter_dim",
            right: "marcus",
            speaker: "馬庫斯",
            text: "「算算年紀，今年這趟冬路跑完我也該退到城裡管帳了。這盞老燈我擦得鋥亮，準備交給盧卡斯那小子。」"
          },
          {
            left: "richter_dim",
            right: "marcus",
            speaker: "馬庫斯",
            text: "「往後那小子再把燈撞凹了拎進來，還得勞煩你這老手替下一代繼續點著啊！」"
          },
          {
            left: "richter",
            right: "marcus_dim",
            speaker: "利希塔",
            text: "「只要你們還肯付公道價，黃銅箍永遠替北境商隊留一份。」"
          }
        ]
      }
    ]
  },
  albrecht: {
    guestKey: "albrecht",
    name: "艾伯特",
    role: "褪色紋章的真相",
    epicTitle: "鍍金之下才見真章",
    bondNote: "老熟客信任：艾伯特日後委託預算寬容 +10%，完修加贈 +10% 估值名門酬謝。",
    epilogue:
      "褪去沒落名門的虛榮與刺蝟般的傲慢，那位曾把自尊鍍在金漆上的青年法師，終於在巷弄工作台的火花中看懂了真正的工藝重量。",
    acts: [
      {
        title: "第一幕 ‧ 名門的虛張聲勢",
        note: "艾伯特雖嘴硬看不起巷弄舊店，但緊握紋章杖的指節卻洩露了他害怕在交流會失態的焦慮。",
        lines: [
          {
            left: "richter_dim",
            right: "albrecht",
            speaker: "艾伯特",
            text: "「哼，別以為本少爺是喜歡這種窄巷子才來的——若非明早交流會急用，誰會把家族紋章杖交給無名小店。」"
          },
          {
            left: "richter",
            right: "albrecht_dim",
            speaker: "利希塔",
            text: "「你握杖的手指都泛白了。管你是哪家少爺，過載的黑晶可不認姓氏——交給我處理就行。」"
          }
        ]
      },
      {
        title: "第二幕 ‧ 剝落的金漆",
        note: "艾伯特罕見地吐露家族早年已然中落，這柄斑駁的鍍金杖是他僅存的體面，連協會新銳都嘲笑他抱殘守缺。",
        lines: [
          {
            left: "richter_dim",
            right: "albrecht",
            speaker: "艾伯特",
            text: "「……其實，我們家早在十年前北境戰役後就中落了。這把紋章杖是最後能讓我站在協會大廳裡的體面。」"
          },
          {
            left: "richter_dim",
            right: "albrecht",
            speaker: "艾伯特",
            text: "「連那些追捧對街白塔新技術的同僚，都在背後笑我還抱著過時的老古董不放。」"
          },
          {
            left: "richter",
            right: "albrecht_dim",
            speaker: "利希塔",
            text: "「真正紮實的迴路，不會因為金漆褪了就失靈。把腰挺直了拿好。」"
          }
        ]
      },
      {
        title: "終幕 ‧ 看不見的內裡穩壓",
        note: "憑藉自身實力成為協會特派的艾伯特卸下所有尖刺，鄭重向利希塔行了一記久違的工匠敬禮。",
        lines: [
          {
            left: "richter_dim",
            right: "albrecht",
            speaker: "艾伯特",
            text: "「如今我憑自己的本事接下協會特派評鑑，不再需要靠家族紋章替自己壯膽了。」"
          },
          {
            left: "richter_dim",
            right: "albrecht",
            speaker: "艾伯特",
            text: "「以前我總盯著法杖表面的金線，是在這張舊工作台前才真正明白——撐住魔法使的，永遠是看不見的內裡穩壓。多謝指教，利希塔匠師。」"
          },
          {
            left: "richter",
            right: "albrecht_dim",
            speaker: "利希塔",
            text: "「……難得聽你講句像樣的話。以後協會再有麻煩試作杖，記得帶夠預算。」"
          }
        ]
      }
    ]
  },
  laufen: {
    guestKey: "laufen",
    name: "拉歐芬",
    role: "屋頂上的風與茶香",
    epicTitle: "高速移動也追不上的時光",
    bondNote: "老熟客信任：拉歐芬日後委託預算寬容 +10%，完修加贈 +10% 估值甜點茶資。",
    epilogue:
      "比風還快的少女魔法使在屋頂間穿梭不息，卻始終把奧伊薩斯特巷弄裡的暖黃燈火，記成了每一次遠行後最想歸返的座標。",
    acts: [
      {
        title: "第一幕 ‧ 跑腿的秘密理由",
        note: "拉歐芬笑說老爺爺嘴上總嫌麻煩，其實每次考完試都特別喜歡派她來這條安靜小巷買茶修燈。",
        lines: [
          {
            left: "richter_dim",
            right: "laufen",
            speaker: "拉歐芬",
            text: "「嘿嘿，其實老爺爺明明叫宮廷侍從去修就好了，卻老是塞一袋銀幣讓我跑腿來找你喔！」"
          },
          {
            left: "richter",
            right: "laufen_dim",
            speaker: "利希塔",
            text: "「大概是那老頭子自己想喝這裡的佛手柑茶，又懶得走進窄巷子吧。」"
          },
          {
            left: "richter_dim",
            right: "laufen",
            speaker: "拉歐芬",
            text: "「才不是呢！老爺爺說，只有這裡的燈光聞起來像故鄉的傍晚～」"
          }
        ]
      },
      {
        title: "第二幕 ‧ 比魔法更快的歲月",
        note: "向來活潑的拉歐芬難得放慢語氣，輕嘆自己練成高速移動卻始終追不上老爺爺老去的背影。",
        lines: [
          {
            left: "richter_dim",
            right: "laufen",
            speaker: "拉歐芬",
            text: "「我一直很努力練『高速移動』，想變得比北風還快……可每次回頭看老爺爺的背影，都覺得人類的時間走得比我的魔法更快呢。」"
          },
          {
            left: "richter",
            right: "laufen_dim",
            speaker: "利希塔",
            text: "「……沒有魔法能叫時間停下來。能做的，就只是趁燈還亮著的時候，多把眼前的東西修得耐用一點。」"
          }
        ]
      },
      {
        title: "終幕 ‧ 約定好的再訪",
        note: "拉歐芬留下一包南境花茶，約定無論未來飛馳到多遠的北境與帝國，回城第一站永遠是這盞夜燈。",
        lines: [
          {
            left: "richter_dim",
            right: "laufen",
            speaker: "拉歐芬",
            text: "「這包南境花茶送你！不管以後我跟著老爺爺還是自己跑去多遠的地方，只要回到奧伊薩斯特，第一件事一定是衝來看你的夜燈還有沒有亮著喔！」"
          },
          {
            left: "richter",
            right: "laufen_dim",
            speaker: "利希塔",
            text: "「……那就別再一邊高速移動一邊把提燈撞歪了再跑來。」"
          }
        ]
      }
    ]
  },
  denken: {
    guestKey: "denken",
    name: "鄧肯",
    role: "宮廷古杖與未竟之途",
    epicTitle: "老兵與匠師的黃昏對酌",
    bondNote: "老熟客信任：鄧肯日後委託預算寬容 +10%，完修加贈 +10% 估值宮廷厚賞。",
    epilogue:
      "在啟程前往北方黃金鄉之前，歷經風霜的宮廷大法師與巷弄裡的務實匠師隔著夜燈相視一笑——那是兩個世代的魔法使之間，無須言明的託付與道別。",
    acts: [
      {
        title: "第一幕 ‧ 踏過泥土的手藝",
        note: "鄧肯道出他棄宮廷御用工坊而獨鍾這間小店的緣由：只有土系魔法使才懂先把每道裂縫補實的務實之道。",
        lines: [
          {
            left: "richter",
            right: "denken_dim",
            speaker: "利希塔",
            text: "「宮廷裡明明不缺御用大工匠，老爺子何必總把古遺物抱進我這間小店？」"
          },
          {
            left: "richter_dim",
            right: "denken",
            speaker: "鄧肯",
            text: "「呵呵，華麗的術式宮廷裡多的是。但像你這般踏實摸過泥土、懂得先把每道裂縫補牢而不盲賭奇蹟的匠師，全城可找不出第二個啊。」"
          }
        ]
      },
      {
        title: "第二幕 ‧ 見證時代巨輪",
        note: "望著對街白塔冷白的燈光，鄧肯提醒利希塔：歷史上真正留下來的手藝，都是肯低下頭去解析新時代的人。",
        lines: [
          {
            left: "richter_dim",
            right: "denken",
            speaker: "鄧肯",
            text: "「老夫活了大半輩子，看過無數曾經號稱無敵的秘傳魔法，短短幾十年間就被解析成教科書裡的基礎常識。」"
          },
          {
            left: "richter_dim",
            right: "denken",
            speaker: "鄧肯",
            text: "「別怕對街那些後起之秀，利希塔。在人類魔法的時代巨輪裡，真正活下來的從來不是頑固守舊的人，而是肯俯身拆解新時代的老匠師。」"
          },
          {
            left: "richter",
            right: "denken_dim",
            speaker: "利希塔",
            text: "「……用不著你提醒。不管什麼新術式，能讓我這間店多賺幾枚銀幣的，我都會把它拆懂。」"
          }
        ]
      },
      {
        title: "終幕 ‧ 走向故鄉威澤之前",
        note: "臨行啟程前往北方黃金封城威澤前夕，鄧肯把百年宮廷古杖託付修繕，在夜燈下向這位忘年之交留下了無聲的餞別。",
        lines: [
          {
            left: "richter_dim",
            right: "denken",
            speaker: "鄧肯",
            text: "「再過些時日，老夫也要動身往北邊那座被黃金封住的故鄉威澤去了。那趟路，恐怕不會太輕鬆啊。」"
          },
          {
            left: "richter_dim",
            right: "denken",
            speaker: "鄧肯",
            text: "「臨行前能親眼看著奧伊薩斯特的巷口，還留著你這盞絕不妥協的夜燈……對老夫來說，真是再安心不過的餞別禮了。」"
          },
          {
            left: "richter",
            right: "denken_dim",
            speaker: "利希塔",
            text: "「……少說些像遺言一樣的話，老頭子。這把古杖我替你留了十年份的穩壓餘裕——給我活著回來做下一次保養。」"
          }
        ]
      }
    ]
  },
  klug: {
    guestKey: "klug",
    name: "克勞",
    role: "白塔與街角夜燈",
    epicTitle: "跨越長街的匠道敬意",
    bondNote: "老熟客信任：克勞日後委託預算寬容 +10%，完修加贈 +10% 估值白塔調校費。",
    epilogue:
      "對街那盞冷白的魔導燈與巷口昏黃的兩盞夜燈不再彼此角力——當奧伊薩斯特的法師遇上難解古具時，白塔的少年匠師總會笑著把人指向街對面。",
    acts: [
      {
        title: "第一幕 ‧ 制式量規的盲點",
        note: "克勞坦言自己在帝國工藝院編了五年制式公差手冊，原本篤信手工老店終將被淘汰，直到一組非標老齒輪讓白塔三台儀器同時停擺。",
        lines: [
          {
            left: "richter",
            right: "klug_dim",
            speaker: "利希塔",
            text: "「白塔的標準化陣列快是快，可這座城裡的老傢伙哪有幾件是照書上公差長大的。」"
          },
          {
            left: "richter_dim",
            right: "klug",
            speaker: "克勞",
            text: "「……我在帝國工藝院編了五年公差表，一直以為凡是不合規格的舊件就該直接汰換。直到前陣子那只手工老錶把我的測振儀卡死，我才頭一回無從下手。」"
          },
          {
            left: "richter",
            right: "klug_dim",
            speaker: "利希塔",
            text: "「魔導具跟人一樣，活久了都會長出自己的脾氣。別拿量規逼它聽話，順著紋路摸就懂了。」"
          }
        ]
      },
      {
        title: "第二幕 ‧ 雪夜裡未熄的燈",
        note: "望著窗外暴雪，克勞問起為何這間店始終不換上更亮的白塔魔導燈；利希塔說太刺眼的白光反而會把木紋與晶體裡最細微的應力裂痕全照平。",
        lines: [
          {
            left: "richter_dim",
            right: "klug",
            speaker: "克勞",
            text: "「前輩，其實我一直很好奇——白塔的冷白魔導燈省油又明亮，您為什麼始終守著門前這兩盞泛黃的油燈？」"
          },
          {
            left: "richter",
            right: "klug_dim",
            speaker: "利希塔",
            text: "「冷白燈把影子全照沒了，連晶核裡最細的應力髮絲裂都看不出深淺。老油燈昏黃一點，反而才照得出裂痕藏在哪兒。」"
          },
          {
            left: "richter_dim",
            right: "klug",
            speaker: "克勞",
            text: "「……原來如此。今晚這堂課，比我在白塔多裝三座陣列還受用。」"
          }
        ]
      },
      {
        title: "終幕 ‧ 同街的兩盞招牌",
        note: "克勞徹底放下隔街相爭的鋒芒，與利希塔立下無聲默契：日常制式急件歸白塔，滿身歲月傷痕的古物則留給這張老木案。",
        lines: [
          {
            left: "richter_dim",
            right: "klug",
            speaker: "克勞",
            text: "「剛開張那晚我說得太滿了，利希塔前輩。這條街容得下白塔的新派速修，更少不了您這張守著老規矩的木案台。」"
          },
          {
            left: "richter_dim",
            right: "klug",
            speaker: "克勞",
            text: "「以後協會派來的制式急件我替您擋著；凡是帶著幾十年舊脾氣、不能重刻原紋的傢伙，我就直接把客人指到街對面來。」"
          },
          {
            left: "richter",
            right: "klug_dim",
            speaker: "利希塔",
            text: "「……算你這小子開竅了。不過介紹來的客人可別忘了先把銀幣準備足。」"
          }
        ]
      }
    ]
  }
};
