/* ============================================================
   Shared layout injector. Builds topbar, sidebar, footer around
   page content so we don't duplicate shell markup across pages.
   Emits fast:layoutready so language.js can re-translate the
   freshly-injected nodes.
   ============================================================ */

export function buildLayout() {
  const base = document.body.getAttribute("data-base") || "";
  const pageId = document.body.getAttribute("data-page-id") || "";

  const shell = document.createElement("div");
  shell.className = "app-shell";

  // Sidebar
  shell.appendChild(buildSidebar(base, pageId));

  // Backdrop for mobile
  const backdrop = document.createElement("div");
  backdrop.className = "sidebar__backdrop";
  backdrop.setAttribute("data-action", "close-drawer");
  shell.appendChild(backdrop);

  // Topbar
  shell.appendChild(buildTopbar(base));

  // Main — move existing page content into it
  const main = document.createElement("main");
  main.className = "main";
  main.id = "main-content";
  while (document.body.firstChild) {
    main.appendChild(document.body.firstChild);
  }
  shell.appendChild(main);

  // Footer inside main
  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <span data-i18n="footer.text"></span>
    <span>© ${new Date().getFullYear()} FAST — <span data-i18n="footer.rights"></span></span>
  `;
  main.appendChild(footer);

  document.body.appendChild(shell);

  // Notify listeners (language.js) that new nodes exist
  document.dispatchEvent(new CustomEvent("fast:layoutready"));
}

function buildSidebar(base, pageId) {
  const aside = document.createElement("aside");
  aside.className = "sidebar";
  aside.id = "sidebar";
  aside.setAttribute("aria-label", "Navigation");

  const navItems = [
    { id: "home", href: `${base}index.html`, key: "nav.home", icon: "🏠" },
    {
      id: "system-guide",
      href: `${base}pages/system-guide.html`,
      key: "nav.systemGuide",
      icon: "📘",
      children: [
        {
          id: "open-system",
          href: `${base}pages/open-system.html`,
          key: "nav.openSystem",
        },
        {
          id: "city-dashboard",
          href: `${base}pages/city-dashboard.html`,
          key: "nav.cityDashboard",
        },
        {
          id: "support-dashboard",
          href: `${base}pages/support-dashboard.html`,
          key: "nav.supportDashboard",
        },
      ],
    },
    {
      id: "customer-cases",
      href: `${base}pages/customer-cases.html`,
      key: "nav.customerCases",
      icon: "🧩",
    },
    {
      id: "suggestions",
      href: `${base}pages/suggestions.html`,
      key: "nav.suggestions",
      icon: "💡",
    },
  ];

  const logoHTML = `
    <a class="sidebar__logo" href="${base}index.html">
      <span class="sidebar__logo-mark">F</span>
      <span>
        <span style="color:var(--accent)">FAST</span>
        <small style="display:block;font-size:.7rem;color:var(--text-muted);font-weight:600" data-i18n="brand.portal"></small>
      </span>
    </a>`;

  let navHTML = "";
  navItems.forEach((item) => {
    const active =
      pageId === item.id ||
      (item.children && item.children.some((c) => c.id === pageId));
    navHTML += `
      <li>
        <a class="nav-link ${active ? "active" : ""}" href="${item.href}">
          <span class="nav-ico">${item.icon || "•"}</span>
          <span data-i18n="${item.key}"></span>
        </a>
        ${
          item.children
            ? `<ul class="nav-sub">
          ${item.children
            .map(
              (c) => `
            <li><a class="nav-link ${pageId === c.id ? "active" : ""}" href="${c.href}">
              <span data-i18n="${c.key}"></span>
            </a></li>`,
            )
            .join("")}
        </ul>`
            : ""
        }
      </li>`;
  });

  aside.innerHTML = `
    ${logoHTML}
    <nav class="nav-group">
      <div class="nav-group__label" data-i18n="nav.menu"></div>
      <ul class="nav-list">${navHTML}</ul>
    </nav>
  `;
  return aside;
}

function buildTopbar(base) {
  const top = document.createElement("header");
  top.className = "topbar";
  top.innerHTML = `
    <button class="icon-btn" data-action="open-drawer" aria-label="Menu">☰</button>
    <a class="topbar__brand" href="${base}index.html">
      <span class="topbar__brand-dot">F</span>
      <span>FAST</span>
    </a>
    <div class="topbar__spacer"></div>
    <div class="topbar__actions">
      <button class="btn btn--ghost" data-action="toggle-lang" type="button">English</button>
      <button class="icon-btn" data-action="toggle-theme" data-i18n-title="toggle.theme" type="button">
        <span class="theme-icon">🌙</span>
      </button>
    </div>
  `;
  return top;
}
