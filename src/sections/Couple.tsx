import { useState } from 'react'
import { wedding } from '../config/wedding.config'
import { useLanguage } from '../hooks/useLanguage'
import { asset } from '../utils/helpers'
import { Reveal } from '../animations/Reveal'
import { Divider, Lotus, Kolam } from '../components/Ornaments'
function Portrait({ person, role }: { person: typeof wedding.groom; role: string }) {
  const { t, lang } = useLanguage()
  const [failed, setFailed] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const illustration = person === wedding.groom ? wedding.artwork.groom : wedding.artwork.bride
  const source = (!photoFailed && person.photo) || illustration
  return (
    <article className="portrait-card">
      <div className="portrait-frame">
        {source && !failed ? (
          <div className={`portrait-image-window ${source === person.photo ? 'is-photo' : ''}`}>
            <img
              src={asset(source)}
              alt={
                source === person.photo
                  ? person.name[lang]
                  : `${person.name[lang]} — ${t.artPortrait}`
              }
              loading="lazy"
              onError={() => {
                if (source === person.photo) setPhotoFailed(true)
                else setFailed(true)
              }}
            />
          </div>
        ) : (
          <div className="portrait-placeholder">
            <Kolam />
            <span>
              {person === wedding.groom ? wedding.monogram.groom : wedding.monogram.bride}
            </span>
            <p>{t.portrait}</p>
          </div>
        )}
        <Lotus />
      </div>
      <p className="eyebrow">{role}</p>
      <h3>{person.name[lang]}</h3>
      <p className="qualification">{person.qualification}</p>
      {person.parents[lang] && <p>{person.parents[lang]}</p>}
    </article>
  )
}
export function Couple() {
  const { t } = useLanguage()
  return (
    <section className="section couple-section" id="couple">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">{t.coupleEyebrow}</p>
          <h2>{t.coupleHeading}</h2>
          <Divider />
        </div>
        <div className="couple-grid">
          <Portrait person={wedding.groom} role={t.groom} />
          <span className="couple-amp" aria-hidden="true">
            &
          </span>
          <Portrait person={wedding.bride} role={t.bride} />
        </div>
        <div className="romantic-illustration">
          <div className="romantic-arch">
            <img src={asset(wedding.artwork.couple)} alt={t.coupleArt} loading="lazy" />
          </div>
          <div className="romantic-copy">
            <Lotus />
            <p className="eyebrow">{t.togetherEyebrow}</p>
            <h3>{t.togetherHeading}</h3>
            <p>{t.togetherNote}</p>
            <span>{t.date}</span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
