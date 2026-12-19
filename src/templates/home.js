const { esc, unverifiedBadge, ARROW_ICON } = require("./layout");

/** Converts Latin digits to Devanagari numerals for Nepali pages. */
function toDevanagariNum(n) {
  const map = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return String(n).replace(/\d/g, (d) => map[Number(d)]);
}

/**
 * Renders the Stage 3 Home page per ROADMAP_v2.md §5.1.
 */
function renderHome({ lang, ui, profile, work, news, events, vision, wards, links, preview }) {
  const isNe = lang === "ne";
  const filterVerified = (arr) => (preview ? arr : arr.filter((item) => item.verified === true));

  const workPath = isNe ? "/work/" : "/en/work/";
  const newsPath = isNe ? "/news/" : "/en/news/";
  const aboutPath = isNe ? "/about/" : "/en/about/";
  const wardBase = isNe ? "/wards/" : "/en/wards/";
  const joinPath = ui.cta_join.href;

  // Hero portrait: 1st photo from photo gallery (sumana-singhadurbar.webp) in signature arch frame
  const heroMediaHtml = `
      <div class="home-hero-media">
        <div class="arch-frame">
          <img src="/assets/images/sumana-singhadurbar.webp" alt="${esc(profile.hero_portrait.alt[lang])}" width="395" height="600" fetchpriority="high" decoding="async">
        </div>
      </div>`;

  // 4 Story chapters (ward 26 residence line excluded)
  const chapters = [
    {
      date: isNe ? "२०७२ (सन् २०१५)" : "2015",
      title: isNe ? "भूकम्प प्रतिकार्य र नेपाल फिर्ती" : "Returning to Nepal",
      text: isNe
        ? "तालिमले व्यवस्थापन परामर्शदाता र रुचिले उद्यमी सुमना श्रेष्ठ विदेशमा वित्त र परामर्श क्षेत्रमा काम गरेपछि २०७२ मा भूकम्प राहत कार्यका लागि नेपाल फर्किइन् र यतै बसिन्।"
        : "Trained as a management consultant and having worked in finance and consulting abroad, she returned to Nepal in 2015 for earthquake relief and stayed."
    },
    {
      date: isNe ? "नागरिक अभियान" : "Civic organising",
      title: isNe ? "काष्ठमण्डप र रानीपोखरी संरक्षण" : "Kasthamandap & Rani Pokhari",
      text: isNe
        ? "उनले काष्ठमण्डप पुनर्निर्माण समितिको कार्यालय व्यवस्थापन र रानीपोखरी संरक्षणजस्ता स्थानीय सम्पदा र नागरिक अभियानहरूको अगुवाइ गरिन्।"
        : "She chaired office management for Kasthamandap Reconstruction and served on the Save Rani Pokhari management sub-committee alongside civic relief campaigns."
    },
    {
      date: isNe ? "२०७९ – २०८१" : "2022 – 2024",
      title: isNe ? "संघीय संसद् र शिक्षा मन्त्रालय" : "Parliament & the Ministry",
      text: isNe
        ? "दोस्रो संघीय संसद्‍मा सांसदका रूपमा उनले संसदीय क्यालेन्डर र विधेयक मन्थनको पैरवी गरिन्, र शिक्षा, विज्ञान तथा प्रविधि मन्त्रीका रूपमा मन्त्रालयको नेतृत्व गरिन्।"
        : "In the second Federal Parliament she advocated for a parliamentary calendar and Bill Hackathon, and served as Minister of Education, Science and Technology."
    },
    {
      date: isNe ? "१८ नोभेम्बर २०२६" : "18 November 2026",
      title: isNe ? "काठमाडौं महानगरको नेतृत्वका लागि" : "Running for Mayor of Kathmandu",
      text: isNe
        ? "आफ्नो जीवन र कर्मबाट आर्जन गरेको ज्ञान, सीप, अनुभव र विज्ञता अब काठमाडौंको समृद्धि, सुशासन र रूपान्तरणका लागि समर्पित गर्दै मेयर पदमा उम्मेदवारी घोषणा गरिन्।"
        : "She announced her candidacy for Mayor of Kathmandu Metropolitan City, dedicating her experience to Kathmandu's prosperity, good governance and transformation."
    }
  ];

  const chaptersHtml = chapters
    .map(
      (c) => `
      <article class="story-chapter">
        <p class="story-chapter-date">${esc(c.date)}</p>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.text)}</p>
      </article>`
    )
    .join("");

  // 3 Featured Record rows (editorial list, hover/focus photo reveal)
  const featuredWork = filterVerified(work.records).filter((r) => r.featured_home).slice(0, 3);
  const recordRowsHtml = featuredWork
    .map((item) => {
      const stLabel = ui.work_section.statuses[item.status] || item.status;
      return `
        <article class="record-row">
          <div>
            <p class="news-meta">${esc(item.date_label[lang])}</p>
            <span class="status-label"><span class="diamond" aria-hidden="true"></span>${esc(stLabel)}</span>
          </div>
          <div>
            <h3><a href="${esc(workPath + item.slug + "/")}">${esc(item.title[lang])}</a></h3>
            <p style="margin-top:6px;color:var(--ink-muted);">${esc(item.summary[lang])}</p>
            <a class="link-arrow" href="${esc(workPath + item.slug + "/")}" style="margin-top:6px;">
              <span>${isNe ? "पढ्नुहोस्" : "Read"}</span>${ARROW_ICON}
            </a>
          </div>
          <img class="record-thumb" src="${esc(item.image)}" alt="" width="180" height="135" loading="lazy">
        </article>`;
    })
    .join("");

  // 32-ward tiles + select
  const wardTilesHtml = wards.wards
    .map((w) => {
      const label = isNe ? toDevanagariNum(w.id) : String(w.id);
      return `<button class="ward-tile" type="button" data-ward-tile="${w.id}" data-ward-slug="${esc(w.slug)}" aria-pressed="${w.id === 1 ? "true" : "false"}">${esc(label)}</button>`;
    })
    .join("");

  const wardOptionsHtml = wards.wards
    .map((w) => `<option value="${w.id}">${esc(w.name[lang])}</option>`)
    .join("");

  // News: 1 lead + 3 rows
  const visibleNews = filterVerified(news.items);
  const leadNews = visibleNews.find((n) => n.lead) || visibleNews[0];
  const otherNews = visibleNews.filter((n) => n !== leadNews).slice(0, 3);

  const leadNewsHtml = leadNews
    ? `
      <article style="padding-bottom:var(--space-6);border-bottom:1px solid var(--rule);">
        <p class="news-meta">${esc(leadNews.date_label[lang])} · ${esc(leadNews.outlet[lang])} ${unverifiedBadge(ui, leadNews.verified)}</p>
        <h3 style="font-size:var(--text-h2);margin-bottom:var(--space-3);"><a href="${esc(leadNews.source)}">${esc(leadNews.title[lang])}</a></h3>
        <p style="color:var(--ink-muted);">${esc(leadNews.summary[lang])}</p>
      </article>`
    : "";

  const newsRowsHtml = otherNews
    .map(
      (item) => `
      <article class="news-row">
        <p class="news-meta">${esc(item.date_label[lang])} · ${esc(item.outlet[lang])} ${unverifiedBadge(ui, item.verified)}</p>
        <h3><a href="${esc(item.source)}">${esc(item.title[lang])}</a></h3>
      </article>`
    )
    .join("");

  const socialsHtml = links.socials
    .map((s) => `<li><a href="${esc(s.url)}">${esc(s.label[lang])} ↗</a></li>`)
    .join("");

  return `
    <section class="home-hero" aria-labelledby="hero-heading">
      <div class="container home-hero-grid">
        <div>
          <p class="home-hero-role">${esc(profile.role[lang])}</p>
          <h1 class="home-hero-title" id="hero-heading">${esc(profile.headline[lang])}</h1>
          <p class="home-hero-intro">${esc(profile.intro[lang])}</p>
          <div class="home-hero-actions">
            <a class="btn-primary" href="${esc(ui.hero_primary.href)}">${esc(ui.hero_primary.label)}</a>
            <a class="link-arrow" href="${esc(ui.hero_secondary.href)}"><span>${esc(ui.hero_secondary.label)}</span>${ARROW_ICON}</a>
          </div>
        </div>
        ${heroMediaHtml}
      </div>
    </section>

    <div class="woven-strip" aria-hidden="true"></div>

    <section class="home-section" aria-labelledby="story-heading">
      <div class="container story-layout">
        <div class="story-sticky">
          <h2 id="story-heading">${esc(profile.short_story.heading[lang])}</h2>
          <p style="margin-top:var(--space-3);color:var(--ink-muted);">${esc(profile.short_story.summary[lang])}</p>
          <a class="link-arrow" href="${esc(aboutPath)}" style="margin-top:var(--space-4);"><span>${esc(ui.story_link.label)}</span>${ARROW_ICON}</a>
        </div>
        <div>
          ${chaptersHtml}
        </div>
      </div>
    </section>

    <section class="home-section" aria-labelledby="work-heading" style="padding-top:0;">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="work-heading">${esc(ui.work_section.heading)}</h2>
            <p style="margin-top:var(--space-2);color:var(--ink-muted);">${esc(ui.work_section.lead)}</p>
          </div>
          <a class="link-arrow" href="${esc(workPath)}"><span>${esc(ui.work_section.all_link)}</span>${ARROW_ICON}</a>
        </div>
        <div class="record-list">
          ${recordRowsHtml}
        </div>
      </div>
    </section>

    <section class="home-section" aria-labelledby="vision-heading" style="padding-top:0;">
      <div class="container wards-layout">
        <div>
          <h2 id="vision-heading">${esc(vision.holding.heading[lang])}</h2>
          <p style="margin-top:var(--space-3);font-size:var(--text-lead);">${esc(vision.holding.message[lang])}</p>
          <div class="ward-panel" data-ward-panel data-ward-base="${esc(wardBase)}" data-join-base="${esc(joinPath)}">
            <div class="ward-panel-num" data-ward-panel-num>${isNe ? "१" : "1"}</div>
            <h3 data-ward-panel-title>${isNe ? "वडा नं. १" : "Ward 1"}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:var(--space-4);">
              <a class="btn-primary" data-ward-panel-form href="${esc(joinPath + "?ward=1#volunteer-form")}">${isNe ? "वडा १ बारे सुझाव दिनुहोस्" : "Tell us about ward 1"}</a>
              <a class="link-arrow" data-ward-panel-page href="${esc(wardBase + "ward-01/")}"><span>${isNe ? "वडा पृष्ठ" : "Ward page"}</span>${ARROW_ICON}</a>
            </div>
          </div>
        </div>

        <div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center;margin-bottom:var(--space-4);">
            <div class="ward-mode-toggle" role="group" aria-label="${isNe ? "दृश्य छान्नुहोस्" : "View mode"}">
              <button class="ward-mode-btn" type="button" data-ward-view="index" aria-pressed="true">${isNe ? "सूची" : "Index"}</button>
              <button class="ward-mode-btn" type="button" data-ward-view="map" aria-pressed="false">${isNe ? "नक्सा" : "Map"}</button>
            </div>
            <select class="field" style="min-height:48px;padding:8px 12px;" aria-label="${esc(vision.holding.wards_label[lang])}" data-ward-select>
              ${wardOptionsHtml}
            </select>
          </div>

          <div class="ward-tiles-grid" data-ward-index-view>
            ${wardTilesHtml}
          </div>

          <div data-ward-map-view hidden>
            <div class="map-stage" data-ward-map-container data-ward-base="${esc(wardBase)}">
              <div class="map-tooltip" data-map-tooltip hidden></div>
              <svg class="ward-svg" data-ward-svg viewBox="0 0 600 440" role="img" aria-label="${isNe ? "काठमाडौं महानगरपालिकाका ३२ वडा" : "Kathmandu Metropolitan City 32 wards"}"></svg>
              <p style="font-size:0.75rem;color:var(--ink-muted);margin-top:8px;">© OpenStreetMap contributors</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section" aria-labelledby="news-heading" style="padding-top:0;">
      <div class="container">
        <div class="section-head">
          <h2 id="news-heading">${esc(ui.news_section.heading)}</h2>
          <a class="link-arrow" href="${esc(newsPath)}"><span>${esc(ui.news_section.all_link)}</span>${ARROW_ICON}</a>
        </div>
        <div class="news-events-grid">
          <div>
            ${leadNewsHtml}
            ${newsRowsHtml}
          </div>
          <aside class="info-card">
            <div class="info-card-body">
              <h3 style="margin-bottom:var(--space-3);">${esc(events.empty_state.heading[lang])}</h3>
              <p style="color:var(--ink-muted);margin-bottom:var(--space-4);">${esc(events.empty_state.message[lang])}</p>
              <ul style="display:flex;flex-wrap:wrap;gap:12px 20px;font-size:var(--text-meta);font-weight:700;">
                ${socialsHtml}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="band-ink home-section" aria-labelledby="join-heading">
      <div class="container join-band-grid">
        <div>
          <h2 id="join-heading">${esc(ui.join_band.heading)}</h2>
          <p style="margin-top:var(--space-3);color:var(--cream);">${esc(ui.join_band.body)}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
          <select aria-label="${esc(vision.holding.wards_label[lang])}" data-join-ward-select style="min-height:52px;padding:0 16px;background:var(--card);color:var(--ink);border:1px solid var(--cream);border-radius:2px;">
            ${wardOptionsHtml}
          </select>
          <a class="btn-accent" data-join-ward-cta data-base="${esc(joinPath)}" href="${esc(joinPath + "?ward=1#volunteer-form")}">${esc(ui.join_band.button)}</a>
        </div>
      </div>
    </section>
  `;
}

module.exports = { renderHome };
