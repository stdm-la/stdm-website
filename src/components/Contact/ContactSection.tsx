'use client'

import Link from 'next/link'
import { MsgIcon, PhoneIcon } from '@/utils/icons'
import {
  CONTACT_PRIVACY_NOTICE_EN,
  CONTACT_PRIVACY_NOTICE_ES,
  CONTACT_PRIVACY_NOTICE_LINK_EN,
  CONTACT_PRIVACY_NOTICE_LINK_ES,
} from '@/content/privacy/contact-notice'
import { privacyNoticePath } from '@/content/privacy/paths'
import { useLanguage } from '@/contexts/LanguageContext'
import { buildWhatsAppUrl } from '@/lib/leads'
import { useTranslation } from '@/hooks/useTranslation'
import ContactForm from './ContactForm'

const ContactSection = () => {
  const { t } = useTranslation()
  const { language } = useLanguage()
  const privacyNotice = language === 'en' ? CONTACT_PRIVACY_NOTICE_EN : CONTACT_PRIVACY_NOTICE_ES
  const privacyLinkLabel =
    language === 'en' ? CONTACT_PRIVACY_NOTICE_LINK_EN : CONTACT_PRIVACY_NOTICE_LINK_ES
  const privacyLinkAt = privacyNotice.indexOf(privacyLinkLabel)
  const privacyBefore = privacyNotice.slice(0, privacyLinkAt)
  const privacyAfter = privacyNotice.slice(privacyLinkAt + privacyLinkLabel.length)

  return (
    <section
      id="contact"
      className="bg-secondary border-border grid grid-cols-1 gap-16 rounded-2xl border p-8 md:grid-cols-2 md:gap-8 lg:gap-12">
      <div className="flex flex-col justify-between gap-8">
        <div>
          <h3 className="text-neutral font-heading text-3xl font-bold">{t('contact.letsTalk')}</h3>
          <h4 className="text-brand-gradient font-heading text-2xl font-bold md:text-3xl">
            {t('contact.wedLoveToHelp')}
          </h4>
          <p className="text-neutral mt-8">{t('sections.howWeWork.tagline')}</p>
        </div>

        <div className="space-y-2">
          <p className="text-neutral text-lg font-bold">{t('contact.contactInformation')}</p>
          <a
            href="mailto:contact@stdm-la.com"
            className="text-neutral hover:text-accent flex items-center gap-1 font-light transition-colors duration-300">
            <MsgIcon /> contact@stdm-la.com
          </a>
          <a
            href="tel:+50685174990"
            className="text-neutral hover:text-accent flex items-center gap-1 font-light transition-colors duration-300">
            <PhoneIcon /> +506 85174990
          </a>
          <a
            href={buildWhatsAppUrl(t('leads.whatsappDefaultMessage'))}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral hover:text-accent flex items-center gap-1 font-light transition-colors duration-300">
            <span aria-hidden="true" className="text-[#25D366]">
              ●
            </span>
            {t('leads.whatsappCta')}
          </a>
          <p className="text-primary-content border-border mt-6 border-t pt-4 text-sm leading-relaxed">
            {privacyBefore}
            <Link
              href={privacyNoticePath(language)}
              className="text-accent font-medium underline underline-offset-2 hover:opacity-80">
              {privacyLinkLabel}
            </Link>
            {privacyAfter}
          </p>
        </div>
      </div>

      <ContactForm />
    </section>
  )
}

export default ContactSection
