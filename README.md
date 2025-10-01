SwiftWave Internet - Static Website

This is a simple, responsive static website for a Wi‑Fi internet service with pages for Home, Plans, Coverage, and Support.

Structure

- index.html — Homepage with hero, features, and plan preview
- plans.html — Pricing tiers, comparison table, and order form placeholder
- coverage.html — Coverage checker placeholder and map section
- support.html — FAQs and contact form
- assets/css/styles.css — Shared styles
- assets/js/main.js — Small enhancements (mobile menu, year, reduced‑motion)
- assets/img/logo.svg — Logo asset

Run locally (Windows PowerShell)

- Option 1: Open index.html directly in your browser.
- Option 2: Serve with a simple HTTP server (recommended):

```powershell
npx --yes serve .
# or with Python 3
python -m http.server 8080
```

Then open http://localhost:3000 (serve) or http://localhost:8080 (Python).

Customization

- Update brand name and copy in the HTML files.
- Adjust colors in assets/css/styles.css under the :root variables.
- Replace assets/img/logo.svg with your brand logo.

Notes

- Forms are non-functional placeholders (no backend). Hook them up to your system or a form endpoint service.
- The coverage checker and map are placeholders.


