import { useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { wedding } from '../config/wedding.config'
import { asset } from '../utils/helpers'
import { Lotus, Kolam } from '../components/Ornaments'
export function Hero() {
  const { t, lang } = useLanguage()
  const reduced = useReducedMotion()
  return (
    <section id="home" className="hero">
      <img
        src={asset(
          reduced ? 'images/heritage-landscape-static.svg' : 'images/heritage-landscape.svg',
        )}
        alt=""
        className="hero-landscape"
        fetchPriority="high"
      />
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
        LOVE, ROOTED IN TRADITION
      </span>
    </section>
  )
}
