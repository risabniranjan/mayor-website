# Sumana Shrestha for Mayor of Kathmandu — Website

Static, bilingual (Nepali `/` and English `/en/`) campaign website built with HTML5, CSS3, vanilla JavaScript, and a plain Node.js build script (`build.js`).

## Build Commands

- **Production build** (excludes `verified: false` items):
  ```bash
  node build.js
  ```
  Outputs to `dist/`.
- **Preview build** (includes `verified: false` items with an `Unverified` badge):
  ```bash
  node build.js --preview
  ```
  Outputs to `dist-preview/`.
- **Build both:**
  ```bash
  node build.js --all
  ```

## Updating Content

All copy and structured data live in `content/`:
- `profile.json` — Candidate role, headline, intro, biography, education, timeline
- `wards.json` — All 32 Kathmandu Metropolitan City wards (`TO BE FILLED` placeholders for ward stats & priorities)
- `work.json` — Public record items (`civic`, `ministry`, `parliament`, `initiatives`) and parliamentary-period priorities
- `news.json` — Announcements, op-eds, and media coverage
- `events.json` — Upcoming and past events
- `gallery.json` — Photo inventory with `permission` and `verified` flags
- `vision.json` — Kathmandu Vision holding copy and themes
- `links.json` — Social links and external records
- `ui.ne.json` / `ui.en.json` — Navigation, labels, and footer strings

Every record has a `source` URL and a `verified` boolean. Set `verified: true` only after campaign confirmation.
