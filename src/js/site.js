(() => {
  const root = document.documentElement;
  const themeKey = "portfolio-theme";
  const siteRoot = new URL("../../", document.currentScript.src);
  const pagesRoot = new URL("src/pages/", siteRoot);
  const projectsHome = siteRoot.protocol === "file:" ? new URL("projects/index.html", pagesRoot) : siteRoot;

  function readTheme(fallback = "dark") {
    try {
      const saved = localStorage.getItem(themeKey);
      return saved === "dark" || saved === "light" ? saved : fallback;
    } catch {
      return fallback;
    }
  }

  root.dataset.theme = readTheme();

  const navigation = `
  <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="icon-butterfly" viewBox="0 0 24 24">
      <path d="M12 12c-1.6-3.7-5-6.8-8.2-6.8-1.1 0-1.6.8-1.5 1.9.3 3.7 2.2 6 5 6.1-1.7 1.3-2 3.7-.8 4.9 1.8 1.7 4.5-.2 5.5-2.8 1 2.6 3.7 4.5 5.5 2.8 1.2-1.2.9-3.6-.8-4.9 2.8-.1 4.7-2.4 5-6.1.1-1.1-.4-1.9-1.5-1.9-3.2 0-6.6 3.1-8.2 6.8Z" fill="currentColor" stroke="none"/>
      <path d="M10 5.4 12 8l2-2.6"/>
    </symbol>
    <symbol id="icon-grid" viewBox="0 0 24 24">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/>
    </symbol>
    <symbol id="icon-education" viewBox="0 0 24 24">
      <path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v5"/>
    </symbol>
    <symbol id="icon-award" viewBox="0 0 24 24">
      <path d="M8 3h8v7a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 3v5m-4 1h8"/>
    </symbol>
    <symbol id="icon-certificate" viewBox="0 0 24 24">
      <path d="M9 16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4M7 7h10m-10 4h2m.5 5.5V22l2.5-1.5 2.5 1.5v-5.5"/>
      <circle cx="12" cy="14.5" r="3"/>
    </symbol>
    <symbol id="icon-sun" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>
    </symbol>
    <symbol id="icon-moon" viewBox="0 0 24 24">
      <path d="M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z"/>
    </symbol>
    <symbol id="icon-arrow" viewBox="0 0 24 24">
      <path d="M4 12h15m-6-6 6 6-6 6"/>
    </symbol>
    <symbol id="icon-external" viewBox="0 0 24 24">
      <path d="M6 18 18 6M8 6h10v10"/>
    </symbol>
    <symbol id="icon-link" viewBox="0 0 24 24">
      <path d="M10 13.5 14 9.5m-5.8 7.9-1.4 1.4a3.8 3.8 0 0 1-5.4-5.4l4.2-4.2a3.8 3.8 0 0 1 5.4 0m2 5.6a3.8 3.8 0 0 0 5.4 0l4.2-4.2a3.8 3.8 0 0 0-5.4-5.4l-1.4 1.4" transform="translate(1 1) scale(.92)"/>
    </symbol>
    <symbol id="icon-person" viewBox="0 0 24 24">
      <circle cx="12" cy="7.5" r="3.5"/><path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/>
    </symbol>
    <symbol id="icon-mail" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>
    </symbol>
    <symbol id="icon-github" viewBox="0 0 24 24">
      <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.7-1.4 5.7-6.1A4.7 4.7 0 0 0 19 6.5c.1-.3.6-1.6-.2-3.3 0 0-1-.3-3.4 1.3a12 12 0 0 0-6.3 0C6.7 2.9 5.7 3.2 5.7 3.2c-.7 1.7-.3 3-.1 3.3a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.8 5.7 6.1-.5.5-.6 1-.6 2v3.4"/>
    </symbol>
    <symbol id="icon-gamepad" viewBox="0 0 24 24">
      <path d="M8 7h8a4.2 4.2 0 0 1 4.1 3.3l1.1 5.4a2 2 0 0 1-3.3 1.9l-2.4-2.2h-7l-2.4 2.2a2 2 0 0 1-3.3-1.9l1.1-5.4A4.2 4.2 0 0 1 8 7Z"/>
      <path d="M8 9.5v5m-2.5-2.5h5m5.2-1.5h.1m2.1 2.5h.1"/>
    </symbol>
    <symbol id="icon-storefront" viewBox="0 0 24 24">
      <path d="M4 10V5h16v5l1 2.5a2.5 2.5 0 0 1-4.5 1.5 2.5 2.5 0 0 1-4.5 0 2.5 2.5 0 0 1-4.5 0A2.5 2.5 0 0 1 3 12.5L4 10h16M5 15v5h14v-5m-9 5v-3h4v3"/>
    </symbol>
    <symbol id="icon-tasks" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <path d="m7 9 1 1 2-2m2 1h5m-10 6 1 1 2-2m2 1h5"/>
    </symbol>
    <symbol id="icon-mobile" viewBox="0 0 24 24">
      <rect x="6.5" y="2.5" width="11" height="19" rx="2"/>
      <path d="M10 5.5h4m-4 13h4m1-8.5-3 4-3-4 3 1 3-1Z"/>
    </symbol>
    <symbol id="icon-close" viewBox="0 0 24 24">
      <path d="m6 6 12 12M18 6 6 18"/>
    </symbol>
  </svg>
  <a class="skip-link" href="#main">Skip to content</a>

  <aside class="sidebar" aria-label="Sidebar">
    <a class="brand" href="${projectsHome}" aria-label="paruparo-dev home">
      <span class="brand-mark"><svg class="icon" aria-hidden="true"><use href="#icon-butterfly"/></svg></span>
      <span>paruparo<span class="brand-suffix">-dev</span></span>
    </a>

    <nav class="sidebar-nav" aria-label="Portfolio pages">
      <a href="${projectsHome}" data-page="projects"><svg class="icon" aria-hidden="true"><use href="#icon-grid"/></svg><span>Projects</span></a>
      <a href="${new URL("education/index.html", pagesRoot)}" data-page="education"><svg class="icon" aria-hidden="true"><use href="#icon-education"/></svg><span>Education</span></a>
      <a href="${new URL("awards/index.html", pagesRoot)}" data-page="awards"><svg class="icon" aria-hidden="true"><use href="#icon-award"/></svg><span>Awards</span></a>
      <a href="${new URL("certifications/index.html", pagesRoot)}" data-page="certifications"><svg class="icon" aria-hidden="true"><use href="#icon-certificate"/></svg><span>Certifications</span></a>
      <a href="${new URL("about-me/index.html", pagesRoot)}" data-page="about"><svg class="icon" aria-hidden="true"><use href="#icon-person"/></svg><span>About Me</span></a>
    </nav>

    <div class="sidebar-bottom">
      <span class="theme-label" id="theme-label">Appearance</span>
      <div class="theme-control" role="group" aria-labelledby="theme-label" hidden>
        <button type="button" data-theme-choice="dark" aria-pressed="true"><svg class="icon" aria-hidden="true"><use href="#icon-moon"/></svg><span>Dark</span></button>
        <button type="button" data-theme-choice="light" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#icon-sun"/></svg><span>Light</span></button>
      </div>
    </div>
  </aside>`;

  const header = `
      <div class="topbar">
        <p class="breadcrumb">Portfolio <span aria-hidden="true">/</span> <strong id="current-page"></strong></p>
        <a class="top-contact" href="#contact">Contact <svg class="icon" aria-hidden="true"><use href="#icon-external"/></svg></a>
      </div>

      <header class="hero">
        <div class="hero-art" aria-hidden="true">
          <div class="hero-orbit"></div>
          <span class="star star-one"></span><span class="star star-two"></span><span class="star star-three"></span>
          <img src="${new URL("assets/pastel-butterflies.webp", siteRoot)}" alt="" width="960" height="640" fetchpriority="high">
        </div>
        <div class="hero-content">
          <h1>paruparo<span>-dev</span></h1>
          <p class="real-name">Joseph Aiden Reilly C. Flores</p>
          <a class="hero-action" data-explore href="${new URL("#projects", projectsHome)}">Explore projects <svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg></a>
        </div>
      </header>`;

  const footer = `
      <footer class="footer" id="contact" aria-labelledby="contact-title">
        <div class="footer-content">
          <h2 id="contact-title">Contact</h2>
          <ul class="contact-links">
            <li><a href="mailto:joseph.arc.flores@gmail.com"><svg class="icon" aria-hidden="true"><use href="#icon-mail"/></svg>joseph.arc.flores@gmail.com</a></li>
            <li><a href="https://github.com/paruparo-dev"><svg class="icon" aria-hidden="true"><use href="#icon-github"/></svg>GitHub <svg class="icon link-indicator" aria-hidden="true"><use href="#icon-external"/></svg></a></li>
          </ul>
        </div>
      </footer>`;

  document.addEventListener("DOMContentLoaded", () => {
    document.body.insertAdjacentHTML("afterbegin", navigation);
    const main = document.getElementById("main");
    main.insertAdjacentHTML("beforebegin", header);
    main.insertAdjacentHTML("afterend", footer);

    const page = document.body.dataset.page;
    document.querySelector(`.sidebar-nav [data-page="${page}"]`).setAttribute("aria-current", "page");
    document.getElementById("current-page").textContent = main.querySelector("h2").textContent;
    if (page === "projects") {
      document.querySelector("[data-explore]").href = "#projects";
    }

    const themeControl = document.querySelector(".theme-control");
    const themeButtons = [...themeControl.querySelectorAll("button")];

    function applyTheme(theme) {
      root.dataset.theme = theme;
      themeButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
      });
    }

    applyTheme(root.dataset.theme);
    themeControl.hidden = false;
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) applyTheme(readTheme(root.dataset.theme));
    });
    themeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const theme = button.dataset.themeChoice;
        applyTheme(theme);
        try {
          localStorage.setItem(themeKey, theme);
        } catch {
          // The selected theme still applies to this visit.
        }
      });
    });
  });
})();
