/* ============================================================
   Language manager — Arabic default (RTL), English (LTR).
   Uses event delegation + listens for fast:layoutready so it
   works regardless of when the shell is injected.
   ============================================================ */

import { translations } from "./data/translations.js";

const KEY = "fast_lang";
const root = document.documentElement;

export function initLanguage() {
  const saved = localStorage.getItem(KEY);
  const lang = saved === "en" ? "en" : "ar";
  applyLanguage(lang, { silent: true });
  bindDelegatedToggle();

  // Re-translate whenever the layout injects new nodes
  document.addEventListener("fast:layoutready", () => {
    applyLanguage(getLang(), { silent: true });
  });
}

export function applyLanguage(lang, opts = {}) {
  const safe = lang === "en" ? "en" : "ar";
  localStorage.setItem(KEY, safe);
  root.setAttribute("lang", safe);
  root.setAttribute("dir", safe === "ar" ? "rtl" : "ltr");
  document.body.setAttribute("data-lang", safe);

  translateAll(safe);
  updateLangToggle(safe);

  if (!opts.silent) {
    document.dispatchEvent(
      new CustomEvent("fast:langchange", { detail: { lang: safe } }),
    );
  }
}

export function toggleLanguage() {
  applyLanguage(getLang() === "ar" ? "en" : "ar");
}

export function getLang() {
  return localStorage.getItem(KEY) === "en" ? "en" : "ar";
}

export function t(key, lang) {
  const l = lang || getLang();
  return translations[l]?.[key] ?? translations.ar?.[key] ?? key;
}

function translateAll(lang) {
  const dict = translations[lang] || translations.ar;
  if (!dict) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });
}

function updateLangToggle(lang) {
  document.querySelectorAll("[data-action='toggle-lang']").forEach((btn) => {
    btn.textContent = translations[lang]?.["toggle.lang"] ?? "English";
  });
}

function bindDelegatedToggle() {
  if (document.documentElement.dataset.langBound === "1") return;
  document.documentElement.dataset.langBound = "1";

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='toggle-lang']");
    if (btn) {
      e.preventDefault();
      toggleLanguage();
    }
  });
}
