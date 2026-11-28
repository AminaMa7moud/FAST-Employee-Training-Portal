# FAST Employee Training Portal

Internal Arabic-first training portal teaching FAST employees how to use the company's operational system.

## Stack
HTML5 · CSS3 · Vanilla JS (ES6 modules) · no build step · no backend.

## Run locally
Open the folder in VS Code → "Go Live" (Live Server). **Use a local server** (not `file://`) because ES modules require HTTP.

## Structure
See the project brief. Key files:
- `js/main.js` — entry point
- `js/layout.js` — shared shell (topbar/sidebar/footer)
- `js/language.js` + `js/data/translations.js` — AR/EN
- `js/theme.js` — light/dark
- `js/progress.js` — visited-page progress

## Adding content later
Add translation keys to `translations.js` (both `ar` and `en`), then reference with `data-i18n="key"`. Never invent company procedures — use the placeholder alert component.