import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import { wedding } from '../config/wedding.config'
import { useLanguage } from '../hooks/useLanguage'
import { isWebUrl, submitResponse } from '../utils/helpers'
import { Divider } from '../components/Ornaments'
export function RSVP() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const whatsapp = wedding.contact.whatsapp.replace(/\D/g, '')
  const endpoint = isWebUrl(wedding.rsvp.appsScriptUrl)
  const fallback = /^\d{8,15}$/.test(whatsapp)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.attendance === 'unable') data.guests = '0'
    if (endpoint) {
      setStatus('sending')
      try {
        await submitResponse(wedding.rsvp.appsScriptUrl, { kind: 'rsvp', ...data })
        setStatus('success')
        form.reset()
      } catch {
        setStatus('error')
      }
    } else if (fallback) {
      const text = `Wedding RSVP\nName: ${data.name}\nAttendance: ${data.attendance}\nGuests: ${data.guests}\n${data.message || ''}`
      window.open(
        `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener,noreferrer',
      )
    }
  }
  return (
    <section className="section response-section" id="rsvp">
      <div className="section-heading">
        <p className="eyebrow">{t.rsvpEyebrow}</p>
        <h2>{t.rsvpHeading}</h2>
        <Divider />
      </div>
      {isWebUrl(wedding.rsvp.googleFormUrl) && (
        <a
          className="button outline"
          href={wedding.rsvp.googleFormUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.googleForm}
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      )}
      {(endpoint || fallback) && (
        <form onSubmit={submit} className="response-form">
          <label>
            {t.name}
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <div className="form-row">
            <label>
              {t.attendance}
              <select name="attendance" required>
                <option value="both">{t.both}</option>
                <option value="wedding">{t.weddingOnly}</option>
                <option value="reception">{t.receptionOnly}</option>
                <option value="unable">{t.unable}</option>
              </select>
            </label>
            <label>
              {t.guests}
              <input name="guests" type="number" min="1" max="50" defaultValue="1" required />
            </label>
          </div>
          <label>
            {t.message}
            <textarea name="message" rows={3} maxLength={2000} />
          </label>
          <button className="button primary" disabled={status === 'sending'}>
            {status === 'sending' ? t.sending : endpoint ? t.send : t.whatsappRsvp}
            <Send aria-hidden="true" size={16} />
          </button>
          <p role="status">
            {status === 'success' ? t.formSuccess : status === 'error' ? t.formError : ''}
          </p>
        </form>
      )}
    </section>
  )
}
export function Wishes() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      await submitResponse(wedding.wishes.appsScriptUrl, {
        kind: 'wish',
        ...Object.fromEntries(new FormData(form)),
      })
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }
  return (
    <section className="section response-section" id="wishes">
      <div className="section-heading">
        <p className="eyebrow">{t.wishesEyebrow}</p>
        <h2>{t.wishesHeading}</h2>
        <Divider />
      </div>
      <form className="response-form" onSubmit={submit}>
        <label>
          {t.name}
          <input name="name" required autoComplete="name" maxLength={120} />
        </label>
        <label>
          {t.wish}
          <textarea name="wish" required rows={4} maxLength={2000} />
        </label>
        <p className="form-note">{t.wishesNote}</p>
        <button className="button primary" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.sendWish}
          <Send aria-hidden="true" size={16} />
        </button>
        <p role="status">
          {status === 'success' ? t.formSuccess : status === 'error' ? t.formError : ''}
        </p>
      </form>
    </section>
  )
}
