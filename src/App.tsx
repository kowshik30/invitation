import { useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { wedding } from './config/wedding.config'
import { en } from './translations/en'
import { ta } from './translations/ta'
import { LanguageContext } from './hooks/useLanguage'
import { useMusic } from './hooks/useMusic'
import { dateLabel, isWebUrl, remember, stored, type Language } from './utils/helpers'
import { Header, type NavItem } from './components/Header'
import { Opening } from './components/Opening'
import { Hero } from './sections/Hero'
import { Invitation, Kural } from './sections/Invitation'
import { Countdown } from './sections/Countdown'
import { Couple } from './sections/Couple'
import { Events, Location } from './sections/Events'
import { Film, Gallery } from './sections/Media'
import { RSVP, Wishes } from './sections/Responses'
import { Sharing } from './sections/Sharing'
import { Footer } from './sections/Footer'
export default function App() {
  const [lang, setLanguage] = useState<Language>(() =>
    stored('gk-language', 'ta') === 'en' ? 'en' : 'ta',
  )
  const [opening, setOpening] = useState(
    () => wedding.features.opening && stored('gk-opened', '', true) !== 'yes',
  )
  const music = useMusic()
  const t = {
    ...(lang === 'ta' ? ta : en),
    date: dateLabel(wedding.start, lang),
    place: wedding.heroLocation[lang],
  }
  function setLang(next: Language) {
    setLanguage(next)
    remember('gk-language', next)
  }
  function closeOpening() {
    remember('gk-opened', 'yes', true)
    setOpening(false)
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>('.hero-cta, .brand')?.focus({ preventScroll: true }),
    )
  }
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const features = useMemo(
    () => ({
      film: wedding.features.film && Boolean(wedding.media.video),
      gallery: wedding.features.gallery && wedding.media.gallery.length > 0,
      rsvp:
        wedding.rsvp.enabled &&
        (isWebUrl(wedding.rsvp.appsScriptUrl) ||
          isWebUrl(wedding.rsvp.googleFormUrl) ||
          /^\d{8,15}$/.test(wedding.contact.whatsapp.replace(/\D/g, ''))),
      wishes:
        wedding.features.wishes && wedding.wishes.enabled && isWebUrl(wedding.wishes.appsScriptUrl),
    }),
    [],
  )
  const items: NavItem[] = [
    { id: 'home', key: 'home' },
    ...(wedding.features.invitation ? [{ id: 'invitation', key: 'invitation' } as NavItem] : []),
    ...(wedding.features.couple ? [{ id: 'couple', key: 'couple' } as NavItem] : []),
    ...(wedding.features.events ? [{ id: 'events', key: 'events' } as NavItem] : []),
    ...(features.film ? [{ id: 'film', key: 'film' } as NavItem] : []),
    ...(features.gallery ? [{ id: 'gallery', key: 'gallery' } as NavItem] : []),
    ...(features.rsvp ? [{ id: 'rsvp', key: 'rsvp' } as NavItem] : []),
    ...(wedding.features.location ? [{ id: 'location', key: 'location' } as NavItem] : []),
  ]
  return (
    <LanguageContext.Provider value={{ lang, t, setLang }}>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="skip-link">
          {lang === 'ta' ? 'உள்ளடக்கத்திற்குச் செல்க' : 'Skip to content'}
        </a>
        <Header items={items} />
        <main id="main" className={opening ? 'waiting' : 'ready'}>
          <Hero />
          {wedding.features.invitation && <Invitation />}
          <Kural />
          {wedding.features.countdown && <Countdown />}
          {wedding.features.couple && <Couple />}
          {wedding.features.events && <Events />}
          {features.film && <Film onPlaying={music.setSuspended} />}{' '}
          {features.gallery && <Gallery />}
          {features.rsvp && <RSVP />}
          {features.wishes && <Wishes />}
          {wedding.features.location && <Location />}
          {wedding.features.sharing && <Sharing />}
        </main>
        <Footer onReplay={() => setOpening(true)} />
        {music.available && (
          <button
            className="music-button icon-button"
            aria-label={music.playing ? t.mute : t.unmute}
            aria-pressed={music.playing}
            onClick={music.toggle}
          >
            {music.playing ? (
              <Volume2 aria-hidden="true" size={20} />
            ) : (
              <VolumeX aria-hidden="true" size={20} />
            )}
          </button>
        )}
        {music.error && (
          <p className="audio-status" role="status">
            {t.audioError}
          </p>
        )}
        {opening && <Opening onClose={closeOpening} onOpen={music.start} />}
      </MotionConfig>
    </LanguageContext.Provider>
  )
}
