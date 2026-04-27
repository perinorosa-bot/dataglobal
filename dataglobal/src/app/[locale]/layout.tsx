import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'

export const metadata: Metadata = {
  title:       { default: 'Internacionalismo', template: '%s | Internacionalismo' },
  description: 'Data and visualizations on international politics, economy, war, climate and democracy for civil society.',
  metadataBase: new URL('https://dataglobal.org'),
  openGraph: {
    type:    'website',
    url:     'https://dataglobal.org',
    siteName:'Internacionalismo',
    images:  [{ url: '/api/og', width: 1200, height: 630 }],
  },
  twitter: {
    card:    'summary_large_image',
    creator: '@dataglobal',
  },
  robots: { index: true, follow: true },
}

export function generateStaticParams() {
  return [{ locale: 'pt' }, { locale: 'en' }, { locale: 'es' }]
}

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
    </NextIntlClientProvider>
  )
}
