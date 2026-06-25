'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type { Language, TranslationKeys } from '@/i18n'
import { translations, defaultLanguage } from '@/i18n'

interface LanguageContextType {
  lang: Language
  t: TranslationKeys
  setLang: (lang: Language) => void
  dir: 'ltr' | 'rtl'
}

const LanguageContext = createContext<LanguageContextType | null>(null)

function getInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('propalyyoussef-lang') as Language | null
    if (saved === 'ar' || saved === 'en') return saved
  }
  return defaultLanguage
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage)

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang)
    document.documentElement.lang = newLang
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('propalyyoussef-lang', newLang)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'

    const titles = {
      ar: 'PROPALYYOUSSEF | مدرسة قوة الأعداد للتحليل الرقمي المتقدم',
      en: 'PROPALYYOUSSEF | School of Numbers Power for Advanced Digital Analysis',
    }
    const descriptions = {
      ar: 'أتقن التحليل الرقمي المتقدم وطور قراراتك في أسواق المال من خلال منهج احترافي قائم على النظريات الرقمية المتقدمة والخبرة العملية في الأسواق المالية.',
      en: 'Master advanced digital analysis and develop your financial market decisions through a professional methodology based on advanced digital theories.',
    }

    document.title = titles[lang]
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', descriptions[lang])
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', titles[lang])
    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.setAttribute('content', descriptions[lang])
    const ogLocale = document.querySelector('meta[property="og:locale"]')
    if (ogLocale) ogLocale.setAttribute('content', lang === 'ar' ? 'ar_AR' : 'en_US')
  }, [lang])

  const t = translations[lang]
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  return (
    <LanguageContext.Provider value={{ lang, t, setLang, dir }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
