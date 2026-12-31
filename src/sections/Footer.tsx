import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { wedding } from '../config/wedding.config'
import { Kolam, Monogram } from '../components/Ornaments'
export function Footer({ onReplay }: { onReplay: () => void }) {
  const { t, lang } = useLanguage()
  return (
    <footer className="site-footer">
      <Kolam className="footer-kolam left" />
      <Kolam className="footer-kolam right" />
      <Monogram />
      <p className="eyebrow">{t.footerNote}</p>
      <h2>{t.footer}</h2>
      <p className="footer-names">
        {wedding.groom.name[lang]} <i>&</i> {wedding.bride.name[lang]}
      </p>
      <p className="footer-date">{t.date}</p>
      <div className="footer-bottom">
        {wedding.features.opening && (
          <button className="text-button" onClick={onReplay}>
            {t.replay}
          </button>
        )}
        <a href="#home">
          {t.backTop}
          <ArrowUp aria-hidden="true" size={14} />
        </a>
      </div>
    </footer>
  )
}
