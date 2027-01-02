/* global document */
import { chromium } from '@playwright/test'
import { mkdir, readFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { wedding } from '../src/config/wedding.config.ts'
const encode = async (path, mime = 'image/webp') =>
  `data:${mime};base64,${(await readFile(path)).toString('base64')}`
const [landscape, couple, font] = await Promise.all([
  encode(`public/${wedding.artwork.landscape}`),
  encode(`public/${wedding.artwork.couple}`),
  encode(
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2',
    'font/woff2',
  ),
])
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const date = new Intl.DateTimeFormat('en-GB', {
  timeZone: wedding.timezone,
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date(wedding.start))
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/google-chrome',
  args: ['--no-sandbox'],
})
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  })
  // This renders the existing project artwork in an HTML sharing-card layout.
  // Keep both faces in the central square for services that crop wide cards.
  await page.setContent(`<!doctype html><html><head><style>
    @font-face{font-family:WeddingSerif;src:url('${font}')}
    *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#082920;color:#f9e8c9;overflow:hidden;font-family:Georgia,serif}
    .landscape{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .shade{position:absolute;inset:0;background:linear-gradient(90deg,#082920f2,#08292060 50%,#082920ed),linear-gradient(0deg,#082920c0,transparent 50%,#082920e8)}
    .frame{position:absolute;inset:20px;border:1px solid #d4af3780}
    .heading{position:absolute;top:38px;left:0;width:100%;text-align:center}
    .eyebrow{font:12px Arial,sans-serif;letter-spacing:4px;color:#e9ce80;margin:0 0 7px}
    h1{font:500 64px/1.05 WeddingSerif,Georgia,serif;color:#f4d889;margin:0}
    .names{position:absolute;left:38px;top:242px;width:355px;text-align:center;text-shadow:0 2px 15px #082920}
    .names p{font:500 49px/1.12 WeddingSerif,Georgia,serif;margin:0;color:#f4d889}
    .names em{display:block;font:italic 32px WeddingSerif;color:#d4af37;margin:15px 0}
    .date-copy{position:absolute;right:38px;top:253px;width:337px;text-align:center;text-shadow:0 2px 15px #082920}
    .date{font:500 44px/1.15 WeddingSerif,Georgia,serif;color:#f4d889;margin:0 0 22px}
    .place{font:12px/1.8 Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;margin:0}
    .note{font:italic 25px/1.25 WeddingSerif,Georgia,serif;margin-top:26px}
    .couple{position:absolute;height:464px;width:auto;left:50%;transform:translateX(-50%);bottom:16px;filter:drop-shadow(0 8px 18px #0008)}
  </style></head><body>
    <img class="landscape" src="${landscape}" alt=""/><div class="shade"></div><div class="frame"></div>
    <div class="heading"><p class="eyebrow">WITH LOVE, WE INVITE YOU</p><h1>Wedding Invitation</h1></div>
    <img class="couple" src="${couple}" alt="Illustrated Tamil bride and groom"/>
    <div class="names"><p>${escape(wedding.groom.name.en)}</p><em>&amp;</em><p>${escape(wedding.bride.name.en)}</p></div>
    <div class="date-copy"><p class="date">${escape(date)}</p><p class="place">${escape(wedding.heroLocation.en)}</p><p class="note">${escape(wedding.title.en)}</p></div>
  </body></html>`)
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((img) => img.decode()))
  })
  const output = `public/${wedding.sharing.previewImage}`
  await mkdir(dirname(output), { recursive: true })
  await page.screenshot({ path: output, type: 'jpeg', quality: 86 })
} finally {
  await browser.close()
}
