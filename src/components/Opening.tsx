import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage'
import { asset } from '../utils/helpers'
import { wedding } from '../config/wedding.config'
import { Modal } from './Modal'
import { Kolam, Monogram } from './Ornaments'
export function Opening({ onClose, onOpen }: { onClose: () => void; onOpen: () => void }) {
  const { t, lang, setLang } = useLanguage()
  const [phase, setPhase] = useState(false)
  const reduced = useReducedMotion()
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  function open() {
    onOpen()
    if (reduced) {
      onClose()
      return
    }
    setPhase(true)
    timer.current = setTimeout(onClose, 2300)
  }
  return (
    <Modal
      onClose={onClose}
      label={t.weddingInvitation}
      className={`opening ${phase ? 'is-opening' : ''}`}
    >
      <div className="opening-backdrop" aria-hidden="true">
        <picture>
          <source media="(max-width: 560px)" srcSet={asset(wedding.artwork.openingMobile)} />
          <img src={asset(wedding.artwork.opening)} alt="" />
        </picture>
      </div>
      <div className="opening-inner">
        <div className="opening-top">
          <span className="eyebrow">
            {wedding.groom.name.en} & {wedding.bride.name.en}
          </span>
          <button className="text-button" onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}>
            {lang === 'ta' ? 'English' : 'தமிழ்'}
          </button>
        </div>
        <div className="opening-scene">
          <Kolam />
          <div className="falling-jasmine" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} style={{ left: `${18 + i * 16}%`, animationDelay: `${i * 2.6}s` }} />
            ))}
          </div>

          <div className="jasmine jasmine-left" aria-hidden="true">
            {Array.from({ length: 13 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="jasmine jasmine-right" aria-hidden="true">
            {Array.from({ length: 13 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="manuscript">
            <div className="manuscript-cover">
              <div className="cover-engraving" aria-hidden="true">
                <Kolam />
                <Kolam />
              </div>
              <Monogram />
              <div className="thread thread-a" />
              <div className="thread thread-b" />
              <p className="eyebrow">{t.weddingInvitation}</p>
              <p className="manuscript-date">{t.date}</p>
            </div>
            <div className="manuscript-inside">
              <span>
                {wedding.groom.name.en} & {wedding.bride.name.en}
              </span>
              <p>{wedding.title[lang]}</p>
              <small>{t.date}</small>
            </div>
          </div>
        </div>
        <div className="opening-copy">
          <p>{t.openingNote}</p>
          <button className="button primary" onClick={open} disabled={phase}>
            {t.open}
            <ArrowRight aria-hidden="true" size={16} />
          </button>
          <span className="opening-subtitle">{t.openTamil}</span>
          <button className="skip-button" onClick={onClose}>
            {t.skip}
          </button>
        </div>
      </div>
    </Modal>
  )
}
