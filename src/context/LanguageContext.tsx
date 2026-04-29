import React, { createContext, useContext, useState } from 'react'
import { translations, TranslationKey } from '../data/translations'

type Lang = 'th' | 'en'

interface LanguageContextType {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem('habino_lang') as Lang) || 'th'
  })

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('habino_lang', l)
  }

  const t = (key: TranslationKey): string => translations[lang][key] as string

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
