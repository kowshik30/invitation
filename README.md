# Gowshik & Kalai Selvi — A Tamil heritage wedding invitation

A complete mobile-first invitation built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide. A traditional olaichuvadi palm-leaf bundle opens into a cinematic Tamil sunrise, with consistent adult anime characters, emerald silk, gold typography, maroon celebrations, a bilingual invitation and Thirukkural. Tamil is the default language. Fonts and all included illustrations are local.

The original Flutter starter is preserved in its existing directories. The web project runs from this repository's root and does not depend on Flutter.

## Get started

Use Node.js 22.18+ and npm.

```sh
npm install
npm run dev
```

Open the printed local URL with `/invitation/` (normally http://localhost:5173/invitation/).

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
npm run test:e2e
npm run test:production
```

The production files are in `dist`. Optional media browser tests also use FFmpeg to create a temporary silent test clip (no music is generated). Install FFmpeg before running the full browser suite. Browser tests expect Google Chrome installed at `/usr/bin/google-chrome`; set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to change it. Alternatively install Chromium and update the test config for your environment.

## Customize wedding information

Edit **`src/config/wedding.config.ts`**. It contains names in both languages, qualifications, parents, family details, dates, timezone, event venues, exact navigation links, social metadata, media and integration settings. Tamil spellings, particularly names and the reception location, should be verified by the family before publishing. Empty parents/family fields are hidden. Event `end` times are configurable estimates used only for calendars, initially 6 AM and 1 PM; confirm them before publishing.

The specified date is **12 February 2027**. The live countdown now leads to Friday, 12 February 2027. After the ceremony begins it displays the celebration message. Use ISO timestamps with an explicit `+05:30` offset. Display and `.ics` downloads use `Asia/Kolkata` regardless of guest timezone.

Use `src/translations/ta.ts` and `en.ts` for interface copy. Guests' language and music preferences are stored locally; the opening is remembered for the browser session. Private browsing storage errors are handled.

## Add media

See [ASSETS.md](ASSETS.md). Put files in `public/images`, `public/videos` or `public/audio`; configure paths relative to `public`, e.g. `images/groom.webp`. The site adds the correct deployment base. Keep paths empty until files are available.

- Original generated anime portraits are configured under `artwork`. Real portraits in `groom.photo` / `bride.photo` take precedence; failed photos fall back to the matching illustration, then initials. Gallery and film remain hidden when empty.
- The gallery has a native fullscreen dialog, keyboard arrows and swipe controls.
- Video uses native play/pause/fullscreen controls, loads near the viewport and pauses music during playback. Music resumes according to the guest's previous preference.
- Open Invitation starts the original palm-leaf opening cue, followed by a gentle Tamil marriage instrumental arranged around nadaswaram and thavil. Music loops from `media.musicLoopStart` (2.3 seconds), so the cue does not repeat. Skip stays silent. The floating toggle remembers mute; reloading never starts playback automatically. Video temporarily pauses music. Configure the path, loop start and levels in `media`; use a loop start of `0` for a replacement track without an opening cue. See [audio sources and export](artwork/audio/README.md).
- Venue artwork is decorative; configured licensed venue photographs replace it.
- Add a downloadable invitation file using `media.invitationCard`.

## Optional RSVP and wishes

Both are disabled by default. There is no database or default response collection.

**Google Forms:** Set `rsvp.enabled = true` and `rsvp.googleFormUrl` to a real HTTPS form URL. A button opens the hosted Google Form. The local custom form appears only with an Apps Script endpoint or a WhatsApp number.

**WhatsApp:** Set `contact.whatsapp` to a real international phone number including country code. Enable RSVP. The form opens WhatsApp with the entered response; the guest must send it. The site does not claim to save that response. Do not put private contact information here without consent.

**Apps Script / other HTTPS endpoint:** Set `rsvp.appsScriptUrl`. It receives a JSON body with `Content-Type: text/plain;charset=utf-8`, `kind: "rsvp"`, `name`, `attendance` (`wedding`, `reception`, `both`, `unable`), `guests`, and `message`. Unable responses use zero guests. Your service must validate input, prevent spam, save the response, allow CORS from your published origin, and return a readable JSON response **`{"success":true}` only after saving**. A failed, timed-out, opaque or unconfirmed response displays an error. Apps Script web-app deployments must allow your guests access and return JSON using ContentService. Test the deployed endpoint from the published origin; browser redirect/CORS policies may require a CORS-capable proxy under your control. Do not use `no-cors`, which cannot verify a save.

For wishes, set `wishes.enabled`, `features.wishes` and `wishes.appsScriptUrl`. Payload: `kind: "wish"`, `name`, `wish`. Messages are private; this frontend never displays submitted wishes. `moderationEnabled` documents the requirement for any future public feed: do not add publication unless moderation is implemented server-side. Obtain appropriate consent, define retention, and enforce validation/moderation on your endpoint. No endpoint credentials belong in client code.

## GitHub Pages

Configured for **https://kowshik30.github.io/invitation/** with Vite base `/invitation/`. The build generates static Open Graph and Twitter image metadata plus the JavaScript-free fallback from configuration. The active 1200 × 630 JPEG card shows the illustrated couple, a prominent Wedding Invitation heading, names and date. Both faces remain in the central square if a messaging app crops the card. Run `npm run social-preview` to regenerate `sharing.previewImage` from the existing artwork and configuration using local Chrome; deploy the resulting JPEG with the site. Keep the image URL public and absolute in metadata. The previous PNG and SVG remain available for cached links. Image URL, description and alt text live in `sharing`. Structured image metadata follows the [Open Graph protocol](https://ogp.me/).

1. Push the project to the `invitation` repository on the `main` branch.
2. In repository Settings → Pages → Build and deployment, select **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` installs, validates, builds and deploys `dist`.
4. Confirm the published URL, sharing preview and both venue links on an actual phone. Sharing previews can remain cached by messaging services.

The workflow is prepared; this work does not push or publish the website. For a different repository name, update `base` in `vite.config.ts` and `sharing.url`. Reference: [Vite GitHub Pages deployment](https://vite.dev/guide/static-deploy.html#github-pages).
