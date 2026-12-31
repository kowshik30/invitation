# Project status

## Completed implementation

- React, strict TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide website at repository root. Original Flutter files preserved.
- Centralized wedding configuration, configurable Tamil names, parents/family fields, event details, media paths, integrations and feature flags.
- Separate Tamil/English translation files. Tamil default; language and music preferences stored locally with storage-failure fallback.
- Custom G & K seal, illustrated Tamil countryside, exactly three-branch Y road and symbolic groom/bride approach-and-walk narrative. Original stylized artwork does not claim to depict real people or either venue.
- Interactive palm-leaf opening: red threads release, cover opens, names/title/date reveal, lamps glow, kolam draws and a few jasmine petals drift. Skip/Escape and session memory work.
- Hero, manuscript invitation, exact supplied invitation message, Thirukkural, positive countdown/elapsed celebration, honest initial portrait placeholders, chronological events, location and footer.
- Exact supplied Maps hrefs, separate `.ics` downloads with Asia/Kolkata VTIMEZONE, WhatsApp sharing, clipboard fallback, native sharing, local QR and optional invitation-card download.
- Conditional gallery with native modal, keyboard controls, swipe and image-error state. Conditional lazy video with native controls/fullscreen; music pauses and resumes according to the previous preference.
- Optional original/authorized local music support; interaction-only playback, floating control, local preference, no overlapping audio and failure handling. No recording is included.
- Optional Google Forms, verified-success endpoint and WhatsApp RSVP paths. Optional private wishes endpoint. No public guest feed or fabricated save claims.
- Accessible native dialogs, keyboard focus, touch targets, skip link, locally bundled fonts/licenses, restrained motion and dedicated static landscape when reduced motion is requested.
- Generated social metadata, 1200 × 630 PNG sharing card and essential no-JavaScript HTML fallback. Production paths target `/wedding/`.
- GitHub Pages build/deploy workflow, pinned official action revisions, setup/customization/deployment instructions and asset register.

## Validation results — 31 December 2026

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm test`: 10 unit tests passed (date/timezone math, countdown boundaries, independent calendars, UTF-8 calendar folding, complete translation keys and honest persistence confirmation).
- `npm run build`: passed. JavaScript approximately 131.5 KB gzip; CSS approximately 11.4 KB gzip. Font subsets load locally; landscape is approximately 13 KB.
- Full Playwright suite: 11 passed; 1 intentionally skipped duplicate viewport-matrix run in the mobile project. Optional feature tests use request-intercepted configuration, synthetic responses and temporary silent media; production configuration is unchanged.
- Desktop/mobile browser checks: opening/reduced-motion skip, language/session persistence, exact Maps URLs, downloaded calendar contents, clipboard, QR modal, WhatsApp/native sharing, feature gates, portraits, gallery keyboard/swipe, confirmed/failed RSVP, private wishes, audio preference and actual play/pause/ended coordination, desktop native video fullscreen, Google Form link and WhatsApp fallback.
- Responsive matrix: 320, 375, 390, 768, 1024, 1440 and 1920px covered across the browser checks in Tamil and English; no horizontal page overflow.
- Axe WCAG A/AA checks on the default Tamil page and opening dialog pass on mobile/desktop, including contrast. Contrast findings discovered during implementation were corrected.
- Production Chrome smoke: passed against built `dist` served at `/wedding/`; correct asset base, local fonts, PNG social metadata, Tamil/English content, desktop/mobile layout, no runtime/resource errors.
- Dependency installation audit: zero known vulnerabilities after updating the test runner to a patched release.
- Screenshots are generated under ignored `test-results/`, including opening, Tamil hero, English hero, full Tamil page and production views.

## Pending content and publication

- Verify Tamil names and reception locality spelling with the family.
- Confirm calendar end times: 6 AM ceremony / 1 PM reception are configurable planning estimates because only start times were supplied.
- Supply authorized portraits, venue photographs, gallery, optional MP4/audio/downloadable card if desired. Unconfigured sections stay hidden.
- Configure and test a real RSVP/wishes endpoint or WhatsApp contact if desired. Mock-backed browser tests do not establish real third-party persistence.
- Push to the intended `wedding` repository and enable GitHub Actions as the Pages source. The deployment workflow is prepared; the website has not been pushed or published by this task.

## Known limits

- Maps buttons use the exact supplied links. External short-link redirect resolution could not be confirmed: the browsing tool could not access them and direct network checks timed out. Verify both on a guest's phone before sharing.
- Browser tests use installed Chrome with desktop/mobile emulation. Physical iOS/Safari, Android and assistive-technology checks remain a pre-publication review; automated accessibility checks are not a complete accessibility audit.
- Actual configured endpoint CORS, moderation/storage, media licensing and published sharing-preview cache behavior require verification when that content/integration exists.
- Browser audio policies can require tapping the music control again after an interruption. Music starts directly from a user gesture where possible.
- The explicitly supplied 12 February 2026 date has passed. The default experience intentionally celebrates the wedding instead of showing negative countdown values.

## Deployment readiness

The static site builds successfully and is ready for content review and GitHub Pages setup. No paid service or backend is necessary for the default invitation. Optional guest response collection requires an explicitly configured working integration.
