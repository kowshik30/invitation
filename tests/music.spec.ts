import { test, expect, type Page } from '@playwright/test'
import { wedding } from '../src/config/wedding.config'

type AudioWindow = Window & {
  invitationAudio: HTMLAudioElement
  invitationPlayers: HTMLAudioElement[]
}
async function observeAudio(page: Page, muted = false) {
  await page.addInitScript((off) => {
    localStorage.setItem('gk-language', 'en')
    if (off && localStorage.getItem('gk-music') === null) localStorage.setItem('gk-music', 'off')
    const native = window.Audio
    const observed = window as unknown as AudioWindow
    observed.invitationPlayers = []
    window.Audio = function (...args: ConstructorParameters<typeof Audio>) {
      const player = new native(...args)
      observed.invitationAudio = player
      observed.invitationPlayers.push(player)
      return player
    } as typeof Audio
  }, muted)
}
const audioState = (page: Page) =>
  page.evaluate(() => {
    const player = (window as unknown as AudioWindow).invitationAudio
    return {
      paused: player.paused,
      time: player.currentTime,
      volume: player.volume,
      ready: player.readyState,
    }
  })

test('Open plays the cue once, continues softly and loops only the instrumental', async ({
  page,
}) => {
  await observeAudio(page)
  await page.goto('./')
  await expect.poll(async () => (await audioState(page)).ready).toBeGreaterThan(0)
  expect(await audioState(page)).toMatchObject({ paused: true, time: 0 })
  await page.getByRole('button', { name: 'Open Invitation', exact: true }).click()
  await expect.poll(async () => (await audioState(page)).paused).toBe(false)
  expect((await audioState(page)).time).toBeLessThan(wedding.media.musicLoopStart)
  expect((await audioState(page)).volume).toBe(wedding.media.openingVolume)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect.poll(async () => (await audioState(page)).volume).toBe(wedding.media.musicVolume)
  await expect(page.getByRole('button', { name: 'Mute music' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.evaluate(() => {
    const player = (window as unknown as AudioWindow).invitationAudio
    player.currentTime = player.duration - 0.15
  })
  await expect.poll(async () => (await audioState(page)).time).toBeLessThan(6)
  const repeated = await audioState(page)
  expect(repeated.time).toBeGreaterThanOrEqual(wedding.media.musicLoopStart)
  expect(repeated.paused).toBe(false)
  await page.getByRole('button', { name: 'Reopen invitation' }).click()
  await page.getByRole('button', { name: 'Open Invitation', exact: true }).click()
  expect((await audioState(page)).time).toBeLessThan(wedding.media.musicLoopStart)
  expect(
    await page.evaluate(
      () => (window as unknown as AudioWindow).invitationPlayers.filter((p) => !p.paused).length,
    ),
  ).toBe(1)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByRole('button', { name: 'Mute music' }).click()
  expect((await audioState(page)).paused).toBe(true)
})

test('saved mute, manual play, reload and reduced motion preserve guest control', async ({
  page,
}) => {
  await observeAudio(page, true)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await page.getByRole('button', { name: 'Open Invitation', exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect((await audioState(page)).paused).toBe(true)
  await page.getByRole('button', { name: 'Play music' }).click()
  await expect.poll(async () => (await audioState(page)).paused).toBe(false)
  expect((await audioState(page)).time).toBeGreaterThanOrEqual(wedding.media.musicLoopStart)
  await page.getByRole('button', { name: 'Mute music' }).click()
  expect(await page.evaluate(() => localStorage.getItem('gk-music'))).toBe('off')
  await page.reload()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect((await audioState(page)).paused).toBe(true)
  await page.getByRole('button', { name: 'Play music' }).click()
  await expect.poll(async () => (await audioState(page)).paused).toBe(false)
  await page.reload()
  expect((await audioState(page)).paused).toBe(true)
  await page.getByRole('button', { name: 'Reopen invitation' }).click()
  await page.getByRole('button', { name: 'Open Invitation', exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect.poll(async () => (await audioState(page)).paused).toBe(false)
})

test('skipping stays silent and a missing soundtrack shows an honest error', async ({ page }) => {
  await observeAudio(page)
  await page.goto('./')
  await page.getByRole('button', { name: 'Skip animation' }).click()
  expect((await audioState(page)).paused).toBe(true)
  await page.route('**/audio/invitation-soundtrack.mp3', (route) =>
    route.fulfill({ status: 404, body: '' }),
  )
  await page.reload()
  await expect(page.locator('.audio-status[role="status"]')).toHaveText(
    'Music is unavailable right now.',
  )
  await expect(page.locator('.music-button')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
