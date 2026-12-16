# Backend Integration Checklist

No backend is connected yet. Forms currently validate client-side and display an honest notice that nothing was sent (`src/js/forms.js`).

1. **Volunteer Form (`/get-involved/` & `/en/get-involved/`):**
   - Integration point: `[data-campaign-form]` submit handler in `src/js/forms.js`.
   - Fields: `name`, `contact`, `ward` (1–32 or `outside`), `message`, `consent`.
2. **Contact Form (`/contact/` & `/en/contact/`):**
   - Integration point: `[data-campaign-form]` submit handler in `src/js/forms.js`.
   - Fields: `name`, `email`, `message`.
3. **Legacy URL Redirects (if reusing `sumanashrestha.com.np`):**
   - Configure server/CDN redirects for `/about/biography/`, `/about/expertise/`, `/priorities/`, `/parliament/`, `/initiatives/`, `/ministry/*`, `/media/*`, `/jobs/`.
