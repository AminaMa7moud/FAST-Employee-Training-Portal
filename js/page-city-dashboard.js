/* ============================================================
   City Dashboard page behaviors:
   - Interactive Orders tabs (New / Processing / Complete /
     Cancelled / Approved) — show one panel at a time.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initTabs("orders");
});

function initTabs(groupName) {
  const group = document.querySelector(`[data-tabs="${groupName}"]`);
  if (!group) return;

  const tabs = Array.from(group.querySelectorAll(".tab"));
  const panels = Array.from(
    document.querySelectorAll(`[data-tab-panel]`),
  ).filter((p) => tabs.some((t) => t.dataset.tab === p.dataset.tabPanel));

  const activate = (tabKey) => {
    tabs.forEach((t) => {
      const active = t.dataset.tab === tabKey;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach((p) => {
      p.hidden = p.dataset.tabPanel !== tabKey;
    });
  };

  tabs.forEach((tab) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute(
      "aria-selected",
      tab.classList.contains("active") ? "true" : "false",
    );
    tab.addEventListener("click", () => activate(tab.dataset.tab));
    tab.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(tab);
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft")
        next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) {
        e.preventDefault();
        next.focus();
        activate(next.dataset.tab);
      }
    });
  });
}
