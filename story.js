/**
 * ============================================================================
 * 《奧伊薩斯特夜燈工坊》— 工坊器具 × 古法傳承資料檔 (story.js)
 * ----------------------------------------------------------------------------
 * - 12 件工坊器具（可自由配置進 3 個工作台槽位）
 * - 7 種古法「工坊傳承（SYNERGY_COMBOS）」相契組合效果
 * - 4 階段難度遞增夜晚（引入 ⚡過載順序、❄️雙層霜蝕、易碎穩定度、特級評鑑夜）
 * ============================================================================
 */

window.STORY_ASSETS = {
  shop: "assets/shop_interior.jpg",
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
  // 全系統底層以整數「銅幣 (copper)」計價：1 銀幣 = 100 銅幣、1 金幣 = 100 銀幣 = 10,000 銅幣
  common: {
    tierMult: 1,
    priceStep: 10,     // ±10 銅
    matMult: 10,       // 基礎耗材：10銅 / 20銅 / 30銅
    appraisalMult: 1.85,
    breakIndemnityRate: 0
  },
  rare: {
    tierMult: 10,
    priceStep: 100,    // ±1 銀
    matMult: 50,       // 精煉耗材：50銅 / 1銀 / 1銀50銅
    appraisalMult: 1.9,
    breakIndemnityRate: 0.15
  },
  epic: {
    tierMult: 150,
    priceStep: 1000,   // ±10 銀
    matMult: 400,      // 高階秘銀耗材：4銀 / 8銀 / 12銀
    appraisalMult: 2.0,
    breakIndemnityRate: 0.15
  },
  legendary: {
    tierMult: 2500,
    priceStep: 10000,  // ±1 金
    matMult: 4000,     // 宮廷珍材：40銀 / 80銀 / 1金20銀
    appraisalMult: 1.85,
    breakIndemnityRate: 0.15
  }
};

window.NIGHT_ECONOMY_SCALE = {
  // 依「將挑戰的下一夜」縮放事前備料、換貨與臨場耗品物價（單位：銅／基數）
  prepByNextNight: { 1: 4, 2: 16, 3: 250, 4: 2500, 5: 8000 },
  // 依「當前夜數」縮放夜間機緣現金收支（第 2 夜起觸發，單位：銅／基數）
  eventByNight: { 1: 1, 2: 8, 3: 120, 4: 1600, 5: 4000 }
};

window.WORKSHOP_CONFIG = {
  startingVault: 80,        // 80 銅起步
  copperPerSilver: 100,     // 1 銀 = 100 銅
  copperPerGold: 10000,     // 1 金 = 100 銀 = 10,000 銅
  maxEquippedSlots: 3,
  maxLanterns: 3,
  maxConsumables: 3,
  shopOfferCount: 3,
  shopRerollBaseCost: 3,
  storageKey: "frieren_richter_tri_v4"
};

window.PROB_CONFIG = {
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

window.COMBO_CONFIG = {
  // 隱性連鎖階梯（概念上為 Combo，介面上以「魔導成色昇華」倍率自然呈現）
  tiers: [
    { min: 4, label: "✦ 傳世奇蹟", multiplier: 2.2, haggleBoost: 15, critBoost: 20 },
    { min: 3, label: "✦ 逸品昇華", multiplier: 1.55, haggleBoost: 15, critBoost: 15 },
    { min: 2, label: "✦ 良作共鳴", multiplier: 1.2, haggleBoost: 10, critBoost: 10 },
    { min: 1, label: "", multiplier: 1.0, haggleBoost: 0, critBoost: 5 }
  ]
};

window.WEATHER_ANOMALIES = {
  calm: {
    id: "calm",
    icon: "🌧️",
    name: "平靜秋雨夜",
    particleMode: "rain",
    debuffShort: "無環境減益（暖身營業）",
    wonderName: null,
    prepName: null,
    prepCost: 0,
    counterEquip: null,
    prepChance: 0,
    equipChance: 0,
    bothChance: 0
  },
  thunderstorm: {
    id: "thunderstorm",
    icon: "⛈️",
    name: "奧伊薩斯特落雷暴風雨",
    particleMode: "storm",
    debuffShort: "未準備：30% 落雷反噬（穩定度 -1）、偏高價議價率 -15%",
    wonderName: "⚡ 引雷淬火",
    wonderShort: "逆轉奇觀（28%～50%）：天雷貫杖自動淬修 1 處、+20% 委託估值，並使下擊匠心靈光 +25%！",
    prepName: "屋頂避雷銅線",
    prepCost: 5,
    counterEquip: "grounding",
    counterEquipName: "導流接地銅板",
    debuffChance: 30,
    prepChance: 28,
    equipChance: 40,
    bothChance: 50,
    wonderBonusPct: 20,
    wonderCritChain: 25
  },
  blizzard: {
    id: "blizzard",
    icon: "❄️",
    name: "北境極寒白霧",
    particleMode: "snow",
    debuffShort: "未準備：45% 隨機多結 ❄️×2 霜蝕、🔧樹脂低溫硬化（耗材 +1 階）",
    wonderName: "🔥×❄️ 冰火淬晶",
    wonderShort: "逆轉奇觀（28%～50%）：貫穿雙霜、回復穩定度 +1、析出冰淬魔粉 +20% 估值並助燃下擊靈光！",
    prepName: "預燒矮人紅炭",
    prepCost: 4,
    counterEquip: "bellows",
    counterEquipName: "鍛爐快熱鼓風機",
    debuffChance: 45,
    prepChance: 28,
    equipChance: 40,
    bothChance: 50,
    wonderBonusPct: 20,
    wonderCritChain: 20
  },
  manafog: {
    id: "manafog",
    icon: "🔮",
    name: "協會洩漏魔霧",
    particleMode: "fog",
    debuffShort: "未準備：藍圖名稱被濃霧遮蔽（???）、隱藏古紋鑑定率降至 0%",
    wonderName: "🔭 破霧星紋",
    wonderShort: "逆轉奇觀（30%～55%）：折射霧中魔塵直顯霧光奇珍 +20% 估值，並使匠心靈光 +15%！",
    prepName: "澄明魔油燈",
    prepCost: 4,
    counterEquip: "monocle",
    counterEquipName: "精密鑑定單片鏡",
    debuffChance: 100,
    prepChance: 30,
    equipChance: 42,
    bothChance: 55,
    wonderBonusPct: 20,
    wonderCritChain: 15
  },
  taxrain: {
    id: "taxrain",
    icon: "☔",
    name: "陰鬱查稅雨夜",
    particleMode: "rain",
    debuffShort: "未準備：全體客人預算 -18%、偏高價議價成功率 -25%",
    wonderName: "🍵 雨夜沙龍",
    wonderShort: "逆轉奇觀（30%～52%）：熱茶留客反賺 +20% 茶席賞金，並使議價成交率 +15%！",
    prepName: "南境佛手柑茶葉",
    prepCost: 4,
    counterEquip: "tea",
    counterEquipName: "奧伊薩斯特紅茶壺",
    debuffChance: 100,
    prepChance: 30,
    equipChance: 42,
    bothChance: 52,
    wonderBonusPct: 20,
    wonderHaggleChain: 15
  }
};

window.STORY_TOOLS = [
  { id: "resin", icon: "🔧", name: "樹脂補土", sub: "表層裂痕", cost: 1 },
  { id: "brass", icon: "🔩", name: "黃銅箍", sub: "結構外框", cost: 2 },
  { id: "mana", icon: "✨", name: "穩壓微調", sub: "魔力迴路", cost: 3 }
];

window.SHOP_UPGRADES = [
  // ===== N ‧ ★ 街角常備（銅幣入門，3 件） =====
  {
    id: "wax_lamp",
    icon: "🕯️",
    art: "assets/eq_wax_lamp.jpg",
    rarity: "n",
    name: "蜂蠟暖燈座",
    cost: 70, // 70 銅
    desc: "每單首次失誤或反噬免扣穩定度 1 次；柔和燈光令客人預算 +6%！",
    artisanNote: "無須繁複配器，單獨點在案頭便足以照亮深夜工坊的每一道細縫。",
    shortLore: "「不刺眼也不晃影的蜂蠟桌燈，深夜趕工最踏實的伴。」",
    lore: "奧伊薩斯特市集隨處可見的舊黃銅蜂蠟燈座，換上厚實刻紋玻璃罩後光線溫潤穩定。哪怕深夜趕工一時分神手滑，也能及時看清裂口收住力道。"
  },
  {
    id: "oilstone",
    icon: "🪨",
    art: "assets/eq_oilstone.jpg",
    rarity: "n",
    name: "北境細磨油石",
    cost: 90, // 90 銅
    desc: "使用「🔧樹脂補土」或「🔩黃銅箍」修補時，匠心靈光機率 +12%！",
    artisanNote: "北街老工匠的古約講究「先磨後封」：先以這塊青頁油石修平接口，再覆上一層琥珀封釉漆壺。",
    shortLore: "「磨過無數銅環與木刺的北境青頁細油石。」",
    lore: "取自北境河床的細緻青灰油石，配一瓶淡琥珀色保養油。雖然沒有華麗魔導術式，但讓每道接口貼合到毫米不差的紮實手藝，往往就是喚出靈光的起點。"
  },
  {
    id: "brass_abacus",
    icon: "🧮",
    art: "assets/eq_brass_abacus.jpg",
    rarity: "n",
    name: "商會黃銅算盤",
    cost: 110, // 1 銀 10 銅
    desc: "每件完修品多收 +6% 精算尾款；裝備時打烊「🔍 換貨」費用減半！",
    artisanNote: "中央商會帳房的衡法行規，向來要算盤與批發黃銅與樹脂箱並置案頭方算成套。",
    shortLore: "「利希塔用來算清每一枚銅板工料帳的響亮算盤。」",
    lore: "中央商會帳房流出的胡桃木黃銅算盤，珠聲清脆。擺在櫃檯旁本身就是一種無聲宣示——在這間店裡，每一枚銅幣的耗損都會算進報價裡。"
  },
  // ===== R ‧ ★★ 精工（銀幣中堅，4 件） =====
  {
    id: "monocle",
    icon: "🔍",
    art: "assets/eq_monocle.jpg",
    rarity: "r",
    name: "精密鑑定單片鏡",
    cost: 200, // 2 銀
    desc: "標示最佳工具；「💎古紋升階（估價近 2 倍）」率 15%→40%！",
    artisanNote: "奧伊薩斯特靜脈式的正統起手：先以折射鏡見微，再於案頭墊一方導流接地銅板卸去餘壓。",
    shortLore: "「看穿髮絲般魔力裂紋的黃銅折射鏡。」",
    lore: "奧伊薩斯特北區光學工坊手工打磨的雙層魔晶鏡片，鏡框刻有微縮刻度。只要舉到夜燈前，連杖芯最隱蔽的魔力斷點與隱藏古紋都會無所遁形——是利希塔最信賴的看診起手式。"
  },
  {
    id: "wholesale",
    icon: "📦",
    art: "assets/eq_wholesale.jpg",
    rarity: "r",
    name: "批發黃銅與樹脂箱",
    cost: 250, // 2 銀 50 銅
    desc: "全修繕工具耗材降 1 階（樹脂免費，高階古物每單省下數金）。",
    artisanNote: "與商會黃銅算盤並陳便成商會衡法；若配鍛爐快熱鼓風機，則承襲北境矮人古爐一分不浪費的鍛法。",
    shortLore: "「精算每一枚銅板成本的商會直供料箱。」",
    lore: "與北境商隊簽約定期補貨的橡木備料箱，塞滿了琥珀樹膠、退火黃銅環與分裝魔粉。利希塔常說：『魔法使總想著宏偉術式，但能讓店活下來的永遠是批發單價。』"
  },
  {
    id: "earth_clamp",
    icon: "🗜️",
    art: "assets/eq_earth_clamp.jpg",
    rarity: "r",
    name: "土紋精密虎鉗",
    cost: 280, // 2 銀 80 銅
    desc: "明夜起魔力上限 +1 ◆；施展「🪨 操縱大地」同步使下擊靈光 +15%！",
    artisanNote: "若能同置一支白銀調頻音叉，便能將土系定型與純銀諧波合流，順地脈汲回過載逸散的魔壓。",
    shortLore: "「刻有土系定型紋的精鑄鐵鉗，如大地般咬牢杖身。」",
    lore: "利希塔親手以鍛鐵與土系魔紋改造的工作台虎鉗，能分擔大半魔力維持負荷，讓法師騰出更多魔力餘裕，在施展大地魔法時順勢催發精準的匠心一擊。"
  },
  {
    id: "amber_varnish",
    icon: "🍯",
    art: "assets/eq_amber_varnish.jpg",
    rarity: "r",
    name: "琥珀封釉漆壺",
    cost: 320, // 3 銀 20 銅
    desc: "瑕疵完修折價懲罰減半；零失誤完美修復再享 +10% 光澤溢價！",
    artisanNote: "封釉之前若以北境細磨油石先將木銅接口打磨服貼，成色便會隱隱浮現北街舊匠的溫潤寶光。",
    shortLore: "「薄刷一層便能讓舊杖泛起如新琥珀光的秘製封釉。」",
    lore: "以南境松脂與微光魔粉慢火熬製的琥珀封釉漆，既能巧妙撫平輕微修補痕跡減少客訴折價，也能為零失誤的傑作覆上一層令人愛不釋手的溫潤寶光。"
  },
  // ===== SR ‧ ★★★ 名匠（重銀進階，4 件） =====
  {
    id: "grounding",
    icon: "⚡",
    art: "assets/eq_grounding.jpg",
    rarity: "sr",
    name: "導流接地銅板",
    cost: 2000, // 20 銀
    desc: "每件物品穩定度 +1；每次穩壓後下一次修補免耗材。",
    artisanNote: "佐以精密鑑定單片鏡可施靜脈式；若與二級匠師銘文組同列案頭，每次穩壓皆可順勢落印煉韻。",
    shortLore: "「以土系脈紋將暴走魔力導入地底的鎮壓板。」",
    lore: "以厚實紅銅鍛打、親手蝕刻土魔法導流陣的專用工作墊板。面對交流會前夕隨時會爆裂的過載魔杖，能將狂躁餘壓溫順引入石磚地基，還能回收餘能省下一道昂貴耗材。"
  },
  {
    id: "tea",
    icon: "🍵",
    art: "assets/eq_tea.jpg",
    rarity: "sr",
    name: "奧伊薩斯特紅茶壺",
    cost: 2500, // 25 銀
    desc: "客人預算 +18%；偏高價議價成交率 +20%！",
    artisanNote: "盞茶留客，再佐以二級匠師銘文組的金墨落款，便是宮廷御用工坊最講究的待客儀制。",
    shortLore: "「寒雨夜裡一杯溫茶，總能軟化挑剔法師的錢袋。」",
    lore: "釉色沉穩的宮廷骨瓷茶壺與金邊茶杯，配以南境輸入的佛手柑乾葉。等件時端上一盞熱氣裊裊的紅茶，就連最吝嗇的學院派法師也會心甘情願多掏出幾枚沉甸甸的金幣。"
  },
  {
    id: "tuning_fork",
    icon: "🔔",
    art: "assets/eq_tuning_fork.jpg",
    rarity: "sr",
    name: "白銀調頻音叉",
    cost: 2800, // 28 銀
    desc: "自動看穿「🌀 秘傳共振」免反震；修復過載／共振點再 +12% 調頻費！",
    artisanNote: "單敲可聽辨共振頻點；若固定於土紋精密虎鉗之上，更可施展地脈聽頻術式回收逸散魔力。",
    shortLore: "「一敲便能聽出帝國多頻魔晶諧波斷點的純銀音叉。」",
    lore: "為應對帝國流入的新型共振魔晶而特製的純銀音叉。只要輕敲杖首聽取共鳴餘韻，便能立刻掌握危險頻率避開反震，還能向挑剔的協會法師多收一筆精密校頻費。"
  },
  {
    id: "bellows",
    icon: "🔥",
    art: "assets/eq_bellows.jpg",
    rarity: "sr",
    name: "鍛爐快熱鼓風機",
    cost: 3200, // 32 銀
    desc: "「❄️×2 雙層霜蝕」一擊貫穿！不再耗費雙倍高階耗材。",
    artisanNote: "北境矮人古爐向來講究熱風鼓爐與批發黃銅與樹脂箱並行，破霜省料且能回收餘銅廢料。",
    shortLore: "「熔解北境高原萬年魔霜的高壓熱風爐具。」",
    lore: "鑲有矮人式黃銅風閥與耐火紅晶的加壓鼓風機。一推風柄便能湧出穩定炙流，將北境暴雪結成的頑固雙層魔霜瞬間烘裂剝離，大幅縮短修繕工時與高階損耗。"
  },
  // ===== SSR ‧ ★★★★ 傳承（金幣頂級，1 件稀有傳承） =====
  {
    id: "engraver",
    icon: "✨",
    art: "assets/eq_engraver.jpg",
    rarity: "ssr",
    name: "二級匠師銘文組",
    cost: 45000, // 4 金 50 銀
    desc: "完美修復身價 +20%；「✨匠心靈光」機率 18%→45%！",
    artisanNote: "若與奧伊薩斯特紅茶壺同席則成宮廷待客儀制；若與導流接地銅板並行，則可施二級匠師秘印工序。",
    shortLore: "「唯獲魔法協會認可的二級匠師方能落款的金墨刻組。」",
    lore: "天鵝絨襯盒內整齊收著祕銀雕刀、星塵金墨與大陸魔法協會核發的蠟封印章。只要在零失誤的成品柄端落下一道微光銘印，身價與匠心靈光機率便會隨之暴漲，是名流與宮廷法師趨之若鶩的傳世憑證。"
  }
];

window.SYNERGY_COMBOS = [
  {
    id: "street_craft",
    name: "北街舊匠工約",
    requires: ["oilstone", "amber_varnish"],
    short: "先磨後封的舊城古法：🔧/🔩 完美修補各 +10% 手作工資，每單首處完美直推成色 +1 階！"
  },
  {
    id: "frugal_broker",
    name: "中央商會衡法",
    requires: ["brass_abacus", "wholesale"],
    short: "商會核料成套：每單完修額外 +12% 商會定價加給，且偏高價議價成交率 +15%！"
  },
  {
    id: "zero_loss",
    name: "奧伊薩斯特靜脈式",
    requires: ["monocle", "grounding"],
    short: "見微鎮脈古式：無視⚡過載，每完修 1 處穩度 +1、預算 +6%（上限 +18%）、靈光 +10%"
  },
  {
    id: "mass_profit",
    name: "矮人古爐鍛法",
    requires: ["wholesale", "bellows"],
    short: "北境厚爐備料術：全工具耗材歸零；修補❄️霜蝕或🔩銅箍點回收 +10% 估值餘料"
  },
  {
    id: "earth_resonance",
    name: "地脈聽頻術式",
    requires: ["earth_clamp", "tuning_fork"],
    short: "土脈諧波合流：每單首修⚡過載／🌀共振被動回魔 +1 ◆（超上限流失）；該類節點再 +15% 賞金"
  },
  {
    id: "royal_atelier",
    name: "宮廷待客儀制",
    requires: ["tea", "engraver"],
    short: "名門茶席落款禮制：全完美且客人滿意時，本單報價收益直接 ×1.30 倍！"
  },
  {
    id: "arcane_alchemy",
    name: "二級匠師秘印",
    requires: ["grounding", "engraver"],
    short: "接地精煉工序：每施展 1 次✨穩壓微調，結算額外獲得 +10% 估值的秘印加給"
  }
];

window.RICHTER_ACTIONS = [
  {
    id: "earth",
    icon: "🪨",
    name: "操縱大地",
    cost: 2,
    short: "穩度+1・鎮壓・+8%固型",
    desc: "施展「操縱大地的魔法」：回復穩定度並鎮壓反噬，反覆施展可鍛鍊升級至奧義。",
    tiers: [
      {
        level: 1,
        minUses: 0,
        title: "初階",
        short: "穩度+1・護1擊・+8%價",
        desc: "回復穩定度 +1、下 1 擊免疫過載／落雷／共振反噬，並以土系固型為成品附加 +8% 堅固溢價。"
      },
      {
        level: 2,
        minUses: 2,
        title: "精熟",
        short: "護2擊・成色+1・+14%價",
        desc: "【精熟】穩度 +1、下 2 擊免疫一切反噬、立刻推進本單成色共鳴 +1 階（直助逸品回流！），堅固溢價升至 +14%！"
      },
      {
        level: 3,
        minUses: 5,
        title: "奧義",
        short: "穩+2・全免・下擊100%靈光",
        desc: "【奧義 ‧ 大地重構】穩度 +2、本單全程免疫反噬、推進成色 +1 階、堅固溢價 +22%，且下 1 擊必觸「✨ 匠心靈光 100%」並貫穿雙霜！"
      }
    ]
  },
  {
    id: "gaze",
    icon: "👁️",
    name: "魔力凝視",
    cost: 2,
    short: "靈光+40%・破霧/析晶",
    desc: "二級魔法使的精密感知：大幅催發靈光與看穿隱脈，鍛鍊精熟後更能現場析出隱藏古紋！",
    tiers: [
      {
        level: 1,
        minUses: 0,
        title: "初階",
        short: "下擊靈光+40%・破霧/共振",
        desc: "下一擊「匠心靈光」機率臨時 +40%，撥開 1 處魔霧並看穿全場「🌀 秘傳共振」頻率。"
      },
      {
        level: 2,
        minUses: 2,
        title: "精熟",
        short: "下2擊+45%・25%現場升階",
        desc: "【精熟】後續 2 擊靈光 +45%、撥開全場魔霧與共振，且若本單未升階，立即以 25% 機率現場析出「💎 隱藏古紋升階」！"
      },
      {
        level: 3,
        minUses: 5,
        title: "奧義",
        short: "全程+50%・靈光+10%・45%升階",
        desc: "【奧義 ‧ 真視析脈】本單全程靈光 +50%（上限 95%）、每次靈光再 +10% 溢價、破全霧共振，並以 45% 現場析出古紋升階（已升階則成色 +1 階）！"
      }
    ]
  },
  {
    id: "bargain",
    icon: "💬",
    name: "務實周旋",
    cost: 1,
    short: "預算+10%・議價+22%",
    desc: "以奧伊薩斯特老匠師口吻主導報價（每單限 1 次），鍛鍊後更能全面拉高預算與保底成交！",
    tiers: [
      {
        level: 1,
        minUses: 0,
        title: "初階",
        short: "預算+10%・議價+22%・+15%",
        desc: "本單客人預算上限 +10%、偏高價成交率 +22%，高價談成額外多收 +15% 估值鑑定費。"
      },
      {
        level: 2,
        minUses: 2,
        title: "精熟",
        short: "預算+18%・議價+30%・雙加給",
        desc: "【精熟】客人預算 +18%、偏高價成交率 +30%，高價談成多收 +22% 估值費（即使安全平價成交亦多收 +10% 口碑費）！"
      },
      {
        level: 3,
        minUses: 5,
        title: "奧義",
        short: "預算+28%・+38%・談崩保底",
        desc: "【奧義 ‧ 商會定價術】預算 +28%、議價 +38%（上限 98%）、高價 +32%（平價 +15%）；若高價豪賭失手，當場退讓改以原建議價保底成交（絕不棄單）！"
      }
    ]
  }
];

window.RICHTER_ROUTINES = [
  {
    id: "coffee",
    icon: "☕",
    name: "深焙黑咖啡",
    short: "前2單靈光 +10%",
    desc: "明夜精神澄澈：前兩位委託的「匠心靈光」機率額外 +10%。"
  },
  {
    id: "meditate",
    icon: "🪨",
    name: "靜坐理魔",
    short: "明夜魔限 +1 ◆",
    desc: "睡前梳理土系魔力迴路：明夜魔力上限暫時 +1 ◆（滿魔開場），更從容地調度關鍵法術。"
  },
  {
    id: "ledger",
    icon: "📒",
    name: "盤點商會帳",
    short: "清倉7折・高價+8%",
    desc: "精算奧伊薩斯特行市：明夜高價成交多收 +8% 估值尾款，明晚打烊清倉升級為 7 折！"
  }
];

window.ERA_WAVES = {
  quiet: {
    id: "quiet",
    name: "平靜舊街夜",
    rumors: [
      "街角耳語：初秋的奧伊薩斯特一如往常，只有雨聲敲著石板路。"
    ],
    nightAtmosphere: "",
    noteId: null
  },
  mass_cut: {
    id: "mass_cut",
    name: "學院制式速修潮",
    rumors: [
      "街角耳語：「聽說對街『白塔工坊』引進了學院的制式速修陣，修一把尋常木杖只收半價，巷口已經排起長隊……」",
      "酒館風聲：「幾個從對街出來的年輕法師都在誇那裡便宜又快，只嫌成品少了點老師傅手作的靈氣……」",
      "利希塔的直覺：打烊收攤前，門外走過好幾位手裡提著白塔工坊紙袋的客人——明晚若只靠尋常手藝報價，恐怕不好賣。"
    ],
    nightAtmosphere:
      "對街「白塔工坊」的蒼白魔導燈火通明，路過櫥窗的法師們壓低聲音比較著修繕行價——尋常手藝似乎正被制式速修陣壓低身價。",
    noteId: "clamp_array"
  },
  resonance_tech: {
    id: "resonance_tech",
    name: "帝國多頻共振魔晶",
    rumors: [
      "商隊閒談：「最近從帝國流進城裡一批新型『多頻魔晶杖』，好幾位老師傅照舊法一敲，反把整條迴路全震裂了……」",
      "協會耳語：「克勞那間新店最近都在研析帝國傳來的共振晶核，據說看不懂頻率就盲目動錘會直接遭反噬……」",
      "利希塔的直覺：窗外經過的法師佩杖上，開始閃爍著一股陌生的紫青雙頻微光——明晚動手前，恐怕得先凝神看清紋路。"
    ],
    nightAtmosphere:
      "空氣裡浮著一絲陌生的高頻魔力嗡鳴——帝國流傳進城的新型共振魔晶，似乎已悄悄混進今晚的委託裡。",
    noteId: "resonance_damper"
  },
  exam_scrutiny: {
    id: "exam_scrutiny",
    name: "測驗季嚴苛品評風潮",
    rumors: [
      "巷口私語：「一級測驗將近，路過櫥窗的年輕法師拿著白塔工坊的亮面成品指指點點，這陣子怕是一點瑕疵都藏不住……」",
      "協會風聲：「城裡最近流傳著一份工坊品評榜，誰家修出瑕疵或談崩，名聲一夜之間就會傳遍整條街……」",
      "利希塔的直覺：今夜街頭來往的法師眼神格外挑剔，但若真能拿出一件壓過白塔的逸品，風向或許也會在一夜間逆轉。"
    ],
    nightAtmosphere:
      "測驗季前夕的奧伊薩斯特格外嚴苛，對街白塔的亮面展品拉高了所有客人的眼光——今晚不容許半點粗糙失手。",
    noteId: "mirror_polish"
  },
  relic_revival: {
    id: "relic_revival",
    name: "百年古遺物回流期",
    rumors: [
      "茶館傳聞：「聽說對街那位年輕店主這兩天連退了好幾件北境古杖，說是新式制式陣根本讀不懂百年前的魔力脈絡……」",
      "商會耳語：「不少帶著老祖宗遺物的法師在白塔吃了閉門羹，正沿著巷子打聽哪裡還有懂古法修繕的老匠師……」",
      "利希塔的直覺：看來再先進的標準化術式，遇上百年古物也得低頭——雖然老古董脆弱得要命，卻正是扳回一城的時機。"
    ],
    nightAtmosphere:
      "幾位在對街白塔吃了閉門羹的法師抱著泛舊古杖轉進了這條巷子——老古董雖格外脆弱，卻藏著新派術式讀不懂的深層脈絡。",
    noteId: "ancient_vein"
  }
};

window.DECODED_NOTES = [
  {
    id: "clamp_array",
    waveId: "mass_cut",
    icon: "📐",
    name: "解析・改裝速修夾具",
    short: "每夜前2修免費・完修+8%",
    desc: "逆向拆解白塔制式陣的夾持法：每夜前 2 次修繕耗材歸零，且完修成品額外增色 +8% 估值。"
  },
  {
    id: "resonance_damper",
    waveId: "resonance_tech",
    icon: "🌀",
    name: "解析・多頻共振阻尼",
    short: "免疫共振反噬・穩壓助靈光+10%",
    desc: "摸透帝國多頻魔晶的震盪頻率：永久免疫「🌀 秘傳共振」反噬，且施展「✨ 穩壓微調」使下擊靈光 +10%。"
  },
  {
    id: "mirror_polish",
    waveId: "exam_scrutiny",
    icon: "🪞",
    name: "解析・白塔鏡面鍍層",
    short: "完美修繕+15%・高價議價+10%",
    desc: "將新世代的鏡面魔鍍融入老派手工：零失誤完美修復額外 +15% 身價溢價，且偏高價成交率額外 +10%。"
  },
  {
    id: "ancient_vein",
    waveId: "relic_revival",
    icon: "📜",
    name: "解析・古紋脈絡拓印",
    short: "古紋鑑定+15%・首施大地減1魔",
    desc: "整合百年古杖與現代魔測刻度：「💎 隱藏古紋」鑑定率永久 +15%，且每夜首次施展「🪨 操縱大地」僅耗 1 格魔力。"
  }
];

window.WORKSHOP_CONSUMABLES = [
  {
    id: "pine_resin_pack",
    icon: "🌲",
    name: "北境松脂急救包",
    baseCost: 2,
    tag: "平價省材",
    short: "本單耗材全免・穩度+1",
    desc: "撕開平價備用松脂與銅絲組：本筆委託全程所有工具耗材歸零，並即時穩固杖身回復穩定度 +1！"
  },
  {
    id: "mint_snuff",
    icon: "🌿",
    name: "薄荷醒神鼻煙",
    baseCost: 2,
    tag: "平價提神",
    short: "回魔+1 ◆・下2擊靈光+18%",
    desc: "北境夜班匠師常備的清涼薄荷鼻煙：立即回復魔力 +1 ◆（超上限流失），並讓後續 2 次正確修補的「✨ 匠心靈光」機率 +18%！"
  },
  {
    id: "guild_seal_wax",
    icon: "🕯️",
    name: "協會檢定封蠟",
    baseCost: 3,
    tag: "抬價憑證",
    short: "預算+15%・議價+15%・+10%",
    desc: "替成品附上正式工坊檢定封蠟：本單客人預算 +15%、偏高價議價成交率 +15%，完修再多收 +10% 檢定證明費！"
  },
  {
    id: "stardust_powder",
    icon: "🧪",
    name: "星塵濃縮魔粉",
    baseCost: 5,
    tag: "孤注一擲",
    short: "本單靈光+35%・觸發再+12%",
    desc: "灑上高純度星塵魔粉：本筆委託後續所有正確修繕的「✨ 匠心靈光」機率臨時 +35%（上限 92%），每次觸發再額外 +12% 委託估值！"
  },
  {
    id: "earth_anchor",
    icon: "🪨",
    name: "矮人岩心定錨",
    baseCost: 4,
    tag: "臨場救火",
    short: "穩度+2・本單免疫一切反噬",
    desc: "以矮人岩晶強行鎖死杖身：立即回復穩定度 +2（救回瀕碎高價古物），且本單全程免疫過載順序、落雷靜電與共振反震！"
  },
  {
    id: "imperial_brandy",
    icon: "🥂",
    name: "帝國陳釀白蘭地",
    baseCost: 5,
    tag: "高價豪賭",
    short: "預算+25%・議價+25%・高價+20%",
    desc: "斟上一杯珍藏陳釀：本單客人預算上限臨時 +25%、偏高價成交率 +25%，若高價談成直接額外多收 +20% 估值賞金！"
  },
  {
    id: "mana_vial",
    icon: "🔮",
    name: "濃縮魔力晶瓶",
    baseCost: 4,
    tag: "魔力補給",
    short: "立刻回魔 +3 ◆（超上限流失）",
    desc: "一口飲盡液態魔晶：立即回復利希塔魔力 +3 ◆（超出上限部分直接流失），於危急關頭連發「操縱大地／魔力凝視／務實周旋」！"
  },
  {
    id: "bottled_lightning",
    icon: "⚡",
    name: "北境封雷瓶",
    baseCost: 6,
    tag: "破局王牌",
    short: "雷弧直修1處・成色+1・+18%",
    desc: "拔開鉛塞釋放受控天雷：立刻完美淬修 1 處尚未修復的損傷點（直破霜蝕與共振）、推進成色昇華 +1 階，並附贈 +18% 委託估值！"
  }
];

window.RANDOM_EVENTS = [
  {
    id: "dwarf_peddler",
    icon: "🧳",
    badge: "ALLEY ENCOUNTER // 夜間機緣",
    title: "避雨的矮人行腳商",
    story:
      "開店前夕，一名背著厚重紅銅貨箱的矮人行商躲進屋簷避雨。他急著趕在宵禁前出城，壓低聲音問你要不要半價收下箱底那件冷門工坊魔導具，或是幫他順手打磨銅扣換兩樣急用秘藥。",
    choices: [
      {
        id: "buy_half_equip",
        label: "💰 半價收購箱底魔導具（機緣撿漏）",
        hint: "若仍有未持有設備，僅以 5 折直接收下 1 件隨機工坊魔導具（含名匠 SR／傳承 SSR 暴賺機緣！）。",
        tag: "機緣裝備"
      },
      {
        id: "trade_consumables",
        label: "🔧 免費替他打磨銅扣換秘藥",
        hint: "不花一分金銀，直接獲得 2 件隨機「臨場消耗性道具」裝入腰帶！",
        tag: "白拿耗品"
      },
      {
        id: "ask_news",
        label: "☕ 泡杯熱茶閒聊北境行市",
        hint: "穩妥獲得一筆商隊茶資，並獲贈 1 份『🌿 薄荷醒神鼻煙』留待急用。",
        tag: "穩妥補給"
      }
    ]
  },
  {
    id: "association_notes",
    icon: "📜",
    badge: "ARCANE FRAGMENT // 協會殘頁",
    title: "廢棄術式草稿的微光",
    story:
      "路過的見習魔法使在協會後巷撿到一疊沾著雨水的實驗室淘汰稿，紙頁間仍殘留著高階穩壓陣的微弱魔力脈動。你正猶豫要不要花點心神把裡頭的訣竅硬拆出來。",
    choices: [
      {
        id: "study_gamble",
        label: "👁️ 強行解析殘頁（70% 大成 / 30% 反震）",
        hint: "70% 領悟「今夜全場匠心靈光 +15%」並獲贈『🧪 星塵濃縮魔粉』；30% 遭殘壓震傷令今夜魔力 -1 ◆（仍收一筆廢紙回收費）。",
        tag: "風險博弈"
      },
      {
        id: "pragmatic_sort",
        label: "📐 務實拆解實用的省料圖樣",
        hint: "零風險獲得今夜主角增益「全場修繕耗材降 1 階」，並獲贈『🔮 濃縮魔力晶瓶』×1。",
        tag: "穩健增益"
      }
    ]
  },
  {
    id: "nameless_chest",
    icon: "🏺",
    badge: "FORTUNE GAMBLE // 巷口奇匣",
    title: "無名古銅鎖匣",
    story:
      "商隊卸貨時留下一只無人認領的生鏽古銅小匣，貼耳能聽見裡頭珍貴器具的清脆魔鳴，但鎖芯纏著不穩定的防盜魔壓。要以土系魔力硬拆，還是只拆外殼賣銅？",
    choices: [
      {
        id: "force_open",
        label: "🪨 以土魔法強拆古鎖（65% 免費裝備 / 35% 震損）",
        hint: "65% 直接免費開出 1 件未持有工坊設備（全滿則開出巨額金銀＋⚡封雷瓶）；35% 耗損工具賠付修繕費，但仍撿出『🪨 矮人岩心定錨』。",
        tag: "孤注一擲"
      },
      {
        id: "salvage_safe",
        label: "🔩 務實拆下外殼黃銅零件",
        hint: "安全穩妥回收一筆黃銅零件金銀，並順手裝入 1 件隨機臨場消耗品。",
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
        hint: "今夜魔力上限暫時 +1 ◆（滿魔開場），並獲贈『🔮 濃縮魔力晶瓶』×1 留待關鍵時刻回魔。",
        tag: "魔限＋回魔瓶"
      },
      {
        id: "display_window",
        label: "🏮 擺上櫥窗與門前夜燈招客",
        hint: "若門前夜燈曾熄滅則立刻重燃 1 盞！滿燈時直接獲贈宮廷茶資且今夜全體客人預算 +12%。",
        tag: "招牌／預算"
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
        hint: "直接煉出『⚡ 北境封雷瓶』＋『🔮 濃縮魔力晶瓶』，且今夜全場隱藏古紋鑑定率 +20%！",
        tag: "雙王牌耗品"
      },
      {
        id: "send_critique",
        label: "💬 附上一紙二級匠師改良批註回敬",
        hint: "贏得街頭敬意：直接賺取高額顧問費，且今夜所有偏高價議價成交率額外 +15%！",
        tag: "議價增益"
      }
    ]
  },
  {
    id: "blackmarket_collector",
    icon: "🌙",
    badge: "NIGHT BROKER // 夜巷收購客",
    title: "披著灰斗篷的魔導收集家",
    story:
      "雨幕裡一位北境收集家輕敲後門，眼神銳利地打量著你架上的藥粉與工具。他願以極便宜的價格讓出兩件稀罕保命耗品，或者重金預訂你今晚每一件成品的餘料。",
    choices: [
      {
        id: "buy_bundle",
        label: "🧪 低價收下兩件高階秘藥",
        hint: "以優惠價（不足則免費賒帳 1 件）立刻入手『⚡ 北境封雷瓶』與『🧪 星塵濃縮魔粉』！",
        tag: "戰力補給"
      },
      {
        id: "sell_reputation",
        label: "💰 簽下今夜魔粉餘料收購約",
        hint: "零花費獲得今夜主角增益「每完修 1 件委託額外 +15% 餘料賞金」！",
        tag: "今夜增收"
      }
    ]
  }
];

window.WORKSHOP_RANKS = [
  {
    level: 1,
    minRepaired: 0,
    label: "Lv.1 街角店主",
    maxMana: 3,
    perkShort: "魔力上限 3 格",
    perkDesc: "基礎魔力上限 3 格；整夜 3 單共用、不會自動回復，需精算分配或以道具回魔。"
  },
  {
    level: 2,
    minRepaired: 3,
    label: "Lv.2 熟手修補匠",
    maxMana: 3,
    perkShort: "魔限 3・大地省材",
    perkDesc: "魔力上限 3 格；施展「🪨 操縱大地」後，下一次修補工具耗材降 1 階。"
  },
  {
    level: 3,
    minRepaired: 6,
    label: "Lv.3 二級工坊主",
    maxMana: 4,
    perkShort: "魔限 4・逸品回流+2 ◆",
    perkDesc: "魔力上限升至 4 格；每單首次達成「✦ 逸品昇華」或「✦ 傳世奇蹟」時，魔力共鳴被動回流 +2 ◆（超上限流失）！"
  },
  {
    level: 4,
    minRepaired: 9,
    label: "Lv.4 奧伊薩斯特名匠",
    maxMana: 4,
    perkShort: "魔限 4・首夜減耗",
    perkDesc: "魔力上限 4 格；每夜首次施展「👁️ 魔力凝視」或「💬 務實周旋」魔力消耗 -1 ◆！"
  },
  {
    level: 5,
    minRepaired: 12,
    label: "Lv.5 大陸傳說匠師",
    maxMana: 5,
    perkShort: "魔限 5・靈光+6%",
    perkDesc: "魔力上限升至 5 格；全場匠心靈光基礎機率 +6%，且施展「🪨 操縱大地」同步為物品增色 +10% 估值！"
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

// 遞進式 4 大關卡設定（1 金 = 100 銀 = 10,000 銅；低階豐富、高階稀有，每夜由各階池隨機抽 3 位不同熟客！）
window.NIGHT_CONFIGS = {
  1: {
    title: "第 1 夜｜秋雨暖身",
    subtitle: "★ 一般委託（8 種街角銅幣小件隨機上門：50 銅～1 銀 20 銅）",
    quota: 200, // 2 銀
    openingLine: "秋雨初落，奧伊薩斯特街角的小店點起夜燈。今晚先從尋常懷錶、胸針、羅盤與練習木杖起步，精算每一枚銅板，賺進至少 2 銀當作添購器具的本錢吧。",
    orderPool: ["lukas_pocket", "lukas_1", "clara_brooch", "marcus_compass", "marcus_1", "laufen_cloakpin", "albrecht_inkpen", "clara_1"]
  },
  2: {
    title: "第 2 夜｜協會交流會前夕",
    subtitle: "★★ 協會急件（6 種銀幣過載件隨機上門：8 銀 50 銅～13 銀！新增 ⚡ 優先過載與損毀賠償）",
    quota: 3600, // 36 銀
    openingLine: "明早大陸魔法協會舉辦交流會，大批帶著鍍金杖、疾風手環與星象懷錶的法師湧上門——身價已從銅板躍升至成把「銀幣」，今晚必須穩住 36 銀幣業績才能守住招牌！",
    orderPool: ["albrecht_1", "marcus_2", "clara_2", "laufen_bangle", "lukas_compass2", "denken_watch"]
  },
  3: {
    title: "第 3 夜｜北境寒流暴雪",
    subtitle: "★★★ 北境高危（5 種金幣霜蝕重件：1 金 40 銀～1 金 90 銀！❄️×2 雙霜＋新型共振）",
    quota: 60000, // 6 金
    openingLine: "北境高原突襲大雪，連夜趕回城裡的護衛與法師帶回了動輒論「金幣」計價的重型魔導具與法書匣。這等身價失手一次便痛徹心扉，必須善用案頭器具與古法手藝突破 6 金幣門檻！",
    orderPool: ["lukas_3", "marcus_3", "laufen_2", "albrecht_3", "clara_3"]
  },
  4: {
    title: "第 4 夜｜協會特級評鑑夜（BOSS）",
    subtitle: "★★★★ 傳說特級（單件 22～30 金幣！雙重過載＋雙霜＋極脆古物，目標 110 金幣）",
    quota: 1100000, // 110 金
    openingLine: "奧伊薩斯特一級魔法使與宮廷法師們聽聞了這間夜燈工坊的名聲——今晚三件皆是動輒二、三十金幣的宮廷與協會特級古物，修成一單抵新手半年營收，修壞卻將慘賠招牌！衝破 110 金幣大關吧！",
    orderPool: ["albrecht_boss", "clara_boss", "laufen_boss"],
    finaleOrder: "denken_boss"
  }
};

window.ENDLESS_HIGH_POOL = [
  "lukas_3",
  "marcus_3",
  "laufen_2",
  "albrecht_3",
  "clara_3",
  "albrecht_boss",
  "clara_boss",
  "laufen_boss",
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
    introLine: "「利希塔先生！北邊暴雪把我的戰杖凍出兩層厚重霜蝕，魔力也堵住了——這次北境商隊撥了整枚金幣以上的補貼！」",
    suggestPrice: 14000,
    maxBudget: 17000,
    minPrice: 6000,
    maxPrice: 34000,
    faults: [
      { x: 28, y: 66, label: "深層霜裂", needTool: "resin", frost: true },
      { x: 53, y: 47, label: "凍僵銅箍", needTool: "brass", frost: true },
      { x: 77, y: 28, label: "阻塞迴路", needTool: "mana", overload: true }
    ],
    reactHappy: "「寒氣全清乾淨了！這手藝簡直神乎其技，商隊的金幣補貼全給您！」",
    reactTense: "「有點超出補貼……不過還是謝謝您保住這把杖！」",
    reactAngry: "「商隊給的金幣補貼真的沒那麼高啦……」",
    reactBroken: "「在寒氣裡直接脆裂了嗎……商隊會照約扣損毀賠償的……」"
  },
  marcus_3: {
    guestKey: "marcus",
    guestName: "北境領隊・馬庫斯",
    itemName: "結霜重型商隊暖爐燈",
    rarity: "epic",
    itemArt: "assets/item_brass_lantern.jpg",
    itemLore: "「維繫整支北境商隊體溫的重型魔導暖燈，裡熱外凍處於破裂邊緣。」",
    itemCodexLore: "內置加熱陣式的特大型黃銅爐燈。外框被高原凍雨封成厚冰，內部熱晶卻因排熱受阻而激烈過載，是考驗工坊裝備共鳴的典型高危委託。",
    blueprint: "brass_lantern",
    stability: 2,
    introLine: "「暴風雪把整台暖爐燈凍成冰塊，魔晶還在亂閃過載！老闆，全隊今晚取暖就靠它了，金幣好談！」",
    suggestPrice: 18000,
    maxBudget: 21000,
    minPrice: 8000,
    maxPrice: 42000,
    faults: [
      { x: 39, y: 24, label: "凍裂爐框", needTool: "brass", frost: true },
      { x: 51, y: 52, label: "過載熱晶", needTool: "mana", overload: true },
      { x: 55, y: 78, label: "冰封底閥", needTool: "resin", frost: true }
    ],
    reactHappy: "「暖烘烘的！老闆你救了整支商隊一命，這袋金幣拿好！」",
    reactTense: "「嘶……夠狠的金幣價碼，但這場暴雪沒它可不行。」",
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
    itemCodexLore: "鄧肯為拉歐芬特別訂製的防風夜巡提燈。由於使用「高速移動」時迎面撞上極寒雪流，外環瞬間冰結而燈核劇烈震盪，卻也帶來宮廷等級的豐厚金幣酬金。",
    blueprint: "brass_lantern",
    stability: 2,
    introLine: "「呼好冷！我在雪夜屋頂高速移動時提燈結了厚冰還過載了，老爺爺給了我幾枚沉甸甸的金幣叫我拿來給你修！」",
    suggestPrice: 16000,
    maxBudget: 19000,
    minPrice: 7000,
    maxPrice: 38000,
    faults: [
      { x: 39, y: 24, label: "冰結銅環", needTool: "brass", frost: true },
      { x: 51, y: 52, label: "暴走燈核", needTool: "mana", overload: true },
      { x: 55, y: 78, label: "龜裂油槽", needTool: "resin" }
    ],
    reactHappy: "「亮晶晶又超保暖！老爺爺果然沒推薦錯人！」",
    reactTense: "「唔、老爺爺給的金幣零用錢都花光啦，不過修得真好！」",
    reactAngry: "「咦——連老爺爺的金幣袋都不夠付嗎！？那我先拿回去了！」",
    reactBroken: "「嗚哇——宮廷訂製燈核裂開了……得付一筆料錢賠給工坊了啦！」"
  },
  albrecht_3: {
    guestKey: "albrecht",
    guestName: "學院派・艾伯特",
    itemName: "寒霜侵蝕的秘銀法書匣",
    rarity: "epic",
    itemArt: "assets/item_grimoire_case.jpg",
    itemLore: "「封存家族古代術式抄本的秘銀護匣，四角凝結厚霜且防盜鎖正狂暴過載。」",
    itemCodexLore: "以秘銀鑲邊與耐魔黑革製成的貴重古書護匣，曾隨艾伯特前往北境收集文獻。歸途中遭遇極寒暴雪，導致雙處銀角結出深層魔霜，中樞防盜魔鎖亦因熱脹冷縮陷入過載。",
    blueprint: "grimoire_case",
    stability: 2,
    introLine: "「利希塔！這只裝著古抄本的秘銀法書匣在北境凍出雙層魔霜，防盜鎖還過載了——修好我以金幣重謝，千萬別碰壞裡頭的書！」",
    suggestPrice: 19000,
    maxBudget: 22500,
    minPrice: 8000,
    maxPrice: 44000,
    faults: [
      { x: 32, y: 34, label: "秘銀霜角", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "過載防盜鎖", needTool: "mana", overload: true },
      { x: 68, y: 70, label: "凍裂革縫", needTool: "resin", frost: true }
    ],
    reactHappy: "「魔鎖解得絲毫不差、古抄本完好無損！這兩枚金幣你當之無愧！」",
    reactTense: "「嘖，趁火打劫的本事倒是一流……但看在救回古書的份上！」",
    reactAngry: "「就算論金幣算帳也不能這樣漫天要價！我找協會首席去！」",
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
    introLine: "「利希塔先生！我剛從北境雪原測繪回來，協會配發的星紋羽筆組被魔霜凍死、墨囊還過載了——這次協會撥了整筆金幣預算！」",
    suggestPrice: 15000,
    maxBudget: 18000,
    minPrice: 6000,
    maxPrice: 36000,
    faults: [
      { x: 22, y: 74, label: "霜結金尖", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "凍裂羽管", needTool: "resin", frost: true },
      { x: 76, y: 68, label: "過載星墨囊", needTool: "mana", overload: true }
    ],
    reactHappy: "「星紋魔墨又重新發光了！協會核撥的金幣全額交給您！」",
    reactTense: "「預算幾乎壓線用光了……但比繳不出測繪報告好太多了！」",
    reactAngry: "「這、這超出協會金幣核銷額度太多，我真的簽不下去啦！」",
    reactBroken: "「星墨囊炸開染毀整組筆匣了……協會會照價扣損毀賠償的……」"
  },

  // ===== Night 4 (BOSS NIGHT: Association Master Audit — ★★★★ Legendary: 22 金 ～ 30 金！) =====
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
    introLine: "「大陸魔法協會點名評鑑你的工坊！這把雙晶試作杖造價數十金幣，同時有雙重過載與霜蝕結晶，修得好重金隨你開！」",
    suggestPrice: 240000,
    maxBudget: 280000,
    minPrice: 100000,
    maxPrice: 560000,
    faults: [
      { x: 28, y: 67, label: "霜蝕金紋", needTool: "brass", frost: true },
      { x: 52, y: 48, label: "副晶過載", needTool: "mana", overload: true },
      { x: 74, y: 24, label: "主晶過載", needTool: "mana", overload: true }
    ],
    reactHappy: "「不可思議……連協會首席工匠都束手無策的雙晶迴路居然被你穩住了！數十金幣全額奉上！」",
    reactTense: "「哼，果然趁機獅子大開口……但這份工藝值這箱金幣。」",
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
    itemCodexLore: "一級魔法使測驗考官私藏的古陣解析魔杖，曾用於解析北境迷宮的古代結界。杖體被雙處古老寒霜深封，高壓古晶隨時可能反噬，唯有相契的工坊器具與熟練土法並行方能化險為夷。",
    blueprint: "reading_wand",
    stability: 2,
    introLine: "「利希塔先生！考官大人特別撥出幾十枚金幣的預算，託我把這把被北境古霜封住、又嚴重過載的解析杖拿來請您出手！」",
    suggestPrice: 220000,
    maxBudget: 260000,
    minPrice: 100000,
    maxPrice: 520000,
    faults: [
      { x: 29, y: 65, label: "古霜硬殼", needTool: "resin", frost: true },
      { x: 53, y: 47, label: "凍裂接環", needTool: "brass", frost: true },
      { x: 78, y: 26, label: "高壓古晶", needTool: "mana", overload: true }
    ],
    reactHappy: "「考官大人看到這個穩壓精度一定會嚇一跳的！這是協會核撥的整箱金幣酬金！」",
    reactTense: "「特級經費剛好見底了……但修得太完美了，謝謝您！」",
    reactAngry: "「這、這超出協會金幣核銷上限太多了，我沒辦法簽單啦！」",
    reactBroken: "「神話古晶碎掉了……協會的損毀賠償條款該怎麼辦啊……」"
  },
  laufen_boss: {
    guestKey: "laufen",
    guestName: "高速魔法使・拉歐芬",
    itemName: "【特級】帝國秘傳疾風秘匣",
    rarity: "legendary",
    itemArt: "assets/item_grimoire_case.jpg",
    itemLore: "「封存帝國失傳高速移動古卷的秘銀重匣，同時激盪雙重風壓過載與百年寒霜。」",
    itemCodexLore: "鄧肯輾轉自帝國舊都收藏而來的頂級秘銀法匣，據傳封印著先代大法師對高速移動術式的原始註解。匣身受雙重風壓過載與寒霜交纏，開箱修繕風險極高，酬金亦達數十金幣。",
    blueprint: "grimoire_case",
    stability: 2,
    introLine: "「利希塔大叔！老爺爺說今晚是特級評鑑夜，讓我把這只沉甸甸的帝國疾風秘匣也抱來給你大顯身手——預算有足足幾十枚金幣喔！」",
    suggestPrice: 260000,
    maxBudget: 300000,
    minPrice: 120000,
    maxPrice: 600000,
    faults: [
      { x: 32, y: 34, label: "百年霜角", needTool: "brass", frost: true },
      { x: 50, y: 52, label: "主風鎖過載", needTool: "mana", overload: true },
      { x: 68, y: 70, label: "副迴路過載", needTool: "mana", overload: true }
    ],
    reactHappy: "「哇啊——秘匣打開的時候居然吹出一陣溫暖的清風！這箱金幣老爺爺說全賞給你！」",
    reactTense: "「哇，大叔開價真的好狠喔……不過修得無可挑剔，老爺爺不會介意的！」",
    reactAngry: "「咦——這比老爺爺準備的整箱金幣還誇張啦，我先抱回去問問他！」",
    reactBroken: "「嗚哇——帝國秘匣的魔鎖爆開了……這筆宮廷級損耗賠償超痛的啦！」"
  },
  denken_boss: {
    guestKey: "denken",
    guestName: "宮廷魔法使・鄧肯",
    itemName: "【傳說】宮廷古遺物魔杖",
    rarity: "legendary",
    itemArt: "assets/item_ancient_relic.jpg",
    itemLore: "「帝國宮廷歷代大法師傳承的新月紫晶古杖，沉睡著百年魔壓與霜痕。」",
    itemCodexLore: "帝國宮廷秘藏數十年的傳說級古遺物魔杖，以深緋黑木為脊、純金雕琢新月冠座，中央懸浮一枚會自主呼吸的星紫魔晶。單此一杖的修繕金幣便足抵尋常街角小店半年營業額。",
    blueprint: "ancient_relic_staff",
    stability: 2,
    introLine: "「壓軸就交給老夫吧，利希塔。這把宮廷傳承古杖積了數十年的過載與寒霜——修得好便是一筆抵半年營收的宮廷重金，讓我見識一下你這間工坊真正的底氣！」",
    suggestPrice: 300000,
    maxBudget: 350000,
    minPrice: 140000,
    maxPrice: 700000,
    faults: [
      { x: 26, y: 68, label: "百年霜蝕", needTool: "brass", frost: true },
      { x: 48, y: 50, label: "中樞過載", needTool: "mana", overload: true },
      { x: 76, y: 27, label: "古核暴走", needTool: "mana", overload: true }
    ],
    reactHappy: "「哈哈哈！精彩絕倫！這把百年古杖從未像今晚這樣順手——這箱宮廷金幣重賞你當之無愧！」",
    reactTense: "「呵呵，連老朋友都毫不手軟地開天價啊。但這手藝確實值這箱金幣。」",
    reactAngry: "「喂喂，就算老夫宮廷家底厚實，這金幣數目也太離譜啦。」",
    reactBroken: "「可惜了……百年古杖的魔力負荷果然非同小可，宮廷損耗費得先扣下了。重整配置改日再試吧。」"
  }
};

window.MILESTONE_VIGNETTES = {
  night1Clear: [
    {
      left: "richter_dim",
      right: "laufen",
      speaker: "拉歐芬",
      sfx: "bell",
      text: "「恭喜第一晚達標～！老爺爺說接下來協會交流會前夕會有一堆『過載魔杖』上門，每一單都開始論『銀幣』甚至『金幣』算價了，記得趁打烊挑幾件趁手的好器具、把老工坊的格局撐起來喔！」"
    },
    {
      left: "richter_dim",
      right: "denken",
      speaker: "鄧肯",
      text: "「這八十枚銅幣算老夫投資你的起步茶資。不過利希塔，對街剛開了一間白塔新工坊，城裡的風向可要開始變了。」",
      bonusCash: 80
    },
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      sfx: "bell",
      text: "「打擾了，利希塔前輩。我是剛在對街掛牌的克勞——前輩的老派手感令人敬佩，只是如今奧伊薩斯特流行的是協會制式速修陣與帝國新術式。時代走得很快，還請多多指教了。」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「……門前的三盞夜燈我點了這麼多年，還輪不到新招牌來替我熄燈。走著瞧吧。」"
    }
  ],
  night2Clear: [
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      sfx: "bell",
      text: "「沒想到在制式低價潮下，前輩這間小店竟然還能憑著老手藝守住客源……看來我有些小覷舊時代的底蘊了。」"
    },
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      text: "「不過，從帝國送來的『新型多頻共振魔晶』明天起就會全面流入北境商隊。照老辦法硬敲的話，可是連熟手都會被迴路震碎的——前輩，準備好迎接下一個世代了嗎？」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「……人類的魔法本來就是拿來解析與改寫的。不管是什麼新玩意，拆開來看看就知道了。」"
    }
  ],
  bossClear: [
    {
      left: "richter_dim",
      right: "denken",
      speaker: "鄧肯",
      sfx: "rune",
      text: "「110 金幣的特級評鑑目標一次達成……利希塔，你不只守住了老招牌，還把新時代的術式拆解成了自己的手藝。」"
    },
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      text: "「……是我看淺了。您沒有抗拒時代，而是把我們引以為傲的新技術全解析進了那雙土魔法的手裡。只要這盞夜燈還亮著，奧伊薩斯特就永遠有您的一席之地。」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「別說得那麼誇張。只要明天還有客人推門進來，我就得繼續盯緊街頭風聲、把每把杖穩穩修好而已。」"
    }
  ],
  shopClosed: [
    {
      left: "richter_dim",
      right: "klug",
      speaker: "白塔新銳匠師・克勞",
      sfx: "bell",
      text: "「……門前最後一盞夜燈也熄了嗎。利希塔前輩，這不是手藝高低的問題，只是奧伊薩斯特的時代巨輪，不會等任何一間舊工坊停下來喘口氣。」"
    },
    {
      left: "richter",
      right: "klug_dim",
      speaker: "利希塔",
      text: "「……少說教了，小鬼。店面關了能換條街再開，但這幾晚跟你們新術式交手拆出來的心得，我可是全都記在腦子裡了。下次掛燈的時候，可沒這麼便宜你。」"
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
  }
};
