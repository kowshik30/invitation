/* global document, innerWidth, Image */
import { chromium } from '@playwright/test'
import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'
const server = spawn(
  process.execPath,
  ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173'],
  { stdio: 'ignore' },
)
let browser
try {
  let ready = false
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch('http://127.0.0.1:4173/invitation/')).ok) {
        ready = true
        break
      }
    } catch {
      /* Wait until the local preview starts listening. */
    }
    await new Promise((resolve) => setTimeout(resolve, 200))
  }
  assert.ok(ready, 'Production preview server started')
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/google-chrome',
    args: ['--no-sandbox'],
  })
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })
  await page.goto('http://127.0.0.1:4173/invitation/')
  await page.getByRole('button', { name: 'அன்புடன் திறக்கவும்', exact: true }).click()
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await page.getByRole('button', { name: 'Mute music' }).waitFor()
  assert.equal(await page.locator('.music-button').getAttribute('aria-pressed'), 'true')
  const soundtrack = await page.request.get(
    'http://127.0.0.1:4173/invitation/audio/mangala-isai-invitation.mp3',
  )
  assert.equal(soundtrack.status(), 200)
  assert.match(soundtrack.headers()['content-type'] || '', /audio\//)
  assert.ok((await soundtrack.body()).length > 1024, 'Soundtrack is deployed in dist')
  await page.getByRole('button', { name: 'Mute music' }).click()
  assert.equal(await page.locator('.music-button').getAttribute('aria-pressed'), 'false')
  assert.equal(await page.title(), 'R. Gowshik & R. Kalai Selvi | Wedding Invitation')
  const preview = await page.locator('meta[property="og:image"]').getAttribute('content')
  assert.equal(
    preview,
    'https://kowshik30.github.io/invitation/images/wedding-invitation-preview.jpg',
  )
  const previewPath = new URL(preview).pathname
  const previewResponse = await page.request.get(`http://127.0.0.1:4173${previewPath}`)
  assert.equal(previewResponse.status(), 200)
  assert.match(previewResponse.headers()['content-type'], /image\/jpeg/)
  assert.ok((await previewResponse.body()).length < 300000, 'Sharing card remains lightweight')
  assert.deepEqual(
    await page.evaluate(async (path) => {
      const image = new Image()
      image.src = path
      await image.decode()
      return [image.naturalWidth, image.naturalHeight]
    }, previewPath),
    [1200, 630],
  )
  // Crawlers must see the same card in static HTML without executing React.
  const crawler = await page.request.get('http://127.0.0.1:4173/invitation/', {
    headers: { 'user-agent': 'WhatsApp/2.0' },
  })
  const crawlerHtml = await crawler.text()
  assert.ok(crawlerHtml.includes(`property="og:image" content="${preview}"`))
  assert.ok(crawlerHtml.includes('property="og:image:type" content="image/jpeg"'))
  assert.ok(crawlerHtml.includes('property="og:image:width" content="1200"'))
  assert.ok(crawlerHtml.includes('property="og:image:height" content="630"'))
  assert.ok(crawlerHtml.includes('property="og:title" content="Wedding Invitation |'))
  assert.equal(await page.locator('meta[name="twitter:image"]').getAttribute('content'), preview)
  assert.match(
    await page.locator('meta[property="og:image:alt"]').getAttribute('content'),
    /bride and groom/,
  )
  for (const section of await page.locator('main section').all())
    await section.scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'test-results/production-desktop.png', fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('#home').scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'test-results/production-mobile.png' })
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  assert.deepEqual(errors, [])
  console.log(
    'Production smoke passed: static crawler metadata, lightweight JPEG invitation card, /invitation/ assets, soundtrack and mute control, local fonts, bilingual content, desktop/mobile layouts, no resource or runtime errors.',
  )
} finally {
  await browser?.close()
  server.kill('SIGTERM')
}
