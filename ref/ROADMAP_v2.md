# Sumana Shrestha for Mayor: Website Roadmap v2

Prepared 19 December 2026. This replaces the design and build parts of `01_website_brief.md`. Where this file and `01` differ, follow this file. Files `02_content.md`, `03_media_gallery.md` and `04_external_links.md` still hold the content and links.

How to read this file: **MUST** is required. **SHOULD** is strongly preferred. **[OPEN]** means a decision is waiting on the client. Do not guess an [OPEN] item. Use the stated default and report it.

---

## 0. Decisions already made by the client (fixed)

| # | Decision |
|---|---|
| F1 | The identity on the campaign poster is final: the arched-door logo, the woven pattern border, the hashtag **#Sumana4KTM**, and the tagline line "Independent Candidate • Kathmandu Metropolitan City Mayor". |
| F2 | The poster's colours are the official palette. The earlier teal-led palette file is retired. |
| F3 | Brand assets (fonts, logos, social templates, hashtags, names) are in the Antigravity folder. Antigravity must inventory them (section 1.3) before designing. |
| F4 | The poster's event (volunteer orientation) is **not public**. Do not publish it. |
| F5 | Keep all 32 ward pages. |
| F6 | Placeholders are allowed only under the policy in section 12.2. |
| F7 | Stack stays HTML, CSS, vanilla JavaScript plus the small Node build script. |

---

## 1. Audit and what to change

### 1.1 Scope of the audit
Done by reading the deployed HTML, CSS tokens and scripts of the preview. No screenshots were available. Antigravity MUST do the visual pass itself (Stage 0) and add anything the code reading missed.

Read: Home, About, News, Gallery, Get Involved, Ward 1, `main.js`, `forms.js`, `tokens.css`, `wards.geojson`.
Not read: Vision, Her Work and detail pages, Events, Contact, Privacy, the Nepali home, `base.css`, `components.css`, the image files.

### 1.2 Findings

**Looks generic.** Hero with headline, two buttons and a framed portrait; a scrolling text strip of her values; numbered section labels (01, 02, 03); a dark band of statistic cards; rows of identical rounded cards; full-width bands that alternate in tint; fade-up on almost every block; a scroll-progress bar and a back-to-top button. The v1 brief said to avoid several of these.

**Placeholder text is public.**
- Home section 02 shows three "TO BE FILLED" cards.
- Each ward page shows "TO BE FILLED" (also in the meta description), three empty metric cards, and four invented priority headings.
- The footer shows "[Campaign legal name pending]" and an address promise.
- Gallery captions show "provisional caption; original file & permission to confirm".

**Possibly invented facts (verify or remove).** "110 policy, governance, and administrative actions", "Mar–Jul 2024" on the work-log card; "2015–2018" on the heritage card. Image alt text written from file names (for example "working at her desk during her tenure as Education Minister").

**Photography does nothing.** Three photos on the whole site, all from her MP and minister period. The hero portrait is at most 395 px wide. About has no photo. News and Work items have no images. The Gallery has three images, no filter and no lightbox, and is not in the menu. `/en/gallery/` returns 404.

**Broken or inert.**
- The language switch links to `/` from every inner page, not to the matching page.
- The ward dropdown and map lead to empty placeholder pages.
- Map zoom has no pan, so zoomed areas are cut off. Labels use an average of outline points and are probably off-centre.
- The mobile menu is marked modal but has no focus trap and has no transition.
- The volunteer form shows only native browser error bubbles, has no interests field, no ways-to-help list and no data-use line. The submit button reads "Get Involved". It does honestly say nothing was sent.
- `canonical`, `hreflang` and `og:image` point at the old MP domain. Every page has the same meta description.
- Fraunces was added for English headings. It is not in the brief, has no Devanagari, and clashes with the poster wordmark. Fonts load from Google, not from the site.
- The brand mark in the header is an empty element plus text. None of the poster identity is used.

**Contrast.** White on #379190 is 3.74:1 and white on #DC793E is 3.07:1 (both fail AA for normal text). #DC793E on cream is 2.94:1.

**Sound and to keep.** No framework, small JS, skip link, reduced-motion respected in JS, `srcset` and lazy loading, language and hreflang structure, honest form behaviour, verified/unverified discipline, real ward boundary shapes (source and licence unknown, see section 14).

### 1.3 Asset inventory (Antigravity MUST do first)
List every file in the Antigravity brand folder with path, type, dimensions or size, and say where it will be used. Report separately anything missing from this list, and do not substitute:

| Needed | Used for | If missing |
|---|---|---|
| Logo lockup (door + wordmark + tagline), SVG preferred | Header, footer, OG image | Stop and ask. Do not redraw. |
| Door mark alone, SVG | Favicon, mobile header, loading, arch mask proportions | Derive only if the lockup SVG is clean; otherwise ask. |
| Woven pattern strip, SVG or high-res PNG, with tile width | Section divider, footer edge | Use a plain 1px rule and report. |
| Fonts (files or names), including the poster's typeface | Headings and body | Use Anek Devanagari and Mukta (section 3.2) and report. |
| Social templates (poster and others) | Match layout rules, OG image, event card | Use the poster only. |
| Hashtag and names list | Footer, social cards | Use only #Sumana4KTM. |
| Palette file | Exact hex values | Use section 3.1 sampled values and report. |
| Photos | Section 7 | Placeholders per section 7.5. |

### 1.4 Every change from the original plan, with reason

| # | Change | Reason |
|---|---|---|
| C1 | Palette: poster colours (cream, deep teal-ink, orange) replace teal/skylight/cornhusk bands | Client decision F2. The preview did not match the social templates. |
| C2 | Fonts: drop Fraunces; Anek Devanagari + Mukta (or the poster font if found), self-hosted | One identity with the poster; Devanagari support; speed and privacy. |
| C3 | Brand: door logo, woven border, #Sumana4KTM and the tagline replace the text-only mark | Client decision F1. |
| C4 | "Independent" may now appear, only in the poster's wording | Poster is campaign material. v1 forbade it until confirmed. |
| C5 | Remove: scrolling text strip, statistics band, numbered section labels, scroll-progress bar, back-to-top, alternating coloured bands, rows of equal rounded cards, fade-up on every block | Audit: generic pattern, and v1 said avoid. |
| C6 | Record shown as an editorial list with hover/focus photo reveal | Photos must do work; cards hid them. |
| C7 | Home "Vision" block: ward index and map update a panel in place. They no longer navigate to empty pages | Audit: dead ends. |
| C8 | Ward pages kept but lean: no metrics, no invented priorities, `noindex` until filled | Client F5; no-fabrication rule. |
| C9 | Gallery becomes a tab inside News & Media (`#gallery`), plus a home photo story | Audit: gallery was unreachable. v1 already placed it under News & Media. |
| C10 | Mobile: bottom bar (Menu, Get Involved) and full-screen menu | Thumb reach. |
| C11 | Language switch keeps the current page | Audit: bug. |
| C12 | Image pipeline: AVIF with WebP fallback, art-directed crops, focus points | Photography is the main design material. |
| C13 | Events carry both AD and BS dates; event card follows the poster's info card | Poster uses BS. Match social templates. |
| C14 | Forms: inline validation, interests, data-use line | Audit. |
| C15 | Per-page meta; canonical built from `SITE_URL` | Audit. |
| C16 | Page transitions with shared photo (progressive enhancement) | Client asked for image transitions between pages. |
| C17 | Placeholder policy (section 12.2) | Client F6. |

Kept from the original plan: page set, bilingual structure (Nepali at `/`, English at `/en/`), content in JSON, status labels, `verified` flag, no donation feature, no public comments, hidden election block, "former" wording, no RSP branding, no mayoral promises not made, forms never claiming to send.

---

## 2. Design concept

**Idea.** The site is a doorway into Kathmandu. Her logo is an arched door with a carved lattice below it. The site uses that one shape, sparingly, as the frame through which people meet her, and uses the 32 wards as the way to move through the city. It reads like a serious editorial publication: large photographs, a confident heavy sans for headings, warm cream paper, deep teal-ink text, and one orange accent. Nothing is decorated for its own sake.

**Mood.** Warm, direct, grounded. Morning light on brick and timber. Paper, not glass. Photography first, type second, ornament last.

**Signature device: the Arch.** The arch (from the logo, same proportions) is the mask for a few key portraits only: the home hero, the About portrait and the Get Involved band. Everything else is plain rectangular photography. The arch also appears once as the opening motion of the hero. Do not use it as a bullet, a card shape or a pattern.

**Supporting devices (each used rarely):** woven strip as the section divider; lattice as a very faint texture on dark bands; the logo's diamond as the active-menu marker; Devanagari numerals and oversized Nepali headlines as type.

**Do not:**
- Do not use gradient washes, glass effects, drop-shadow cards, or pill buttons.
- Do not use equal-sized rounded cards in rows.
- Do not use a scrolling text strip, statistics counters, numbered section labels, or all-caps eyebrow labels.
- Do not use stock photos, prayer flags, mandalas, pagoda or stupa imagery, religious symbols as decoration, or tourist-brochure imagery.
- Do not invent slogans, logos or hashtags. Do not recolour or redraw the logo.
- Do not scroll-jack, or add auto-playing media.
- Do not fade in every section. Reveals are only for photographs and the home story (section 6).

---

## 3. Design system

### 3.1 Colour tokens
Values below were **sampled from the poster JPEG**, so they are close but not exact. Replace them with exact hex from the asset folder if available and report the difference.

| Token | Value | Use |
|---|---|---|
| `--cream` | `#FDF6E3` | Page background |
| `--card` | `#FFFBE8` | Info card, form surface |
| `--ink` | `#162F34` | Text, dark bands, primary button |
| `--orange` | `#EB7B33` | Accent fills, key highlights |
| `--orange-text` | `#AD5B25` | Orange used as text on cream (derived darker shade) |
| `--ink-muted` | `#3F5558` | Secondary text (derived from ink) |
| `--rule` | `#162F34` at 18% | Hairlines |
| `--teal-muted` | **[OPEN]** sample from the pattern and icons in the asset file | Icons, pattern tint |

Contrast (WCAG 2.2, computed):

| Pair | Ratio | Result |
|---|---|---|
| Ink on cream | 13.06 | Pass (AAA) |
| Ink on card | 13.57 | Pass (AAA) |
| Cream on ink | 13.06 | Pass (AAA) |
| Ink-muted on cream | 7.34 | Pass (AAA) |
| Ink on orange | 4.97 | Pass AA (use for orange buttons) |
| Orange on ink | 4.97 | Pass AA (orange text on dark bands) |
| Orange-text on cream | 4.53 | Pass AA, just. Use only at 18px or larger or bold. |
| Orange on cream | **2.63** | **Fail.** Never for text. Only for decoration of 24px or more, never for the only signal of state. |
| Cream on orange | **2.63** | **Fail.** Never put cream text on orange. |

Rules: text on orange is always ink. Focus ring is 3px ink on cream, 3px cream on ink bands, offset 3px. Antigravity MUST publish a contrast table for the final palette at Stop 1.

### 3.2 Typography
- **Headings (Latin and Devanagari):** the poster font if found in the asset folder; otherwise **Anek Devanagari** 700 and 800. **[OPEN]** which font the poster uses. Antigravity reports it.
- **Body and UI:** **Mukta** 400, 600, 700.
- Self-host subsetted `woff2` files. `font-display: swap`. Preload only the heading 700 and body 400 files. Maximum total font transfer 180 KB.
- Fallbacks: `"Mukta", "Noto Sans Devanagari", system-ui, sans-serif`.
- **Nepali is a design element, not a translation.** On `/` the hero headline is Devanagari at display size. Ward numbers and any numbered list use Devanagari numerals (१ to ३२) on Nepali pages and Latin numerals on English pages.

| Step | Size (fluid) | Line height | Notes |
|---|---|---|---|
| Display (home hero) | `clamp(2.75rem, 7vw, 6rem)` | 1.05 (Latin), 1.25 (Devanagari) | Heading font 800 |
| H1 (inner pages) | `clamp(2.25rem, 5vw, 4rem)` | 1.1 / 1.3 | 700 |
| H2 | `clamp(1.75rem, 3.2vw, 2.75rem)` | 1.15 / 1.35 | 700 |
| H3 | `1.375rem` | 1.25 / 1.45 | 700 |
| Lead | `clamp(1.125rem, 1.4vw, 1.375rem)` | 1.5 / 1.7 | Body font |
| Body | `1.125rem` (18px) | 1.6 / 1.7 | Max line length 65ch (Latin), 58ch (Nepali) |
| Meta, captions | `0.875rem` | 1.4 / 1.6 | Ink-muted |

Nepali pages set `html[lang=ne] { --type-scale: 1.06 }` to balance x-height. Avoid italics for Devanagari. No all-caps labels. Sentence case everywhere.

### 3.3 Spacing and grid
- Base unit 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.
- Section rhythm: `clamp(4rem, 9vw, 9rem)` top and bottom. White space separates; do not box.
- Grid: 12 columns at 1080px and above, 8 at 768 to 1079, 4 below 768. Gutters 24 / 20 / 16. Page margin `clamp(16px, 5vw, 64px)`. Content max width 1280px. Photographs may bleed to the viewport edge up to 1600px.
- Layouts are asymmetric and left-aligned. Text columns never span more than 7 of 12 columns.

### 3.4 Components
- **Primary button:** ink fill, cream text, 52px high, 2px radius, 24px side padding. Hover: orange fill with ink text (fill sweeps up in 160ms). Focus ring per 3.1.
- **Accent button (one per page, "Get Involved"):** orange fill, ink text.
- **Secondary action:** text link with an arrow. Underline 2px, arrow moves 4px right on hover. No box.
- **Text links in prose:** ink, 1.5px underline, offset 3px. Visited state unchanged.
- **Status label (Done, Initiated, Raised, Proposed):** small text with the logo's diamond marker before it. Ink text. Not a coloured pill. Never colour alone: the word always shows.
- **Rules:** 1px `--rule` lines separate content. Prefer a rule to a box.
- **Form fields:** label above, 52px high, 1px ink border, 2px radius, `--card` fill. Error: 2px orange-text border plus icon plus message text (never colour alone). Success and notice messages sit in a bordered block.
- **Info card:** matches the poster's card: `--card` fill, 12px radius, subtle 1px border, bulleted facts, location pin. Used for event cards only.
- **Photo caption:** 0.875rem, ink-muted, with credit.

### 3.5 Image treatments (named, used in section 7)
- **T1 Arch:** arch mask, 4:5. The arch is a semicircle on top of a rectangle, radius = half the width, same proportions as the logo door.
- **T2 Full-bleed:** edge to edge, 21:9 on desktop, 4:5 on mobile (separate crop).
- **T3 Archive:** older minister and parliament photos shown in greyscale with a slight warm tint, so mixed-quality photos feel like one set. Colour shows in the lightbox. A small "Archive" tag appears in the caption.
- **T4 Standard:** 3:2, 4:3 or 1:1 rectangles for lists.
- **T5 Place strip:** 4:5 vertical frames for ward-by-ward photos.

### 3.6 Icons
Line icons, 1.5px stroke, ink, 24px, matching the poster's icon style. Use only: arrow, external-link, play, close, chevrons, map pin, calendar, menu, check, alert. No filled or multicolour icons.

### 3.7 Dividers and cultural motifs

| Motif | Where | Where not |
|---|---|---|
| **Arch** (logo door) | Hero portrait, About portrait, Get Involved band portrait, hero opening motion | Cards, buttons, bullets, backgrounds |
| **Woven strip** (poster border) | One divider under the home hero; one above the footer; page-title underline on inner pages (max once per page); event card top edge. Height 12 to 16px. Use the supplied artwork only. | Between every section; behind text |
| **Lattice** (logo's lower panel) | 4% opacity texture on dark ink bands only (Get Involved band, footer, mobile menu) | Behind body text, on cream |
| **Diamond** (from the door) | Active menu marker; status labels; list bullets in the About timeline | Decorative scatter |
| **Devanagari type** | Hero headline on `/`, Devanagari numerals, oversized ward numeral in the ward panel | Watermarks behind text |
| **Kathmandu heritage (real record)** | Kasthamandap and Rani Pokhari are the first featured record. Real photographs only, when she or the campaign supplies them. | Illustrations or stock monuments |

Why these: each comes from the supplied poster and logo or from her documented heritage work. The cultural treatment stays consistent because only four motifs exist and each has a fixed place.

---

## 4. Sitemap and navigation

```
/            Home (ne)         /en/   Home (en)
/about/
/vision/                       Vision + ward index
/wards/ward-01/ ... ward-32/   Lean ward pages (noindex until filled)
/work/                         Her Work (filters)
/work/<slug>/                  Work detail
/news/                         News & Media, tabs: Updates | Press | Writing | Videos | Gallery
/news/<slug>/                  Update detail (reusable template)
/events/  /events/<slug>/      Events (hidden items excluded)
/get-involved/                 Ways to help + volunteer form
/contact/
/privacy/                      Draft, needs approval
/404.html
```
English is the same tree under `/en/`. URLs match the preview where they exist (`/en/wards/ward-01/`).

### 4.1 Desktop header (1080px and up)
- 72px high on top, 56px after 24px scroll. Logo lockup left (door + wordmark). Nav centre or left of the actions: About, Vision, Her Work, News & Media, Events. Right: language switch, then the orange "Get Involved" button.
- On the home page, the header is transparent over the hero and becomes cream with a bottom hairline after 24px scroll. On inner pages it is cream from the start.
- It hides on scroll down and returns on scroll up (250ms). It always shows when a menu item has focus.
- **Active state:** the current page has `aria-current="page"`, a heavier weight and the diamond marker under the label. The diamond slides to a hovered or focused item and returns to the active item on leave (280ms).
- **Language switch:** shows the other language ("English" on Nepali pages, "नेपाली" on English). It links to the same page in the other language, keeps the hash and query, and sets `lang` on the target.

### 4.2 Mobile and tablet (below 1080px)
- **Top bar (56px):** door mark or compact lockup on the left, language switch on the right. No hamburger here.
- **Bottom bar (64px plus safe area):** two 48px-high targets: "Menu" and the orange "Get Involved". It appears after the hero and stays. It hides while a form field is focused or the keyboard is open, and on the Get Involved page.
- **Menu:** opens as a full-screen ink sheet from the bottom using the `popover` attribute with a small JS layer. Items are large (heading font, 2rem to 2.5rem), stacked, each at least 56px high. The lattice sits at 4% behind. Order: About, Vision, Her Work, News & Media, Events, Get Involved, Contact. Language switch and social links at the bottom of the sheet.
- Behaviour: opens in 450ms with 40ms stagger per item; focus moves to the first item; focus is trapped inside; Esc and the close button close it and return focus to the Menu button; tapping a link closes it; background is inert and not scrollable; works without JS as a plain link list.
- The active item shows the diamond marker.

---

## 5. Page-by-page specification

Conventions: "desktop" is 1440px wide, "mobile" is 390px. Photo slots use shot IDs from section 7. Every empty block follows the rules in section 12.

### 5.1 Home

```
DESKTOP
[header transparent]                                                    
[ Nepali headline, display size   ]  [  portrait in ARCH, 78vh,   ]
[ (7 cols)                        ]  [  tilts slightly on cursor  ]
[ one-line intro                  ]  [  (5 cols)                 ]
[ [Explore the Vision] Explore Her Work → ]                         
[=========== woven strip ===========================================]
[ WHO SHE IS: sticky photo (5 cols) | chapters text (6 cols)      ]
[ RECORD: list rows; hover shows photo to the right               ]
[ WARDS: 32-tile index | panel (numeral, photo, "Tell us about ward N") ]
[ PLACE STRIP: ward photos, horizontal scroll (hidden if none)    ]
[ NEWS: 1 lead + 3 rows ]  [ EVENTS: upcoming or empty line       ]
[ GET INVOLVED band, ink + lattice, arch portrait ]
[ woven strip ] [ footer ]

MOBILE
[top bar]
[ portrait in arch, 4:5, 80vw ]
[ headline ]
[ intro ] [ Explore the Vision ] [ Explore Her Work → ]
[ woven strip ]
[ story chapters: photo above each chapter ]
[ record rows: thumbnail left, text right ]
[ ward index 4 columns; panel below ]
[ place strip, swipe ]
[ news, events ]
[ get involved band ]
[ footer ]  [ bottom bar ]
```

**Hero.**
- Headline default: Option A, "समृद्धि, सुशासन र रूपान्तरण" with English "Prosperity, good governance and transformation for Kathmandu" (from her announcement). **[OPEN]** client confirms A. Option B is excluded (parliament-era).
- Role line above: "Candidate for Mayor, Kathmandu Metropolitan City" (Nepali draft needs review). The poster tagline "Independent Candidate" sits in the header lockup and footer, in the poster's wording.
- Intro: from `02_content.md` section 1.
- Buttons: "Explore the Vision" (primary, ink) goes to `/vision/`; "Explore Her Work" (text link) goes to `/work/`.
- Portrait: shot **H1**, treatment T1, tilt effect (section 6).
- If H1 is missing: show the arch frame filled with ink and the door mark, dev label "PHOTO NEEDED H1" in preview only; production build hides the frame and the headline spans the full width.
- The woven strip sits under the hero.

**Who she is (story sequence).** Four short chapters from `02_content.md` section 3 (story text, as approved by the campaign): returns to Nepal in 2015; civic organising (heritage first); Parliament and the ministry; the decision to run. Each chapter is 60 to 90 words with a date line and a source link where a fact is stated. Desktop: left column is a sticky photo frame, right column scrolls; the photo cross-fades to the chapter's image (500ms). Mobile: each chapter has its own photo above the text, no sticky. Photos: **S1 to S4**. Missing photos: chapters render text only, and the sticky frame is removed. The ward 26 residence line is **not shown** (unverified).

**Record (3 featured).** A list, not cards. Each row: dates, title, status label, one-line summary, "Read" link, and a 4:3 thumbnail on the right on desktop only on hover or focus (it follows the pointer with light smoothing; on keyboard focus it appears at a fixed spot). On touch and mobile, the thumbnail is always visible at left (96px). Row 1 is Kasthamandap and Rani Pokhari (shots **R1**), row 2 the ministry record, row 3 a Bill Hackathon or Birgunj listening journey item, chosen by the campaign. "View all her work" goes to `/work/`. Statuses come from the JSON. Anything with `verified:false` is not shown in production.

**Vision and wards.**
- Left: the holding line (from `02_content.md` section 4) and "Tell us what needs to change in your ward."
- Right: 32 square tiles (8 across on desktop, 4 across on mobile), numerals in Devanagari on `/` and Latin on `/en/`. Toggle "Index | Map" above it. Selecting a tile (click, tap, Enter or Space) updates the panel beside or below it without navigating: oversized ward numeral, a photo if one exists (ward shot **W-nn**), "Tell us about ward N" (goes to `/get-involved/?ward=N#volunteer-form`), and "Ward page" (goes to `/wards/ward-NN/`).
- A select list ("Choose your ward") offers the same action for screen reader and keyboard users and sets the same panel.
- When the platform is published later, the same area shows theme modules (section 5.4) with the ward panel beside them.

**Place strip (ward-by-ward photo story).** Hidden until at least five ward photos with permission exist. A horizontal scroll-snap row of T5 frames. Each caption: ward number, place name, date, credit. Click opens the lightbox. Arrow buttons and keyboard scroll the row. No auto-scroll.

**News and events.** News: one lead item (large, 3:2 image if the campaign owns one, else text only) and three rows. Events: shows upcoming public events as info cards, or the line "No events announced yet. Follow our channels." with social links. The unannounced poster event is not shown.

**Get Involved band.** Ink background, lattice at 4%, arch portrait **GI1** on the right (hidden if missing), the invitation line from `02_content.md` section 7, a ward select and an orange button that goes to the form with the ward pre-filled.

**Footer.** Logo lockup, tagline, #Sumana4KTM, page links, social links, contact (placeholders hidden in production), "© 2026 [campaign legal name NEEDED]" hidden until supplied (production prints "© 2026" only), Privacy link. Woven strip along the top edge.

### 5.2 About

- Hero: H1 "Who she is". Arch portrait **A1** at right (5 cols), intro paragraph at left. Mobile: arch above text.
- Opener: the anecdote about arriving at Singha Durbar with her own backpack and lunch. The campaign approves reuse of the original wording from the biography page. Until approved, use a placeholder block labelled "OPENER TEXT PENDING" (preview only).
- **Interactive timeline** (dated items only, from `02_content.md`): vertical on mobile; on desktop a sticky year rail on the left lists years, and the right column shows entries. Clicking a year scrolls to it (smooth); the rail highlights the entry in view. Each entry: date, milestone, source link, diamond bullet. Photo **T-nn** in a 3:2 frame if one exists.
- Education, roles, boards: two-column lists separated by rules (no boxes). Roles without dates show no date.
- Civic work: list; heritage items first with real photos when supplied (**R1**).
- Values: four lines from `02_content.md`, headed "Our summary, pending approval" in preview. Production shows them only once the campaign approves the wording.
- Speeches and interviews: video thumbnails that load YouTube on click (section 8).
- The BA wording (Bryn Mawr and Haverford) shows only after the campaign confirms.

### 5.3 Her Work

- H1 and a filter bar: All, Ministry, Parliament, Initiatives, Civic. Counts shown ("Ministry, 6"). Filter state is in the URL hash (`#ministry`). Pressing a filter animates the list (200ms fade) and announces the new count to screen readers.
- List rows (like home record): date or period, title, status label, summary, thumbnail (T3 archive for minister-era photos). A **Document** type tag marks reports (100-day presentation, work log). Document is a type, not a status.
- Parliament section: bills show only what a source page confirms. Private bills labelled. Page note: "Listing a bill does not mean she authored it." (internal rule, not shown). Parliamentary-period priorities appear here, clearly labelled "From her parliamentary term".
- Detail page: full-bleed image (T2 or T3), sticky meta column (date, status, category, source link), description, "Source" button, previous and next.
- Empty state: "No records in this category yet." Never show an outcome without a source URL.

### 5.4 Vision

- Today: holding state. H1, the holding copy, the ward index with panel (same component as home), and the ward feedback form (honest about not being connected).
- Ready for later: a theme template, hidden until content arrives. A sticky theme index on the left; each theme in a four-part reading layout (challenge, vision, approach, public benefit) with a source and `verified` flag. Themes are never invented. The campaign supplies each one.
- Parliamentary-period priorities are **not** shown here.

### 5.5 Ward pages (32, lean)

```
[ H1: Ward 7 / वडा ७ ]  [ large numeral ]
[ ward highlighted on map, small ]
[ photo if exists ]  [ "Tell us about ward 7" form link ]
[ ← Ward 6    Ward 8 → ]
```
- No metrics, no priorities, no "TO BE FILLED". Meta tag `noindex` until the ward has real content, then `index`.
- Ward photos and notes show only when the JSON has a verified entry for that ward.
- The map component highlights the active ward and offers prev and next links.
- The ward boundary data source and licence **[OPEN]**. If it derives from OpenStreetMap, attribution "© OpenStreetMap contributors" is required on the map.
- Ward 26 is not marked or singled out.

### 5.6 News & Media

- Tabs: Updates, Press, Writing, Videos, Gallery. Tabs are links with hashes (`#press`, `#gallery`). Arrow keys move between tabs.
- Updates: lead item and rows. Press: coverage links with outlet, date, headline (paraphrased). Writing: her op-eds with outlet and date. Videos: grouped Speeches and Interviews, load on click. Gallery: section 5.7.
- Each item shows date, category, source. External links show an "opens another site" arrow and open in the same tab (per file 04).
- Party-era items are held (file 03). Do not add them without the client's decision.
- The unverified "date conflict" article stays out of production until fixed.

### 5.7 Gallery (inside News & Media)

```
DESKTOP: editorial rows. A row is one wide image (8 cols) + one tall image (4 cols),
         the next row is three equal images, then one full-bleed. Captions below.
MOBILE:  single column, wide and tall images alternate; chips scroll horizontally.
```
- Category chips show only categories that have images. Each chip changes the grid with a 200ms crossfade and updates the hash.
- Hover or keyboard focus on desktop: image scales to 1.03 (500ms) and the caption slides up (250ms). On touch the caption is always visible.
- **Lightbox** uses the native `<dialog>`: opens from the thumbnail with a shared-element transition (350ms) where supported, fade (200ms) elsewhere. Controls: previous and next buttons, Left and Right keys, Esc, close button, swipe left and right, swipe down to close. Shows caption, credit and date. Focus is trapped and returns to the thumbnail on close. The URL hash (`#photo-id`) lets people share a photo. Next and previous images preload.
- Only items with `permission:true` and `verified:true` show in production.

### 5.8 Events

- Upcoming first, then Past. Event cards follow the poster's info card (date, time, location with pin, short description, optional registration link).
- Dates: show BS and AD. The JSON stores both as supplied (`date_ad`, `date_bs`). Do not convert automatically.
- Detail page: description, "Add to calendar" (an `.ics` made at build time), location text and map link only when supplied.
- Empty state: "No events announced yet." with social links.
- The poster event is not public. Do not publish it. Test the layout with a sample item that is marked `placeholder:true` (section 12.2).

### 5.9 Get Involved

- Intro from `02_content.md` section 7, then "ways to help" as a plain list.
- Form fields: full name (required), phone or email (one required), ward (1 to 32, or outside KMC; pre-filled from `?ward=`), interests (checkboxes: volunteer in your ward, host or attend a community conversation, advise on a subject, writing/design/video/technology, share your experience), skills (optional), message (optional), consent (required).
- Data-use line above the button: "We use your details only to contact you about taking part. We do not sell them. Ask us to delete them at any time." (campaign approves.)
- States: idle; invalid (inline messages under each field, a summary at the top that takes focus, fields flagged with `aria-invalid` and `aria-describedby`); submitting (button disabled, 150ms); notice. Until a backend is connected, the only result is a bordered notice: "This form is not yet connected to a live backend. Nothing was sent." Never show "sent" or "thank you". The success state is built and shown only when a service confirms (integration point in `js/forms.js`).

### 5.10 Contact
- Form per `01` section 6. Address, phone, email are placeholders: shown in preview only, hidden in production until supplied. No map until an address exists. Response-time note shown only when confirmed.

### 5.11 Privacy
Draft, with a "Draft pending approval" banner in preview. Covers what is collected, why, who sees it, how long, how to delete.

### 5.12 404
The door mark, a plain sentence, and links to Home and Get Involved.

---

## 6. Motion and interaction spec

Rules: animate only `transform`, `opacity` and `clip-path`. One shared `IntersectionObserver`. No scroll-jacking. Native smooth scrolling for in-page links only (`scroll-behavior: smooth`, `scroll-padding-top` set to header height). Do not add a scrolling library.

| # | Where | Trigger | Effect | Duration, easing | Reduced-motion fallback | Performance notes |
|---|---|---|---|---|---|---|
| M1 | Header | Scroll past 24px | Transparent to cream, height 72 to 56 | 200ms, ease-out | Instant | Class toggle in a passive scroll handler with `requestAnimationFrame` |
| M2 | Header | Scroll direction | Hides down, shows up | 250ms, ease-out | Always visible | Compare scroll positions at most once per frame |
| M3 | Desktop nav | Hover, focus, route | Diamond slides to item | 280ms, `cubic-bezier(.22,1,.36,1)` | Diamond jumps | `transform: translateX` |
| M4 | Nav links | Hover | Underline sweeps in | 180ms | Instant | Pseudo-element, `transform: scaleX` |
| M5 | Mobile menu | Menu button | Sheet rises; items stagger | 450ms sheet, 320ms items, 40ms stagger | Fade 100ms, no stagger | `clip-path` and `transform`; remove `will-change` afterwards |
| M6 | Hero | Page load | Arch opens (clip from bottom), headline lines rise 24px with 80ms stagger, portrait scales 1.06 to 1 | 700ms, 600ms, 1200ms, ease-out | Static final state | Runs once. Hero image already loaded (priority fetch). |
| M7 | Hero portrait | Pointer move (fine pointer, 1080px and up) | Tilt up to 3 degrees, 8px depth shift | Follows at 0.12 smoothing | Off | One `rAF` loop, only while pointer is inside hero; off on touch and Save-Data |
| M8 | Hero portrait | Scroll through hero | Moves up 4% | Linked to scroll | Off | CSS scroll-driven animation where supported; otherwise none |
| M9 | Photographs (not text) | Enter viewport at 15% | Reveal: clip inset 12% to 0 with 1.04 to 1 scale | 700ms, ease-out | Visible at once | Once per image. Skip for images in the first viewport. |
| M10 | Home story | Chapter enters centre band | Sticky photo cross-fades | 500ms | Instant swap | `IntersectionObserver`, not scroll events |
| M11 | Record row | Hover or focus (desktop) | Row shifts 8px; photo appears at pointer with lag | 200ms, 0.15 follow | Photo appears at a fixed spot, no motion | Only the visible photo moves; thumbnails are small preloaded files |
| M12 | Ward tile | Hover, focus | Numeral lifts 4px, tile border thickens | 160ms | Border only | |
| M13 | Ward panel | Tile selected | Panel crossfades; numeral slides in 12px | 250ms | Instant | |
| M14 | Ward map | Hover, focus | Ward fills ink at 12%, label shows | 120ms | Same (no motion) | |
| M15 | Filters (Work, Gallery) | Chip press | List crossfade; count announced | 200ms | Instant | Hide with `hidden`, no layout animation of large lists |
| M16 | Timeline | Year click | Smooth scroll to entry; rail highlights | Browser smooth scroll | Instant | |
| M17 | Gallery tile | Hover, focus | Image scale 1.03; caption slides up | 500ms, 250ms | No scale; caption always visible | |
| M18 | Lightbox | Open, close, next | Shared-element transition; slides 24px between images | 350ms, 250ms | Fade 100ms | View Transitions API where supported |
| M19 | Page to page | Link click | Cross-fade; shared photo (work list to detail) | 200ms | None | Cross-document View Transitions, progressive enhancement. Unsupported browsers navigate normally. |
| M20 | Buttons | Hover | Fill sweeps up | 160ms | Instant | |
| M21 | Links with arrows | Hover | Arrow moves 4px | 150ms | None | |
| M22 | Form fields | Focus | Border colour changes | 120ms | Same | |
| M23 | Form messages | Appear | Fade in | 200ms | Instant | Region has `aria-live="polite"` |
| M24 | Get Involved band | Enter viewport | Lattice drifts 24px over the scroll | Linked to scroll | Off | Skip entirely if scroll-driven animations are unsupported |
| M25 | Video thumbnail | Click | Replaced by embed | Instant | Instant | Embed loads after click only |

Global limits: no more than two running animations in a viewport at once, nothing longer than 1.2s, no looping animation anywhere. Turn off M7, M8, M11 follow and M24 when `prefers-reduced-motion: reduce`, when the pointer is coarse, and when `navigator.connection.saveData` is true. Remove `will-change` after each animation ends.

---

## 7. Photography plan

### 7.1 Rules
- No stock photos. No hotlinking: all images are local files.
- Masters at least 3000px on the long edge. Output widths 480, 768, 1080, 1600, 2400 as AVIF with WebP fallback.
- Every image has width, height, `alt` text in both languages, a credit, `permission` and `verified` flags, a `focus` point (x, y, 0 to 1) and a dominant colour used as the loading background. No blur-up files.
- Art direction: each important image has a desktop crop and a mobile crop (different `<picture>` sources) made from the focus point. Faces are never cut by a crop.
- LCP image (hero) has `fetchpriority="high"` and is not lazy. All others are lazy.
- Alt text describes only what is visible. Antigravity must look at each image before writing alt text, and must not take it from file names.
- The build script makes the sizes (`sharp`, build-time dependency only, nothing sent to the browser).

### 7.2 Shot list

| ID | Page | Role | Ratio desktop / mobile | Treatment and interaction | Status |
|---|---|---|---|---|---|
| H1 | Home hero | Candidate portrait | 4:5 arch / 4:5 arch | T1; opening motion M6; tilt M7; parallax M8 | **Missing** (need high-res vertical portrait) |
| S1 | Home story ch.1 (2015, earthquake relief) | Context | 4:5 / 4:5 | T3 or colour, cross-fade M10 | **Missing** |
| S2 | Story ch.2 (civic, heritage) | Kasthamandap or Rani Pokhari | 4:5 / 4:5 | Colour | **Missing** |
| S3 | Story ch.3 (Parliament, ministry) | Archive | 4:5 / 4:5 | T3 | Possible from old site (permission needed) |
| S4 | Story ch.4 (running) | Candidate with residents | 4:5 / 4:5 | Colour | **Missing** |
| R1 | Record row 1, Work detail | Heritage work | 4:3, 21:9 / 4:3, 4:5 | T4 / T2; hover reveal M11 | **Missing** |
| R2 | Record row 2 | Ministry | 4:3 / 4:3 | T3 | Old-site images listed in file 03 (permission needed) |
| R3 | Record row 3 | Listening journey or hackathon | 4:3 / 4:3 | T4 | File 03 lists `birgunj-ktm.webp` and `2023-03-18_hackathon-1.webp` (permission needed) |
| W-01 to W-32 | Ward panel, ward pages, place strip | One verified photo per ward, 4:5 | 4:5 / 4:5 | T5, lightbox | **Missing (all)** |
| A1 | About hero | Portrait | 4:5 arch / 4:5 arch | T1 | **Missing** (can reuse H1 with another crop) |
| T-nn | About timeline | One photo per milestone | 3:2 / 3:2 | T3 for archive, else T4 | Partial (old site) |
| W1 to W12 | Work list and details | One per record | 4:3 and 21:9 / 4:3 and 4:5 | T3 or T4; shared transition M19 | File 03 lists 12 initiative images (permission needed) |
| G-nn | Gallery | Editorial set, categories as in file 03 | Mixed | Per 5.7 | Partial |
| GI1 | Get Involved band | Portrait or team | 4:5 arch / 4:5 arch | T1 | **Missing** |
| E1 | Events | Optional event image | 3:2 / 3:2 | T4 | None yet |
| OG | Social share, all pages | 1200×630, uses poster layout | 1.91:1 | Logo, name, tagline, portrait | To be built from the asset folder |
| V-nn | Videos | Thumbnails of 8 listed YouTube videos | 16:9 | Click to load | Available (file 03) |

### 7.3 Interaction summary
Hero: arch open, tilt, parallax. Story: sticky cross-fade. Record: hover reveal. Wards: panel photo. Place strip: scroll-snap and lightbox. Gallery: caption reveal and lightbox. Work list to detail: shared image transition. Archive images: colour on lightbox. The arch mask is not used for any other photo.

### 7.4 Photos still needed (ask the campaign)
High-resolution portrait (vertical and horizontal); ward visits; public meetings; community conversations; heritage work at Kasthamandap and Rani Pokhari; campaign activity; behind the scenes; volunteers (with written consent). Also the credit line and permission for each old-site image (some pages credit onlinekhabar.com). Check each for party symbols and remove any that show them.

### 7.5 When a photo is missing
- **Preview build:** a neutral ink-tint block in the correct aspect ratio and shape, a dashed outline, and the label "PHOTO NEEDED: [ID], [ratio]". It also lists the file name it expects.
- **Production build:** the slot is removed and the layout falls back to the type-only version described for that block. Never leave an empty frame, a stock image or a broken image.

### 7.6 Balance between heavy photography and speed
The site is photo-led, so it stays fast by: one eager image per page; AVIF; art-directed crops so phones do not download desktop images; sizes set exactly; dominant-colour placeholders; `content-visibility: auto` on sections below the fold; no autoplay video, ever; hover-reveal images preloaded as small thumbnails only; large lightbox images loaded on demand; and respecting Save-Data. Budgets are in section 11.

---

## 8. Video
- Thumbnails come from the YouTube thumbnail URL listed in file 03. On click, replace with an iframe from `youtube-nocookie.com`. Include a privacy line under the video group.
- No video in the hero. The old hero video is not reused.
- The three held party-era videos stay out.

---

## 9. Functionality checklist

Every item below MUST work at each approval stop. Report any that do not.

| Element | Where | Expected behaviour |
|---|---|---|
| Logo | Header, footer | Goes to the home page of the current language |
| Skip link | Top of every page | First Tab stop; jumps to `#main` |
| Nav items (5) | Header, menu | Go to the page; set `aria-current`; diamond marks the active item |
| Get Involved (header, bottom bar, band) | All pages | Goes to `/get-involved/`; the band's ward select pre-fills `?ward=` |
| Language switch | Header, menu, footer | Same page in the other language; keeps hash and query |
| Mobile Menu button | Bottom bar | Opens the sheet; focus trap; Esc and close work; links close it |
| Hero buttons | Home | "Explore the Vision" goes to `/vision/`; "Explore Her Work" goes to `/work/` |
| Ward tile (32) | Home, Vision | Selects the ward; panel updates in place; no page load |
| Ward select list | Home, Vision | Same as tiles; announced to screen readers |
| Index / Map toggle | Home, Vision | Switches the view; state kept while on the page |
| Map: zoom, pan, reset | Home, Vision | Plus and minus buttons, drag and arrow keys to pan, reset button; scroll wheel zooms only with Ctrl held; on touch the map is inactive until "Explore map" is pressed |
| "Tell us about ward N" | Ward panel, ward page | Goes to `/get-involved/?ward=N#volunteer-form`; ward pre-filled |
| "Ward page" | Ward panel | Goes to `/wards/ward-NN/` |
| Ward prev and next | Ward pages | Go to the neighbouring ward; ward 1 and 32 wrap |
| Record row | Home, Work | Opens the detail page |
| Work filters | Work | Filter, update count, update hash; hash on load applies the filter |
| Work source links | Work, detail | Open the cited page; every record has one |
| Timeline year rail | About | Scrolls to the entry; highlights the one in view |
| News tabs | News & Media | Switch panels; arrow keys move; hash updates |
| Gallery chips | Gallery | Filter; only filled categories show |
| Gallery tile | Gallery | Opens lightbox at that image |
| Lightbox controls | Gallery, place strip | Next, previous, close, arrow keys, Esc, swipe; focus returns on close |
| Video thumbnail | News, About | Loads the player on click; keyboard activatable |
| Event "Add to calendar" | Event detail | Downloads a valid `.ics` |
| Social links | Footer, menu, Events empty state | Open the correct account (same tab, with an "external" icon) |
| Volunteer form | Get Involved | Per section 5.9; never says "sent" |
| Contact form | Contact | Per `01` section 6; same honesty rule |
| Footer links | All | All resolve |
| 404 page | Bad URLs | Shows the 404 page with working links |
| Print | Work detail and About | Sensible print styles (no bars, URLs after links) |

Antigravity MUST also run an automated link and asset check and a click-through of every row at every stop, and report any that fail, including the exact page and element.

---

## 10. Responsive plan

| Breakpoint | Width | What changes |
|---|---|---|
| XS | 360 to 479 | Minimum design width. Single column, 4-col grid, 16px margins. |
| S | 480 to 767 | Same layout with larger type steps and wider images. |
| M | 768 to 1079 | 8-col grid. Hero side by side with a smaller headline. Ward index 6 across. Menu stays as the bottom bar and sheet. |
| L | 1080 to 1439 | 12-col grid. Desktop header and nav. Hover effects on. |
| XL | 1440 to 1919 | Content max 1280. Hero art may bleed. |
| 2XL | 1920+ | Content stays 1280; the hero image caps at 1600; margins grow. |

Designed mobile layouts (not scaled desktop): arch portrait comes before the headline; hero buttons stack, each at least 52px; story chapters have their own photo; record rows have a left thumbnail; the ward index is 4 across and the panel sits below it; the place strip is a swipe row; the gallery is one column; tabs and chips scroll horizontally with a visible edge fade; the bottom bar holds the two main actions in thumb reach.

Touch: every tap target at least 48×48 CSS px with 8px between targets. No hover-only information. Safe-area insets respected. Primary actions sit in the lower half of the screen.

Nepali text: test every layout with Nepali strings; allow headings to wrap; no fixed-height text boxes; no letter-spacing on Devanagari.

---

## 11. Technical approach

**Stack.** HTML5, CSS3, vanilla JavaScript (ES modules, no bundler), plus the Node build script from the handover. **No animation or gallery library is added.** Reason: every effect in section 6 is achievable with native CSS, `IntersectionObserver`, `<dialog>`, `popover` and the View Transitions API. Size cost of libraries: zero. If a requirement later cannot be met natively, Antigravity must stop and ask before adding any dependency, and name the library, its size and the reason.

The only new build-time dependency is `sharp` for image sizes. Nothing from it is shipped.

**Folder structure.**
```
sumana-website/
  content/   profile.json work.json news.json events.json gallery.json vision.json
             wards.json links.json ui.ne.json ui.en.json
  data/      wards.geojson
  src/
    templates/   css/ (tokens.css base.css layout.css components.css pages.css motion.css)
    js/modules/  nav.js hero.js story.js wards.js filters.js gallery.js video.js forms.js
  assets/
    brand/   logo/ pattern/ social/        (from the supplied folder; do not edit the originals)
    fonts/   images-src/ icons/
  build.js   dist/   vercel.json   README.md
```

**Content in JSON.** Every text item has `ne` and `en`. Every record has `source`, `verified`, `placeholder`. Images have `focus`, `credit`, `permission`, `alt_ne`, `alt_en`. Events have `date_ad` and `date_bs`. Production build excludes `verified:false` and `placeholder:true` items and hides all preview badges.

**Bilingual.** Nepali at `/`, English at `/en/`. Every page links to its counterpart (language switch, `hreflang`). Nepali copy marked "draft" in JSON is flagged for human review and never published as final.

**Build output.** Pages, hashed CSS and JS, responsive images, `sitemap.xml`, `robots.txt`, per-page meta and Open Graph tags, the `.ics` files, and a JSON-LD block for the person and the website. `SITE_URL` is an environment variable; canonical and `hreflang` use it. Preview builds set `noindex`.

**Fonts.** Self-hosted subsets, per section 3.2.

**Progressive enhancement.** Content and links work without JavaScript. The menu works as a plain link list. Forms validate with built-in browser checks before the JS layer improves them.

**Hosting headers (`vercel.json`).** Long cache for hashed assets; security headers; a Content-Security-Policy that allows `frame-src https://www.youtube-nocookie.com` and `img-src 'self' data: https://img.youtube.com`; clean URLs with trailing slash. Redirect old MP URLs only if the old domain is reused.

---

## 12. Content and accuracy rules

### 12.1 Carried over
- Never invent achievements, numbers, quotes, endorsements, events, dates or contacts.
- Every work and news record has a `source` URL and a `verified` flag. Production hides `verified:false`.
- Status labels: **Done** (documented result), **Initiated**, **Raised** (advocacy), **Proposed**. Proposals are never shown as results.
- Always "former" for MP and minister. Describe her as "Candidate for Mayor".
- No RSP name, bell symbol or old keywords. Do not reuse the old MP-era logos.
- No mayoral promises she has not made. The Vision page stays in holding state until the campaign supplies content. Parliamentary-period priorities live under Her Work only.
- No donation feature. No public comments. The election-information block stays hidden until the Election Commission publishes a date. As of reporting up to 12 December 2026 no date was fixed.
- Do not machine-translate quotes. Flag Nepali copy for human review.
- "Independent" appears only in the poster's wording: "Independent Candidate". Its Nepali form is a draft for review.
- Use only the hashtag #Sumana4KTM. Invent no other slogans or hashtags.
- Do not display the ward 26 residence line, the "110 actions" figure, or the "2015–2018" heritage dates until verified.
- Do not publish the poster's event until the client says it is public.

### 12.2 Placeholder policy (F6)
Placeholders are allowed to show structure, in preview only.
- Every placeholder has `placeholder:true` in JSON, shows a visible "SAMPLE" or "PHOTO NEEDED" label, and is excluded from the production build. A check in `build.js` MUST fail the production build if any placeholder is included.
- Placeholder text is neutral structure text ("Event title", "Short description goes here"), never a made-up fact, quote, number, date, name or contact about her or the campaign.
- Placeholder dates and numbers are visibly fake (for example "00 Month 0000").
- Never make a placeholder look like a real record.

---

## 13. Build order, approval stops and QA

Each stop ends with: screenshots at 360, 390, 768, 1024 and 1440 widths (and in Nepali for key pages), a list of anything not working, a changelog against this roadmap, and a Lighthouse report from Stop 3 onward. Work in a branch; keep the current preview as a tagged version. **Do not continue past a stop without written approval.**

| Stage | Work | Stop |
|---|---|---|
| 0 | Open the live preview and the four reference sites in the browser and take screenshots. Produce the asset inventory (1.3). Report differences from this audit. Change nothing. | **Stop 0** |
| 1 | Design system: tokens, type, components, motifs, a dev-only style guide page, contrast table, brand assets placed | **Stop 1** |
| 2 | Shell: header, mobile bottom bar and menu, footer, language switch, page transitions, 404 | **Stop 2** |
| 3 | Home page complete with the photo system, ward index and map, placeholders per policy | **Stop 3** (largest review) |
| 4 | About, Her Work and detail, Vision, 32 ward pages | **Stop 4** |
| 5 | News & Media with Gallery and lightbox, Events, Get Involved, Contact, Privacy | **Stop 5** |
| 6 | Responsive and Nepali pass, performance, accessibility, SEO | **Stop 6** |
| 7 | Final QA, README, missing-content list, backend list | **Final** |

Final deliverables: source, README with update instructions (news, events, work, gallery, wards), `MISSING_CONTENT.md`, `BACKEND_TODO.md`.

### QA checklist (run at Stop 6 and Final; partial runs at earlier stops)
1. **Click-through:** every row in section 9, in both languages. Record result per row.
2. **Devices:** 360×640, 390×844, 412×915, 768×1024, 1024×768, 1440×900, 1920×1080. Real iPhone and Android if possible.
3. **Browsers:** current Chrome, Safari (macOS and iOS), Firefox, Samsung Internet.
4. **Slow connection:** Chrome DevTools "Slow 4G" with 4× CPU slowdown. Record LCP, CLS, INP.
5. **Keyboard only:** every function reachable; focus always visible; no traps except in the open menu and lightbox, which release on close.
6. **Screen reader spot checks:** menu, tabs, filters, ward panel, lightbox, forms.
7. **Zoom:** 200% and text-only 200% without loss of content.
8. **Reduced motion:** all effects off, nothing broken.
9. **No JavaScript:** content and navigation still usable.
10. **Console:** zero errors and zero warnings on every page. Zero 404s in the network panel.
11. **Nepali:** no missing glyphs, conjuncts render, line height is comfortable, long words wrap.
12. **Placeholders:** production build contains none. Search the output for "TO BE FILLED", "SAMPLE", "PHOTO NEEDED", "[NEEDED]" and `placeholder`.
13. **Links:** automated check of internal and external links; list any external failures.
14. **Metadata:** each page has its own title, description, Open Graph tags, canonical and `hreflang`.

---

## 14. Performance, accessibility and SEO targets

**Performance (mobile, Lighthouse simulated Slow 4G):** score 90 or higher on every page; LCP 2.5s or better; CLS 0.05 or lower; INP 200ms or better; total blocking time under 200ms.
**Budgets:** home page critical path (HTML, CSS, JS, two fonts, hero image) 350 KB or less; hero image 120 KB or less on phones and 220 KB or less on desktop; gallery thumbnails 60 KB or less each; JavaScript 45 KB gzip or less in total, loaded per page; CSS 35 KB gzip or less.
**Accessibility:** WCAG 2.2 AA; Lighthouse accessibility 100; correct heading order; landmarks; visible focus; contrast per 3.1; bilingual alt text; `lang` on Nepali text inside English pages and the reverse; form errors linked to fields; no colour-only signals; targets at least 48px.
**SEO:** one H1 per page; per-page title and description (not repeated); Open Graph and Twitter tags with the OG image; canonical and `hreflang` pairs; `sitemap.xml`; `robots.txt`; ward pages `noindex` until filled; preview site `noindex`; meaningful link text; Lighthouse SEO 100.

These are targets. Report the real measured numbers at each stop, not the targets.

---

