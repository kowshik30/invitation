import { useState } from 'react'
import { wedding } from '../config/wedding.config'
import { useLanguage } from '../hooks/useLanguage'
import { asset } from '../utils/helpers'
import { Reveal } from '../animations/Reveal'
import { Divider, Lotus, Kolam } from '../components/Ornaments'
function Portrait({ person, role }: { person: typeof wedding.groom; role: string }) {
  const { t, lang } = useLanguage()
  const [failed, setFailed] = useState(false)
  return (
    <article className="portrait-card">
      <div className="portrait-frame">
        {person.photo && !failed ? (
          <img
            src={asset(person.photo)}
            alt={person.name[lang]}
            loading="lazy"
            onError={() => setFailed(true)}
          />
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
      </Reveal>
    </section>
  )
}
