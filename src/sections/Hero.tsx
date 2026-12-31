import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { wedding } from '../config/wedding.config'
import { dateLabel } from '../utils/helpers'
import { HeroJourney } from '../components/HeroJourney'
import { Lotus, Kolam } from '../components/Ornaments'
export function Hero() {
  const { t, lang } = useLanguage()
  return (
    <section id="home" className="hero">
      <HeroJourney />
      <div className="hero-border" aria-hidden="true" />
      <Kolam className="hero-kolam left" />
      <Kolam className="hero-kolam right" />
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span />
          {t.weddingInvitation}
          <span />
        </div>
        <Lotus />
        <p className="hero-blessings">{t.blessings}</p>
        <h1>
          <span>{wedding.groom.name[lang]}</span>
          <small>{wedding.groom.qualification}</small>
          <em>&</em>
          <span>{wedding.bride.name[lang]}</span>
          <small>{wedding.bride.qualification}</small>
        </h1>
        <div className="hero-title">
          <p lang="ta">{wedding.title.ta}</p>
          <p lang="en">{wedding.title.en}</p>
        </div>
        <p className="hero-weekday">{dateLabel(wedding.start, lang, { weekday: 'long' })}</p>
        <div className="hero-date">
          <span />
          {t.date}
          <span />
        </div>
        <p className="hero-place">
          <MapPin aria-hidden="true" size={12} />
          {t.place}
        </p>
        {wedding.features.events && (
          <a href="#events" className="button primary hero-cta">
            {t.viewEvents}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        )}
      </div>
      <a
        href={
          wedding.features.invitation
            ? '#invitation'
            : wedding.features.couple
              ? '#couple'
              : wedding.features.events
                ? '#events'
                : '#main'
        }
        className="scroll-cue"
      >
        <span>{t.scroll}</span>
        <ArrowDown aria-hidden="true" size={17} />
      </a>
      <span className="hero-side-label" aria-hidden="true">
        G & K · A LOVE ROOTED IN HERITAGE
      </span>
    </section>
  )
}
