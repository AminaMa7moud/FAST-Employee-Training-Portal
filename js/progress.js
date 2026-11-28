/* ============================================================
   Simple learning progress tracker (visited guide pages).
   Stored in localStorage under fast_progress.
   ============================================================ */
const KEY = "fast_progress";
const GUIDES = ["open-system", "city-dashboard", "support-dashboard"];

export function initProgress() {
  const pageId = document.body.getAttribute("data-page-id");
  if (!pageId || !GUIDES.includes(pageId)) return;

  const progress = getProgress();
  if (!progress.includes(pageId)) {
    progress.push(pageId);
    localStorage.setItem(KEY, JSON.stringify(progress));
  }
  renderProgress();
  document.addEventListener("fast:langchange", renderProgress);
}

export function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function renderProgress() {
  const host = document.querySelector("[data-progress]");
  if (!host) return;
  const done = getProgress().length;
  const total = GUIDES.length;
  const pct = Math.round((done / total) * 100);
  host.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px">
      <div style="flex:1;height:8px;border-radius:999px;background:var(--bg-muted);overflow:hidden">
        <div style="height:100%;width:${pct}%;background:var(--accent);transition:width .4s"></div>
      </div>
      <span class="badge">${done}/${total}</span>
    </div>`;
}
