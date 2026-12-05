import { playfairDisplay } from '@/assets/fonts/playfair-display'
import '@/assets/styles/bundle.css'
import { Footer } from '@/components/app/footer/footer'
import { Header } from '@/components/app/header/header'
import { TagManager } from '@/components/app/scripts/tag-manager/tag-manager'
import { SkipToContent } from '@/components/app/skip-to-content/skip-to-content'
import { cn } from '@/utils/cn'
import { Metadata } from 'next'
import { FC, PropsWithChildren } from 'react'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL!),
  title: {
    default: 'Hamptons Property Management | Hamptons Home Management',
    template: '%s | Hamptons Home Management',
  },
  description:
    'Premier luxury property management in the Hamptons by Anton Nesterov. 20+ years of local expertise in estate care, maintenance, and concierge services for discerning homeowners.',
  openGraph: {
    type: 'website',
    siteName: 'Hamptons Home Management',
    locale: 'en_US',
    title: 'Hamptons Property Management | Hamptons Home Management',
    description:
      'Premier luxury property management in the Hamptons by Anton Nesterov. 20+ years of local expertise in estate care, maintenance, and concierge services for discerning homeowners.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Hamptons Home Management' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.jpg'] },
  icons: [
    { rel: 'icon', url: '/favicon.ico' },
    {
      rel: 'icon',
      type: 'image/png',
      url: '/favicon-96x96.png',
      sizes: '96x96',
    },
    {
      rel: 'icon',
      type: 'image/svg+xml',
      url: '/favicon.svg',
    },
    {
      rel: 'shortcut icon',
      url: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      url: '/apple-touch-icon.png',
      sizes: '180x180',
    },
  ],
}

type LayoutProps = PropsWithChildren

const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn('min-h-screen scroll-smooth', playfairDisplay.variable)}
    >
      <head>
        <TagManager />
      </head>
      <body className="flex min-h-screen flex-col items-stretch scroll-smooth">
        <SkipToContent />
        <Header />
        <main id="main" className="flex grow flex-col items-stretch">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

export default Layout
