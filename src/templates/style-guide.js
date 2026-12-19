const { esc } = require("./layout");

/**
 * Dev-only Style Guide template (ROADMAP_v2.md Stage 1).
 * Rendered only in preview builds; excluded from production.
 */
function renderStyleGuide({ lang }) {
  const isNe = lang === "ne";

  const swatches = [
    { name: "--cream", hex: "#FDF6E3", role: isNe ? "पृष्ठभूमि" : "Page background", text: "#162F34" },
    { name: "--card", hex: "#FFFBE8", role: isNe ? "सूचना कार्ड र फारम" : "Info card & form surface", text: "#162F34" },
    { name: "--ink", hex: "#162F34", role: isNe ? "मुख्य अक्षर र गाढा खण्ड" : "Text, dark bands, primary button", text: "#FDF6E3" },
    { name: "--orange", hex: "#EB7B33", role: isNe ? "मुख्य आकर्षण र बटन" : "Accent fills, Get Involved CTA", text: "#162F34" },
    { name: "--orange-text", hex: "#AD5B25", role: isNe ? "क्रिममा सुन्तला अक्षर (१८px+)" : "Orange text on cream (18px+ / bold)", text: "#FDF6E3" },
    { name: "--ink-muted", hex: "#3F5558", role: isNe ? "सहायक अक्षर र क्याप्सन" : "Secondary text & captions", text: "#FDF6E3" },
    { name: "--teal-muted", hex: "#2B5D63", role: isNe ? "आइकन र बुट्टा" : "Icons & pattern tint", text: "#FDF6E3" }
  ];

  const swatchHtml = swatches
    .map(
      (s) => `
      <div style="background:${s.hex};color:${s.text};padding:20px;border:1px solid var(--rule);border-radius:4px;">
        <strong>${esc(s.name)}</strong><br>
        <span>${esc(s.hex)}</span><br>
        <small>${esc(s.role)}</small>
      </div>`
    )
    .join("");

  return `
    <section style="padding-block: var(--space-12);">
      <div class="container">
        <h1>${isNe ? "डिजाइन प्रणाली (पूर्वावलोकन मात्र)" : "Design System Style Guide (Dev Preview Only)"}</h1>
        <p style="margin-top: var(--space-4); color: var(--ink-muted);">
          ${isNe ? "चरण १: रङ, टाइपोग्राफी, बटन, आकृति र पहुँच परीक्षण।" : "Stage 1: Poster palette, typography, components, motifs, and WCAG 2.2 AA contrast."}
        </p>

        <div class="woven-strip" style="margin-block: var(--space-8);"></div>

        <h2>${isNe ? "१. रङ प्रणाली" : "1. Colour Tokens"}</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-top:var(--space-6);">
          ${swatchHtml}
        </div>

        <hr class="rule" style="margin-block: var(--space-12);">

        <h2>${isNe ? "२. टाइपोग्राफी" : "2. Typography Scale"}</h2>
        <div style="margin-top:var(--space-6);display:flex;flex-direction:column;gap:16px;">
          <div style="font-family:var(--font-heading);font-size:var(--text-display);font-weight:800;line-height:1.1;">
            ${isNe ? "समृद्धि, सुशासन र रूपान्तरण" : "Prosperity, good governance"}
          </div>
          <h1>${isNe ? "शीर्षक १ (H1)" : "Heading 1 — Anek Devanagari 700"}</h1>
          <h2>${isNe ? "शीर्षक २ (H2)" : "Heading 2 — Section Title"}</h2>
          <h3>${isNe ? "शीर्षक ३ (H3)" : "Heading 3 — Item Title"}</h3>
          <p>${isNe ? "यो १८ पिक्सेल मुक्ता फन्टमा मुख्य अनुच्छेद हो। देवनागरी र ल्याटिन दुवैमा सहज पठनीयता।" : "Body copy in 18px Mukta with 1.6 line-height and 65ch max measure for comfortable editorial reading."}</p>
        </div>

        <hr class="rule" style="margin-block: var(--space-12);">

        <h2>${isNe ? "३. बटन, स्थिति र फारम" : "3. Buttons, Status & Forms"}</h2>
        <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin-top:var(--space-6);">
          <a class="btn-primary" href="#top">${isNe ? "मुख्य बटन" : "Primary Button"}</a>
          <a class="btn-accent" href="#top">${isNe ? "सहभागी हुनुहोस्" : "Get Involved"}</a>
          <a class="link-arrow" href="#top">
            <span>${isNe ? "थप हेर्नुहोस्" : "Explore Her Work"}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </a>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:24px;margin-top:var(--space-6);">
          <span class="status-label"><span class="diamond" aria-hidden="true"></span>${isNe ? "सम्पन्न" : "Done"}</span>
          <span class="status-label"><span class="diamond" aria-hidden="true"></span>${isNe ? "सुरुआत" : "Initiated"}</span>
          <span class="status-label"><span class="diamond" aria-hidden="true"></span>${isNe ? "उठान" : "Raised"}</span>
          <span class="status-label"><span class="diamond" aria-hidden="true"></span>${isNe ? "प्रस्तावित" : "Proposed"}</span>
        </div>

        <div style="max-width:480px;margin-top:var(--space-8);display:grid;gap:16px;">
          <div class="field">
            <label for="sg-input">${isNe ? "नाम" : "Full Name"}</label>
            <input id="sg-input" type="text" placeholder="${isNe ? "तपाईंको नाम" : "Your name"}">
          </div>
          <div class="field">
            <label for="sg-err">${isNe ? "त्रुटि अवस्था" : "Error State"}</label>
            <input id="sg-err" type="text" aria-invalid="true" value="Invalid">
            <span class="field-error">${isNe ? "कृपया मान्य विवरण लेख्नुहोस्।" : "Please enter a valid value."}</span>
          </div>
          <div class="notice-box">${isNe ? "सूचना सन्देश बक्स" : "Notice message block"}</div>
        </div>

        <hr class="rule" style="margin-block: var(--space-12);">

        <h2>${isNe ? "४. आर्च फ्रेम र बुट्टा" : "4. Signature Arch & Brand Assets"}</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;margin-top:var(--space-6);align-items:start;">
          <div>
            <div class="arch-frame">
              <img src="/assets/brand/logo/profile-picture.webp" alt="Arch frame sample">
            </div>
            <p class="photo-caption">${isNe ? "आर्च फ्रेम (४:५)" : "T1 Arch frame (4:5)"}</p>
          </div>
          <div>
            <img src="/assets/brand/logo/horizontal-light.webp" alt="Sumana for Kathmandu light lockup" style="max-width:260px;">
            <p class="photo-caption">${isNe ? "मुख्य लोगो लकअप" : "Supplied horizontal light lockup"}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="band-ink" style="padding-block: var(--space-12);">
      <div class="container">
        <h2>${isNe ? "गाढा इन्क खण्ड (४% जाली बुट्टा)" : "Dark Ink Band (4% Lattice Texture)"}</h2>
        <p style="margin-top:var(--space-4);color:var(--cream);">
          ${isNe ? "गाढा पृष्ठभूमिमा क्रिम अक्षर र सेतो/क्रिम फोकस रिङ।" : "Cream text on deep teal-ink (#162F34) with 4% lattice texture."}
        </p>
        <img src="/assets/brand/logo/horizontal-dark.webp" alt="Sumana for Kathmandu dark lockup" style="max-width:240px;margin-top:var(--space-6);">
      </div>
    </section>
  `;
}

module.exports = { renderStyleGuide };
