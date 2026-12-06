/**
 * ============================================================================
 * "Äußerst Night-Lantern Workshop" — Lightweight Bilingual i18n Engine (i18n.js)
 * ----------------------------------------------------------------------------
 * Supports live switching between Traditional Chinese ("zh") and English ("en"),
 * persisted in localStorage ("richter_workshop_lang") and selectable via ?lang=en.
 * Mutates window.* story objects in-place from pristine snapshots so app.js
 * references stay valid and asset paths / numeric balance never diverge.
 * ============================================================================
 */
(function initI18n() {
  const LANG_STORAGE_KEY = "richter_workshop_lang";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "en" || q === "en-us") {
        try { window.localStorage.setItem(LANG_STORAGE_KEY, "en"); } catch (_) {}
        return "en";
      }
      if (q === "zh" || q === "zh-hant" || q === "zh-tw") {
        try { window.localStorage.setItem(LANG_STORAGE_KEY, "zh"); } catch (_) {}
        return "zh";
      }
      if (window.__FORCE_LANG === "en" || window.__FORCE_LANG === "zh") {
        return window.__FORCE_LANG;
      }
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {}
    return "zh";
  }

  // Snapshot pristine Chinese story tables before any overlay happens
  const STORY_KEYS = [
    "RARITY_META",
    "OPENING_POLICIES",
    "COMMISSION_MODS",
    "WORKSHOP_ENDINGS",
    "CLOSURE_ENDINGS",
    "RICHTER_FAIL_LINES",
    "QUALITY_TIERS",
    "ASSOCIATION_RANKS",
    "CARD_TYPE_META",
    "NIGHT_AMBIANCES",
    "ITEM_INTENTS",
    "CRAFT_CARDS",
    "SHOP_UPGRADES",
    "WORKSHOP_INVESTMENTS",
    "RICHTER_ACTIONS",
    "WORKSHOP_CONSUMABLES",
    "RANDOM_EVENTS",
    "NIGHT_CONFIGS",
    "CUSTOMERS_DB",
    "ORDER_LINKS",
    "MILESTONE_VIGNETTES",
    "GUEST_CHRONICLES"
  ];

  const ZH_SNAPSHOT = {};
  STORY_KEYS.forEach((k) => {
    if (window[k] !== undefined) {
      ZH_SNAPSHOT[k] = deepClone(window[k]);
    }
  });

  function restoreInPlace(target, source) {
    if (!target || !source || typeof source !== "object") return;
    if (Array.isArray(target) && Array.isArray(source)) {
      for (let i = 0; i < source.length; i++) {
        if (source[i] && typeof source[i] === "object" && target[i] && typeof target[i] === "object") {
          restoreInPlace(target[i], source[i]);
        } else {
          target[i] = deepClone(source[i]);
        }
      }
      return;
    }
    Object.keys(source).forEach((k) => {
      const sv = source[k];
      if (sv && typeof sv === "object" && target[k] && typeof target[k] === "object") {
        restoreInPlace(target[k], sv);
      } else {
        target[k] = sv && typeof sv === "object" ? deepClone(sv) : sv;
      }
    });
  }

  function applyEnPatchInPlace() {
    const P = window.STORY_EN_PATCH;
    if (!P) return;

    // 1. Simple keyed maps
    ["RARITY_META", "CARD_TYPE_META", "NIGHT_AMBIANCES", "ITEM_INTENTS", "CRAFT_CARDS", "NIGHT_CONFIGS", "RICHTER_FAIL_LINES"].forEach((key) => {
      if (!P[key] || !window[key]) return;
      Object.entries(P[key]).forEach(([id, fields]) => {
        if (window[key][id]) Object.assign(window[key][id], deepClone(fields));
      });
    });

    // 2. Arrays of objects matched by .id
    [
      "OPENING_POLICIES",
      "COMMISSION_MODS",
      "WORKSHOP_ENDINGS",
      "CLOSURE_ENDINGS",
      "QUALITY_TIERS",
      "ASSOCIATION_RANKS",
      "SHOP_UPGRADES",
      "WORKSHOP_INVESTMENTS",
      "RICHTER_ACTIONS",
      "WORKSHOP_CONSUMABLES"
    ].forEach((key) => {
      if (!P[key] || !Array.isArray(window[key])) return;
      window[key].forEach((item) => {
        const patch = P[key][item.id];
        if (patch) Object.assign(item, deepClone(patch));
      });
    });

    // 3. RANDOM_EVENTS (nested choices matched by .id)
    if (P.RANDOM_EVENTS && Array.isArray(window.RANDOM_EVENTS)) {
      window.RANDOM_EVENTS.forEach((ev) => {
        const ep = P.RANDOM_EVENTS[ev.id];
        if (!ep) return;
        if (ep.badge) ev.badge = ep.badge;
        if (ep.title) ev.title = ep.title;
        if (ep.story) ev.story = ep.story;
        if (ep.choices && Array.isArray(ev.choices)) {
          ev.choices.forEach((ch) => {
            const cp = ep.choices[ch.id];
            if (cp) Object.assign(ch, deepClone(cp));
          });
        }
      });
    }

    // 4. CUSTOMERS_DB + shared reactions by guestKey
    if (P.CUSTOMERS_DB && window.CUSTOMERS_DB) {
      const reactByGuest = P.CUSTOMER_REACTIONS_BY_GUEST || {};
      Object.entries(window.CUSTOMERS_DB).forEach(([id, c]) => {
        const cp = P.CUSTOMERS_DB[id];
        if (cp) Object.assign(c, deepClone(cp));
        const gk = c.guestKey || "marcus";
        if (reactByGuest.rough && reactByGuest.rough[gk]) c.reactRough = reactByGuest.rough[gk];
        if (reactByGuest.masterwork && reactByGuest.masterwork[gk]) c.reactMasterwork = reactByGuest.masterwork[gk];
        if (reactByGuest.legend && reactByGuest.legend[gk]) c.reactLegend = reactByGuest.legend[gk];
      });
    }

    // 5. MILESTONE_VIGNETTES (arrays of dialogue lines)
    if (P.MILESTONE_VIGNETTES && window.MILESTONE_VIGNETTES) {
      Object.entries(P.MILESTONE_VIGNETTES).forEach(([vk, linesPatch]) => {
        const arr = window.MILESTONE_VIGNETTES[vk];
        if (!Array.isArray(arr) || !Array.isArray(linesPatch)) return;
        linesPatch.forEach((lp, idx) => {
          if (arr[idx]) Object.assign(arr[idx], deepClone(lp));
        });
      });
    }

    // 6. GUEST_CHRONICLES (guests -> acts -> lines)
    if (P.GUEST_CHRONICLES && window.GUEST_CHRONICLES) {
      Object.entries(P.GUEST_CHRONICLES).forEach(([gk, gp]) => {
        const g = window.GUEST_CHRONICLES[gk];
        if (!g || !gp) return;
        ["name", "role", "epicTitle", "bondNote", "epilogue"].forEach((f) => {
          if (gp[f] !== undefined) g[f] = gp[f];
        });
        if (Array.isArray(gp.acts) && Array.isArray(g.acts)) {
          gp.acts.forEach((ap, ai) => {
            const act = g.acts[ai];
            if (!act || !ap) return;
            if (ap.title !== undefined) act.title = ap.title;
            if (ap.note !== undefined) act.note = ap.note;
            if (Array.isArray(ap.lines) && Array.isArray(act.lines)) {
              ap.lines.forEach((lp, li) => {
                if (act.lines[li] && lp) Object.assign(act.lines[li], deepClone(lp));
              });
            }
          });
        }
      });
    }

    // 7. ORDER_LINKS (targetCustomerId -> array of rules matched by rule.id)
    if (P.ORDER_LINKS && window.ORDER_LINKS) {
      Object.entries(P.ORDER_LINKS).forEach(([targetId, rulePatchMap]) => {
        const rules = window.ORDER_LINKS[targetId];
        if (!Array.isArray(rules) || !rulePatchMap) return;
        rules.forEach((rule) => {
          const rp = rulePatchMap[rule.id];
          if (rp) Object.assign(rule, deepClone(rp));
        });
      });
    }
  }

  function applyStoryLocale(lang) {
    STORY_KEYS.forEach((k) => {
      if (ZH_SNAPSHOT[k] && window[k]) {
        restoreInPlace(window[k], ZH_SNAPSHOT[k]);
      }
    });
    if (lang === "en") {
      applyEnPatchInPlace();
    }
  }

  // Static DOM translation dictionary for data-i18n, data-i18n-html, data-i18n-title, data-i18n-aria
  const DOM_EN = {
    // Document & Stage
    "stage.aria": "Richter's Magic Tool Workshop Stage",
    "hud.quotaLabel": "Goal",
    "hud.quotaTitle": "Reach tonight's net profit goal to advance (fixed closing rent & lamp oil deducted at close)",
    "hud.vaultLabel": "Vault",
    "hud.vaultTitle": "Workshop Vault (1s = 100c, 1g = 100s): pays closing rent, tools, and expansions",
    "hud.lanternLabel": "Lanterns",
    "hud.lanternTitle": "Front Street Lanterns (2 total, never relit free): lost on shatter, timeout, blackheart walkout, missed goal, or debt closure",
    "hud.manaTitle": "Richter's nightly Mana pool (shared across all 3 orders, no auto-refill; expand via Mana Crystal Stands)",
    "hud.logTitle": "Ledger, Masterworks & Guest Chronicles (L)",
    "hud.soundTitle": "Toggle Music & SFX (M)",
    "hud.homeBtn": "Title",
    "hud.homeTitle": "Return to Title Screen",
    "hud.langTitle": "Switch Language (繁體中文 / English)",

    // Workbench static labels
    "wb.aria": "Workshop Deck & Pressure Crafting Bench",
    "wb.thumbTitle": "Click to inspect item codex card",
    "wb.drawTitle": "Inspect Draw Pile (sorted by card type; reshuffles Discard Pile automatically when empty)",
    "wb.discardTitle": "Inspect Discard Pile",
    "wb.intentTitle": "Item backlash triggered at end of turn",
    "wb.intentTag": "Turn Backlash",
    "wb.meterRepair": "🔧 Repair",
    "wb.meterPressure": "🔥 Pressure",
    "wb.meterPurity": "✨ Quality",
    "wb.forgeBandTitle": "High-Pressure Zone (65–99): +40% Quality on cards, and chance for Masterwork Spark at 80+ Quality!",
    "wb.purityTickTitle": "Fine 80 (Renown +1 · Client Bonus)",
    "wb.consLabel": "🎒 Belt:",
    "wb.secSpells": "① Richter Spells (0⚡)",
    "wb.manaPipsTitle": "Richter's Nightly Mana: shared across all 3 orders with no auto-refill",
    "wb.secHand": "② Bench Hand (🔧Mend / ✨Vent / 🔥Temper)",
    "wb.energyTitle": "Energy available this turn (refills and draws 5 new cards next turn)",
    "wb.endTurnBtn": "End Turn →",
    "wb.endTurnTitle": "Discard remaining hand, endure item backlash, and draw next turn",
    "wb.priceSub": "Counter Quote",
    "wb.confirmBtn": "💰 Close Deal",

    // Night End Ledger static labels
    "ne.aria": "Closing Ledger, Expansions & Tool Caravan",
    "ne.statQuota": "Tonight Net / Goal",
    "ne.statVault": "Vault (After Rent)",
    "ne.statRank": "Guild Rank ▾",
    "ne.statLantern": "Lanterns",
    "ne.tabsAria": "Closing Preparation Tabs",
    "ne.tabPrep": "🛠️ Prep & Expand",
    "ne.tabShop": "🧰 Tools & Elixirs",
    "ne.tabChron": "🏆 Archive & Lore",
    "ne.deckBtnTitle": "Inspect full active deck (Base + Forged + Equipped Tool signature cards)",
    "ne.refineBtnTitle": "Refine base deck: Forge 1 base card to + version or Trim a card permanently",
    "ne.goldBadgeTitle": "1 Gold = 100 Silver: the long-term dream milestone of Äußerst's finest workshop",
    "ne.investHead": "🛠️ Hardware Expansions (invest silver for permanent growth; keep rent reserve!)",
    "ne.shopShelfHead": "🛒 Caravan Shelf (3rd ✦2 Adv. R · 2nd ✦5 SR · 1st ✦9 SSR)",
    "ne.synergyHint": "Click art for Codex",
    "ne.rerollTitle": "Restock caravan offers for tonight",
    "ne.ownedHead": "📦 Owned Workshop Tools (click to equip/unequip)",
    "ne.consHead": "🧪 Arcane Consumables (0⚡ instant use)",
    "ne.mpHead": "🏆 Hall of Masterworks (engraves every ✧ Masterwork & ✦ Fine piece)",
    "ne.btnNewRun": "🔄 Start New Run Policy",
    "ne.btnBackTitle": "Title Screen",

    // Modals & Buttons
    "common.close": "Close",
    "common.back": "Back",
    "ic.aria": "Magic Tool Codex Inspection Card",
    "closure.aria": "Rainy Night Closure Ending & Run Summary",
    "closure.reopenBtn": "📦 Pack Tools · Reopen on a New Lane",
    "closure.titleBtn": "Title Screen",
    "victory.aria": "Night 4 Dawn Victory Ending",
    "victory.prepBtn": "☀️ Closing Prep · Enter Endless Night 5+",
    "victory.newRunBtn": "🔄 Start New Run Policy",
    "event.aria": "Äußerst Night Alley Encounter",
    "opening.aria": "Choose Opening Policy",
    "opening.eyebrow": "NEW RUN // OPENING POLICY",
    "opening.title": "Before lighting the lanterns, choose how these four nights begin",
    "opening.sub": "Each opening shapes your Night 1 coin, tool, or deck tempo; Masterworks, Endings, and Guest Chronicles stay forever.",
    "comm.aria": "Counter Commission Board Choice",
    "comm.eyebrow": "COUNTER BOARD // ORDER SELECTION",
    "comm.title": "Choose Your Next Commission",
    "comm.sub": "Pick a steady Standard Contract or take a high-risk Special Contract for bigger pay and rewards.",
    "refine.aria": "Base Deck Forge & Trim Workbench",
    "refine.eyebrow": "WORKBENCH REFINE // FORGE OR TRIM BASE DECK",
    "refine.title": "Upgrade a base technique to + or trim clutter to draw tool cards faster",
    "dv.aria": "Workshop Deck & Pile Inspector",
    "rank.aria": "Continental Magic Association Rank & Privileges",
    "rank.eyebrow": "CONTINENTAL MAGIC ASSOCIATION // WORKSHOP RANK",

    // Dialogue & Chat
    "dlg.chatBtn": "💬 Small Talk",
    "dlg.chatTitle": "Chat briefly with the client to uncover their story (optional — click anywhere to skip)",
    "dlg.hint": "Click anywhere or press Space / Enter to continue",

    // Title Screen
    "title.bgmOff": "♪ Music",
    "title.bgmTitle": "Toggle title & menu background music",
    "title.eyebrow": "DECKBUILDER ATELIER // CARDS × MANA PRESSURE",
    "title.main": "Äußerst Night-Lantern Workshop",
    "title.sub": "A Frieren Fan-Made Deckbuilder & Shop Management Interlude · Richter's Bench",
    "title.metaHtml":
      "Balance mana pressure under tight deadlines using double-edged <strong>🔧 Mend / ✨ Vent / 🔥 Temper</strong> cards: finish repairs to honor the contract, or work the high-pressure edge for <strong>✦ Fine &amp; ✧ Masterwork</strong> craft that earns priceless Guild Renown.<br />" +
      "Start from sixty coppers and weigh <strong>nightly rent, caravan tools, and hardware expansions</strong> to keep your last two lanterns burning!",
    "title.btnContinue": "▶ Continue Run (Music & SFX On)",
    "title.btnStartSound": "▶ Open New Shop (Music & SFX On)",
    "title.btnStartMute": "Play Muted",
    "title.btnReset": "↺ Reset Save",
    "title.disclaimer": "※ Unofficial fan-made interactive tribute inspired by Frieren: Beyond Journey's End | Character & tool concept visuals AI-assisted.",

    // Log Modal
    "log.aria": "Shop Ledger, Masterworks & Guest Chronicles",
    "log.tabLedger": "📜 Ledger",
    "log.tabMasterpieces": "🏆 Masterworks",
    "log.tabChronicles": "📖 Chronicles"
  };

  let currentLang = detectInitialLang();
  const listeners = [];

  function syncHtmlAttributes(lang) {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant";
    document.documentElement.dataset.lang = lang;
    if (document.body) document.body.dataset.lang = lang;
    document.title =
      lang === "en"
        ? "Äußerst Night-Lantern Workshop | Deck × Mana Pressure"
        : "奧伊薩斯特夜燈工坊｜工坊牌組 × 魔壓博弈";
  }

  function translateStaticDom(lang) {
    if (typeof document === "undefined") return;
    syncHtmlAttributes(lang);

    // Text content nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!el.dataset.zhText) el.dataset.zhText = el.textContent;
      if (lang === "en" && DOM_EN[key] !== undefined) {
        el.textContent = DOM_EN[key];
      } else if (el.dataset.zhText !== undefined) {
        el.textContent = el.dataset.zhText;
      }
    });

    // HTML content nodes
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!el.dataset.zhHtml) el.dataset.zhHtml = el.innerHTML;
      if (lang === "en" && DOM_EN[key] !== undefined) {
        el.innerHTML = DOM_EN[key];
      } else if (el.dataset.zhHtml !== undefined) {
        el.innerHTML = el.dataset.zhHtml;
      }
    });

    // title attributes
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (el.dataset.zhTitle === undefined) el.dataset.zhTitle = el.getAttribute("title") || "";
      if (lang === "en" && DOM_EN[key] !== undefined) {
        el.setAttribute("title", DOM_EN[key]);
      } else {
        el.setAttribute("title", el.dataset.zhTitle);
      }
    });

    // aria-label attributes
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (el.dataset.zhAria === undefined) el.dataset.zhAria = el.getAttribute("aria-label") || "";
      if (lang === "en" && DOM_EN[key] !== undefined) {
        el.setAttribute("aria-label", DOM_EN[key]);
      } else {
        el.setAttribute("aria-label", el.dataset.zhAria);
      }
    });

    // Update language toggle controls
    const btnHud = document.getElementById("btnLangHud");
    if (btnHud) {
      btnHud.textContent = lang === "en" ? "繁中" : "EN";
      btnHud.setAttribute("title", lang === "en" ? "切換至繁體中文" : "Switch to English");
    }
    document.querySelectorAll("[data-lang-opt]").forEach((btn) => {
      const opt = btn.getAttribute("data-lang-opt");
      btn.classList.toggle("active", opt === lang);
      btn.setAttribute("aria-pressed", opt === lang ? "true" : "false");
    });
  }

  // Apply initial story locale immediately before app.js boots!
  applyStoryLocale(currentLang);
  syncHtmlAttributes(currentLang);

  window.I18N = {
    get lang() {
      return currentLang;
    },
    isEn() {
      return currentLang === "en";
    },
    pick(zh, en) {
      return currentLang === "en" ? en : zh;
    },
    applyStoryLocale,
    translateStaticDom(l) {
      translateStaticDom(l || currentLang);
    },
    setLang(newLang) {
      const normalized = newLang === "en" ? "en" : "zh";
      if (normalized === currentLang) return;
      currentLang = normalized;
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
      } catch (_) {}
      // Keep URL query synchronized if ?lang= was present
      try {
        const u = new URL(window.location.href);
        if (u.searchParams.has("lang")) {
          u.searchParams.set("lang", normalized);
          window.history.replaceState(null, "", u.toString());
        }
      } catch (_) {}
      applyStoryLocale(normalized);
      translateStaticDom(normalized);
      listeners.forEach((fn) => {
        try { fn(normalized); } catch (_) {}
      });
    },
    toggleLang() {
      this.setLang(currentLang === "en" ? "zh" : "en");
    },
    onChange(fn) {
      if (typeof fn === "function") listeners.push(fn);
    }
  };
})();
