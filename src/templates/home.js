const { esc, unverifiedBadge, ARROW_ICON } = require("./layout");

function statusClass(status) {
  const s = String(status || "").toLowerCase();
  if (s === "done") return "tag-status-done";
  if (s === "initiated") return "tag-status-initiated";
  if (s === "raised") return "tag-status-raised";
  return "tag-status-proposed";
}

function renderHome({ lang, ui, profile, work, news, events, vision, wards, links, preview }) {
  const filterVerified = (arr) =>
    preview ? arr : arr.filter((item) => item.verified === true);

  const workPath = lang === "ne" ? "/work/" : "/en/work/";
  const newsPath = lang === "ne" ? "/news/" : "/en/news/";
  const aboutPath = lang === "ne" ? "/about/" : "/en/about/";
  const wardBase = lang === "ne" ? "/wards/" : "/en/wards/";
  const joinPath = ui.cta_join.href;

  // Featured Work cards
  const featuredWork = filterVerified(work.records).filter(
    (r) => r.featured_home || (preview && !r.verified)
  );

  const workCardsHtml = featuredWork
    .map((item) => {
      const catLabel = ui.work_section.categories[item.category] || item.category;
      const stLabel = ui.work_section.statuses[item.status] || item.status;
      return `
        <article class="record-card reveal">
          <div class="record-meta">
            <span class="tag tag-category">${esc(catLabel)}</span>
            <span class="tag ${statusClass(item.status)}">${esc(stLabel)}</span>
            ${unverifiedBadge(ui, item.verified)}
          </div>
          <h3><a href="${esc(workPath + item.slug + "/")}">${esc(item.title[lang])}</a></h3>
          <p>${esc(item.summary[lang])}</p>
          <div class="record-card-footer">
            <span>${esc(item.date_label[lang])}</span>
            <a href="${esc(item.source)}">${esc(ui.work_section.source_label)} ↗</a>
          </div>
        </article>`;
    })
    .join("");

  // Ward dropdown & mobile fallback chips
  const wardOptionsHtml = wards.wards
    .map((w) => `<option value="${esc(w.slug)}">${esc(w.name[lang])}</option>`)
    .join("");

  const wardChipsHtml = wards.wards
    .map(
      (w) =>
        `<a class="ward-chip" href="${esc(wardBase + w.slug + "/")}" aria-label="${esc(w.name[lang])}">${esc(w.number_label)}</a>`
    )
    .join("");

  // News: 1 lead + 3 rows
  const visibleNews = filterVerified(news.items);
  const leadNews = visibleNews.find((n) => n.lead) || visibleNews[0];
  const otherNews = visibleNews.filter((n) => n !== leadNews).slice(0, preview ? 4 : 3);

  const leadNewsHtml = leadNews
    ? `
      <article class="news-lead reveal">
        <p class="news-meta">${esc(leadNews.date_label[lang])} · ${esc(leadNews.outlet[lang])} ${unverifiedBadge(ui, leadNews.verified)}</p>
        <h3><a href="${esc(leadNews.source)}">${esc(leadNews.title[lang])}</a></h3>
        <p>${esc(leadNews.summary[lang])}</p>
        <a class="more-link" href="${esc(leadNews.source)}">${esc(ui.news_section.source_label)} ↗</a>
      </article>`
    : "";

  const newsRowsHtml = otherNews
    .map(
      (item) => `
      <article class="news-row reveal">
        <p class="news-meta">${esc(item.date_label[lang])} · ${esc(item.outlet[lang])} ${unverifiedBadge(ui, item.verified)}</p>
        <h3><a href="${esc(item.source)}">${esc(item.title[lang])}</a></h3>
      </article>`
    )
    .join("");

  // Events empty state or list
  const visibleEvents = filterVerified(events.events);
  const socialsHtml = links.socials
    .map((s) => `<li><a href="${esc(s.url)}">${esc(s.label[lang])}</a></li>`)
    .join("");

  const eventsBlockHtml =
    visibleEvents.length === 0
      ? `
        <aside class="events-box reveal" aria-labelledby="events-heading">
          <h2 id="events-heading">${esc(events.empty_state.heading[lang])}</h2>
          <p class="events-empty">${esc(events.empty_state.message[lang])}</p>
          <ul class="social-link-list">
            ${socialsHtml}
          </ul>
        </aside>`
      : "";

  // Story ward note
  const wardNote = profile.short_story.ward_note;
  const wardNoteHtml =
    preview || wardNote.verified
      ? `<p class="story-ward-note">${esc(wardNote[lang])} ${unverifiedBadge(ui, wardNote.verified)}</p>`
      : "";

  // Editorial marquee from verified values
  const marqueePhrases = profile.values.map((v) => v[lang]);
  const marqueeHtml = [...marqueePhrases, ...marqueePhrases]
    .map(
      (phrase) =>
        `<span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span><span>${esc(phrase)}</span></span>`
    )
    .join("");

  const heroTitleHtml =
    lang === "en"
      ? `Prosperity, <em>good governance</em> and transformation for Kathmandu`
      : `काठमाडौंको समृद्धि, <em>सुशासन</em> र रूपान्तरण`;

  return `
    <section class="hero motif-lattice" aria-labelledby="hero-heading">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="hero-role">${esc(profile.role[lang])}</p>
          <h1 class="hero-title" id="hero-heading">${heroTitleHtml}</h1>
          <p class="hero-intro">${esc(profile.intro[lang])}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${esc(ui.hero_primary.href)}">${esc(ui.hero_primary.label)} ${ARROW_ICON}</a>
            <a class="btn btn-secondary" href="${esc(ui.hero_secondary.href)}">${esc(ui.hero_secondary.label)}</a>
          </div>
        </div>
        <div class="hero-media">
          <div class="hero-portrait-frame">
            <img
              src="${esc(profile.hero_portrait.src)}"
              srcset="${esc(profile.hero_portrait.srcset)}"
              sizes="${esc(profile.hero_portrait.sizes)}"
              width="${profile.hero_portrait.width}"
              height="${profile.hero_portrait.height}"
              alt="${esc(profile.hero_portrait.alt[lang])}"
              decoding="async"
              fetchpriority="high"
            >
          </div>
        </div>
      </div>
    </section>

    <div class="marquee-band" aria-hidden="true">
      <div class="marquee-track">
        ${marqueeHtml}
      </div>
    </div>

    <section class="band band-tinted" aria-labelledby="story-heading">
      <div class="container story-grid">
        <div class="story-photo reveal">
          <img
            src="${esc(profile.short_story.photo.src)}"
            srcset="${esc(profile.short_story.photo.srcset)}"
            sizes="${esc(profile.short_story.photo.sizes)}"
            width="${profile.short_story.photo.width}"
            height="${profile.short_story.photo.height}"
            alt="${esc(profile.short_story.photo.alt[lang])}"
            loading="lazy"
            decoding="async"
          >
        </div>
        <div class="story-body reveal">
          <div class="section-kicker">
            <span class="section-numeral" aria-hidden="true">01</span>
            <h2 id="story-heading">${esc(profile.short_story.heading[lang])}</h2>
          </div>
          <p>${esc(profile.short_story.summary[lang])}</p>
          ${wardNoteHtml}
          <a class="btn btn-secondary story-cta" href="${esc(aboutPath)}">${esc(ui.story_link.label)} ${ARROW_ICON}</a>
        </div>
      </div>
    </section>

    <section class="band band-dark" aria-labelledby="metrics-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-kicker">
              <span class="section-numeral" aria-hidden="true">02</span>
              <h2 id="metrics-heading">${lang === "ne" ? "तथ्याङ्क र आधार (थपिने क्रममा)" : "Key Figures (Editable Space)"}</h2>
            </div>
            <p class="section-lead">${lang === "ne" ? "अभियानबाट प्रमाणित तथ्याङ्क उपलब्ध भएपछि यहाँ अद्यावधिक गरिनेछ।" : "Reserved space for campaign-verified figures — no unverified statistics are invented."}</p>
          </div>
        </div>
        <div class="metrics-grid">
          <div class="metric-card reveal">
            <div class="metric-value">TO BE FILLED</div>
            <div class="metric-label">${lang === "ne" ? "वडागत जनसंवाद" : "Ward Conversations"}</div>
            <div class="metric-note">${lang === "ne" ? "अभियानबाट पुष्टि भएपछि थपिने" : "Editable metric slot"}</div>
          </div>
          <div class="metric-card reveal">
            <div class="metric-value">TO BE FILLED</div>
            <div class="metric-label">${lang === "ne" ? "नागरिक सुझाव" : "Resident Submissions"}</div>
            <div class="metric-note">${lang === "ne" ? "अभियानबाट पुष्टि भएपछि थपिने" : "Editable metric slot"}</div>
          </div>
          <div class="metric-card reveal">
            <div class="metric-value">TO BE FILLED</div>
            <div class="metric-label">${lang === "ne" ? "स्वयंसेवक सञ्जाल" : "Ward Volunteers"}</div>
            <div class="metric-note">${lang === "ne" ? "अभियानबाट पुष्टि भएपछि थपिने" : "Editable metric slot"}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="band" aria-labelledby="work-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-kicker">
              <span class="section-numeral" aria-hidden="true">03</span>
              <h2 id="work-heading">${esc(ui.work_section.heading)}</h2>
            </div>
            <p class="section-lead">${esc(ui.work_section.lead)}</p>
          </div>
          <a class="more-link" href="${esc(workPath)}">${esc(ui.work_section.all_link)} ${ARROW_ICON}</a>
        </div>
        <div class="record-cards">
          ${workCardsHtml}
        </div>
      </div>
    </section>

    <section class="band band-skylight" aria-labelledby="vision-heading">
      <div class="container map-section-grid">
        <div class="reveal">
          <div class="section-kicker">
            <span class="section-numeral" aria-hidden="true">04</span>
            <h2 id="vision-heading">${esc(vision.holding.heading[lang])}</h2>
          </div>
          <p class="section-lead">${esc(vision.holding.message[lang])}</p>
          <p style="margin-top: 1rem;">${esc(vision.holding.wards_hint[lang])}</p>
          <div class="map-controls" style="margin-top: 1.5rem;">
            <label class="sr-only" for="ward-jump-select">${esc(vision.holding.wards_label[lang])}</label>
            <select class="map-select" id="ward-jump-select" data-ward-select data-ward-base="${esc(wardBase)}">
              <option value="">${lang === "ne" ? "वडा छान्नुहोस् (१–३२)..." : "Jump to a ward (1–32)..."}</option>
              ${wardOptionsHtml}
            </select>
            <a class="btn btn-dark" href="${esc(joinPath + "#volunteer-form")}">${esc(vision.holding.cta[lang])} ${ARROW_ICON}</a>
          </div>
          <div class="ward-fallback-list" aria-label="${lang === "ne" ? "वडा सूची" : "Ward directory"}">
            ${wardChipsHtml}
          </div>
        </div>

        <div class="map-stage reveal" data-ward-map-container data-ward-base="${esc(wardBase)}">
          <div class="map-toolbar">
            <button class="map-tool-btn" type="button" data-map-zoom="in" aria-label="${lang === "ne" ? "नक्सा ठूलो बनाउनुहोस्" : "Zoom in"}">+</button>
            <button class="map-tool-btn" type="button" data-map-zoom="out" aria-label="${lang === "ne" ? "नक्सा सानो बनाउनुहोस्" : "Zoom out"}">−</button>
            <button class="map-tool-btn" type="button" data-map-zoom="reset" aria-label="${lang === "ne" ? "नक्सा रिसेट गर्नुहोस्" : "Reset map"}">↺</button>
          </div>
          <div class="map-tooltip" data-map-tooltip hidden></div>
          <svg class="ward-svg" data-ward-svg viewBox="0 0 600 440" role="img" aria-label="${lang === "ne" ? "काठमाडौं महानगरपालिकाका ३२ वडाको अन्तरक्रियात्मक नक्सा" : "Interactive map of Kathmandu Metropolitan City 32 wards"}"></svg>
        </div>
      </div>
    </section>

    <section class="band" aria-labelledby="news-heading">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">
            <span class="section-numeral" aria-hidden="true">05</span>
            <h2 id="news-heading">${esc(ui.news_section.heading)}</h2>
          </div>
          <a class="more-link" href="${esc(newsPath)}">${esc(ui.news_section.all_link)} ${ARROW_ICON}</a>
        </div>
        <div class="news-events-grid">
          <div>
            ${leadNewsHtml}
            ${newsRowsHtml}
          </div>
          ${eventsBlockHtml}
        </div>
      </div>
    </section>

    <section class="band band-cornhusk" aria-labelledby="join-heading">
      <div class="container join-flex reveal">
        <div>
          <h2 id="join-heading">${esc(ui.join_band.heading)}</h2>
          <p>${esc(ui.join_band.body)}</p>
        </div>
        <a class="btn btn-primary" href="${esc(joinPath)}">${esc(ui.join_band.button)} ${ARROW_ICON}</a>
      </div>
    </section>
  `;
}

module.exports = { renderHome };
