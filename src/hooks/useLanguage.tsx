import { createContext, useContext } from 'react'
import { en } from '../translations/en'
import type { Language } from '../utils/helpers'
export const LanguageContext = createContext({
  lang: 'ta' as Language,
  t: en,
  setLang: (lang: Language) => {
    void lang
  },
})
export const useLanguage = () => useContext(LanguageContext)
