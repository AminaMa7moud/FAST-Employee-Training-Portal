/* ============================================================
   Language manager — Arabic default (RTL), English (LTR).
   Applies translations to all [data-i18n] nodes.
   ============================================================ */
import { translations } from "./data/translations.js";

const KEY = "fast_lang";
const root = document.documentElement;

export function initLanguage() {
  const saved = localStorage.getItem(KEY);
  const lang = saved === "en" ? "en" : "ar";
  applyLanguage(lang);
  bindToggle();
}

export function applyLanguage(lang) {
  localStorage.setItem(KEY, lang);
  root.setAttribute("lang", lang);
  root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.body.setAttribute("data-lang", lang);
  translateAll(lang);
  updateLangToggle(lang);
  document.dispatchEvent(
    new CustomEvent("fast:langchange", { detail: { lang } }),
  );
}

export function toggleLanguage() {
  const current = localStorage.getItem(KEY) === "en" ? "en" : "ar";
  applyLanguage(current === "ar" ? "en" : "ar");
}

export function t(key, lang) {
  const l = lang || localStorage.getItem(KEY) || "ar";
  return translations[l]?.[key] ?? translations.ar?.[key] ?? key;
}

function translateAll(lang) {
  const dict = translations[lang] || translations.ar;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  // Placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });
  // Titles / aria
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
  });
}

function updateLangToggle(lang) {
  const btn = document.querySelector("[data-action='toggle-lang']");
  if (btn) btn.textContent = translations[lang]["toggle.lang"];
}

function bindToggle() {
  const btn = document.querySelector("[data-action='toggle-lang']");
  if (!btn) return;
  btn.addEventListener("click", toggleLanguage);
}
