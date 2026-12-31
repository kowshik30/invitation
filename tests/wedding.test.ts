import { describe, it, expect, vi, afterEach } from 'vitest'
import { wedding } from '../src/config/wedding.config'
import { ta } from '../src/translations/ta'
import { en } from '../src/translations/en'
import {
  remaining,
  calendarContent,
  dateLabel,
  timeLabel,
  submitResponse,
} from '../src/utils/helpers'
afterEach(() => vi.unstubAllGlobals())
describe('Wedding dates and navigation', () => {
  it('uses the supplied date and exact two Maps links', () => {
    expect(wedding.start).toBe('2027-02-12T04:00:00+05:30')
    expect(wedding.events.map((e) => e.mapsUrl)).toEqual([
      'https://maps.app.goo.gl/cAY6J3yMAuRn9cvz6',
      'https://maps.app.goo.gl/ccYncVTjqq9KG3Lo8',
    ])
    expect(wedding.events.map((e) => new Date(e.start).toISOString())).toEqual([
      '2027-02-11T22:30:00.000Z',
      '2027-02-12T04:30:00.000Z',
    ])
  })
  it('handles positive, exact and elapsed countdown values', () => {
    expect(remaining(wedding.start, Date.parse(wedding.start) - 90061000)).toEqual({
      done: false,
      values: [1, 1, 1, 1],
    })
    expect(remaining(wedding.start, Date.parse(wedding.start))).toEqual({
      done: true,
      values: [0, 0, 0, 0],
    })
    expect(remaining(wedding.start, Date.parse('2028-01-01'))).toEqual({
      done: true,
      values: [0, 0, 0, 0],
    })
  })
  it('formats the wedding in India even when the viewer is in another timezone', () => {
    expect(dateLabel(wedding.start, 'en')).toBe('12 February 2027')
    expect(dateLabel(wedding.start, 'en', { weekday: 'long' })).toBe('Friday')
    expect(timeLabel(wedding.start, 'en')).toMatch(/4:00\s*am/i)
  })
  it('creates independent RFC5545 calendars with explicit India timezone', () => {
    const [ceremony, reception] = wedding.events.map(calendarContent)
    expect(ceremony).toContain('DTSTART;TZID=Asia/Kolkata:20270212T040000')
    expect(reception).toContain('DTSTART;TZID=Asia/Kolkata:20270212T100000')
    expect(ceremony).toContain('TZID:Asia/Kolkata')
    expect(ceremony).toContain('UID:ceremony-')
    expect(reception).toContain('UID:reception-')
    expect(ceremony).toContain('LOCATION:Vayalur Murugan Temple\\, Tiruchirappalli\\, Tamil Nadu')
    for (const line of (ceremony + reception).split('\r\n'))
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75)
  })
  it('has matching complete translation keys', () => {
    expect(Object.keys(ta).sort()).toEqual(Object.keys(en).sort())
    expect(Object.values(ta).every(Boolean)).toBe(true)
  })
  it('does not enable unconfigured personal media or response collection', () => {
    expect(wedding.media.video).toBe('')
    expect(wedding.media.music).toBe('')
    expect(wedding.media.gallery).toHaveLength(0)
    expect(wedding.rsvp.enabled).toBe(false)
    expect(wedding.wishes.enabled).toBe(false)
  })
})
describe('Honest response persistence', () => {
  it('accepts only confirmed successful saves', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }),
    )
    await expect(submitResponse('https://example.com', { kind: 'rsvp' })).resolves.toBeUndefined()
  })
  it.each([
    { ok: false, json: async () => ({ success: true }) },
    { ok: true, json: async () => ({}) },
    { ok: true, json: async () => ({ success: false }) },
  ])('rejects unconfirmed or failed submission', async (response) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response))
    await expect(submitResponse('https://example.com', {})).rejects.toThrow()
  })
})
