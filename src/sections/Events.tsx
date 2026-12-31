import { useState } from 'react'
import { CalendarDays, Clock3, MapPin, ArrowUpRight, Download, Landmark } from 'lucide-react'
import { wedding, type WeddingEvent } from '../config/wedding.config'
import { asset, dateLabel, downloadCalendar, timeLabel } from '../utils/helpers'
import { useLanguage } from '../hooks/useLanguage'
import { Reveal } from '../animations/Reveal'
import { Divider, Lotus } from '../components/Ornaments'
function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  const { t, lang } = useLanguage()
  const [failed, setFailed] = useState(false)
  const illustration = index === 0 ? wedding.artwork.ceremony : wedding.artwork.reception
  const image = event.image || illustration
  return (
    <article className={`event-card event-${event.id}`}>
      <div className="event-art">
        {image && !failed && (
          <img
            src={asset(image)}
            alt={event.image ? event.imageAlt[lang] : index === 0 ? t.templeArt : t.receptionArt}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
        <div className="event-art-caption">
          <span className="eyebrow">{index === 0 ? t.sacredBeginning : t.joyfulGathering}</span>
          <span className="event-art-label">{event.title[lang]}</span>
        </div>
        <span className="event-number">0{index + 1}</span>
      </div>
      <div className="event-content">
        <p className="eyebrow">{index === 0 ? t.ceremonyNote : t.receptionNote}</p>
        <h3>{event.title[lang]}</h3>
        <div className="event-facts">
          <p>
            <CalendarDays aria-hidden="true" size={17} />
            <span>
              {dateLabel(event.start, lang, {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </p>
          <p>
            <Clock3 aria-hidden="true" size={17} />
            <span>
              {timeLabel(event.start, lang)} <small>{t.timeSuffix}</small>
            </span>
          </p>
          <p>
            <MapPin aria-hidden="true" size={17} />
            <span>
              <strong>{event.venue[lang]}</strong>
              <small>{event.location[lang]}</small>
            </span>
          </p>
        </div>
        <div className="event-actions">
          <a
            className="button primary"
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.directions}
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <button className="button outline" onClick={() => downloadCalendar(event)}>
            {t.calendar}
            <Download aria-hidden="true" size={15} />
          </button>
        </div>
      </div>
    </article>
  )
}
export function Events() {
  const { t } = useLanguage()
  return (
    <section className="section events-section" id="events">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">{t.eventsEyebrow}</p>
          <h2>{t.eventsHeading}</h2>
          <Divider />
          <p>{t.eventsIntro}</p>
        </div>
        <div className="events-grid">
          {[...wedding.events]
            .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
            .map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
        </div>
        <p className="timezone-note">{t.timezone}</p>
      </Reveal>
    </section>
  )
}
export function Location() {
  const { t, lang } = useLanguage()
  return (
    <section className="section location-section" id="location">
      <Reveal className="location-inner">
        <div>
          <p className="eyebrow">{t.locationEyebrow}</p>
          <h2>{t.locationHeading}</h2>
          <p>{t.locationNote}</p>
        </div>
        <div className="location-links">
          {wedding.events.map((event, i) => (
            <a key={event.id} href={event.mapsUrl} target="_blank" rel="noopener noreferrer">
              <span className="location-icon">
                {i === 0 ? <Landmark aria-hidden="true" size={23} /> : <Lotus />}
              </span>
              <span>
                <small>{event.title[lang]}</small>
                <strong>{event.venue[lang]}</strong>
                <small>{event.location[lang]}</small>
              </span>
              <ArrowUpRight aria-hidden="true" size={20} />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
