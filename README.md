# GEC Innovate 2025 – Hackathon & Promptothon Site

Static multi-page website implementing the specified features:

## Pages
- Home (index.html)
- Hackathon (hackathon.html)
- Promptothon (promptothon.html)
- Participate (participate.html) – multi-step registration wizard
- Queries / Contact (contact.html)

## Key Features Implemented
1. Sticky global header with navigation + social icons + placeholder auth button.
2. Hero section (Home) with animated canvas background, CTAs, live simulated stats, responsive layout.
3. About section with image carousel (auto + manual nav + dots) and highlight cards.
4. Hackathon page: domains grid, why participate, roadmap timeline, mentor cards, CTA.
5. Promptothon page: process timeline, rules/judging cards, sample prompts carousel, CTA.
6. Participation page: 4-step wizard
   - Step 1: Select event(s)
   - Step 2: Payment info + UPI copy + UTR capture + dynamic fee
   - Step 3: Participant form + optional file upload (drag/drop)
   - Step 4: Success ticket (downloadable as text pseudo-PDF) stored locally.
7. Query system: Floating FAB modal + Contact page form. Both persist queries to localStorage (simulating backend) with ARIA live region feedback.
8. Gamification: Simulated participant & registration counters + trending domain rotation.
9. Animations: Scroll reveal (IntersectionObserver), hover states, subtle card lifts, hero particle canvas.
10. Accessibility: ARIA labels, breadcrumb, focus trapping in modal (basic), semantic headings, accessible buttons, color contrast mindful.
11. Responsive Design: Mobile nav drawer, flexible grids, fluid typography/sections.
12. Consistent UI: Shared CSS tokens (vars for color, radii, gradient), button variants, cards, timelines, tags, badges.
13. Download Ticket: Generates text ticket file (simple & offline-friendly).

## Tech Stack
Pure static assets:
- HTML5
- CSS (no framework)
- Vanilla JavaScript (ES6 IIFE pattern)

No build tooling required.

## Running Locally
Just open the files in a browser, or serve via a lightweight static server for proper relative path handling & future extension:

```bash
# Python
python -m http.server 8080 -d site
# Node (if installed)
npx serve site
# Or using PowerShell
Start-Process http://localhost:8080; python -m http.server 8080 -d site
```
Navigate to: http://localhost:8080/index.html

## Data Persistence (Simulated)
- Registrations: localStorage key `gec_regs`.
- Queries: localStorage key `gec_queries`.

You can inspect via browser devtools > Application > Local Storage.

## File Structure
```
site/
  index.html
  hackathon.html
  promptothon.html
  participate.html
  contact.html
  assets/
    css/styles.css
    js/main.js
```

## Enhancements (Next Steps)
- Backend integration (API) for real registrations & payments.
- Payment gateway (e.g. Razorpay / Stripe) replacing static UTR capture.
- PDF ticket generation using jsPDF (or server render) with QR code.
- Authentication & user dashboard (saved team info, submission uploads).
- Admin panel for queries, registrations export (CSV / dashboard).
- Domain popularity calculation from real data instead of simulation.
- Dark/light theme toggle & reduced motion preference handling.
- Enhanced accessibility audit (tab order tailoring, skip links, focus outlines polish).
- SEO improvements (meta tags per page, structured data, sitemap.xml).

## Customizing
Search in `styles.css` for the `:root` block to update theme colors or fonts. Replace Unsplash placeholder images with local assets.

## Browser Support
Tested (expected to work) on latest Chrome, Edge, Firefox. Safari should work; IntersectionObserver fallback just omits reveal animation if unsupported.

## License
MIT (feel free to adapt for your institution / event).

---
Feel free to extend or request additional functionality (teams management, submission portal, scoring dashboard, etc.).

