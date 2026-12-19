const { esc, ARROW_ICON } = require("./layout");

function toDevanagariNum(n) {
  const map = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return String(n).replace(/\d/g, (d) => map[Number(d)]);
}

/**
 * Renders a lean Ward page per ROADMAP_v2.md §5.5:
 * No metrics, no invented priorities, no TO BE FILLED.
 */
function renderWard({ lang, ui, ward }) {
  const isNe = lang === "ne";
  const wardBase = isNe ? "/wards/" : "/en/wards/";
  const homeUrl = isNe ? "/" : "/en/";
  const joinUrl = `${ui.cta_join.href}?ward=${ward.id}#volunteer-form`;
  const numLabel = isNe ? toDevanagariNum(ward.id) : String(ward.id);

  const prevId = ward.id > 1 ? ward.id - 1 : 32;
  const nextId = ward.id < 32 ? ward.id + 1 : 1;
  const prevSlug = `ward-${String(prevId).padStart(2, "0")}`;
  const nextSlug = `ward-${String(nextId).padStart(2, "0")}`;

  return `
    <section class="home-section" style="padding-bottom:var(--space-8);">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:16px;">
          <h1>${esc(ward.name[lang])}</h1>
          <span style="font-family:var(--font-heading);font-size:clamp(3rem,6vw,5rem);font-weight:800;line-height:1;color:var(--orange-text);">${esc(numLabel)}</span>
        </div>
        <div class="woven-strip" style="margin-top:var(--space-6);"></div>
      </div>
    </section>

    <section class="home-section" style="padding-top:0;">
      <div class="container wards-layout">
        <div>
          <div class="map-stage" data-ward-map-container data-ward-base="${esc(wardBase)}" data-active-ward="${ward.id}">
            <div class="map-tooltip" data-map-tooltip hidden></div>
            <svg class="ward-svg" data-ward-svg viewBox="0 0 600 440" role="img" aria-label="${esc(ward.name[lang])}"></svg>
            <p style="font-size:0.75rem;color:var(--ink-muted);margin-top:8px;">© OpenStreetMap contributors</p>
          </div>
        </div>

        <div>
          <p style="font-size:var(--text-lead);color:var(--ink-muted);margin-bottom:var(--space-6);">
            ${isNe ? "यस वडाका लागि स्थानीय सुझाव वा समस्या पठाउनुहोस्।" : "Share what needs to change in this ward."}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">
            <a class="btn-primary" href="${esc(joinUrl)}">${isNe ? `वडा ${numLabel} बारे सुझाव दिनुहोस्` : `Tell us about ward ${ward.id}`}</a>
            <a class="link-arrow" href="${esc(homeUrl)}#vision-heading"><span>${isNe ? "काठमाडौं नक्सामा फर्कनुहोस्" : "Back to Kathmandu map"}</span>${ARROW_ICON}</a>
          </div>

          <hr class="rule" style="margin-block:var(--space-8);">

          <div style="display:flex;justify-content:space-between;gap:16px;">
            <a class="link-arrow" href="${esc(wardBase + prevSlug + "/")}">← ${isNe ? `वडा ${toDevanagariNum(prevId)}` : `Ward ${prevId}`}</a>
            <a class="link-arrow" href="${esc(wardBase + nextSlug + "/")}">${isNe ? `वडा ${toDevanagariNum(nextId)}` : `Ward ${nextId}`} →</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

module.exports = { renderWard };
