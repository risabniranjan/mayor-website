const { esc, unverifiedBadge, ARROW_ICON } = require("./layout");

function renderAbout({ lang, ui, profile, preview }) {
  const filterVerified = (arr) => (preview ? arr : arr.filter((i) => i.verified === true));

  const valuesHtml = filterVerified(profile.values)
    .map(
      (v, idx) => `
      <li class="value-item">
        <span class="status-label" style="margin-bottom:8px;"><span class="diamond" aria-hidden="true"></span>0${idx + 1}</span>
        <h3>${esc(v[lang])}</h3>
      </li>`
    )
    .join("");

  const eduHtml = filterVerified(profile.education)
    .map(
      (e) => `
      <div class="news-row">
        <h3>${esc(e.qualification[lang])} ${unverifiedBadge(ui, e.verified)}</h3>
        <p class="news-meta">${esc(e.institution[lang])}</p>
      </div>`
    )
    .join("");

  const timelineHtml = filterVerified(profile.timeline)
    .map(
      (t) => `
      <div class="news-row">
        <p class="news-meta">${esc(lang === "ne" ? t.date_ne : t.date)} ${unverifiedBadge(ui, t.verified)}</p>
        <h3>${esc(t.milestone[lang])}</h3>
        <a class="more-link" href="${esc(t.source)}">${esc(ui.work_section.source_label)} ↗</a>
      </div>`
    )
    .join("");

  return `
    <section class="page-hero motif-lattice">
      <div class="container">
        <h1>${esc(profile.short_story.heading[lang])}</h1>
        <p>${esc(profile.short_story.summary[lang])}</p>
      </div>
    </section>

    <section class="band">
      <div class="container">
        <h2 style="margin-bottom: 1.5rem;">${lang === "ne" ? "मूल्य र दृष्टिकोण" : "Values"}</h2>
        <ul class="values-grid">
          ${valuesHtml}
        </ul>
      </div>
    </section>

    <section class="band band-tinted">
      <div class="container news-events-grid">
        <div>
          <h2 style="margin-bottom: 1rem;">${lang === "ne" ? "समयरेखा (प्रमाणित मितिहरू)" : "Timeline (Dated Milestones)"}</h2>
          ${timelineHtml}
        </div>
        <div>
          <h2 style="margin-bottom: 1rem;">${lang === "ne" ? "शिक्षा" : "Education"}</h2>
          ${eduHtml}
        </div>
      </div>
    </section>
  `;
}

function renderVision({ lang, ui, vision, wards }) {
  const wardBase = lang === "ne" ? "/wards/" : "/en/wards/";
  const wardTiles = wards.wards
    .map((w) => `<a class="ward-tile" style="text-decoration:none;" href="${esc(wardBase + w.slug + "/")}">${esc(w.number_label)}</a>`)
    .join("");

  return `
    <section class="home-section" style="padding-bottom:var(--space-8);">
      <div class="container">
        <h1>${esc(vision.holding.heading[lang])}</h1>
        <p style="margin-top:var(--space-4);font-size:var(--text-lead);color:var(--ink-muted);">${esc(vision.holding.message[lang])}</p>
        <div style="margin-top:var(--space-6);">
          <a class="btn-primary" href="${esc(ui.cta_join.href + "#volunteer-form")}">${esc(vision.holding.cta[lang])} ${ARROW_ICON}</a>
        </div>
        <div class="woven-strip" style="margin-top:var(--space-8);"></div>
      </div>
    </section>
    <section class="home-section" style="padding-top:0;">
      <div class="container wards-layout">
        <div>
          <h2>${esc(vision.holding.wards_label[lang])}</h2>
          <p style="margin-top:var(--space-2);margin-bottom:var(--space-6);color:var(--ink-muted);">${esc(vision.holding.wards_hint[lang])}</p>
          <div class="ward-tiles-grid">${wardTiles}</div>
        </div>
        <div>
          <div class="map-stage" data-ward-map-container data-ward-base="${esc(wardBase)}">
            <div class="map-tooltip" data-map-tooltip hidden></div>
            <svg class="ward-svg" data-ward-svg viewBox="0 0 600 440" role="img" aria-label="${lang === "ne" ? "काठमाडौं महानगरपालिकाका ३२ वडा" : "Kathmandu Metropolitan City 32 wards"}"></svg>
            <p style="font-size:0.75rem;color:var(--ink-muted);margin-top:8px;">© OpenStreetMap contributors</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderWork({ lang, ui, work, preview }) {
  const filterVerified = (arr) => (preview ? arr : arr.filter((i) => i.verified === true));
  const workPath = lang === "ne" ? "/work/" : "/en/work/";
  const items = filterVerified(work.records);

  const cards = items
    .map((item) => {
      const cat = ui.work_section.categories[item.category] || item.category;
      const st = ui.work_section.statuses[item.status] || item.status;
      return `
        <article class="work-arch-card" data-work-item data-category="${esc(item.category)}">
          <a class="work-arch-media" href="${esc(workPath + item.slug + "/")}">
            <img src="${esc(item.image)}" alt="${esc(item.title[lang])}" loading="lazy">
          </a>
          <div class="work-badges">
            <span class="work-badge">${esc(cat)}</span>
            <span class="work-badge"><span class="diamond" aria-hidden="true"></span>${esc(st)}</span>
            ${unverifiedBadge(ui, item.verified)}
          </div>
          <h3><a href="${esc(workPath + item.slug + "/")}">${esc(item.title[lang])}</a></h3>
          <p style="color:var(--ink-muted);">${esc(item.summary[lang])}</p>
          <div style="display:flex;justify-content:space-between;font-size:var(--text-meta);font-weight:700;">
            <span>${esc(item.date_label[lang])}</span>
            <a href="${esc(item.source)}">${esc(ui.work_section.source_label)} ↗</a>
          </div>
        </article>`;
    })
    .join("");

  const priorities = filterVerified(work.parliamentary_priorities)
    .map((p) => `<li class="news-row"><h3>${esc(p[lang])}</h3></li>`)
    .join("");

  const counts = {
    all: items.length,
    civic: items.filter((i) => i.category === "civic").length,
    ministry: items.filter((i) => i.category === "ministry").length,
    parliament: items.filter((i) => i.category === "parliament").length,
    initiatives: items.filter((i) => i.category === "initiatives").length
  };

  return `
    <section class="page-hero">
      <div class="container">
        <h1>${esc(ui.work_section.heading)}</h1>
        <p style="margin-top:var(--space-3);color:var(--ink-muted);">${esc(ui.work_section.lead)}</p>
      </div>
    </section>
    <section class="band">
      <div class="container">
        <div class="filter-bar" role="group" aria-label="${lang === "ne" ? "श्रेणी छान्नुहोस्" : "Filter by category"}">
          <button class="filter-btn" type="button" data-filter-btn="all" aria-pressed="true">${lang === "ne" ? "सबै" : "All"} (${counts.all})</button>
          <button class="filter-btn" type="button" data-filter-btn="civic" aria-pressed="false">${esc(ui.work_section.categories.civic)} (${counts.civic})</button>
          <button class="filter-btn" type="button" data-filter-btn="ministry" aria-pressed="false">${esc(ui.work_section.categories.ministry)} (${counts.ministry})</button>
          <button class="filter-btn" type="button" data-filter-btn="parliament" aria-pressed="false">${esc(ui.work_section.categories.parliament)} (${counts.parliament})</button>
          <button class="filter-btn" type="button" data-filter-btn="initiatives" aria-pressed="false">${esc(ui.work_section.categories.initiatives)} (${counts.initiatives})</button>
        </div>
        <div class="work-arch-grid">${cards}</div>
      </div>
    </section>
    <section class="band band-tinted" id="parliamentary-priorities">
      <div class="container">
        <h2>${lang === "ne" ? "संसदीय कार्यकालका प्राथमिकताहरू (सन्दर्भका लागि)" : "Parliamentary-Period Priorities (Not Mayoral Promises)"}</h2>
        <ul>${priorities}</ul>
      </div>
    </section>
  `;
}

function renderWorkDetail({ lang, ui, item }) {
  const workPath = lang === "ne" ? "/work/" : "/en/work/";
  return `
    <section class="page-hero">
      <div class="container">
        <p class="hero-role">${esc(ui.work_section.categories[item.category] || item.category)} · ${esc(ui.work_section.statuses[item.status] || item.status)} ${unverifiedBadge(ui, item.verified)}</p>
        <h1>${esc(item.title[lang])}</h1>
        <p>${esc(item.date_label[lang])}</p>
      </div>
    </section>
    <section class="band">
      <div class="container">
        <p style="font-size: var(--text-lead); margin-bottom: 1.5rem;">${esc(item.summary[lang])}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${esc(item.source)}">${esc(ui.work_section.source_label)} ↗</a>
          <a class="btn btn-secondary" href="${esc(workPath)}">← ${esc(ui.work_section.all_link)}</a>
        </div>
      </div>
    </section>
  `;
}

function renderNews({ lang, ui, news, preview }) {
  const items = preview ? news.items : news.items.filter((i) => i.verified === true);
  const galleryPath = lang === "ne" ? "/news/gallery/" : "/en/news/gallery/";
  const rows = items
    .map(
      (item) => `
      <article class="news-row">
        <p class="news-meta">${esc(item.date_label[lang])} · ${esc(item.outlet[lang])} ${unverifiedBadge(ui, item.verified)}</p>
        <h3><a href="${esc(item.source)}">${esc(item.title[lang])}</a></h3>
        <p style="color: var(--muted); margin-top: 0.4rem;">${esc(item.summary[lang])}</p>
      </article>`
    )
    .join("");

  return `
    <section class="page-hero motif-lattice">
      <div class="container">
        <h1>${esc(ui.news_section.heading)}</h1>
        <div class="hero-actions" style="margin-top: 1.25rem;">
          <a class="btn btn-secondary" href="${esc(galleryPath)}">${lang === "ne" ? "फोटो ग्यालरी हेर्नुहोस्" : "View Photo Gallery"} ${ARROW_ICON}</a>
        </div>
      </div>
    </section>
    <section class="band">
      <div class="container">${rows}</div>
    </section>
  `;
}

function renderGallery({ lang, ui, gallery, preview }) {
  const items = preview ? gallery.items : gallery.items.filter((i) => i.verified === true);
  const cards = items
    .map(
      (g) => `
      <figure class="gallery-card">
        <img src="${esc(g.src)}" alt="${esc(lang === "ne" ? g.alt_ne : g.alt_en)}" loading="lazy">
        <figcaption class="gallery-caption">${esc(lang === "ne" ? g.caption_ne : g.caption_en)} ${unverifiedBadge(ui, g.verified)}</figcaption>
      </figure>`
    )
    .join("");

  const empty = `<p class="section-lead">${lang === "ne" ? "प्रकाशनका लागि प्रमाणित तस्वीरहरू अभियानबाट थपिने क्रममा छन्।" : "Verified campaign photographs will appear here once permissions and credits are confirmed."}</p>`;

  return `
    <section class="page-hero">
      <div class="container">
        <h1>${lang === "ne" ? "फोटो ग्यालरी" : "Photo Gallery"}</h1>
      </div>
    </section>
    <section class="band">
      <div class="container">
        ${items.length ? `<div class="gallery-grid">${cards}</div>` : empty}
      </div>
    </section>
  `;
}

function renderEvents({ lang, events, links }) {
  const socials = links.socials
    .map((s) => `<a class="btn btn-secondary" href="${esc(s.url)}">${esc(s.label[lang])}</a>`)
    .join("");

  return `
    <section class="page-hero motif-lattice">
      <div class="container">
        <h1>${esc(events.empty_state.heading[lang])}</h1>
        <p>${esc(events.empty_state.message[lang])}</p>
      </div>
    </section>
    <section class="band">
      <div class="container">
        <div class="hero-actions">${socials}</div>
      </div>
    </section>
  `;
}

function renderGetInvolved({ lang, ui }) {
  const wardOpts = Array.from({ length: 32 }, (_, i) => `<option value="${i + 1}">${lang === "ne" ? `वडा ${i + 1}` : `Ward ${i + 1}`}</option>`).join("");
  return `
    <section class="page-hero motif-lattice">
      <div class="container">
        <h1>${esc(ui.join_band.heading)}</h1>
        <p>${esc(ui.join_band.body)}</p>
      </div>
    </section>
    <section class="band" id="volunteer-form">
      <div class="container">
        <form class="form-card form-grid" data-campaign-form novalidate>
          <div class="form-row-2">
            <div class="field">
              <label for="v-name">${lang === "ne" ? "पूरा नाम *" : "Full Name *"}</label>
              <input id="v-name" name="name" type="text" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="v-contact">${lang === "ne" ? "फोन वा इमेल *" : "Phone or Email *"}</label>
              <input id="v-contact" name="contact" type="text" autocomplete="email" required>
            </div>
          </div>
          <div class="field">
            <label for="v-ward">${lang === "ne" ? "वडा नं." : "Ward"}</label>
            <select id="v-ward" name="ward" data-ward-prefill>
              <option value="">${lang === "ne" ? "वडा छान्नुहोस्" : "Select ward"}</option>
              ${wardOpts}
              <option value="outside">${lang === "ne" ? "काठमाडौं महानगर बाहिर" : "Outside KMC"}</option>
            </select>
          </div>
          <div class="field">
            <label for="v-msg">${lang === "ne" ? "सन्देश वा सीप (ऐच्छिक)" : "Skills or message (optional)"}</label>
            <textarea id="v-msg" name="message" rows="4"></textarea>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <input id="v-consent" name="consent" type="checkbox" required style="width:20px;height:20px;accent-color:var(--orange);">
            <label for="v-consent" style="font-weight:600;">${lang === "ne" ? "सहभागिताका लागि सम्पर्क गर्न मञ्जुरी छ।" : "I consent to being contacted about volunteering."}</label>
          </div>
          <div class="notice-box" data-form-status hidden></div>
          <button class="btn-primary" type="submit">${esc(ui.join_band.button)} ${ARROW_ICON}</button>
        </form>
      </div>
    </section>
  `;
}

function renderContact({ lang, ui, links }) {
  const socials = links.socials
    .map((s) => `<a class="btn btn-ghost" href="${esc(s.url)}">${esc(s.label[lang])}</a>`)
    .join("");
  return `
    <section class="page-hero motif-lattice">
      <div class="container">
        <h1>${esc(ui.footer.contact_label)}</h1>
        <p>${esc(ui.footer.pending_note)}</p>
      </div>
    </section>
    <section class="band">
      <div class="container">
        <form class="form-card form-grid" data-campaign-form novalidate>
          <div class="form-row-2">
            <div class="field">
              <label for="c-name">${lang === "ne" ? "नाम *" : "Name *"}</label>
              <input id="c-name" name="name" type="text" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="c-email">${lang === "ne" ? "इमेल *" : "Email *"}</label>
              <input id="c-email" name="email" type="email" autocomplete="email" required>
            </div>
          </div>
          <div class="field">
            <label for="c-msg">${lang === "ne" ? "सन्देश *" : "Message *"}</label>
            <textarea id="c-msg" name="message" rows="4" required></textarea>
          </div>
          <div class="notice-box" data-form-status hidden></div>
          <button class="btn-primary" type="submit">${lang === "ne" ? "पठाउनुहोस्" : "Submit"} ${ARROW_ICON}</button>
        </form>
        <div class="hero-actions" style="margin-top: 2rem;">${socials}</div>
      </div>
    </section>
  `;
}

function renderPrivacy({ lang }) {
  return `
    <section class="page-hero">
      <div class="container">
        <h1>${lang === "ne" ? "गोपनीयता नीति (मस्यौदा)" : "Privacy Policy (Draft)"}</h1>
        <p>${lang === "ne" ? "हामी तपाईंको विवरण सहभागिताका लागि सम्पर्क गर्न मात्र प्रयोग गर्छौं। हामी विवरण बिक्री गर्दैनौं। कुनै पनि समयमा हटाउन अनुरोध गर्न सक्नुहुन्छ।" : "We use your details only to contact you about taking part. We do not sell them. Ask us to delete them at any time. (Campaign legal review pending.)"}</p>
      </div>
    </section>
  `;
}

module.exports = {
  renderAbout,
  renderVision,
  renderWork,
  renderWorkDetail,
  renderNews,
  renderGallery,
  renderEvents,
  renderGetInvolved,
  renderContact,
  renderPrivacy
};
