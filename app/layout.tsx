import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { SmoothScroll } from '@/components/SmoothScroll'
import { CustomCursor } from '@/components/CustomCursor'
import { SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants'
import './globals.css'

export const metadata: Metadata = {
  title: `${SITE_NAME} - ${SITE_DESCRIPTION}`,
  description: 'Business strategist & analyst. ESSEC MiM candidate. Portfolio showcasing strategic projects, leadership, and impact.',
  keywords: ['Strategy', 'Business', 'Analytics', 'ESSEC', 'MBA', 'Consulting'],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shaikmusharraf.com',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-editorial-bg text-editorial-text antialiased">
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main className="pt-20 md:pt-24">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
