/**
 * Escapes HTML special characters to prevent XSS in static templates.
 */
function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Renders an Unverified badge in preview mode only.
 */
function unverifiedBadge(ui, isVerified) {
  if (isVerified) return "";
  return `<span class="status-label"><span class="diamond" aria-hidden="true"></span>${esc(ui.unverified_badge)}</span>`;
}

const ARROW_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;

/**
 * Renders the shared bilingual page shell (header, mobile bottom bar, menu sheet, footer).
 */
function renderLayout({
  lang,
  ui,
  links,
  pageTitle,
  pageDescription,
  canonicalPath,
  altNePath,
  altEnPath,
  activeNavKey,
  preview,
  bodyHtml
}) {
  const baseUrl = process.env.SITE_URL || "https://sumanashrestha.com.np";
  const isHome = activeNavKey === "home";
  const isJoin = activeNavKey === "join";
  const homeHref = lang === "ne" ? "/" : "/en/";
  // Language switch points to the exact counterpart page in the other language
  const switchHref = lang === "ne" ? altEnPath : altNePath;

  const previewBanner = preview
    ? `<div class="preview-banner" role="status">${esc(ui.preview_banner)}</div>`
    : "";

  const navItems = ui.nav
    .map((item) => {
      const current = item.key === activeNavKey ? ' aria-current="page"' : "";
      return `<li><a class="nav-link" href="${esc(item.href)}"${current}>${esc(item.label)}</a></li>`;
    })
    .join("");

  const mobileNavItems = [
    ...ui.nav,
    { key: "join", label: ui.cta_join.label, href: ui.cta_join.href },
    { key: "contact", label: ui.footer.contact_label, href: ui.footer.contact_href }
  ]
    .map((item, idx) => {
      const current = item.key === activeNavKey ? ' aria-current="page"' : "";
      const diamond = item.key === activeNavKey ? '<span class="diamond" aria-hidden="true"></span>' : "";
      return `<li><a class="mobile-nav-link" style="transition-delay:${idx * 40}ms" href="${esc(item.href)}"${current}>${diamond}<span>${esc(item.label)}</span></a></li>`;
    })
    .join("");

  const footerNavLinks = [
    ...ui.nav,
    { label: ui.cta_join.label, href: ui.cta_join.href },
    { label: ui.footer.contact_label, href: ui.footer.contact_href },
    { label: ui.footer.privacy_label, href: ui.footer.privacy_href }
  ]
    .map((item) => `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`)
    .join("");

  const footerSocialLinks = links.socials
    .map((s) => `<li><a href="${esc(s.url)}">${esc(s.label[lang])} ↗</a></li>`)
    .join("");

  const copyrightLine = preview
    ? esc(ui.footer.copyright)
    : "© 2026";

  return `<!DOCTYPE html>
<html lang="${esc(lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(pageDescription)}">
  ${preview ? '<meta name="robots" content="noindex, nofollow">' : ""}
  <link rel="icon" href="/assets/brand/logo/mark-light.webp" type="image/webp">
  <link rel="canonical" href="${esc(baseUrl + canonicalPath)}">
  <link rel="alternate" hreflang="ne" href="${esc(baseUrl + altNePath)}">
  <link rel="alternate" hreflang="en" href="${esc(baseUrl + altEnPath)}">
  <link rel="alternate" hreflang="x-default" href="${esc(baseUrl + altNePath)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(pageTitle)}">
  <meta property="og:description" content="${esc(pageDescription)}">
  <meta property="og:url" content="${esc(baseUrl + canonicalPath)}">
  <meta property="og:image" content="${esc(baseUrl + "/assets/images/og-share.jpg")}">
  <meta property="og:locale" content="${lang === "ne" ? "ne_NP" : "en_US"}">
  <link rel="preload" href="/assets/fonts/AnekDevanagari.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/base.css">
  <link rel="stylesheet" href="/assets/css/layout.css">
  <link rel="stylesheet" href="/assets/css/components.css">
  <link rel="stylesheet" href="/assets/css/pages.css">
</head>
<body class="${isHome ? "is-home" : ""}">
  <a class="skip-link" href="#main">${esc(ui.skip_to_content)}</a>
  ${previewBanner}
  <header class="site-header" data-site-header>
    <div class="container header-inner">
      <a class="site-brand" href="${esc(homeHref)}">
        <img class="brand-lockup" src="/assets/brand/logo/horizontal-light.webp" alt="${esc(ui.site_name)}" width="200" height="77">
        <img class="brand-mark-mobile" src="/assets/brand/logo/mark-light.webp" alt="${esc(ui.site_name)}" width="33" height="38">
      </a>

      <nav class="desktop-nav" data-desktop-nav aria-label="${lang === "ne" ? "मुख्य मेनु" : "Primary navigation"}">
        <ul class="nav-list">
          ${navItems}
        </ul>
        <span class="nav-diamond" data-nav-diamond aria-hidden="true"></span>
      </nav>

      <div class="header-actions">
        <a class="lang-switch" data-lang-switch href="${esc(switchHref)}" hreflang="${lang === "ne" ? "en" : "ne"}" aria-label="${esc(ui.lang_switch.aria)}">${esc(ui.lang_switch.label)}</a>
        <a class="btn-accent header-join-desktop" href="${esc(ui.cta_join.href)}">${esc(ui.cta_join.label)}</a>
      </div>
    </div>
  </header>

  <main id="main">
    ${bodyHtml}
  </main>

  <div class="mobile-bottom-bar" data-mobile-bottom-bar ${isJoin ? "hidden" : ""}>
    <button class="mobile-menu-btn" type="button" data-menu-open aria-expanded="false" aria-controls="mobile-menu">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
      <span>${lang === "ne" ? "मेनु" : "Menu"}</span>
    </button>
    <a class="btn-accent" href="${esc(ui.cta_join.href)}">${esc(ui.cta_join.label)}</a>
  </div>

  <div class="mobile-menu-sheet" id="mobile-menu" data-mobile-drawer role="dialog" aria-modal="true" aria-label="${lang === "ne" ? "मोबाइल मेनु" : "Mobile navigation"}" hidden>
    <div class="mobile-menu-top">
      <a href="${esc(homeHref)}">
        <img src="/assets/brand/logo/horizontal-dark.webp" alt="${esc(ui.site_name)}" width="160" height="62" style="height:38px;width:auto;">
      </a>
      <button class="mobile-close-btn" type="button" data-menu-close aria-label="${esc(ui.menu_close)}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <line x1="5" y1="5" x2="19" y2="19"></line>
          <line x1="19" y1="5" x2="5" y2="19"></line>
        </svg>
      </button>
    </div>
    <nav aria-label="${lang === "ne" ? "मोबाइल मुख्य मेनु" : "Mobile primary navigation"}">
      <ul class="mobile-nav-list">
        ${mobileNavItems}
      </ul>
    </nav>
    <div class="mobile-menu-footer">
      <a class="lang-switch" style="color:var(--cream);border-color:var(--rule-dark);" data-lang-switch href="${esc(switchHref)}" hreflang="${lang === "ne" ? "en" : "ne"}">${esc(ui.lang_switch.aria)}</a>
      <div style="display:flex;gap:12px;font-size:0.875rem;">
        ${links.socials.slice(0, 4).map((s) => `<a href="${esc(s.url)}">${esc(s.label[lang])}</a>`).join("")}
      </div>
    </div>
  </div>

  <div class="site-footer-wrap">
    <div class="woven-strip" aria-hidden="true"></div>
    <footer class="site-footer band-ink">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${esc(homeHref)}">
              <img class="footer-lockup" src="/assets/brand/logo/horizontal-dark.webp" alt="${esc(ui.site_name)}" width="200" height="77">
            </a>
            <p class="footer-tagline">Independent Candidate • Kathmandu Metropolitan City Mayor</p>
            <p class="footer-hashtag">#Sumana4KTM</p>
            ${preview ? `<p class="footer-tagline" style="margin-top:12px;opacity:0.75;">${esc(ui.footer.pending_note)}</p>` : ""}
          </div>
          <div>
            <h2 class="footer-heading">${esc(ui.footer.nav_heading)}</h2>
            <ul class="footer-links">
              ${footerNavLinks}
            </ul>
          </div>
          <div>
            <h2 class="footer-heading">${esc(ui.footer.connect_heading)}</h2>
            <ul class="footer-links">
              ${footerSocialLinks}
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${copyrightLine}</span>
          <a href="${esc(ui.footer.privacy_href)}">${esc(ui.footer.privacy_label)}</a>
        </div>
      </div>
    </footer>
  </div>

  <script src="/assets/js/main.js" defer></script>
  <script src="/assets/js/forms.js" defer></script>
</body>
</html>
`;
}

module.exports = { esc, unverifiedBadge, ARROW_ICON, renderLayout };
