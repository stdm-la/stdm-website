import PrivacyNotice from '@/components/Privacy/PrivacyNotice'
import JsonLd from '@/components/SEO/JsonLd'
import { buildPageMetadata, getMergedTranslations } from '@/lib/getPageMetadata'
import { buildBreadcrumbSchema } from '@/lib/schema'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const { translations } = await getMergedTranslations()
  const pages = translations.pages as {
    privacy: { metadata: { title: string; description: string } }
  }
  const meta = pages.privacy.metadata

  return {
    ...buildPageMetadata({
      title: meta.title,
      description: meta.description,
      path: '/privacidad',
    }),
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function PrivacyPage() {
  const { translations } = await getMergedTranslations()
  const pages = translations.pages as {
    privacy: { metadata: { title: string; description: string } }
  }
  const footer = translations.footer as { privacyNotice: string }
  const meta = pages.privacy.metadata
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
      { name: footer.privacyNotice, url: `${siteUrl}/privacidad` },
    ]),
  ]

  return (
    <>
      <JsonLd data={schema} />
      <PrivacyNotice />
    </>
  )
}
