(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = document.documentElement.lang === "ne" ? "ne" : "en";

  // 1. Sticky shrinking header, scroll progress bar, and back-to-top
  const header = document.querySelector("[data-site-header]");
  const progressBar = document.querySelector("[data-scroll-progress]");
  const backToTop = document.querySelector("[data-back-to-top]");

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 480);
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  // 2. Mobile navigation drawer
  const menuBtn = document.querySelector("[data-menu-open]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const closeBtn = document.querySelector("[data-menu-close]");

  if (menuBtn && drawer && closeBtn) {
    const openMenu = () => {
      drawer.hidden = false;
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };
    const closeMenu = () => {
      drawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      menuBtn.focus();
    };
    menuBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) closeMenu();
    });
  }

  // 3. Scroll-triggered reveals
  const reveals = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Ward jump dropdown
  const wardSelect = document.querySelector("[data-ward-select]");
  if (wardSelect) {
    wardSelect.addEventListener("change", () => {
      const slug = wardSelect.value;
      const base = wardSelect.getAttribute("data-ward-base") || "/wards/";
      if (slug) window.location.href = `${base}${slug}/`;
    });
  }

  // 5. Interactive Kathmandu 32-Ward SVG Map from /assets/data/wards.geojson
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
          if (geom.type === "Polygon") {
            return geom.coordinates.map(ringToPath).join(" ");
          }
          if (geom.type === "MultiPolygon") {
            return geom.coordinates.map((poly) => poly.map(ringToPath).join(" ")).join(" ");
          }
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
          path.setAttribute("aria-label", `${labelText}`);

          const goWard = () => {
            window.location.href = `${wardBase}${slug}/`;
          };

          path.addEventListener("click", goWard);
          path.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              goWard();
            }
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

          // Centroid label from bounding box of first ring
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

        // Zoom controls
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
