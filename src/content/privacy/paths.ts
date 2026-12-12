import type { Language } from '@/lib/translations'

/** Spanish notice at /privacidad. English notice at /privacy. */
export function privacyNoticePath(language: Language): '/privacidad' | '/privacy' {
  return language === 'en' ? '/privacy' : '/privacidad'
}

export function privacyHreflang(siteUrl: string) {
  return {
    es: `${siteUrl}/privacidad`,
    en: `${siteUrl}/privacy`,
    'x-default': `${siteUrl}/privacidad`,
  }
}
