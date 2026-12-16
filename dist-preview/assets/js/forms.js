(function () {
  const lang = document.documentElement.lang === "ne" ? "ne" : "en";

  // Category filter on Her Work page
  const filterBtns = document.querySelectorAll("[data-filter-btn]");
  const workItems = document.querySelectorAll("[data-work-item]");
  if (filterBtns.length && workItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-filter-btn");
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        workItems.forEach((el) => {
          el.hidden = cat !== "all" && el.getAttribute("data-category") !== cat;
        });
      });
    });
  }

  // Prefill ward from ?ward=XX
  const wardSelect = document.querySelector("[data-ward-prefill]");
  if (wardSelect) {
    const params = new URLSearchParams(window.location.search);
    const w = params.get("ward");
    if (w) wardSelect.value = w;
  }

  // Honest form handling (no backend connected yet)
  document.querySelectorAll("[data-campaign-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // BACKEND INTEGRATION POINT: replace with fetch() POST to campaign endpoint
      if (status) {
        status.hidden = false;
        status.textContent =
          lang === "ne"
            ? "यो फारम हाल प्रत्यक्ष सर्भरसँग जोडिएको छैन — पठाइएको छैन। (ब्याकएन्ड जडान बाँकी)"
            : "This form is not yet connected to a live backend — nothing was sent.";
      }
    });
  });
})();
