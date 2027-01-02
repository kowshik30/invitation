# Cinematic artwork, sources and replacement guide

## Original image generation

All eight final raster assets were created for this redesign with the **built-in image_gen tool**, using the user's requested semi-realistic cinematic anime direction. No external stock image, real couple photograph, venue photograph or copyrighted character reference was used. The characters are fictional adult Tamil wedding illustrations, not verified likenesses of Gowshik and Kalai Selvi. Future personalization should use the couple's authorized photographs as references.

The couple image established the identity reference. Individual groom and bride assets were generated from that reference with explicit preservation of faces, skin tones, hairstyles, silk garments, jewellery and style. The same handholding pair is reused in the hero and romantic section, preserving its exact identity. Both landscapes share an environment reference. Manual visual review checked consistent facial designs and attire, natural proportions and hands, the maroon saree/jasmine braid, and ivory silk/veshti/angavastram.

Original PNGs are saved in `artwork/originals/`. Optimized, alpha-preserving WebP files live in `public/images/cinematic/`; local Pillow encoding was used only to resize/convert formats, not to redraw, retouch or remove backgrounds. No generated asset remains dependent on the temporary generation location. Full prompt specifications and reference relationships are recorded in [artwork/PROMPTS.md](artwork/PROMPTS.md).

| Final deployed path                             | Dimensions  | Approximate size | Use                                                                                                            |
| ----------------------------------------------- | ----------- | ---------------- | -------------------------------------------------------------------------------------------------------------- |
| `public/images/cinematic/couple-brown.webp`     | 960 × 1280  | 250 KB           | Consistent full-body handholding couple; hero, romantic illustration and social card                           |
| `public/images/cinematic/groom-brown.webp`      | 800 × 1200  | 128 KB           | Groom approach character and architectural portrait                                                            |
| `public/images/cinematic/bride.webp`            | 800 × 1200  | 172 KB           | Bride approach character and architectural portrait                                                            |
| `public/images/cinematic/landscape.webp`        | 1672 × 941  | 428 KB           | Desktop sunrise, Tamil temple, fields and exactly three-branch Y road; illustrative ceremony banner            |
| `public/images/cinematic/landscape-mobile.webp` | 1024 × 1536 | 360 KB           | Re-composed portrait landscape with centered Y road for phones                                                 |
| `public/images/cinematic/opening.webp`          | 1672 × 941  | 156 KB           | Emerald silk, brass lamps, maroon flowers, jasmine and antique wood; opening and illustrative reception banner |
| `public/images/cinematic/opening-mobile.webp`   | 1024 × 1536 | 177 KB           | Portrait silk-and-lamp opening, re-composed to keep lamps in view on phones                                    |

Character PNGs preserve alpha, including the deliberately generated warm rim light. Gold architectural portrait frames and readable event/hero text are live HTML/CSS, not baked into the images. The romantic composition uses the same generated pair in a large, separately framed maroon scene. The olaichuvadi uses a generated transparent palm-leaf bundle layered over the opening environment; live sacred threads and the leaf-opening reveal remain interactive DOM.

These temple and reception scenes are **illustrations**, never actual photographs of Vayalur Murugan Temple or Aruna Mahal. Optional licensed real venue photographs take precedence when configured.

## Supporting assets and licensing

| Path                                           | Use / origin                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/images/wedding-invitation-preview.jpg` | Active 1200 × 630 JPEG sharing card, approximately 130 KB. Existing fictional Tamil couple artwork centered below a prominent Wedding Invitation heading, with configured names and date. Rendered as an HTML card by `scripts/render-social.mjs` with local Cormorant font; no new illustration was generated or retouched. |
| `public/images/social-preview.png`             | Previous 1200 × 630 cinematic card, retained for cached links. Current metadata selects the JPEG above.                                                                                                                                                                                                                      |
| `public/images/social-preview.svg`             | Lightweight emerald/gold typographic fallback. Date updated to 2027.                                                                                                                                                                                                                                                         |
| `public/images/favicon.svg`                    | Original G & K seal in emerald/gold.                                                                                                                                                                                                                                                                                         |
| Inline SVG in `src/components/Ornaments.tsx`   | Original decorative monogram, lotus and kolam ornaments; no flat vector people are used.                                                                                                                                                                                                                                     |
| `artwork/legacy/*.svg`                         | Superseded first-design landscape sources, archived outside `public` and unused by the redesigned website.                                                                                                                                                                                                                   |
| `public/fonts/*-OFL.txt`                       | SIL Open Font License notices for locally bundled Cormorant Garamond, Noto Serif Tamil and Inter.                                                                                                                                                                                                                            |
| `public/licenses/*-LICENSE.txt`                | Bundled runtime library license notices, including Lucide, React, Motion and QR code implementation.                                                                                                                                                                                                                         |

The generated artwork follows the image-generation service's applicable output terms; it is original project artwork, not third-party stock claimed under an invented license. The original soundtrack was generated with Sound for this invitation at the user's request; see the audio provenance below. Optional video/photo-gallery/response integrations remain unconfigured unless supplied by the user.

## Replacing or personalizing assets

All paths are centralized in `src/config/wedding.config.ts` under `artwork`. Keep image aspect ratios and alpha channels when replacing the illustrations. Use the original pair PNG as the identity reference for additional character poses. For real personalization, provide approved front-facing and three-quarter photos of each adult plus attire references, then explicitly preserve their natural features. Do not simply rename unrelated generated faces as verified likenesses.

Set `groom.photo` / `bride.photo` for real portraits. They override generated character art; failed photos fall back to the matching illustration, then to initials if both sources fail. Photo paths remain empty by default. New photo content is not invented.

| Optional configuration       | Suggested public path                    | Recommended specification                                                         |
| ---------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------- |
| `groom.photo`, `bride.photo` | `images/groom.webp`, `images/bride.webp` | Portrait, 800 × 1100 or larger; central face                                      |
| `events[0].image`            | `images/vayalur-temple.webp`             | Actual authorized temple photo, 1200 × 700                                        |
| `events[1].image`            | `images/aruna-mahal.webp`                | Actual authorized hall photo, 1200 × 700                                          |
| `media.gallery`              | `images/gallery-01.webp`                 | 1600px long edge, under 250 KB where practical; meaningful Tamil/English alt text |
| `media.video`                | `videos/invitation.mp4`                  | H.264 MP4, ~10 seconds, 1080p, 24/30fps, faststart, preferably under 5 MB         |
| `media.videoPoster`          | `images/film-poster.webp`                | 1600 × 900, under 200 KB                                                          |
| `media.music`                | `audio/instrumental.mp3`                 | Original or authorized instrumental, MP3 128kbps, gentle loop, moderate level     |
| `media.invitationCard`       | `images/invitation-card.pdf`             | Actual invitation document, preferably under 2 MB                                 |

Use paths relative to `public`, with no `/public/` prefix. The site resolves the GitHub Pages base automatically. Gallery and film are hidden when unconfigured; media failures are communicated. For a new published URL or date, change configuration, run `npm run social-preview`, then rebuild. To publish a different preview image, change `sharing.previewImage`.

Record source, author, rights/permission and subject consent here for every added real photograph, recording or film. No copyrighted film music is supplied or needed.

## Invitation soundtrack from the supplied recording

`public/audio/kettimelam-invitation.mp3` is the active soundtrack, encoded at 128 kbps (441,396 bytes). It preserves the original 2.3-second opening cue followed by the user's supplied **കെട്ടിമേളം / Shivaparvathi wedding / Kettimelam #Sargam_Classical #classical #shiva** recording. The source's embedded artist tag credits **Classical Music**; this is metadata from the supplied file, not an independently verified ownership or license claim. The original download is untouched. No external music was fetched or generated for this edit. Previous exports remain available for cached pages but are not selected by configuration.

The final WAV and source/editing details are in [artwork/audio](artwork/audio/README.md). Earlier generated WAVs and matching continuations are retained privately in ignored `.local/audio-sources/`; continuations and download credentials are not deployed. Playback begins only on interaction, uses one player, respects remembered mute and video suspension, and skips the opening cue on subsequent loops. Physical-phone listening remains a release check.

## Olaichuvadi opening refinement

`public/images/cinematic/olaichuvadi.webp` is an original built-in image_gen palm-leaf bundle, optimized to 1800px wide with transparency. The source is `artwork/originals/olaichuvadi.png`. It replaces the wooden notebook-style cover with a long, narrow stack of dried palm leaves, natural rounded ends, lengthwise grain and two binding holes. Text and red threads are live HTML/CSS. The opening now displays “The Wedding Invitation” followed by “R Gowshik Weds R Kalai Selvi”; the title and connector are configurable. See the prompt set in `artwork/PROMPTS.md`.

The upper palm leaf carries live, configurable Tamil lettering in dark engraved-ink styling: **திருமண அழைப்பிதழ்**, **திருவளர்ச்செல்வன் ரெ. கௌசிக்**, **திருவளர்ச்செல்வி இரா. கலைச்செல்வி**. The revealed leaf instead displays the supplied verse **செம்புலப் பெயல்நீர் போல / அன்புடை நெஞ்சம் தாம் கலந்தனவே.**, attributed **— குறுந்தொகை**. Opening has three stages: closed cover, moving cover with its name inscription intact, then revealed verse. The verse appears on the lower leaf 0.75 seconds before the cover's leaf-turn transition ends (1.25 seconds after clicking). The cover keeps its own names while moving above that separate layer; it is removed when the turn finishes, followed by the existing 1.8-second reading pause. The large name heading hides when the second leaf is revealed. Cover motion timings are shared with CSS through variables, with a fallback for interrupted transitions. The verse and source are editable in `wedding.opening.revealedInscription`. Both faces use readable Tamil typesetting styled to resemble an aged inscription; no new raster asset or historical-script claim is involved. The lettering remains Tamil when the interface language changes.

## Groom complexion refinement

At the user’s request, the groom’s exposed skin was edited to a slightly deeper warm medium-brown tone using the built-in image_gen tool, with the original pair and individual groom as edit targets. The edited couple was used as the skin-tone reference for the individual groom, preserving a consistent identity across the journey and settled hero. The aim was a subtle skin-only adjustment with ivory garments, gold lighting, pose and the bride retained. No global CSS filter was applied.

Current files: `public/images/cinematic/groom-brown.webp` and `public/images/cinematic/couple-brown.webp`. Alpha-preserving PNG sources are `artwork/originals/groom-brown.png` and `artwork/originals/couple-brown.png`. Original PNGs remain unchanged; baseline WebPs retain their old public filenames for cached pages, while the current configuration uses only the new versioned files. The social sharing PNG is regenerated from the current couple artwork. The dedicated Couple section remains disabled. Full edit prompts and input roles are recorded in `artwork/PROMPTS.md`.
