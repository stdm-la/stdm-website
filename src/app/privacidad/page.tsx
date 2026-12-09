import PrivacyNotice from '@/components/Privacy/PrivacyNotice'
import JsonLd from '@/components/SEO/JsonLd'
import { privacyNoticeBlocks } from '@/content/privacy/notice'
import { privacyHreflang } from '@/content/privacy/paths'
import { buildPageMetadata } from '@/lib/getPageMetadata'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { getLocaleMessages } from '@/lib/translations'
import type { Metadata } from 'next'

function spanishPrivacyCopy() {
  const translations = getLocaleMessages('es')
  const pages = translations.pages as {
    privacy: { metadata: { title: string; description: string } }
  }
  const footer = translations.footer as { privacyNotice: string }
  return { meta: pages.privacy.metadata, breadcrumb: footer.privacyNotice }
}

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = spanishPrivacyCopy()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://stdm-la.com'
  const metadata = buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: '/privacidad',
  })

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      languages: privacyHreflang(siteUrl),
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function PrivacyPage() {
  const { meta, breadcrumb } = spanishPrivacyCopy()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://stdm-la.com'

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url: `${siteUrl}/privacidad`,
      inLanguage: 'es',
      isPartOf: {
        '@type': 'WebSite',
        name: 'STDM',
        url: siteUrl,
      },
    },
    buildBreadcrumbSchema([
      { name: 'Home', url: siteUrl },
      { name: breadcrumb, url: `${siteUrl}/privacidad` },
    ]),
  ]

  return (
    <>
      <JsonLd data={schema} />
      <PrivacyNotice blocks={privacyNoticeBlocks} lang="es" />
    </>
  )
}
