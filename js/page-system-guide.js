/* ============================================================
   System Guide landing — show "visited" badge on cards whose
   guide page has already been opened (tracked in progress.js).
   ============================================================ */

import { getProgress } from "./progress.js";

document.addEventListener("DOMContentLoaded", () => {
  const visited = getProgress();
  if (!visited.length) return;

  document.querySelectorAll("[data-guide-id]").forEach((card) => {
    const id = card.getAttribute("data-guide-id");
    if (visited.includes(id)) {
      const badge = card.querySelector("[data-visited]");
      if (badge) badge.hidden = false;
    }
  });
});
