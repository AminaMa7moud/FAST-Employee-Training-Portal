/* ============================================================
   Open System page behaviors:
   - Toggle .shot__placeholder based ONLY on image success/failure
   - Lightbox for screenshots
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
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

    // If the browser already resolved the image (cache hit or fail)
    if (img.complete) {
      if (img.naturalWidth > 0) showImage();
      else showPlaceholder();
    }

    img.addEventListener("load", showImage);
    img.addEventListener("error", showPlaceholder);
  });

  // ---------- Lightbox ----------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  document.addEventListener("click", (e) => {
    const img = e.target.closest(".shot__img");
    if (img && !img.hidden && lightbox && lightboxImg) {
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
      lightbox?.classList.remove("open");
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox?.classList.remove("open");
      document.body.style.overflow = "";
    }
  });
});
