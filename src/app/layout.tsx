import type { Metadata } from 'next'
import './globals.css'

import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import JsonLd from '@/components/SEO/JsonLd'
import FloatingControls from '@/components/UI/FloatingControls'
import CookieNotice from '@/components/Cookies/CookieNotice'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { getRootMetadata, getServerLanguage, hasAcceptedCookieNotice } from '@/lib/getPageMetadata'
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/schema'
import { Montserrat, Open_Sans } from 'next/font/google'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-montserrat',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-open-sans',
})

export async function generateMetadata(): Promise<Metadata> {
  return getRootMetadata()
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [lang, cookieNoticeAccepted] = await Promise.all([
    getServerLanguage(),
    hasAcceptedCookieNotice(),
  ])

  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${openSans.variable} font-body antialiased`}
        suppressHydrationWarning>
        <JsonLd
          data={[
            { '@context': 'https://schema.org', ...buildOrganizationSchema() },
            buildWebSiteSchema(),
          ]}
        />
        <LanguageProvider initialLanguage={lang}>
          <header className="sticky top-0 z-[1000]">
            <Navbar />
          </header>
          {children}
          <FloatingControls />
          <CookieNotice initialAccepted={cookieNoticeAccepted} />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
