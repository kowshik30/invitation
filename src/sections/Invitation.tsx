import { useLanguage } from '../hooks/useLanguage'
import { wedding } from '../config/wedding.config'
import { Reveal } from '../animations/Reveal'
import { Divider, Lotus } from '../components/Ornaments'
export function Invitation() {
  const { t, lang } = useLanguage()
  return (
    <section id="invitation" className="section invitation-section">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">{t.invitationEyebrow}</p>
          <h2>{t.invitationHeading}</h2>
          <Divider />
        </div>
        <div className="invitation-paper">
          <span className="paper-pin left" aria-hidden="true" />
          <span className="paper-pin right" aria-hidden="true" />
          <div className="paper-content">
            <Lotus />
            <p className="salutation">{t.salutation}</p>
            {t.invitationParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="invitation-names">
              <span>
                {wedding.groom.name[lang]}
                <small>{wedding.groom.qualification}</small>
              </span>
              <i>&</i>
              <span>
                {wedding.bride.name[lang]}
                <small>{wedding.bride.qualification}</small>
              </span>
            </div>
            {(wedding.groom.parents[lang] || wedding.bride.parents[lang]) && (
              <p className="family-details">
                {[wedding.groom.parents[lang], wedding.bride.parents[lang]]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
            {wedding.familyDetails[lang] && <p>{wedding.familyDetails[lang]}</p>}
            <p className="paper-date">{t.date}</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
export function Kural() {
  const { t } = useLanguage()
  return (
    <section className="kural-section">
      <Reveal>
        <p className="eyebrow">{t.kuralHeading}</p>
        <Lotus />
        <blockquote lang="ta">
          அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை
          <br />
          பண்பும் பயனும் அது.
        </blockquote>
        <p className="kural-meaning">{t.kuralMeaning}</p>
        <cite>{t.kuralSource}</cite>
      </Reveal>
    </section>
  )
}
