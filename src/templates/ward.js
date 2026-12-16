const { esc, ARROW_ICON } = require("./layout");

function renderWard({ lang, ui, ward }) {
  const wardBase = lang === "ne" ? "/wards/" : "/en/wards/";
  const homeUrl = lang === "ne" ? "/" : "/en/";
  const joinUrl = ui.cta_join.href + `?ward=${ward.id}#volunteer-form`;

  const prevId = ward.id > 1 ? ward.id - 1 : 32;
  const nextId = ward.id < 32 ? ward.id + 1 : 1;
  const prevSlug = `ward-${String(prevId).padStart(2, "0")}`;
  const nextSlug = `ward-${String(nextId).padStart(2, "0")}`;

  const statsHtml = ward.stats
    .map(
      (s) => `
      <div class="metric-card">
        <div class="metric-value">${esc(s.value)}</div>
        <div class="metric-label">${esc(s.label[lang])}</div>
      </div>`
    )
    .join("");

  const prioritiesHtml = ward.priorities
    .map(
      (p) => `
      <article class="record-card">
        <h3>${esc(p.title[lang])}</h3>
        <p>${esc(p.summary[lang])}</p>
      </article>`
    )
    .join("");

  return `
    <section class="page-hero motif-lattice">
      <div class="container">
        <p class="hero-role">${lang === "ne" ? "काठमाडौं महानगरपालिका" : "Kathmandu Metropolitan City"}</p>
        <h1>${esc(ward.name[lang])}</h1>
        <p>${esc(ward.area_note[lang])}</p>
        <div class="hero-actions" style="margin-top: 1.5rem;">
          <a class="btn btn-primary" href="${esc(joinUrl)}">${lang === "ne" ? "यस वडामा सहभागी हुनुहोस्" : "Share priority for this ward"} ${ARROW_ICON}</a>
          <a class="btn btn-secondary" href="${esc(homeUrl)}#vision-heading">${lang === "ne" ? "काठमाडौं नक्सामा फर्कनुहोस्" : "Back to Kathmandu map"}</a>
        </div>
      </div>
    </section>

    <section class="band band-dark">
      <div class="container">
        <div class="metrics-grid">
          ${statsHtml}
        </div>
      </div>
    </section>

    <section class="band">
      <div class="container">
        <div class="section-header">
          <h2>${lang === "ne" ? "वडागत प्राथमिकताहरू (तयारी क्रममा)" : "Ward Priorities (To Be Confirmed)"}</h2>
        </div>
        <div class="record-cards" style="grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));">
          ${prioritiesHtml}
        </div>
      </div>
    </section>

    <section class="band band-skylight">
      <div class="container map-section-grid">
        <div>
          <h2>${lang === "ne" ? "नक्सामा स्थान" : "Ward on the Kathmandu Map"}</h2>
          <p class="section-lead">${lang === "ne" ? "अन्य वडा हेर्न नक्सामा क्लिक गर्नुहोस् वा तलको बटन प्रयोग गर्नुहोस्।" : "Click another ward on the map or use the navigation below."}</p>
          <div class="hero-actions" style="margin-top: 1.5rem;">
            <a class="btn btn-secondary" href="${esc(wardBase + prevSlug + "/")}">← ${lang === "ne" ? `वडा ${prevId}` : `Ward ${prevId}`}</a>
            <a class="btn btn-secondary" href="${esc(wardBase + nextSlug + "/")}">${lang === "ne" ? `वडा ${nextId}` : `Ward ${nextId}`} →</a>
          </div>
        </div>
        <div class="map-stage" data-ward-map-container data-ward-base="${esc(wardBase)}" data-active-ward="${ward.id}">
          <div class="map-tooltip" data-map-tooltip hidden></div>
          <svg class="ward-svg" data-ward-svg viewBox="0 0 600 440" role="img" aria-label="${esc(ward.name[lang])}"></svg>
        </div>
      </div>
    </section>
  `;
}

module.exports = { renderWard };
