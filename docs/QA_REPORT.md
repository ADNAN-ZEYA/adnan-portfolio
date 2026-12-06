# QA report

## Executed locally

- `npm run build`: passed after the final content and metadata changes; 17 application pages/route variants plus the icon were generated, with a dynamic enquiry endpoint.
- `npm run typecheck`: passed; the production build also ran TypeScript successfully.
- `npm run lint`: passed with one warning in preserved legacy `main.js` (unused `particles`); no errors in the new app.
- `npm audit --omit=dev`: 0 vulnerabilities reported at the time of testing. The initial full install audit also reported 0.
- Playwright with installed Chrome against the development server: homepage, work listing, SafeChat case study and contact returned 200 at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 pixels. Horizontal overflow at 320 pixels in the initial project grid was fixed and all four routes were retested successfully at 320. These are width/overflow checks, not a complete interaction audit at every width.
- Other primary routes and all case studies returned 200; a nonexistent route returned 404. Mobile menu opened; theme toggle changed the document theme. The unconfigured enquiry submission displayed the expected direct-email fallback. No page exceptions were observed in the route/form run.
- Desktop and mobile homepage screenshots were captured and visually inspected. The development server showed a React debugging warning because CSP blocks `eval`; production homepage returned the CSP header, theme switching worked, and no browser console errors were observed in that limited check. The production policy was not weakened.

## Remaining

No email credentials or Upstash service were configured; actual delivery, successful submission, distributed rate limiting and provider failure handling have not been tested against real services. External links were not exhaustively tested. Full keyboard/screen-reader, contrast, automated accessibility, cross-browser, Lighthouse and real-world performance testing were not completed. No Lighthouse scores are claimed. Light-theme visual inspection and responsive checks on every individual page remain necessary. The résumé and genuine project screenshots require explicit publication approval and configuration. Analytics and a custom social preview are not configured. The service quote links lead to the contact page but do not preselect the service. Review the deployment and content checklists before launch.

## Phase 2 redesign — 2026-12-05

- Production build: passed, including TypeScript compilation and generation of all 12 case studies. `npm run typecheck` also passed separately. `npm run lint` passed with the existing unused `particles` warning in legacy `main.js`.
- Production Chrome/Playwright: the homepage, Work, About, Experience, Services, Contact and IIT Ropar case study had no horizontal overflow at widths 320, 375, 390, 768, 1024, 1280, 1440 and 1920. All 12 case-study routes returned HTTP 200. Each of the nine filters was clicked and reported an appropriate nonzero count; selected states were checked.
- Mobile navigation opened, theme switched to light and persisted on reload. A test enquiry with no credentials produced the expected unavailable message. The associated 503 appeared in the browser console; no uncaught page errors were observed. Actual email delivery and rate limiting remain untested without configured services.
- Full-page screenshots for the five requested pages at 1440px and 390px were captured under `docs/qa/phase2/`. Desktop and mobile page contact sheets and a full-page light mobile homepage were visually reviewed. No sensitive screenshots or unapproved résumé was added.
- Accessibility was checked through native button labels and pressed state in the filter interaction; this is not a comprehensive WCAG audit. No Lighthouse or cross-browser testing was performed.
