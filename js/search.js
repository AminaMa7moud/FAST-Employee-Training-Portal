/* ============================================================
   Lightweight client-side search over sidebar nav + page headings.
   Press "/" to focus; Esc to close.
   ============================================================ */
export function initSearch() {
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
      e.preventDefault();
      promptSearch();
    }
  });
}

function promptSearch() {
  const q = window.prompt("بحث / Search:");
  if (!q) return;
  const term = q.trim().toLowerCase();
  if (!term) return;

  const links = Array.from(
    document.querySelectorAll(".nav-link, .card a, .main a"),
  );
  const match = links.find((a) => a.textContent.toLowerCase().includes(term));
  if (match) {
    match.click();
  } else {
    alert("لا توجد نتائج / No results found");
  }
}
