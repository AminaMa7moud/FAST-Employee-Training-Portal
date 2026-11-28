/* ============================================================
   Theme manager — light default, dark supported, persisted.
   Uses event delegation so it works even if the toggle is
   injected into the DOM after this module loads.
   ============================================================ */

const KEY = "fast_theme";
const root = document.documentElement;

export function initTheme() {
  const saved = localStorage.getItem(KEY);
  const theme = saved === "dark" ? "dark" : "light";
  applyTheme(theme, { silent: true });
  bindDelegatedToggle();
}

export function applyTheme(theme, opts = {}) {
  const safe = theme === "dark" ? "dark" : "light";
  root.setAttribute("data-theme", safe);
  localStorage.setItem(KEY, safe);
  updateThemeIcon(safe);
  if (!opts.silent) {
    document.dispatchEvent(
      new CustomEvent("fast:themechange", { detail: { theme: safe } }),
    );
  }
}

export function toggleTheme() {
  const current = getTheme();
  applyTheme(current === "dark" ? "light" : "dark");
}

export function getTheme() {
  return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function updateThemeIcon(theme) {
  document.querySelectorAll("[data-action='toggle-theme']").forEach((btn) => {
    // Keep an icon span if present; otherwise set text
    const icon = btn.querySelector(".theme-icon");
    const glyph = theme === "dark" ? "☀️" : "🌙";
    if (icon) icon.textContent = glyph;
    else btn.textContent = glyph;
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
    );
  });
}

function bindDelegatedToggle() {
  // Delegate once on document — survives dynamic injection
  if (document.documentElement.dataset.themeBound === "1") return;
  document.documentElement.dataset.themeBound = "1";

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='toggle-theme']");
    if (btn) {
      e.preventDefault();
      toggleTheme();
    }
  });
}
