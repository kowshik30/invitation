# Asset register and replacement guide

## Included assets

| Path                                          | Use                                                                                              | Origin / rights                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `public/images/heritage-landscape.svg`        | Tamil countryside hero, three-branch Y road, distant stylized temple, conceptual wedding figures | Original vector artwork created for this project; no real-person likeness or actual venue representation      |
| `public/images/heritage-landscape-static.svg` | Reduced-motion version of the hero                                                               | Static version of the same original artwork                                                                   |
| `public/images/social-preview.svg`            | Editable social-card master                                                                      | Original typography and ornament composition                                                                  |
| `public/images/social-preview.png`            | 1200 × 630 social sharing preview                                                                | Raster rendering of the original SVG                                                                          |
| `public/images/favicon.svg`                   | GK tab icon                                                                                      | Original vector monogram                                                                                      |
| Inline SVG in `Ornaments.tsx`                 | G & K seal, kolam, lotus, lamps                                                                  | Original decorative vector artwork                                                                            |
| Fontsource packages in `package.json`         | Locally bundled Noto Serif Tamil, Cormorant Garamond, Inter                                      | SIL Open Font License; license files distributed in each npm package and copied into `public/fonts/*-OFL.txt` |
| Lucide React package                          | Interface icons                                                                                  | ISC license in package                                                                                        |

Bundled runtime library license notices are included in `public/licenses/`; font notices are in `public/fonts/`.

No stock photographs, real venue photographs, personal photographs, music, video or fabricated guest content are included. Illustrative event artwork must never be described as an actual venue photograph. The original landscape contains small symbolic figures for the narrative; they do not depict the actual couple.

## Optional user-supplied assets

| Configuration          | Suggested public path         | Recommended specification                                                                                              |
| ---------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `groom.photo`          | `images/groom.webp`           | 800 × 1100, portrait; keep face in center                                                                              |
| `bride.photo`          | `images/bride.webp`           | 800 × 1100, portrait                                                                                                   |
| `events[0].image`      | `images/vayalur-temple.webp`  | 1200 × 700; actual temple photo with permission                                                                        |
| `events[1].image`      | `images/aruna-mahal.webp`     | 1200 × 700; actual venue photo with permission                                                                         |
| `media.gallery`        | `images/gallery-01.webp` etc. | 1600px longest side, under 250KB when possible; provide meaningful Tamil/English alt text                              |
| `media.video`          | `videos/invitation.mp4`       | ~10 seconds, H.264 MP4 + AAC if audio; 1080p, 24/30fps, web optimized (`faststart`), ideally under 5MB                 |
| `media.videoPoster`    | `images/film-poster.webp`     | 1600 × 900, under 200KB                                                                                                |
| `media.music`          | `audio/instrumental.mp3`      | Original or authorized instrumental; MP3 128kbps, seamless loop, moderate loudness; veena/flute/violin/soft percussion |
| `media.invitationCard` | `images/invitation-card.pdf`  | Actual ready-to-share invitation, preferably under 2MB                                                                 |
| `sharing.previewImage` | `images/social-preview.png`   | PNG/JPEG 1200 × 630; social crawlers often do not accept SVG                                                           |

Place media in `public/`, then use relative paths without `/public/` in configuration. Local files must match case exactly. Set the associated feature flag and ensure alt text is correct. Empty paths leave the relevant section/control hidden. Configured but broken portraits use the initial placeholders; broken gallery images show an unavailable message; video and audio failures are communicated. Do not configure sample or broken URLs just to show a section.

Before publication, record source, author, license and permission for every added image, video and recording here. Get the couple's approval before publishing personal media. No copyrighted film soundtrack is supplied or required. Self-host all assets to keep the site independent of third-party image/font services.
