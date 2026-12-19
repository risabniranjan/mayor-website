(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = document.documentElement.lang === "ne" ? "ne" : "en";

  // 1. Header scroll state (transparent->cream on home, hide on scroll down, show on scroll up)
  const header = document.querySelector("[data-site-header]");
  if (header) {
    let lastY = window.scrollY || 0;
    let ticking = false;
    const updateHeader = () => {
      const y = window.scrollY || 0;
      header.classList.toggle("is-scrolled", y > 24);
      const hasFocus = header.contains(document.activeElement);
      if (!prefersReducedMotion && !hasFocus && y > 120 && y > lastY) {
        header.classList.add("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
      lastY = y;
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });
    updateHeader();
  }

  // 2. Desktop nav sliding diamond marker
  const nav = document.querySelector("[data-desktop-nav]");
  const diamond = document.querySelector("[data-nav-diamond]");
  if (nav && diamond) {
    const links = Array.from(nav.querySelectorAll(".nav-link"));
    const activeLink = links.find((l) => l.getAttribute("aria-current") === "page");
    const moveDiamond = (el) => {
      if (!el) {
        diamond.classList.remove("is-visible");
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const x = elRect.left - navRect.left + elRect.width / 2 - 3.5;
      diamond.style.transform = `translateX(${x.toFixed(1)}px) rotate(45deg)`;
      diamond.classList.add("is-visible");
    };
    if (activeLink) moveDiamond(activeLink);
    links.forEach((l) => {
      l.addEventListener("mouseenter", () => moveDiamond(l));
      l.addEventListener("focus", () => moveDiamond(l));
    });
    nav.addEventListener("mouseleave", () => moveDiamond(activeLink));
  }

  // 3. Language switch preserves current query & hash
  document.querySelectorAll("[data-lang-switch]").forEach((sw) => {
    const baseHref = sw.getAttribute("href");
    if (baseHref && (window.location.search || window.location.hash)) {
      sw.setAttribute("href", baseHref + window.location.search + window.location.hash);
    }
  });

  // 4. Mobile full-screen menu sheet with focus trap & bottom-bar hide on form focus
  const menuBtn = document.querySelector("[data-menu-open]");
  const sheet = document.querySelector("[data-mobile-drawer]");
  const closeBtn = document.querySelector("[data-menu-close]");
  const bottomBar = document.querySelector("[data-mobile-bottom-bar]");

  if (menuBtn && sheet && closeBtn) {
    const focusables = () => Array.from(sheet.querySelectorAll("a[href], button:not([disabled])"));
    const openMenu = () => {
      sheet.hidden = false;
      requestAnimationFrame(() => sheet.classList.add("is-open"));
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      const first = focusables()[0];
      if (first) first.focus();
    };
    const closeMenu = () => {
      sheet.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      setTimeout(() => { sheet.hidden = true; }, prefersReducedMotion ? 0 : 450);
      menuBtn.focus();
    };
    menuBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);
    sheet.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (sheet.hidden) return;
      if (e.key === "Escape") { closeMenu(); return; }
      if (e.key === "Tab") {
        const items = focusables();
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  if (bottomBar) {
    document.addEventListener("focusin", (e) => {
      if (e.target.matches("input, textarea, select")) bottomBar.hidden = true;
    });
    document.addEventListener("focusout", () => {
      if (!document.activeElement?.matches("input, textarea, select")) {
        if (!document.querySelector("[data-campaign-form]")) bottomBar.hidden = false;
      }
    });
  }

  // 5. Home Ward Panel (tiles, select, Index|Map toggle) & Get Involved band ward select
  const wardPanel = document.querySelector("[data-ward-panel]");
  const wardTiles = document.querySelectorAll("[data-ward-tile]");
  const wardSelect = document.querySelector("[data-ward-select]");
  const viewBtns = document.querySelectorAll("[data-ward-view]");
  const indexView = document.querySelector("[data-ward-index-view]");
  const mapView = document.querySelector("[data-ward-map-view]");

  const toNepaliNum = (n) => String(n).replace(/\d/g, (d) => ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"][Number(d)]);

  const selectWard = (id) => {
    const num = Number(id);
    if (!wardPanel || !num) return;
    const slug = `ward-${String(num).padStart(2, "0")}`;
    const wardBase = wardPanel.getAttribute("data-ward-base") || "/wards/";
    const joinBase = wardPanel.getAttribute("data-join-base") || "/get-involved/";

    wardTiles.forEach((t) => t.setAttribute("aria-pressed", Number(t.getAttribute("data-ward-tile")) === num ? "true" : "false"));
    if (wardSelect) wardSelect.value = String(num);

    const numEl = wardPanel.querySelector("[data-ward-panel-num]");
    const titleEl = wardPanel.querySelector("[data-ward-panel-title]");
    const formEl = wardPanel.querySelector("[data-ward-panel-form]");
    const pageEl = wardPanel.querySelector("[data-ward-panel-page]");

    if (numEl) numEl.textContent = lang === "ne" ? toNepaliNum(num) : String(num);
    if (titleEl) titleEl.textContent = lang === "ne" ? `वडा नं. ${toNepaliNum(num)}` : `Ward ${num}`;
    if (formEl) {
      formEl.setAttribute("href", `${joinBase}?ward=${num}#volunteer-form`);
      formEl.textContent = lang === "ne" ? `वडा ${toNepaliNum(num)} बारे सुझाव दिनुहोस्` : `Tell us about ward ${num}`;
    }
    if (pageEl) pageEl.setAttribute("href", `${wardBase}${slug}/`);
  };

  wardTiles.forEach((tile) => {
    tile.addEventListener("click", () => selectWard(tile.getAttribute("data-ward-tile")));
  });

  if (wardSelect) {
    wardSelect.addEventListener("change", () => selectWard(wardSelect.value));
  }

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-ward-view");
      viewBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      if (indexView && mapView) {
        indexView.hidden = mode !== "index";
        mapView.hidden = mode !== "map";
      }
    });
  });

  const joinWardSelect = document.querySelector("[data-join-ward-select]");
  const joinWardCta = document.querySelector("[data-join-ward-cta]");
  if (joinWardSelect && joinWardCta) {
    const base = joinWardCta.getAttribute("data-base") || "/get-involved/";
    joinWardSelect.addEventListener("change", () => {
      joinWardCta.setAttribute("href", `${base}?ward=${joinWardSelect.value}#volunteer-form`);
    });
  }

  // 6. Interactive Kathmandu 32-Ward SVG Map
  const mapContainer = document.querySelector("[data-ward-map-container]");
  const mapSvg = document.querySelector("[data-ward-svg]");
  const tooltip = document.querySelector("[data-map-tooltip]");

  if (mapContainer && mapSvg) {
    const wardBase = mapContainer.getAttribute("data-ward-base") || "/wards/";
    const activeWardId = parseInt(mapContainer.getAttribute("data-active-ward") || "0", 10);
    let zoomLevel = 1;

    fetch("/assets/data/wards.geojson")
      .then((r) => r.json())
      .then((geojson) => {
        const features = geojson.features || [];
        if (!features.length) return;

        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        const scanCoords = (coords) => {
          if (typeof coords[0] === "number") {
            if (coords[0] < minX) minX = coords[0];
            if (coords[0] > maxX) maxX = coords[0];
            if (coords[1] < minY) minY = coords[1];
            if (coords[1] > maxY) maxY = coords[1];
          } else {
            coords.forEach(scanCoords);
          }
        };
        features.forEach((f) => scanCoords(f.geometry.coordinates));

        const W = 600, H = 440, PAD = 18;
        const scale = Math.min((W - PAD * 2) / (maxX - minX), (H - PAD * 2) / (maxY - minY));
        const offsetX = (W - (maxX - minX) * scale) / 2;
        const offsetY = (H - (maxY - minY) * scale) / 2;

        const project = ([lon, lat]) => [
          offsetX + (lon - minX) * scale,
          H - (offsetY + (lat - minY) * scale)
        ];

        const ringToPath = (ring) =>
          ring.map((pt, i) => `${i === 0 ? "M" : "L"}${project(pt).map((n) => n.toFixed(1)).join(",")}`).join("") + "Z";

        const geomToPath = (geom) => {
          if (geom.type === "Polygon") return geom.coordinates.map(ringToPath).join(" ");
          if (geom.type === "MultiPolygon") return geom.coordinates.map((poly) => poly.map(ringToPath).join(" ")).join(" ");
          return "";
        };

        const ns = "http://www.w3.org/2000/svg";
        const g = document.createElementNS(ns, "g");
        mapSvg.appendChild(g);

        features.forEach((f) => {
          const wNum = f.properties.ward;
          const slug = `ward-${String(wNum).padStart(2, "0")}`;
          const labelText = lang === "ne" ? `वडा ${wNum}` : `Ward ${wNum}`;

          const path = document.createElementNS(ns, "path");
          path.setAttribute("d", geomToPath(f.geometry));
          path.setAttribute("class", `ward-path${wNum === activeWardId ? " is-active" : ""}`);
          path.setAttribute("tabindex", "0");
          path.setAttribute("role", "link");
          path.setAttribute("aria-label", labelText);

          const goWard = () => { window.location.href = `${wardBase}${slug}/`; };
          path.addEventListener("click", goWard);
          path.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goWard(); }
          });

          if (tooltip) {
            const showTip = (e) => {
              tooltip.textContent = labelText;
              tooltip.hidden = false;
              const rect = mapContainer.getBoundingClientRect();
              const x = (e.clientX || rect.left + rect.width / 2) - rect.left + 12;
              const y = (e.clientY || rect.top + rect.height / 2) - rect.top - 28;
              tooltip.style.left = `${Math.max(8, Math.min(rect.width - 110, x))}px`;
              tooltip.style.top = `${Math.max(8, y)}px`;
            };
            path.addEventListener("mousemove", showTip);
            path.addEventListener("focus", showTip);
            path.addEventListener("mouseleave", () => { tooltip.hidden = true; });
            path.addEventListener("blur", () => { tooltip.hidden = true; });
          }

          g.appendChild(path);

          const firstRing = f.geometry.type === "Polygon" ? f.geometry.coordinates[0] : f.geometry.coordinates[0][0];
          let cx = 0, cy = 0;
          firstRing.forEach((pt) => {
            const [px, py] = project(pt);
            cx += px;
            cy += py;
          });
          const text = document.createElementNS(ns, "text");
          text.setAttribute("x", (cx / firstRing.length).toFixed(1));
          text.setAttribute("y", (cy / firstRing.length).toFixed(1));
          text.setAttribute("class", "ward-label");
          text.textContent = String(wNum);
          g.appendChild(text);
        });

        mapContainer.querySelectorAll("[data-map-zoom]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const mode = btn.getAttribute("data-map-zoom");
            if (mode === "in") zoomLevel = Math.min(2.2, zoomLevel + 0.25);
            else if (mode === "out") zoomLevel = Math.max(1, zoomLevel - 0.25);
            else zoomLevel = 1;
            const tx = (W * (1 - zoomLevel)) / 2;
            const ty = (H * (1 - zoomLevel)) / 2;
            g.setAttribute("transform", `translate(${tx.toFixed(1)},${ty.toFixed(1)}) scale(${zoomLevel})`);
          });
        });
      })
      .catch(() => {});
  }
})();
