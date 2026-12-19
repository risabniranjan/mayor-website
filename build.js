const fs = require("fs");
const path = require("path");
const { renderLayout } = require("./src/templates/layout");
const { renderHome } = require("./src/templates/home");
const { renderWard } = require("./src/templates/ward");
const { renderStyleGuide } = require("./src/templates/style-guide");
const pages = require("./src/templates/pages");

const ROOT = __dirname;
const CONTENT_DIR = path.join(ROOT, "content");
const ASSETS_DIR = path.join(ROOT, "assets");
const SRC_DIR = path.join(ROOT, "src");

function readJson(filename) {
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, filename), "utf8"));
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

function writePage(outDir, relPath, html) {
  const fullPath = path.join(outDir, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, html, "utf8");
}

function build({ preview = false } = {}) {
  const outDir = path.join(ROOT, preview ? "dist-preview" : "dist");
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(outDir);

  const data = {
    profile: readJson("profile.json"),
    work: readJson("work.json"),
    news: readJson("news.json"),
    events: readJson("events.json"),
    gallery: readJson("gallery.json"),
    vision: readJson("vision.json"),
    wards: readJson("wards.json"),
    links: readJson("links.json"),
    uiNe: readJson("ui.ne.json"),
    uiEn: readJson("ui.en.json")
  };

  copyDir(ASSETS_DIR, path.join(outDir, "assets"));
  copyDir(path.join(SRC_DIR, "css"), path.join(outDir, "assets", "css"));
  copyDir(path.join(SRC_DIR, "js"), path.join(outDir, "assets", "js"));

  const urls = [];

  for (const lang of ["ne", "en"]) {
    const ui = lang === "ne" ? data.uiNe : data.uiEn;
    const prefix = lang === "ne" ? "" : "en/";

    const emit = (relUrl, fileRel, activeNavKey, title, desc, bodyHtml) => {
      const nePath = "/" + relUrl;
      const enPath = "/en/" + relUrl;
      const canonicalPath = lang === "ne" ? nePath : enPath;
      urls.push(canonicalPath);
      const html = renderLayout({
        lang,
        ui,
        links: data.links,
        pageTitle: title,
        pageDescription: desc,
        canonicalPath,
        altNePath: nePath,
        altEnPath: enPath,
        activeNavKey,
        preview,
        bodyHtml
      });
      writePage(outDir, path.join(prefix, fileRel), html);
    };

    emit("", "index.html", "home", ui.title_home, ui.description_home, renderHome({ lang, ui, ...data, preview }));
    emit("about/", path.join("about", "index.html"), "about", `${ui.nav[0].label} | ${ui.site_name}`, ui.description_home, pages.renderAbout({ lang, ui, profile: data.profile, preview }));
    emit("vision/", path.join("vision", "index.html"), "vision", `${ui.nav[1].label} | ${ui.site_name}`, ui.description_home, pages.renderVision({ lang, ui, vision: data.vision, wards: data.wards }));
    emit("work/", path.join("work", "index.html"), "work", `${ui.nav[2].label} | ${ui.site_name}`, ui.description_home, pages.renderWork({ lang, ui, work: data.work, preview }));
    emit("news/", path.join("news", "index.html"), "news", `${ui.nav[3].label} | ${ui.site_name}`, ui.description_home, pages.renderNews({ lang, ui, news: data.news, preview }));
    emit("news/gallery/", path.join("news", "gallery", "index.html"), "news", `${lang === "ne" ? "फोटो ग्यालरी" : "Photo Gallery"} | ${ui.site_name}`, ui.description_home, pages.renderGallery({ lang, ui, gallery: data.gallery, preview }));
    emit("events/", path.join("events", "index.html"), "events", `${ui.nav[4].label} | ${ui.site_name}`, ui.description_home, pages.renderEvents({ lang, events: data.events, links: data.links }));
    emit("get-involved/", path.join("get-involved", "index.html"), "join", `${ui.cta_join.label} | ${ui.site_name}`, ui.description_home, pages.renderGetInvolved({ lang, ui }));
    emit("contact/", path.join("contact", "index.html"), "contact", `${ui.footer.contact_label} | ${ui.site_name}`, ui.description_home, pages.renderContact({ lang, ui, links: data.links }));
    emit("privacy/", path.join("privacy", "index.html"), "privacy", `${ui.footer.privacy_label} | ${ui.site_name}`, ui.description_home, pages.renderPrivacy({ lang }));

    if (preview) {
      emit("style-guide/", path.join("style-guide", "index.html"), "style-guide", `Style Guide | ${ui.site_name}`, ui.description_home, renderStyleGuide({ lang }));
    }

    const workRecords = preview ? data.work.records : data.work.records.filter((r) => r.verified === true);
    for (const item of workRecords) {
      emit(`work/${item.slug}/`, path.join("work", item.slug, "index.html"), "work", `${item.title[lang]} | ${ui.site_name}`, item.summary[lang], pages.renderWorkDetail({ lang, ui, item }));
    }

    for (const ward of data.wards.wards) {
      const wardDesc = lang === "ne" ? `काठमाडौं महानगरपालिका ${ward.name[lang]}` : `Kathmandu Metropolitan City ${ward.name[lang]}`;
      emit(`wards/${ward.slug}/`, path.join("wards", ward.slug, "index.html"), "vision", `${ward.name[lang]} | ${ui.site_name}`, wardDesc, renderWard({ lang, ui, ward }));
    }
  }

  const baseUrl = process.env.SITE_URL || "https://sumanashrestha.com.np";
  // Emit 404.html with door mark, plain sentence, and links to Home & Get Involved
  const html404 = renderLayout({
    lang: "en",
    ui: data.uiEn,
    links: data.links,
    pageTitle: `Page not found | ${data.uiEn.site_name}`,
    pageDescription: data.uiEn.description_home,
    canonicalPath: "/404.html",
    altNePath: "/",
    altEnPath: "/en/",
    activeNavKey: "404",
    preview,
    bodyHtml: `
      <section style="padding-block: var(--space-16);">
        <div class="container">
          <img src="/assets/brand/logo/mark-light.webp" alt="" width="64" height="74" style="margin-bottom: var(--space-6);">
          <h1>Page not found</h1>
          <p style="margin-top: var(--space-4); color: var(--ink-muted);">The page you requested could not be found.</p>
          <div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:var(--space-6);">
            <a class="btn-primary" href="/en/">Home</a>
            <a class="btn-accent" href="/en/get-involved/">Get Involved</a>
          </div>
        </div>
      </section>
    `
  });
  writePage(outDir, "404.html", html404);

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${baseUrl}${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  writePage(outDir, "sitemap.xml", sitemapXml);
  writePage(outDir, "robots.txt", preview ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);

  console.log(`Built ${preview ? "PREVIEW" : "PRODUCTION"} site (${urls.length} pages) into ${path.relative(ROOT, outDir)}/`);
}

const args = process.argv.slice(2);
if (args.includes("--all")) {
  build({ preview: false });
  build({ preview: true });
} else {
  build({ preview: args.includes("--preview") });
}
