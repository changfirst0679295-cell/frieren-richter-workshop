#!/usr/bin/env node
/**
 * CI Quality Gate for Äußerst Night-Lantern Workshop (GitHub Pages)
 * Zero npm dependencies — verifies JS syntax, CSS balance, DOM IDs, relative paths,
 * assets, blueprints, ORDER_LINKS integrity, and zero CJK leaks in English mode.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const fail = (msg) => {
  console.error(`❌ [CI FAIL] ${msg}`);
  process.exit(1);
};

// 1. Core runtime files present
const REQUIRED_FILES = [
  "index.html",
  "en.html",
  "style.css",
  "story.js",
  "story_en.js",
  "i18n.js",
  "app.js",
  "assets/bgm_title_menu.mp3",
  "assets/bgm_daily_workshop.mp3",
  "assets/bgm_bad_ending.mp3"
];
for (const rel of REQUIRED_FILES) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    fail(`Missing required file: ${rel}`);
  }
}

// 2. JS syntax check via node --check
for (const jsFile of ["story.js", "story_en.js", "i18n.js", "app.js"]) {
  execFileSync(process.execPath, ["--check", path.join(ROOT, jsFile)], { stdio: "inherit" });
}
console.log("✔ JS syntax check passed (4 files)");

// 3. CSS brace balance check
const css = fs.readFileSync(path.join(ROOT, "style.css"), "utf8");
let braceDepth = 0;
for (const ch of css) {
  if (ch === "{") braceDepth++;
  else if (ch === "}") braceDepth--;
  if (braceDepth < 0) fail("Unmatched closing '}' in style.css");
}
if (braceDepth !== 0) fail(`Unbalanced braces in style.css (depth=${braceDepth})`);
console.log("✔ CSS brace balance passed");

// 4. GitHub Pages subpath safety: disallow root-absolute asset links
for (const f of ["index.html", "en.html", "style.css", "story.js", "app.js", "i18n.js"]) {
  const txt = fs.readFileSync(path.join(ROOT, f), "utf8");
  const bad = txt.match(/(?:href|src)=["']\/(?!\/)|url\(["']?\/assets\//g);
  if (bad) fail(`Root-absolute path detected in ${f}: ${bad[0]} (breaks GitHub Pages subpath)`);
}
console.log("✔ GitHub Pages relative subpath check passed");

// 5. DOM ID check: every static getElementById(...) in app.js exists in index.html
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const appJs = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
const missingIds = [];
for (const m of appJs.matchAll(/document\.getElementById\(["']([^"']+)["']\)/g)) {
  if (!htmlIds.has(m[1])) missingIds.push(m[1]);
}
if (missingIds.length) {
  fail(`app.js references missing HTML IDs: ${[...new Set(missingIds)].join(", ")}`);
}
console.log(`✔ DOM ID integrity passed (${htmlIds.size} IDs in index.html)`);

// 6. Full story + i18n VM verification (EN mode + round-trip ZH/EN)
const sandbox = {
  window: {
    location: { search: "?lang=en", href: "https://example.github.io/workshop/index.html?lang=en" },
    localStorage: { getItem: () => null, setItem: () => {} },
    history: { replaceState: () => {} }
  },
  document: {
    documentElement: { dataset: {} },
    body: { dataset: {} },
    title: "",
    querySelectorAll: () => [],
    getElementById: () => null
  },
  URLSearchParams,
  URL,
  console
};
sandbox.window.window = sandbox.window;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "story.js"), "utf8"), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "story_en.js"), "utf8"), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "i18n.js"), "utf8"), sandbox);

const W = sandbox.window;

// 6a. Assets & references
for (const [k, assetPath] of Object.entries(W.STORY_ASSETS || {})) {
  if (!fs.existsSync(path.join(ROOT, assetPath))) fail(`Missing STORY_ASSETS.${k}: ${assetPath}`);
}
for (const u of W.SHOP_UPGRADES || []) {
  if (u.art && !fs.existsSync(path.join(ROOT, u.art))) fail(`Missing SHOP_UPGRADES art for ${u.id}: ${u.art}`);
}
for (const [n, cfg] of Object.entries(W.NIGHT_CONFIGS || {})) {
  for (const id of cfg.orderPool || []) {
    if (!W.CUSTOMERS_DB[id]) fail(`NIGHT_CONFIGS[${n}] missing customer: ${id}`);
  }
  if (cfg.finaleOrder && !W.CUSTOMERS_DB[cfg.finaleOrder]) {
    fail(`NIGHT_CONFIGS[${n}] missing finaleOrder: ${cfg.finaleOrder}`);
  }
}
for (const id of W.ENDLESS_HIGH_POOL || []) {
  if (!W.CUSTOMERS_DB[id]) fail(`ENDLESS_HIGH_POOL missing customer: ${id}`);
}
for (const [id, c] of Object.entries(W.CUSTOMERS_DB || {})) {
  if (!fs.existsSync(path.join(ROOT, c.itemArt))) fail(`Missing itemArt for ${id}: ${c.itemArt}`);
  if (!W.ITEM_BLUEPRINTS[c.blueprint]) fail(`Missing blueprint for ${id}: ${c.blueprint}`);
  const portrait = W.STORY_ASSETS[c.guestKey];
  if (!portrait || !fs.existsSync(path.join(ROOT, portrait))) fail(`Missing portrait for ${id} (${c.guestKey})`);
}
for (const [tid, rules] of Object.entries(W.ORDER_LINKS || {})) {
  if (!W.CUSTOMERS_DB[tid]) fail(`ORDER_LINKS unknown target: ${tid}`);
  for (const r of rules) {
    for (const req of r.requires || []) {
      if (!W.CUSTOMERS_DB[req]) fail(`ORDER_LINKS ${tid}.${r.id} unknown requires: ${req}`);
    }
  }
}
console.log(
  `✔ Story & asset integrity passed (${Object.keys(W.CUSTOMERS_DB).length} commissions, ${Object.keys(W.ORDER_LINKS).length} link targets, ${Object.keys(W.GUEST_CHRONICLES).length} chronicles)`
);

// 6b. Zero CJK leaks in English mode across all 22 tables
const cjkRe = /[\u3400-\u9FFF\uF900-\uFAFF]/;
const leaks = [];
function walk(val, p) {
  if (typeof val === "string") {
    if (cjkRe.test(val)) leaks.push(`${p} = ${val.slice(0, 60)}`);
  } else if (Array.isArray(val)) {
    val.forEach((v, i) => walk(v, `${p}[${i}]`));
  } else if (val && typeof val === "object") {
    for (const [k, v] of Object.entries(val)) {
      if (k === "faults") continue; // legacy v1.0 unused in Engine 1
      walk(v, `${p}.${k}`);
    }
  }
}
const STORY_KEYS = [
  "RARITY_META", "OPENING_POLICIES", "COMMISSION_MODS", "WORKSHOP_ENDINGS", "CLOSURE_ENDINGS",
  "RICHTER_FAIL_LINES", "QUALITY_TIERS", "ASSOCIATION_RANKS", "CARD_TYPE_META", "NIGHT_AMBIANCES",
  "ITEM_INTENTS", "CRAFT_CARDS", "SHOP_UPGRADES", "WORKSHOP_INVESTMENTS", "RICHTER_ACTIONS",
  "WORKSHOP_CONSUMABLES", "RANDOM_EVENTS", "NIGHT_CONFIGS", "CUSTOMERS_DB", "ORDER_LINKS",
  "MILESTONE_VIGNETTES", "GUEST_CHRONICLES"
];
for (const k of STORY_KEYS) walk(W[k], k);
if (leaks.length) {
  fail(`CJK leaks found in English mode (${leaks.length}):\n  ${leaks.slice(0, 10).join("\n  ")}`);
}

// Round-trip EN -> ZH -> EN
W.I18N.setLang("zh");
if (!cjkRe.test(W.CUSTOMERS_DB.klug_boss.itemName)) fail("ZH restore failed");
W.I18N.setLang("en");
if (cjkRe.test(W.CUSTOMERS_DB.klug_boss.itemName)) fail("EN re-apply failed");
console.log("✔ Bilingual i18n zero-CJK-leak & round-trip check passed");

console.log("\n✅ ALL CI VERIFICATION CHECKS PASSED!");
