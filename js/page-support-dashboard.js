/* ============================================================
   Support Dashboard page behaviors:
   - Screenshot placeholder fallback
   - Lightbox for screenshots
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initShots();
  initLightbox();
});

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
