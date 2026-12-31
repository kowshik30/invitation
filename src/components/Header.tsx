import { useState } from 'react'
import { Menu, X, Globe2 } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { wedding } from '../config/wedding.config'
import { Monogram } from './Ornaments'
import type { Translations } from '../translations/en'
export type NavItem = { id: string; key: keyof Translations }
export function Header({ items }: { items: NavItem[] }) {
  const { t, lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={t.home}>
        <Monogram small />
        <span>
          {wedding.groom.name.en.toUpperCase()} <i>&</i> {wedding.bride.name.en.toUpperCase()}
        </span>
      </a>
      <nav
        aria-label={t.menu}
        className={open ? 'navigation expanded' : 'navigation'}
        id="main-nav"
      >
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
            {t[item.key]}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="language-button"
          onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}
          aria-label={lang === 'ta' ? 'Switch to English' : 'தமிழுக்கு மாற்றுக'}
        >
          <Globe2 aria-hidden="true" size={15} />
          <span>{lang === 'ta' ? 'English' : 'தமிழ்'}</span>
        </button>
        <button
          className="menu-button icon-button"
          aria-label={open ? t.close : t.menu}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
