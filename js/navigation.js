/* ============================================================
   Mobile drawer + accordion + Escape handling.
   Uses delegation for drawer buttons so it works regardless
   of when the shell is injected.
   ============================================================ */

export function initNavigation() {
  bindDrawerDelegation();
  bindAccordions();
  bindEscape();
}

function bindDrawerDelegation() {
  if (document.documentElement.dataset.navBound === "1") return;
  document.documentElement.dataset.navBound = "1";

  document.addEventListener("click", (e) => {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.querySelector(".sidebar__backdrop");
    if (!sidebar) return;

    if (e.target.closest("[data-action='open-drawer']")) {
      e.preventDefault();
      sidebar.classList.add("open");
      backdrop?.classList.add("open");
      return;
    }
    if (e.target.closest("[data-action='close-drawer']")) {
      e.preventDefault();
      sidebar.classList.remove("open");
      backdrop?.classList.remove("open");
      return;
    }
    // Clicking a nav link closes drawer (mobile)
    const link = e.target.closest("#sidebar a");
    if (link && window.matchMedia("(max-width: 900px)").matches) {
      sidebar.classList.remove("open");
      backdrop?.classList.remove("open");
    }
  });
}

function bindAccordions() {
  document.addEventListener("click", (e) => {
    const head = e.target.closest(".acc__head");
    if (!head) return;
    const acc = head.closest(".acc");
    if (!acc) return;
    acc.classList.toggle("open");
    head.setAttribute("aria-expanded", acc.classList.contains("open"));
  });
}

function bindEscape() {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.querySelector(".sidebar__backdrop");
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("open");
  });
}
