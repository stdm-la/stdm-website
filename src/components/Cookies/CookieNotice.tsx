'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { privacyNoticePath } from '@/content/privacy/paths'
import { useLanguage } from '@/contexts/LanguageContext'
import { useTranslation } from '@/hooks/useTranslation'
import { hasStoredCookieConsent, persistCookieConsent } from '@/lib/cookieConsent'

const CookieNotice = ({ initialAccepted = false }: { initialAccepted?: boolean }) => {
  const { t } = useTranslation()
  const { language } = useLanguage()
  const [accepted, setAccepted] = useState(initialAccepted)
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (accepted || !hasStoredCookieConsent()) return
    persistCookieConsent()
    setAccepted(true)
  }, [accepted])

  useEffect(() => {
    const root = document.documentElement
    if (accepted) {
      root.style.setProperty('--cookie-banner-offset', '0px')
      return
    }

    const banner = bannerRef.current
    if (!banner) return

    const updateOffset = () => {
      root.style.setProperty(
        '--cookie-banner-offset',
        `${Math.ceil(banner.getBoundingClientRect().height)}px`,
      )
    }

    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    observer.observe(banner)
    window.addEventListener('resize', updateOffset)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateOffset)
      root.style.setProperty('--cookie-banner-offset', '0px')
    }
  }, [accepted])

  if (accepted) return null

  const acknowledge = () => {
    persistCookieConsent()
    setAccepted(true)
  }

  return (
    <div
      ref={bannerRef}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[1100] px-2 pt-1 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:px-4 md:pt-2 md:pb-3">
      <section
        role="region"
        aria-labelledby="cookie-notice-title"
        className="border-border bg-secondary/95 pointer-events-auto flex items-center gap-2 rounded-lg border px-2.5 py-1.5 shadow-lg backdrop-blur-md md:mr-auto md:ml-4 md:max-w-2xl md:gap-3 md:px-3 md:py-2">
        <h2 id="cookie-notice-title" className="sr-only">
          {t('cookies.title')}
        </h2>
        <p className="text-primary-content min-w-0 flex-1 text-xs leading-snug">
          {t('cookies.description')} {t('cookies.privacyLead')}{' '}
          <Link
            href={privacyNoticePath(language)}
            className="text-accent font-medium whitespace-nowrap underline underline-offset-2 hover:opacity-80">
            {t('cookies.privacyLink')}
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={acknowledge}
          className="bg-brand-gradient shadow-brand-glow focus-visible:ring-accent min-h-11 shrink-0 cursor-pointer rounded-lg px-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none md:px-3">
          {t('cookies.accept')}
        </button>
      </section>
    </div>
  )
}

export default CookieNotice
