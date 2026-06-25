import { ar } from './ar'
import { en } from './en'

export type TranslationKeys = typeof ar
export type Language = 'ar' | 'en'

export const translations: Record<Language, TranslationKeys> = { ar, en }

export const defaultLanguage: Language = 'ar'

export const languageNames: Record<Language, string> = {
  ar: 'العربية',
  en: 'English',
}
