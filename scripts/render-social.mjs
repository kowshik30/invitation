/* global document */
import { chromium } from '@playwright/test'
import { readFile } from 'node:fs/promises'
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
  await page.setContent(
    `<!doctype html><html><head><style>@font-face{font-family:WeddingSerif;src:url('${font}')}*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#082920;color:#f9e8c9;overflow:hidden;font-family:Georgia,serif}.landscape{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.shade{position:absolute;inset:0;background:linear-gradient(90deg,#082920fa 0%,#082920e8 36%,#08292033 75%),linear-gradient(0deg,#082920a0,transparent 45%)}.frame{position:absolute;inset:20px;border:1px solid #d4af3780}.copy{position:absolute;left:55px;top:52px;width:630px;text-align:center}.seal{white-space:nowrap;margin:auto;width:77px;height:77px;border:1px solid #d4af37;border-radius:50%;display:grid;place-items:center;color:#e7c76e;font-size:25px;font-family:WeddingSerif}.eyebrow{font:10px Arial,sans-serif;letter-spacing:5px;color:#dfc773;margin-top:23px}h1{font-family:WeddingSerif,Georgia,serif;font-size:67px;font-weight:500;line-height:1.02;color:#f4d889;margin:24px 0 0}h1 i{font-size:32px;display:block;line-height:1.3;color:#d4af37}.subtitle{font-family:WeddingSerif,Georgia,serif;font-size:28px;font-style:italic;margin-top:20px}.date{color:#f4d889;font:16px Arial,sans-serif;letter-spacing:3px;margin-top:28px}.place{font:9px Arial,sans-serif;letter-spacing:3px;color:#e6d9b7;margin-top:16px}.couple{position:absolute;height:535px;width:auto;right:41px;bottom:0;filter:drop-shadow(0 10px 18px #0006)}</style></head><body><img class="landscape" src="${landscape}"/><div class="shade"></div><div class="frame"></div><img class="couple" src="${couple}"/><div class="copy"><div class="seal">${escape(wedding.monogram.groom)} &amp; ${escape(wedding.monogram.bride)}</div><p class="eyebrow">THE WEDDING INVITATION</p><h1>${escape(wedding.groom.name.en)}<i>&amp;</i>${escape(wedding.bride.name.en)}</h1><p class="subtitle">${escape(wedding.title.en)}</p><p class="date">${escape(date.toUpperCase())}</p><p class="place">${escape(wedding.heroLocation.en)}</p></div></body></html>`,
  )
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((img) => img.decode()))
  })
  await page.screenshot({ path: 'public/images/social-preview.png' })
} finally {
  await browser.close()
}
