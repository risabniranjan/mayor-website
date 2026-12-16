function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function unverifiedBadge(ui, isVerified) {
  if (isVerified) return "";
  return `<span class="badge-unverified">${esc(ui.unverified_badge)}</span>`;
}

const ARROW_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;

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
  const baseUrl = "https://sumanashrestha.com.np";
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
    { key: "contact", label: ui.footer.contact_label, href: ui.footer.contact_href }
  ]
    .map((item) => {
      const current = item.key === activeNavKey ? ' aria-current="page"' : "";
      return `<li><a class="mobile-nav-link" href="${esc(item.href)}"${current}>${esc(item.label)}</a></li>`;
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
    .map((s) => `<li><a href="${esc(s.url)}">${esc(s.label[lang])}</a></li>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="${esc(lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(pageDescription)}">
  <link rel="icon" href="/assets/icons/favicon.svg" type="image/svg+xml">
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
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Devanagari:wght@600;700&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,600&family=Mukta:wght@400;600;700&display=swap">
  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/base.css">
  <link rel="stylesheet" href="/assets/css/components.css">
</head>
<body>
  <div class="scroll-progress" aria-hidden="true"><div class="scroll-progress-bar" data-scroll-progress></div></div>
  <a class="skip-link" href="#main">${esc(ui.skip_to_content)}</a>
  ${previewBanner}
  <header class="site-header" data-site-header>
    <div class="container header-inner">
      <a class="site-brand" href="${lang === "ne" ? "/" : "/en/"}">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>${esc(ui.site_name)}</span>
      </a>

      <nav class="desktop-nav" aria-label="${lang === "ne" ? "मुख्य मेनु" : "Primary navigation"}">
        <ul class="nav-list">
          ${navItems}
        </ul>
      </nav>

      <div class="header-actions">
        <a class="lang-switch" href="${esc(ui.lang_switch.href)}" hreflang="${lang === "ne" ? "en" : "ne"}" aria-label="${esc(ui.lang_switch.aria)}">${esc(ui.lang_switch.label)}</a>
        <a class="btn btn-primary header-join-desktop" href="${esc(ui.cta_join.href)}">${esc(ui.cta_join.label)} ${ARROW_ICON}</a>
        <button class="menu-toggle" type="button" data-menu-open aria-expanded="false" aria-controls="mobile-menu" aria-label="${esc(ui.menu_open)}">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobile-menu" data-mobile-drawer role="dialog" aria-modal="true" aria-label="${lang === "ne" ? "मोबाइल मेनु" : "Mobile navigation"}" hidden>
    <div class="mobile-drawer-top">
      <span class="site-brand">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>${esc(ui.site_name)}</span>
      </span>
      <button class="menu-toggle" type="button" data-menu-close aria-label="${esc(ui.menu_close)}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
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
    <div class="mobile-drawer-footer">
      <a class="btn btn-primary" href="${esc(ui.cta_join.href)}">${esc(ui.cta_join.label)} ${ARROW_ICON}</a>
      <a class="lang-switch" href="${esc(ui.lang_switch.href)}" hreflang="${lang === "ne" ? "en" : "ne"}">${esc(ui.lang_switch.aria)}</a>
    </div>
  </div>

  <main id="main">
    ${bodyHtml}
  </main>

  <button class="back-to-top" type="button" data-back-to-top aria-label="${lang === "ne" ? "माथि जानुहोस्" : "Back to top"}">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  </button>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <p><strong>${esc(ui.site_name)}</strong></p>
          <p class="footer-note">${esc(ui.footer.tagline)}</p>
          <p class="footer-note">${esc(ui.footer.pending_note)}</p>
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
        <span>${esc(ui.footer.copyright)}</span>
        <a href="${esc(ui.footer.privacy_href)}">${esc(ui.footer.privacy_label)}</a>
      </div>
    </div>
  </footer>

  <script src="/assets/js/main.js" defer></script>
  <script src="/assets/js/forms.js" defer></script>
</body>
</html>
`;
}

module.exports = { esc, unverifiedBadge, ARROW_ICON, renderLayout };
