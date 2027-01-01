import { test, expect } from '@playwright/test'
import { wedding } from '../src/config/wedding.config'
import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
// Only test code substitutes configuration. Production configuration stays untouched.
test('optional gallery, responses, feature flags and music/video coordination', async ({
  page,
}, info) => {
  const videoPath = join(tmpdir(), 'wedding-test-silent.mp4')
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'lavfi',
      '-i',
      'color=c=0x344d3b:s=320x180:d=3',
      '-an',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      videoPath,
    ],
    { stdio: 'ignore' },
  )
  const video = await readFile(videoPath)
  const config = {
    ...wedding,
    groom: { ...wedding.groom, photo: 'images/not-found.webp' },
    features: {
      ...wedding.features,
      opening: false,
      couple: true,
      invitation: false,
      events: false,
      location: false,
      countdown: false,
    },
    media: {
      ...wedding.media,
      music: 'audio/test-silence.wav',
      musicLoopStart: 0,
      video: 'videos/test-silent.mp4',
      gallery: [
        { src: 'images/social-preview.svg', alt: { ta: 'அழைப்பிதழ்', en: 'Invitation card' } },
        {
          src: 'images/cinematic/landscape.webp',
          alt: { ta: 'நிலக்காட்சி', en: 'Tamil countryside' },
        },
      ],
    },
    rsvp: { enabled: true, appsScriptUrl: 'https://responses.example/rsvp', googleFormUrl: '' },
    wishes: {
      enabled: true,
      appsScriptUrl: 'https://responses.example/wishes',
      moderationEnabled: true,
    },
  }
  await page.addInitScript(
    `const NativeAudio = window.Audio; window.Audio = function(...args) { const audio = new NativeAudio(...args); window.testAudio = audio; return audio; };`,
  )
  await page.addInitScript(() => {
    localStorage.setItem('gk-language', 'en')
    localStorage.setItem('gk-music', 'on')
  })
  await page.route('**/src/config/wedding.config.ts*', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: `export const wedding = ${JSON.stringify(config)};`,
    }),
  )
  await page.route('**/images/not-found.webp', (route) => route.fulfill({ status: 404, body: '' }))
  // A silent WAV verifies media behavior without adding a musical composition.
  const wav = Buffer.alloc(44 + 16000 * 2 * 8)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(wav.length - 8, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(16000, 24)
  wav.writeUInt32LE(32000, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(wav.length - 44, 40)
  await page.route('**/audio/test-silence.wav', (route) =>
    route.fulfill({ contentType: 'audio/wav', body: wav }),
  )
  await page.route('**/videos/test-silent.mp4', (route) =>
    route.fulfill({ contentType: 'video/mp4', body: video }),
  )
  let received: Record<string, string> | undefined
  await page.route('https://responses.example/**', (route) => {
    received = JSON.parse(route.request().postData()!)
    return route.fulfill({
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({ success: true }),
    })
  })
  await page.goto('./')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('#invitation,#events,#location,.countdown-section')).toHaveCount(0)
  await expect(page.locator('#couple .portrait-placeholder')).toHaveCount(0)
  await expect(page.locator('#couple .portrait-card img').first()).toHaveAttribute(
    'src',
    /cinematic\/groom-brown.webp/,
  )
  await expect(page.locator('#film,#gallery,#rsvp,#wishes')).toHaveCount(4)
  await page.getByRole('button', { name: 'Invitation card', exact: true }).click()
  await expect(page.getByRole('dialog').locator('img')).toHaveAttribute('alt', 'Invitation card')
  await page.getByRole('button', { name: 'Next photograph' }).click()
  await expect(page.getByRole('dialog').locator('img')).toHaveAttribute('alt', 'Tamil countryside')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('dialog').locator('img')).toHaveAttribute('alt', 'Invitation card')
  if (info.project.name === 'mobile') {
    await page.locator('.lightbox-image').evaluate((el) =>
      el.dispatchEvent(
        new TouchEvent('touchstart', {
          bubbles: true,
          changedTouches: [new Touch({ identifier: 1, target: el, clientX: 250, clientY: 100 })],
        }),
      ),
    )
    await page.locator('.lightbox-image').evaluate((el) =>
      el.dispatchEvent(
        new TouchEvent('touchend', {
          bubbles: true,
          changedTouches: [new Touch({ identifier: 1, target: el, clientX: 100, clientY: 100 })],
        }),
      ),
    )
    await expect(page.getByRole('dialog').locator('img')).toHaveAttribute(
      'alt',
      'Tamil countryside',
    )
  }
  await page.keyboard.press('Escape')
  const form = page.locator('#rsvp')
  await form.getByLabel('Full name').fill('Test Guest')
  await form.getByLabel('Number of guests').fill('2')
  await form.getByRole('button', { name: 'Send RSVP', exact: true }).click()
  await expect(form.getByRole('status')).toContainText('Your response has been received')
  expect(received).toMatchObject({
    name: 'Test Guest',
    guests: '2',
    attendance: 'both',
    kind: 'rsvp',
  })
  const wishes = page.locator('#wishes')
  await wishes.getByLabel('Full name').fill('Test Guest')
  await wishes.getByLabel('Your wedding wish').fill('Wishing you a joyful life together.')
  await wishes.getByRole('button', { name: 'Send your wish' }).click()
  await expect(wishes.getByRole('status')).toContainText('Your response has been received')
  expect(received).toMatchObject({ kind: 'wish' })
  await expect(wishes).not.toContainText('Wishing you a joyful life together.')
  await page.route('https://responses.example/rsvp', (route) =>
    route.fulfill({
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: '{"success":false}',
    }),
  )
  await form.getByLabel('Full name').fill('Another Guest')
  await form.getByRole('button', { name: 'Send RSVP', exact: true }).click()
  await expect(form.getByRole('status')).toContainText('could not be saved')
  await page.getByRole('button', { name: 'Play music', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Mute music' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  const audioPaused = () =>
    page.evaluate(() => (window as unknown as { testAudio: HTMLAudioElement }).testAudio.paused)
  await expect.poll(audioPaused).toBe(false)
  const film = page.locator('video')
  await film.scrollIntoViewIfNeeded()
  await expect(film).toHaveAttribute('src', /test-silent.mp4/)
  await film.evaluate(async (video: HTMLVideoElement) => video.play())
  await expect.poll(() => film.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false)
  await expect.poll(audioPaused).toBe(true)
  // Preference remains enabled while playback is suspended, and resumes on pause.
  await expect(page.getByRole('button', { name: 'Mute music' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await film.evaluate((v: HTMLVideoElement) => v.pause())
  await expect.poll(audioPaused).toBe(false)
  if (info.project.name === 'desktop') {
    await film.evaluate(async (v: HTMLVideoElement) => v.requestFullscreen())
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true)
    await page.evaluate(() => document.exitFullscreen())
  }
  await film.evaluate(async (v: HTMLVideoElement) => {
    await v.play()
    v.currentTime = v.duration - 0.1
  })
  await expect.poll(() => film.evaluate((v: HTMLVideoElement) => v.ended)).toBe(true)
  await expect.poll(audioPaused).toBe(false)
  await page.getByRole('button', { name: 'Mute music' }).click()
  await expect.poll(audioPaused).toBe(true)
  expect(await page.evaluate(() => localStorage.getItem('gk-music'))).toBe('off')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('WhatsApp RSVP fallback, Google Form and native sharing are honest', async ({ page }) => {
  const config = {
    ...wedding,
    features: { ...wedding.features, opening: false },
    contact: { whatsapp: '919876543210' },
    rsvp: {
      enabled: true,
      googleFormUrl: 'https://docs.google.com/forms/d/e/test/viewform',
      appsScriptUrl: '',
    },
  }
  await page.route('**/src/config/wedding.config.ts*', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: `export const wedding = ${JSON.stringify(config)};`,
    }),
  )
  await page.addInitScript(() => {
    localStorage.setItem('gk-language', 'en')
  })
  await page.addInitScript(
    `window.open = (url) => { window.testOpenedUrl = url; return null; }; navigator.share = async (data) => { window.testShare = data; };`,
  )
  await page.goto('./')
  await expect(page.getByRole('link', { name: 'Respond using Google Forms' })).toHaveAttribute(
    'href',
    config.rsvp.googleFormUrl,
  )
  const form = page.locator('#rsvp')
  await form.getByLabel('Full name').fill('Test Guest')
  await form.getByLabel('Your attendance').selectOption('unable')
  await form.getByRole('button', { name: 'Send RSVP on WhatsApp' }).click()
  const url = await page.evaluate(
    () => (window as unknown as { testOpenedUrl: string }).testOpenedUrl,
  )
  expect(decodeURIComponent(url)).toContain('https://wa.me/919876543210?text=Wedding RSVP')
  expect(decodeURIComponent(url)).toContain('Guests: 0')
  await expect(form.getByRole('status')).toBeEmpty()
  await page.getByRole('button', { name: 'Share invitation', exact: true }).click()
  expect(
    await page.evaluate(() => (window as unknown as { testShare: { url: string } }).testShare.url),
  ).toBe(wedding.sharing.url)
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error('Clipboard unavailable')
    }
  })
  await page.getByRole('button', { name: 'Copy invitation link' }).click()
  await expect(page.locator('.share-fallback')).toContainText(wedding.sharing.url)
})
