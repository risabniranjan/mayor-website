# Sumana Shrestha for Mayor: website brief (v2)
Research date: 16 December 2026. Companion files: `02_content.md`, `03_media_gallery.md`, `04_external_links.md`.
This brief replaces the original outline. Where they differ, follow this one.

## 1. Goal
A bilingual campaign website for Sumana Shrestha, candidate for Mayor of Kathmandu Metropolitan City (KMC). It answers three questions: who she is, what she has done, and what she plans for Kathmandu. It feels like an editorial publication combined with a civic information platform.

## 2. What changed from the outline, and why
1. **Candidate status.** She announced on 18 November 2026. The old site's "MP" wording is out of date. Always write "former" for MP and minister.
2. **No party identity.** She has left the Rastriya Swatantra Party (RSP). Do not reuse RSP names, the bell (ghanti) symbol, or the old meta keywords. Reports differ on whether she is running as an independent, so do not state it until the campaign confirms.
3. **No published mayoral platform yet.** The old site's four priorities are from her parliamentary period. Never present them as Kathmandu promises.
4. **Nepali first.** Nepali at `/`, English at `/en/`, matching the old site. Every content item has `ne` and `en` fields.
5. **Leaner navigation.** About, Vision, Her Work, News & Media, Events, plus a "Get Involved" button and a language switch. Gallery sits under News & Media. Contact is in the footer and mobile menu.
6. **No donation feature.** The US reference sites have one; leave it out unless the campaign's legal adviser approves.
7. **Small build script.** A plain Node script renders JSON into static HTML, so headers and footers are not copied by hand and content is visible to search engines. No framework.
8. **No public comments** in version 1, to avoid unmoderated abuse.
9. **Election information** section, hidden until the Election Commission publishes the date.

## 3. Lessons from the reference sites (home pages reviewed, text and structure only)
| Site | Borrow | Avoid |
|---|---|---|
| bellfordurham.com | Personal first-person voice, name pronunciation, community photography, press section | Long repeated calls to donate; very long home page |
| early4caledon.ca | Two-part headline around the portrait, clear "My Record" page, short priority blocks | Repeated slogan blocks and menus |
| rickblangiardiformayor.com | Plain-language FAQ on issues, downloadable plan | Dated icon tiles; long FAQ open on the home page |
| brandonforchicago.com | Short navigation, record page linked by theme, strong hero | Big statistic counters (she has no verified figures for this) |

Visual layout, motion and typography were not assessed visually. Open each site in the Antigravity browser and take screenshots before designing.

## 4. Design direction
**Colour.** Use the campaign palette file. Map it to `--color-primary`, `--color-secondary`, `--color-accent`, `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-border`. Check WCAG AA contrast for every text pairing. Do not invent brand colours.

**Type.** Headings: Anek Devanagari. Body: Mukta. Both cover Nepali and Latin. Body 17 to 18px, line height 1.65 or more for Devanagari, line length under 75 characters.

**Signature element.** A "32 wards" index: a quiet grid of ward numbers used in the volunteer form, event filters and the "Tell us about your ward" call. Show no ward data that has not been supplied. Keep everything else restrained.

**Layout.** Left-aligned editorial grid, asymmetric, large photography, rules and space rather than card boxes.

```
HOME
[logo]        About  Vision  Work  News  Events   [ne|en] [Get Involved]
[ headline, large, left          ][ portrait, full height, right ]
[ one-line intro + 2 buttons     ][                              ]
[ Who she is: short story + photo ]
[ Record: 3 featured items, list layout ]
[ Vision: themes, or "Help shape it" ward call ]
[ News: 1 lead + 3 rows ] [ Events: upcoming or empty state ]
[ Get involved band ]
[ footer ]
```

**Motion.** One hero load sequence, and motion that responds to clicks. Respect `prefers-reduced-motion`. No autoplay video in the hero on mobile.

**Avoid.** Gradient washes, uppercase eyebrow labels, identical rounded cards, fade-up on every section, stock photos.

## 5. Pages
| Page | Contents | If content is missing |
|---|---|---|
| Home | Hero, short story, featured record, vision, news, events, join | Hide the empty block |
| About | Story, timeline, education, career, civic work, values, speeches | Timeline shows only dated items |
| Vision | Theme modules: challenge, vision, approach, public benefit | "Platform being prepared" plus a ward feedback form |
| Her Work | Filters: All, Ministry, Parliament, Initiatives, Civic. Status label on each | No outcome shown without a source |
| Work detail | Title, date, description, status, image, source link | |
| News & Media | Updates, interviews, articles she wrote, coverage | |
| Gallery | Editorial grid, category filter, captions, keyboard lightbox | Show only filled categories |
| Events | Upcoming, past, detail view, calendar link | "No events announced yet" with social links |
| Get Involved | Ways to help and volunteer form | |
| Contact | Form, media enquiry checkbox, socials | No address, phone or map until supplied |
| Privacy | What is collected, why, who sees it, how long, how to delete | Draft, needs approval |

**Status labels:** `Done` (documented result), `Initiated`, `Raised` (advocacy), `Proposed`.

## 6. Forms
Volunteer: name, phone or email (one required), ward (1 to 32 or outside KMC), interests, skills (optional), message (optional), consent checkbox.
Contact: name, email, phone (optional), concerned authority (optional), message, media enquiry.
Build validation, error and success states. No backend exists yet: mark the integration point in `js/forms.js`, and show a message that the form is not yet live. Never display "sent" unless a service confirmed it.

## 7. Technical
HTML5, CSS3, vanilla JavaScript, one Node build script.
```
sumana-website/
  content/   profile.json work.json news.json events.json gallery.json vision.json links.json ui.ne.json ui.en.json
  src/       templates/  css/  js/
  assets/    images/ icons/ logos/ fonts/ docs/
  build.js   dist/   README.md
```
Requirements: responsive from 360px; semantic HTML; keyboard access and visible focus; alt text; WebP/AVIF with `srcset`; lazy loading; video loaded on click; per-page titles, descriptions, Open Graph, `hreflang`, sitemap, favicon. Target Lighthouse 90+ on mobile. Redirect old URLs (`/about/`, `/priorities/`, `/parliament/`, `/media/`) if the domain is reused.

## 8. Accuracy rules
- Never invent achievements, numbers, quotes, endorsements, events, dates or contacts.
- Each work and news record needs a `source` URL.
- Keep a `verified: true/false` flag. Production build excludes `false` items.
- Do not machine-translate quotes. Flag translated copy for human review.

## 9. Order of work and delivery
1. Research and written design plan. 2. Content model. 3. Design system. 4. Home page, then **stop for approval**. 5. Other pages. 6. Responsive pass. 7. QA of links, forms, console, accessibility, speed.
Deliver source, README with update instructions, missing-content list and backend list.

