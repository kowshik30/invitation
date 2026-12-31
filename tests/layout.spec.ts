import { test, expect } from '@playwright/test'
test('layout fits small phones, tablets and large desktops in both languages', async ({
  page,
}, info) => {
  test.skip(info.project.name === 'mobile', 'The desktop context covers the viewport matrix')
  await page.addInitScript(() => {
    sessionStorage.setItem('gk-opened', 'yes')
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  for (const width of [320, 375, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 960 })
    for (const lang of ['ta', 'en']) {
      if ((await page.locator('html').getAttribute('lang')) !== lang)
        await page.locator('.language-button').click()
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${width}px, ${lang}`,
      ).toBe(true)
      for (const id of ['home', 'invitation', 'couple', 'events', 'location'])
        await expect(page.locator(`#${id}`)).toBeAttached()
      expect(
        await page
          .locator('.hero-content')
          .evaluate((el) => el.getBoundingClientRect().right <= innerWidth),
      ).toBe(true)
    }
  }
})
test('essential invitation remains available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:5173/invitation/')
    await expect(page.getByRole('heading', { name: 'R. Gowshik & R. Kalai Selvi' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Wedding directions' })).toHaveAttribute(
      'href',
      'https://maps.app.goo.gl/cAY6J3yMAuRn9cvz6',
    )
  } finally {
    await context.close()
  }
})
