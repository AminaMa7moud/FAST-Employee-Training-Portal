/* ============================================================
   City Dashboard page behaviors:
   - Interactive Orders tabs (5 panels)
   - Screenshot placeholder fallback when an image fails
   - Lightbox for screenshots
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initTabs("orders");
  initShots();
  initLightbox();
});

/* ---------- Tabs ---------- */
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

/* ---------- Screenshot fallback ---------- */
function initShots() {
  document.querySelectorAll(".shot").forEach((shot) => {
    const img = shot.querySelector(".shot__img");
    const ph = shot.querySelector(".shot__placeholder");
    if (!img || !ph) return;

    const showPlaceholder = () => {
      img.hidden = true;
      ph.hidden = false;
      shot.classList.add("shot--missing");
    };
    const showImage = () => {
      img.hidden = false;
      ph.hidden = true;
      shot.classList.remove("shot--missing");
    };

    if (img.complete) {
      img.naturalWidth > 0 ? showImage() : showPlaceholder();
    }
    img.addEventListener("load", showImage);
    img.addEventListener("error", showPlaceholder);
  });
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  if (!lightbox || !lightboxImg) return;

  document.addEventListener("click", (e) => {
    const img = e.target.closest(".shot__img");
    if (img && !img.hidden) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "";
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      return;
    }
    if (
      e.target.closest("[data-action='close-lightbox']") ||
      e.target === lightbox
    ) {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }
  });
}
