/* ============================================================
   Suggestions page behaviors:
   - Front-end validation only (no backend)
   - Show inline error messages under each field
   - Show success alert on valid submit
   ============================================================ */

import { t } from "./language.js";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("suggestionForm");
  const successAlert = document.getElementById("successAlert");
  if (!form) return;

  const requiredFields = ["name", "team", "title", "category", "desc"];

  // Clear errors as the user types / selects
  form.querySelectorAll("input, select, textarea").forEach((el) => {
    const evt = el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(evt, () => clearError(form, el.name));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;

    requiredFields.forEach((name) => {
      const field = form.querySelector(`[name="${name}"]`);
      if (!field) return;
      const value = (field.value || "").trim();
      if (!value) {
        showError(form, name, t("suggestions.required"));
        if (!firstInvalid) firstInvalid = field;
      } else {
        clearError(form, name);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      successAlert.hidden = true;
      return;
    }

    // Success (demo only — no real submission)
    successAlert.hidden = false;
    successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
    form.reset();

    // Re-apply translations after form.reset
    document.dispatchEvent(
      new CustomEvent("fast:langchange", {
        detail: { lang: localStorage.getItem("fast_lang") || "ar" },
      }),
    );
  });
});

function showError(form, name, message) {
  const wrap = form.querySelector(`[data-field="${name}"]`);
  if (!wrap) return;
  wrap.classList.add("invalid");
  const err = wrap.querySelector(".error-msg");
  if (err) err.textContent = message;
}

function clearError(form, name) {
  const wrap = form.querySelector(`[data-field="${name}"]`);
  if (!wrap) return;
  wrap.classList.remove("invalid");
  const err = wrap.querySelector(".error-msg");
  if (err) err.textContent = "";
}
