import type { Metadata } from 'next'
import './globals.css'

import {
  GoogleTagManagerHead,
  GoogleTagManagerNoscript,
} from '@/components/Analytics/GoogleTagManager'
import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import JsonLd from '@/components/SEO/JsonLd'
import FloatingControls from '@/components/UI/FloatingControls'
import CookieNotice from '@/components/Cookies/CookieNotice'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { getRootMetadata, getServerLanguage, hasAcceptedCookieNotice } from '@/lib/getPageMetadata'
import { getGtmContainerId } from '@/lib/gtm'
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

// Runs before paint so a saved light theme does not flash the default dark canvas.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')return;document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute('content',t);}catch(e){}})();`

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
  const gtmContainerId = getGtmContainerId()

  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {gtmContainerId ? <GoogleTagManagerHead containerId={gtmContainerId} /> : null}
      </head>
      <body
        className={`${montserrat.variable} ${openSans.variable} font-body antialiased`}
        suppressHydrationWarning
      >
        {gtmContainerId ? <GoogleTagManagerNoscript containerId={gtmContainerId} /> : null}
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
