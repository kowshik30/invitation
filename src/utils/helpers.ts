import { wedding, type WeddingEvent } from '../config/wedding.config'
export type Language = 'ta' | 'en'
export const asset = (path: string) =>
  path
    ? /^(https?:|data:|blob:)/.test(path)
      ? path
      : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
    : ''
export function remaining(target: string, now = Date.now()) {
  const delta = Math.max(0, new Date(target).getTime() - now)
  return {
    done: delta === 0,
    values: [
      Math.floor(delta / 86400000),
      Math.floor(delta / 3600000) % 24,
      Math.floor(delta / 60000) % 60,
      Math.floor(delta / 1000) % 60,
    ],
  }
}
export function dateLabel(
  date: string,
  lang: Language,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' },
) {
  return new Intl.DateTimeFormat(lang === 'ta' ? 'ta-IN' : 'en-GB', {
    timeZone: wedding.timezone,
    ...options,
  }).format(new Date(date))
}
export function timeLabel(date: string, lang: Language) {
  return dateLabel(date, lang, { hour: 'numeric', minute: '2-digit', hour12: true })
}
const escapeICS = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
const localStamp = (date: string) => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: wedding.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(date))
  const get = (type: string) => parts.find((p) => p.type === type)?.value
  return `${get('year')}${get('month')}${get('day')}T${get('hour')}${get('minute')}${get('second')}`
}
export function calendarContent(event: WeddingEvent) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GK Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${event.id}-${wedding.date}@kowshik30.github.io`,
    `DTSTAMP:${new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '')}`,
    `DTSTART;TZID=${wedding.timezone}:${localStamp(event.start)}`,
    `DTEND;TZID=${wedding.timezone}:${localStamp(event.end)}`,
    `SUMMARY:${escapeICS(`${wedding.sharing.title} — ${event.title.en}`)}`,
    `LOCATION:${escapeICS(`${event.venue.en}, ${event.location.en}`)}`,
    `DESCRIPTION:${escapeICS(event.mapsUrl)}`,
    `URL:${event.mapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  // Fold on UTF-8 octets, preserving code points (RFC 5545).
  return (
    lines
      .map((line) => {
        let result = '',
          current = ''
        for (const char of line) {
          if (new TextEncoder().encode(current + char).length > 74) {
            result += current + '\r\n'
            current = ' '
          }
          current += char
        }
        return result + current
      })
      .join('\r\n') + '\r\n'
  )
}
export function downloadCalendar(event: WeddingEvent) {
  const url = URL.createObjectURL(
    new Blob([calendarContent(event)], { type: 'text/calendar;charset=utf-8' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = `gowshik-kalai-${event.id}.ics`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
export function stored(key: string, fallback: string, session = false) {
  try {
    return (session ? sessionStorage : localStorage).getItem(key) ?? fallback
  } catch {
    return fallback
  }
}
export function remember(key: string, value: string, session = false) {
  try {
    ;(session ? sessionStorage : localStorage).setItem(key, value)
  } catch {
    /* private browsing can disable storage */
  }
}
export const isWebUrl = (value: string) => /^https:\/\//.test(value)
export async function submitResponse(url: string, data: object) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error('Submission failed')
  const body = (await response.json()) as { success?: boolean }
  if (body.success !== true) throw new Error('No save confirmation')
}
