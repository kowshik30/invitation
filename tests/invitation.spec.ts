import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
test('opening, languages, maps, calendars and sharing work', async ({ page }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(
    page.getByRole('dialog').getByRole('heading', { name: 'The Wedding Invitation', exact: true }),
  ).toBeVisible()
  await expect(page.locator('.opening-names')).toHaveText('R Gowshik Weds R Kalai Selvi')
  await expect(page.locator('.manuscript-cover .olaichuvadi-art')).toHaveAttribute(
    'src',
    /cinematic\/olaichuvadi.webp/,
  )
  const inscription = page.locator('.manuscript-cover .palm-leaf-inscription')
  await expect(inscription).toHaveAttribute('lang', 'ta')
  await expect(inscription.locator('span')).toHaveText([
    'திருமண அழைப்பிதழ்',
    'திருவளர்ச்செல்வன் ரெ. கௌசிக்',
    'திருவளர்ச்செல்வி இரா. கலைச்செல்வி',
  ])
  await expect(page.locator('.manuscript-inside')).toHaveCount(0)
  await expect(page.locator('.palm-leaf-verse')).toHaveCount(0)
  await page.screenshot({ path: `test-results/opening-${testInfo.project.name}.png` })
  const leafTimeline = await page.evaluateHandle(() => {
    const times = { quote: 0, cover: 0 }
    const manuscript = document.querySelector('.manuscript')!
    const observer = new MutationObserver(() => {
      if (!times.quote && manuscript.querySelector('.palm-leaf-verse'))
        times.quote = performance.now()
      if (!manuscript.querySelector('.manuscript-cover')) {
        times.cover = performance.now()
        observer.disconnect()
      }
    })
    observer.observe(manuscript, { childList: true, subtree: true })
    return times
  })
  await page.getByRole('button', { name: 'அன்புடன் திறக்கவும்', exact: true }).click()
  await expect(page.locator('.opening-inner')).toHaveAttribute('data-opening-phase', 'opening')
  await expect(inscription).toBeVisible()
  await expect(page.locator('.palm-leaf-verse')).toHaveCount(0)
  // Check during the real leaf movement, not just the first frame after clicking.
  await page.waitForTimeout(950)
  await expect(page.locator('.opening-inner')).toHaveAttribute('data-opening-phase', 'opening')
  await expect(inscription.locator('span')).toHaveText([
    'திருமண அழைப்பிதழ்',
    'திருவளர்ச்செல்வன் ரெ. கௌசிக்',
    'திருவளர்ச்செல்வி இரா. கலைச்செல்வி',
  ])
  await expect(page.locator('.palm-leaf-verse')).toHaveCount(0)
  await page.screenshot({ path: `test-results/turning-olaichuvadi-${testInfo.project.name}.png` })
  await expect(page.locator('.opening-inner')).toHaveAttribute('data-opening-phase', 'revealed')
  const quoteLead = await leafTimeline.evaluate(({ quote, cover }) => cover - quote)
  expect(quoteLead).toBeGreaterThan(550)
  expect(quoteLead).toBeLessThan(1050)
  await leafTimeline.dispose()
  await expect(page.locator('.opening-names')).not.toBeVisible()
  await expect(page.locator('.manuscript-cover .palm-leaf-inscription')).toHaveCount(0)
  await expect(page.locator('.manuscript-cover')).toHaveCount(0)
  await expect(page.locator('.manuscript-inside')).toHaveAttribute('aria-hidden', 'false')
  const verse = page.locator('.manuscript-inside .palm-leaf-verse')
  await expect(verse).toHaveAttribute('lang', 'ta')
  await expect(verse.locator('span')).toHaveText([
    'செம்புலப் பெயல்நீர் போல',
    'அன்புடை நெஞ்சம் தாம் கலந்தனவே.',
  ])
  await expect(verse.locator('cite')).toHaveText('— குறுந்தொகை')
  await page.screenshot({
    path: `test-results/revealed-olaichuvadi-${testInfo.project.name}.png`,
    animations: 'disabled',
  })
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('ரெ. கௌசிக்')
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('R. Gowshik')
  await expect(page.locator('.hero-weekday')).toHaveText('Friday')
  await expect(page.locator('.hero-date')).toContainText('12 February 2027')
  await expect(page.getByRole('heading', { name: 'Every moment, a little closer' })).toBeVisible()
  await expect(page.locator('#film,#gallery,#rsvp,#wishes')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Mute music' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.locator('#couple, a[href="#couple"]')).toHaveCount(0)
  const cards = page.locator('.event-card')
  await expect(cards).toHaveCount(2)
  await expect(cards.nth(0).getByRole('link', { name: 'Get directions' })).toHaveAttribute(
    'href',
    'https://maps.app.goo.gl/cAY6J3yMAuRn9cvz6',
  )
  await expect(cards.nth(1).getByRole('link', { name: 'Get directions' })).toHaveAttribute(
    'href',
    'https://maps.app.goo.gl/ccYncVTjqq9KG3Lo8',
  )
  for (let i = 0; i < 2; i++) {
    const downloaded = page.waitForEvent('download')
    await cards.nth(i).getByRole('button', { name: 'Add to calendar' }).click()
    const file = await downloaded
    const text = await readFile((await file.path())!, 'utf8')
    expect(text).toContain(`DTSTART;TZID=Asia/Kolkata:20270212T${i === 0 ? '040000' : '100000'}`)
  }
  const wa = page.getByRole('link', { name: 'Share on WhatsApp' })
  expect(decodeURIComponent((await wa.getAttribute('href'))!)).toContain(
    'https://kowshik30.github.io/invitation/',
  )
  await page.getByRole('button', { name: 'Scan to open the invitation' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('dialog').locator('svg[width="220"]')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.evaluate(() => navigator.clipboard.writeText('')).catch(() => {})
  await page.getByRole('button', { name: 'Copy invitation link' }).click()
  await expect(page.getByRole('button', { name: 'Invitation link copied' })).toBeVisible()
  await page.goto('./')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation' }).click()
    await page.locator('#main-nav').getByRole('link', { name: 'Celebrations' }).click()
    await expect(page.locator('#main-nav')).not.toBeVisible()
  }
  await page.locator('#home').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `test-results/home-${testInfo.project.name}.png` })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  expect(errors).toEqual([])
})
test('Tamil, reduced motion and accessibility', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await page.getByRole('button', { name: 'அன்புடன் திறக்கவும்', exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.screenshot({ path: `test-results/tamil-hero-${testInfo.project.name}.png` })
  await page.screenshot({ path: `test-results/tamil-${testInfo.project.name}.png`, fullPage: true })
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  expect(
    results.violations.map((v) => ({
      id: v.id,
      description: v.description,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([])
  await page.getByRole('button', { name: 'அழைப்பை மீண்டும் திறக்க' }).click()
  const modalResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  expect(
    modalResults.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
  ).toEqual([])
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('countdown changes to a celebration after the 2027 ceremony', async ({ page }) => {
  await page.clock.install({ time: new Date('2027-02-12T04:00:01+05:30') })
  await page.addInitScript(() => {
    sessionStorage.setItem('gk-opened', 'yes')
    localStorage.setItem('gk-language', 'en')
  })
  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'Our lifetime of love has begun' })).toBeVisible()
  await expect(page.getByRole('timer')).toHaveCount(0)
})

test('illustrated characters approach, unite and respect reduced motion', async ({
  page,
}, info) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('gk-opened', 'yes')
    localStorage.setItem('gk-language', 'en')
  })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./')
  for (const name of ['groom', 'bride', 'together']) {
    const image = page.locator(`.journey-${name}`)
    await expect(image).toHaveAttribute('src', /images\/cinematic\/.*\.webp/)
    await image.evaluate((el) => {
      for (const animation of el.getAnimations()) animation.currentTime = 17999
    })
  }
  await expect(page.locator('.journey-groom')).toHaveCSS('opacity', '0')
  await expect(page.locator('.journey-bride')).toHaveCSS('opacity', '0')
  await expect(page.locator('.journey-together')).toHaveCSS('opacity', '1')
  await page.screenshot({ path: `test-results/cinematic-hero-${info.project.name}.png` })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.journey-groom')).toHaveCSS('display', 'none')
  await expect(page.locator('.journey-together')).toHaveCSS('animation-name', 'none')
})
