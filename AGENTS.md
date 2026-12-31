# Tamil heritage wedding invitation

## Objective and architecture

Build an elegant, accessible bilingual static invitation for Gowshik and Kalai Selvi. React + TypeScript + Vite lives at repository root. Existing Flutter scaffolding is preserved and is independent of this site. Sections live in `src/sections`; shared UI in `src/components`; motion in `src/animations`; hooks, translations, configuration, styles and utilities each have their own directory.

All personal information, media paths, integrations and feature flags belong in `src/config/wedding.config.ts`. Tamil is the default. Keep translations in separate `ta.ts` and `en.ts` files. Never invent family names, photographs or guest messages. Keep the exact supplied Maps links. The configured date is intentionally in the past; render the celebration state after its start.

## Design

Use warm white, palm-leaf ivory, antique gold, maroon and heritage green. Cormorant Garamond for English headings; Noto Serif Tamil for Tamil; Inter for supporting text. Generous space and fine ornamental lines; no unrelated wedding imagery or developer branding. Landscape is original SVG, not a photograph of a named venue. Default portraits are decorative initials, not invented people.

## Coding and animation

Use strict types, reusable functional components and centralized date helpers. Resolve local media through `asset()` to preserve `/wedding/` deployment base. External integrations are opt-in and must confirm successful persistence before showing success. No secrets in client configuration. Keep motion restrained and respect reduced motion. Do not add a mandatory backend or paid API.

## Accessibility

Use semantic headings, native buttons, descriptive labels, visible focus and 44px touch targets. Native dialog elements contain focus and close on Escape. Provide keyboard and swipe gallery controls, skip links, readable Tamil line spacing and no horizontal overflow. Music must begin only on interaction. Never autoplay optional video.

## Asset handling

See ASSETS.md. Only user-provided or properly licensed personal/venue media. Hide unconfigured sections; handle media errors honestly. No third-party tracking or remote QR services. Fonts ship locally. Never add protected music without authorization.

## Validation and deployment

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e`. Browser checks use installed Chrome via Playwright. Review mobile/desktop screenshots, language persistence, dates, Maps URLs, calendars, optional feature gates and reduced motion. Update STATUS.md with actual results and remaining limitations. Do not claim integrations or hosting are live without verification. GitHub Pages workflow builds `dist` and deploys from main; repository Pages source must be GitHub Actions. Do not push or publish unless authorized.
