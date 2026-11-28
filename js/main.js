/* ============================================================
   Entry point — imported by every page.
   ORDER IS CRITICAL:
     1. buildLayout() FIRST  -> shell exists in the DOM
     2. initTheme()          -> binds toggle + sets icon
     3. initLanguage()       -> translates shell + page content
     4. behaviors
   ============================================================ */

import { buildLayout } from "./layout.js";
import { initTheme } from "./theme.js";
import { initLanguage } from "./language.js";
import { initNavigation } from "./navigation.js";
import { initSearch } from "./search.js";
import { initProgress } from "./progress.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1) Build the shell around existing page content FIRST
  buildLayout();

  // 2) Theme (binds the toggle that now exists)
  initTheme();

  // 3) Language (translates everything, including the shell)
  initLanguage();

  // 4) Behaviors
  initNavigation();
  initSearch();
  initProgress();
});
