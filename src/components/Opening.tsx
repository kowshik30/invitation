import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage'
import { asset } from '../utils/helpers'
import { wedding } from '../config/wedding.config'
import { Modal } from './Modal'
import { Kolam } from './Ornaments'
function PalmLeafInscription() {
  const inscription = wedding.opening.inscription
  return (
    <div className="palm-leaf-inscription" lang="ta">
      <span className="inscription-title">{inscription.title}</span>
      <span>{inscription.groom}</span>
      <span>{inscription.bride}</span>
    </div>
  )
}

function PalmLeafVerse() {
  const verse = wedding.opening.revealedInscription
  return (
    <blockquote className="palm-leaf-inscription palm-leaf-verse" lang="ta">
      {verse.lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
      <cite className="inscription-source">— {verse.source}</cite>
    </blockquote>
  )
}

export function Opening({ onClose, onOpen }: { onClose: () => void; onOpen: () => void }) {
  const { t, lang, setLang } = useLanguage()
  const groomName = wedding.groom.name.en.replace(/\./g, '')
  const brideName = wedding.bride.name.en.replace(/\./g, '')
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
            {lang === 'ta' ? 'ஓலைச்சுவடி அழைப்பு' : 'A PALM-LEAF INVITATION'}
          </span>
          <button className="text-button" onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}>
            {lang === 'ta' ? 'English' : 'தமிழ்'}
          </button>
        </div>
        <div className="opening-heading">
          <h1 lang="en">{wedding.opening.heading}</h1>
          <p className="opening-names" lang="en" aria-hidden={phase}>
            <span>{groomName}</span> <em>{wedding.opening.connector}</em> <span>{brideName}</span>
          </p>
          <p className="opening-date">{t.date}</p>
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
            <div className="manuscript-cover" aria-hidden={phase}>
              <img className="olaichuvadi-art" src={asset(wedding.artwork.manuscript)} alt="" />
              {!phase && <PalmLeafInscription />}
              <div className="thread thread-a" />
              <div className="thread thread-b" />
            </div>
            {phase && (
              <div className="manuscript-inside" aria-hidden={false}>
                <img className="olaichuvadi-art" src={asset(wedding.artwork.manuscript)} alt="" />
                <PalmLeafVerse />
              </div>
            )}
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
