# Project status — Royal Emerald cinematic redesign

## Wedding information

- Wedding ceremony: **Friday, 12 February 2027, 4:00 AM IST**, Vayalur Murugan Temple, Tiruchirappalli.
- Reception: **Friday, 12 February 2027, 10:00 AM IST**, Aruna Mahal, Aagirimangalam, Trichy.
- Exact supplied Google Maps URLs preserved.
- Configuration, Tamil/English invitation copy, live countdown, calendars, footer, sharing messages, metadata, no-JavaScript fallback, social PNG/SVG and tests use the corrected wedding year.
- The countdown now counts toward the upcoming ceremony, and switches to a celebration after it begins. Friday and India-local time are verified by tests.

## Completed redesign

- Dominant royal emerald / deep forest surfaces, royal maroon silk sections, metallic antique-gold lettering, ivory supporting text and warm sunset lighting. The former pale design is replaced.
- Eight original high-quality raster artworks made with the built-in image-generation tool: a full-body handholding adult Tamil couple, matching individual groom and bride, desktop/mobile Tamil sunrise environments desktop/mobile silk-and-lamp opening scenes, and a traditional olaichuvadi palm-leaf bundle.
- Identity reference preserved across generated characters. The exact master couple is reused for hero, romantic composition and social card. These are fictional anime illustrations, not verified real-person likenesses.
- Transparent character WebPs preserve generated warm edge lighting. Assets are locally hosted and optimized; original PNGs and detailed generation prompts are saved under `artwork/`.
- Desktop movie-poster hero with dark readable text area, Tamil countryside, temple, fields, sunrise and exactly three-branch Y road. The mobile environment is re-composed for phones rather than cropped from the wide scene.
- Illustrated groom approaches along the upper-left road and bride along the upper-right; they disappear at the junction as the consistent handholding couple appears and proceeds along the single lower road. The journey runs once and settles into the poster. Reduced-motion visitors see the settled composition directly.
- Restrained landscape parallax, refined golden lettering reveal, floating amber particles, drifting jasmine, subtle silk movement and soft lamp glow. No heavy new animation dependency.
- Emerald silk / olaichuvadi palm-leaf opening with red thread release, gold engravings, fresh jasmine, maroon flowers and real painted brass lamps. Separate portrait opening artwork keeps lamps visible on phones. Skip, Escape, session memory and language control are retained.
- Enlarged architectural gold portrait frames, closer character crops, emerald/maroon lighting and a separate large romantic standing-together composition.
- Ceremony card uses gold/emerald and an illustrated sunrise temple. Reception uses maroon/gold, silk, flowers and brass lamps. Both keep readable live date/time/venue information and existing navigation/calendar actions.
- Revised cinematic 1200 × 630 sharing PNG and lightweight matching typographic SVG, with the correct wedding date. `npm run social-preview` regenerates the PNG from configuration and artwork.
- Original flat character landscapes are archived under `artwork/legacy`, outside the deployed assets.

## Preserved functionality

Tamil/English switching and preference persistence; live countdown and post-ceremony state; events; exact Maps links; independent Asia/Kolkata `.ics` downloads; optional lazy native video/fullscreen; optional music with video coordination and stored preference; optional swipe/keyboard photo viewer; Google Forms / verified endpoint / WhatsApp RSVP; private wishes; WhatsApp/native/copy sharing; local QR; optional card download; native accessible dialogs; reduced motion; no-JavaScript essential information; GitHub Pages `/invitation/` base and workflow. Optional personal media and response integrations stay hidden until configured.

## Validation

- Lint: passed.
- Strict TypeScript: passed.
- Unit tests: **10 passed**, covering corrected dates, Friday, UTC/IST conversion, positive/elapsed countdowns, separate calendars and folding, translations and honest response persistence.
- Full desktop/mobile Playwright suite: **15 passed**, one duplicate viewport-matrix run intentionally skipped. Includes the new ceremony transition and character journey/reduced-motion checks plus all existing optional-feature tests.
- Axe WCAG A/AA contrast and semantic checks pass on the default Tamil page and opening on desktop/mobile.
- Viewport matrix covers 320, 375, 390, 768, 1024, 1440 and 1920px in both languages; no page overflow.
- Production build passed. JavaScript approximately **135 KB gzip** and CSS approximately **14 KB gzip**. All eight optimized WebPs total approximately **1.9 MB**; phone layouts select portrait backgrounds. Original PNGs are not included in `dist`.
- Production Chrome smoke passed at `/invitation/`: correct image/font paths, PNG metadata, bilingual content, desktop/mobile layouts and no resource/runtime failures.
- Date scan found no obsolete wedding-year strings in application, tests, scripts, HTML, editable image text or customization documentation. Independent Flutter platform copyright notices are unrelated to the wedding and remain intact.
- Visual review checked the three-branch roads, consistent adult character designs/attire, gold text contrast, phone composition, architectural portraits and actual generated source integration.
- Final focused recheck after the portrait-opening and QR updates: **8 desktop/mobile tests passed**, including opening, sharing, accessibility, corrected calendars, countdown transition and character/reduced-motion checks. Production smoke was rerun successfully against the final build.

## Remaining content and publication

- Verify Tamil names and reception locality spelling with the family.
- Ceremony/reception calendar end times remain configurable estimates (6 AM / 1 PM) because only start times were supplied.
- Actual portraits can be supplied later to personalize the artwork; real photo overrides already work. Photos, venue photographs, gallery, optional MP4/audio/card and real RSVP/wishes endpoints remain optional.
- Real endpoint CORS/persistence, media permissions, actual phone/Safari behavior and messaging-preview caches require review when publishing. Browser tests use Chrome desktop/mobile emulation, and automated accessibility checks are not a full assistive-technology audit.
- Maps buttons are tested against the exact supplied URLs. External short-link redirect resolution was unavailable in this environment; verify venue arrival destinations on a phone before sharing.
- The user reports an existing GitHub Pages deployment at `https://kowshik30.github.io/invitation/`. The repository-path correction has been committed as `54c0675` and the live `/invitation/` deployment has now been verified. Use the existing GitHub Actions Pages workflow; Live behavior was verified with direct HTTP checks and fresh Chrome sessions.

## Documentation and asset sources

See [ASSETS.md](ASSETS.md) for every deployed image path, dimensions, origin and replacement guidance, and [artwork/PROMPTS.md](artwork/PROMPTS.md) for the full prompt set and identity-reference workflow. No external stock photos, protected soundtrack, fake guest messages or unverified save claims were introduced.

## Opening-page wording and olaichuvadi refinement

The first page now shows **The Wedding Invitation**, then **R Gowshik Weds R Kalai Selvi**, followed by the configured date. The prior rectangular wooden notebook cover is replaced by an original generated long palm-leaf bundle, with visible stacked leaves, rounded tips, grain and binding holes. Sacred threads align with the holes, then release as the top leaves lift away; the old hinged book flip is removed. Skip, language selection, session memory, music interaction and reduced motion remain in place. Desktop/mobile visual review, lint, strict TypeScript, all 10 unit tests, 15 browser tests (one intentional duplicate skip), accessibility checks and production build/smoke passed. The exact requested heading and name line are asserted in browser tests.

## Tamil palm-leaf inscription

Added the requested upper-leaf wording: **திருமண அழைப்பிதழ் / திருவளர்ச்செல்வன் ரெ. கௌசிக் / திருவளர்ச்செல்வி இரா. கலைச்செல்வி**, replacing the small G & K cover seal. Dark brown incised lettering, serif Tamil typography and responsive spacing keep all three lines on the palm leaf. Wording is editable in `wedding.opening.inscription`. The same inscription appears on the revealed leaf; duplicate hidden content is excluded from assistive technology. English heading/names and the rest of the invitation are unchanged. Lint, TypeScript, 10 unit tests, 15 browser tests (one intentional duplicate skip), accessibility and production build/smoke passed; all four focused desktop/mobile checks also passed after the final inset adjustment.

Tamil name correction: the groom’s spelling is **கௌசிக்**, using **சி** in place of **ஷி**. Updated both the central name and palm-leaf inscription, matching browser assertions and documentation.

## GitHub Pages repository alignment

Confirmed the connected repository is `kowshik30/invitation` and the user-provided Pages URL is **https://kowshik30.github.io/invitation/**. Updated the Vite base, canonical/sharing/QR URL, HTML social metadata, browser test URLs, production smoke checks and documentation to `/invitation/`. The existing custom React/Vite deployment workflow remains in place; a Jekyll starter workflow is not required. Lint, TypeScript, 10 unit tests, 15 browser tests (one intentional duplicate skip) and the production build/smoke passed under `/invitation/`. These changes are now committed as `54c0675` and published through the successful deployment workflow.

## Live deployment verified

The published `https://kowshik30.github.io/invitation/` page returns HTTP 200. Its referenced JavaScript and CSS also return HTTP 200 with the correct content types. Fresh Chrome sessions at 1440 × 1000 and 390 × 844 loaded the actual public site without failed requests or JavaScript errors; tapping Open Invitation dismissed the opening dialog and revealed the main page. GitHub Actions run `53020924601` completed successfully for commit `54c0675`, and the user confirmed the website works. The obsolete `/wedding/` address returns HTTP 404; share the `/invitation/` URL.

## Traditional honorifics and groom’s Tamil initial

The palm-leaf inscription now reads **திருவளர்ச்செல்வன் ரெ. கௌசிக்** and **திருவளர்ச்செல்வி இரா. கலைச்செல்வி**. The groom’s centralized Tamil name is **ரெ. கௌசிக்**, with the initial representing Renganathan; all Tamil sections inherit it. No parent/family fields were populated from this clarification. Lint, TypeScript, all 10 unit tests, desktop/mobile opening checks and production build/smoke passed. This wording change is local and not yet published.

Bride’s palm-leaf inscription now includes her existing Tamil initial: **திருவளர்ச்செல்வி இரா. கலைச்செல்வி**. This matches her centralized Tamil name; the groom’s **ரெ.** initial is retained.

## Couple section removed from the invitation

Disabled `features.couple` in the centralized configuration. The dedicated couple portraits and romantic introduction section are removed from the rendered site, together with the English and Tamil navigation link. The hero’s wedding artwork and names remain. Existing optional-component tests explicitly enable the section only in their isolated test fixture; default layout checks expect it to be absent. Lint, TypeScript, 10 unit tests, 15 browser tests (one intentional duplicate skip) and production build/smoke passed. Publishing requires a commit and push to `main`.

## Groom complexion update

Edited the groom’s illustrated skin to a slightly deeper warm medium-brown tone in the individual and paired artwork, using the built-in image-generation editor and a shared color reference. New source PNGs and optimized WebPs are saved, original sources retained, and configuration points to the new files. The Couple section stays disabled. The sharing preview was regenerated from the new couple artwork. Lint, TypeScript, 10 unit tests, 15 browser tests (one intentional duplicate skip), and production build/smoke passed. Visual review confirmed the selected warm-brown rendering in the source artwork and sharing card. This change is local and not yet published.

## Opening sound and gentle wedding music

Added an original 62.3-second Sound-generated soundtrack: the brief requests a palm-leaf opening cue and bell for the first 2.3 seconds, followed by mild, vocal-free Tamil wedding instrumentation. Final WAV and a 128 kbps MP3 are saved; the deployed MP3 is approximately 1 MB. Original WAV and matching private continuation are retained in ignored local storage. See `artwork/audio/README.md` for provenance, editing and audio-review limits.

Open Invitation starts playback directly within the guest's tap. One native audio player plays the opening cue, reduces its level for the instrumental, and loops from 2.3 seconds so the cue does not repeat. Skip and initial page load stay silent. Saved mute is respected, manual Play after skipping starts the instrumental, reduced motion retains explicit tap-to-play audio, and optional video pauses/resumes music according to the guest's preference. Missing audio shows the existing unavailable status without blocking the invitation.

Validation: clean lint, strict TypeScript, all 10 unit tests, production build and production smoke passed. Browser coverage totals 21 passing tests and one intentional duplicate skip across desktop/mobile; the two initial missing-audio assertions used an ambiguous status selector and passed after targeting the audio status. Both reduced-motion playback checks also passed after adding an explicit reopening assertion. Native playback, intro/background levels, instrumental-only loop seeking, one active player, stored mute, reload silence, skip, video coordination and missing-file behavior were checked. Production smoke confirmed the MP3 is served under `/invitation/` and the mute control works. Audio decoding, duration and levels were checked; listening was unavailable in this tool environment, so perceptual quality, instruments and exact cue timing require a listening check. Physical iPhone/Android playback is not verified. These changes are local; commit and push to `main` to publish.

## Traditional Tamil marriage instrumental replacement

Replaced the active background with a new original Sound-generated Tamil marriage instrumental brief centered on nadaswaram and thavil, with shruti drone and tala cymbals. Preserved the existing 2.3-second opening cue, tap-to-play behavior, background level, mute preference and instrumental-only looping. The new path `audio/tamil-marriage-invitation.mp3` avoids reusing the cached former soundtrack filename; the older export remains available for cached pages. The new final WAV is 58.8 seconds and the deployed MP3 is 941,613 bytes. Removed the generated music's nearly silent tail and applied short fades at the join and ending. Original WAV and matching continuation are saved privately and excluded from deployment.

Validation passed: lint, strict TypeScript, 10 unit tests, build, 21 browser tests (one intentional duplicate skip), and production smoke including the new MP3 and mute control. The audio decodes without errors, final PCM peak is -2.00 dBFS, and quiet tail is 0.2 seconds. Audio audition remains unavailable; the intended instruments and perceptual loop need a listening check on a real phone. Current changes are local and require committing/pushing to `main` for publication.

## Supplied Mangala Isai recording integrated

Switched the active background to the user's supplied Divine Nadaswaram & Thavil MP3, keeping the first 2.3 seconds of the original opening cue. The complete decoded supplied recording follows the cue and repeats from the existing 2.3-second loop point. The source download is untouched. Normalized the recording for mild background playback, added short entrance/ending fades and exported an audio-only 128 kbps MP3 without its embedded cover image. Source metadata credits Sounds of India; provenance is recorded in ASSETS.md and artwork/audio/README.md without asserting a license. No external music was fetched or generated for this edit.

Current configuration selects `audio/mangala-isai-invitation.mp3` (518,589 bytes); final PCM WAV duration is 32.346625 seconds, peak -2.00 dBFS. Opening, remembered mute, silent Skip/reload, video coordination and instrumental-only looping remain. Production smoke now checks the audio content type and nonempty response rather than a size threshold specific to the previous longer track.

Validation passed: lint, strict TypeScript, 10 unit tests, build, 21 desktop/mobile browser tests (one intentional duplicate skip), and production smoke. MP3 decoding and levels passed. Listening remains unavailable in this environment, so check the join, loop and volume on a physical phone. The changes are local and require committing/pushing to `main` to publish.

## Tamil reception place-name correction

Corrected the centralized Tamil reception location to **ஏகிரிமங்கலம், திருச்சி, தமிழ்நாடு** as supplied by the user. Both the reception card and location link inherit this spelling. Lint, strict TypeScript, 10 unit tests, production build and 21 browser tests (one intentional duplicate skip) passed. Reviewed the Tamil mobile screenshot. This correction is local and requires a commit/push to publish.

## Illustrated invitation sharing preview

Added `public/images/wedding-invitation-preview.jpg`, a 1200 × 630, 132,938-byte sharing card rendered from the existing artwork. Both illustrated faces are centered for square crops, with a large Wedding Invitation heading, configured names and wedding date. The old PNG stays available for existing links. `sharing.previewImage` now points to the new JPEG; metadata includes an explicit invitation title, image type/dimensions/alt text/HTTPS URL, and matching Twitter large-image fields in static HTML. WhatsApp/native share text now explicitly says Wedding Invitation in the selected language. No source illustration was retouched or regenerated.

Validation passed: lint, strict TypeScript, 10 unit tests, build, 21 desktop/mobile browser tests (one intentional duplicate skip), and production smoke. Reviewed the generated card. Production checks verified a crawler-style request sees the image metadata without JavaScript, the image returns JPEG content with the correct dimensions and stays below 300 KB, and the regular invitation/audio flows still work. The live page inspected with a WhatsApp user agent still points to the previous PNG; the new card is local and requires a commit/push to `main` for deployment. A real messaging-app preview has not been verified, and existing shares may retain cached previews.

## Closing-section names removed

Removed the groom and bride name line from the final footer in both languages, along with its unused styling. The closing message, date, monogram and navigation controls remain. Lint, strict TypeScript, 10 unit tests, build and 21 desktop/mobile browser tests (one intentional duplicate skip) passed. A focused Tamil footer screenshot confirms the names are absent and the closing message/date remain visible. Changes are local and require committing/pushing to publish.

## Tamil title updated

Replaced the earlier Tamil title with the user's exact wording: **அன்புடை நெஞ்சம் தாம் கலந்தனவே**. Updated the centralized title and source no-JavaScript fallback. Lint, strict TypeScript, 10 unit tests, production build and 21 browser tests (one intentional duplicate skip) passed. Reviewed the new line in Tamil desktop and mobile hero screenshots. This update is local and requires committing/pushing to publish.

## Supplied Kettimelam background replacement

Replaced the selected Mangala Isai background with the user's newly supplied Shivaparvathi wedding / Kettimelam MP3. Kept the original opening cue, then all 25.205271 decoded seconds of the new recording, with gentle normalization and short fades. Current path is `audio/kettimelam-invitation.mp3` (441,396 bytes); combined WAV duration is 27.505271 seconds, PCM peak -2.00 dBFS. The source download remains untouched. Source artist metadata reads Classical Music; provenance is recorded without asserting a license. No external recording was fetched or new music generated.

Lint, strict TypeScript, all 10 unit tests, build, 21 desktop/mobile browser tests (one intentional duplicate skip), and production smoke passed. Actual native playback, cue-to-background levels, looping, mute, saved preferences, Skip and video coordination passed. Both exports decode. Listening is unavailable here; check the join, loop and device volume on a physical phone. Changes are local and require a commit/push to publish.

## Revealed olaichuvadi verse inscription

Replaced the repeated name inscription on the inside/revealed leaf with the user's exact two lines: **செம்புலப் பெயல்நீர் போல / அன்புடை நெஞ்சம் தாம் கலந்தனவே.**, followed by **— குறுந்தொகை**. Wording lives in `wedding.opening.revealedInscription`. The existing front-cover name inscription remains. The revealed text uses a Tamil block quotation with source attribution, dark brown lettering and subtle incised shadows aligned to the palm leaf; it remains Tamil in either interface language. Existing opening timing, music, Skip and reduced-motion behavior are retained.

Lint, strict TypeScript, 10 unit tests, build and 21 desktop/mobile browser tests (one intentional duplicate skip) passed. Opening checks verify the front cover becomes hidden, the revealed leaf becomes accessible with the exact verse/source, and the normal invitation follows. Reviewed dedicated desktop and mobile screenshots of the revealed inscription. No new raster artwork was generated. Changes are local and require committing/pushing to publish.

## Revealed-view name heading correction

The earlier change replaced the names inside the palm leaf but left the large name heading above it visible during the reveal. Corrected that oversight: tapping Open Invitation now hides both the outer name heading and the cover's name lettering, while keeping the revealed Tamil verse and Kurunthogai attribution visible. The outer heading is also hidden from assistive technology during this phase, and its reserved layout space prevents a jump in the leaf position. The first closed view still displays its names.

The published bundle was checked and already contained the verse, confirming this was an additional visible-name issue rather than assuming a missing deployment. Added explicit browser visibility assertions for both name areas during the reveal. Lint, strict TypeScript, 10 unit tests, build, 21 desktop/mobile browser tests (one intentional duplicate skip) and production smoke passed. Reviewed corrected desktop/mobile reveal screenshots. This additional fix is local and requires committing/pushing to publish.

## Closed/revealed inscriptions made mutually exclusive

The user's screenshot exposed a separate layering defect: the inner verse remained visually painted beneath the closed cover because `aria-hidden` only excluded it from accessibility. The transparent leaf artwork allowed that lettering to overlap the cover names before the Open button was pressed. The inside leaf is now mounted only after opening; at the same moment, the cover name inscription is removed. Initial view: names and invitation inscription only. Revealed view: supplied Tamil verse/source only on the leaf, with the outer name heading hidden. The two inscriptions cannot coexist in the rendered tree.

Regression checks now assert the inner leaf and verse are absent before clicking and the cover inscription is absent afterward. Reviewed both closed/open screenshots on desktop and mobile. Lint, strict TypeScript, 10 unit tests, build, 21 browser tests (one intentional duplicate skip) and production smoke passed. Changes are local and require a commit/push to publish.

## Quote synchronized with the second-leaf reveal

Replaced the immediate closed/open text switch with explicit closed, opening and revealed stages. The cover retains its name inscription throughout the thread release and leaf lift. The second leaf is blank during movement; its verse is mounted only when the cover's transform transition finishes, when the cover itself is removed. The outer names remain during the turn and hide at the revealed stage. The quote stays visible for 1.8 seconds before entering the main invitation. Motion durations are shared with CSS through variables; an interrupted-transition fallback and timer cleanup prevent a stuck opening or stale callback. Reduced-motion and tap-triggered music behavior remain.

Updated browser coverage to check the quote is absent immediately after clicking and again during the real leaf movement, while the cover still contains the original names. Then it checks the cover is gone and the verse/source are on the revealed leaf. Reviewed middle-of-turn and revealed screenshots on desktop/mobile. Lint, strict TypeScript, 10 unit tests, build, 21 browser tests (one intentional duplicate skip) and production smoke passed. Changes are local and require committing/pushing to publish.

## Quote reveal advanced by half a second

Advanced the second-leaf quote by 500 ms as requested: it now appears 1.5 seconds after Open Invitation, during the final half-second of the existing 2-second cover movement. The cover still retains its own name inscription until the movement finishes. Added an isolated lower stacking layer for the inner leaf, keeping the quote beneath the moving cover. The full-reveal reading pause remains 1.8 seconds. Both pending timers are cancelled on cleanup.

Browser checks now measure quote insertion against cover removal and verify an approximately half-second lead on desktop and mobile, while retaining the earlier no-quote checkpoint during the turn. Lint, strict TypeScript, 10 unit tests, build and 21 browser tests (one intentional duplicate skip) passed. Reviewed the revealed inscription screenshots. This timing adjustment is local and requires committing/pushing to publish.

## Quote timing advanced another quarter second

Increased the quote lead from 500 ms to 750 ms, so the verse appears 1.25 seconds after Open Invitation—another 0.25 seconds earlier. Cover movement and the final reading pause retain their timings. Updated the existing measured browser timing bounds. Lint, strict TypeScript, 10 unit tests, build and 21 desktop/mobile browser tests (one intentional duplicate skip) passed. Reviewed turn screenshots. This adjustment is local and requires committing/pushing to publish.

## Opening label changed to Marriage Invitation

Replaced the opening's Palm-Leaf Invitation label with **Marriage Invitation** in English and **திருமண அழைப்பிதழ்** in Tamil. The copy lives in the matching `openingLabel` translation keys. Opening animation and quote timings remain unchanged.

Lint, strict TypeScript, 10 unit tests and build passed. The browser suite had 20 passing checks, one duplicate skip and an opening timeout during development edits; both focused desktop/mobile opening checks passed with the final files stable. Reviewed the updated opening screenshots. This label change is local and requires committing/pushing to publish.
