import type { Metadata, Viewport } from 'next'
import './globals.css'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.filmproductionbahrain.com'),
  title: {
    default: 'Film Production in Bahrain | Premiera Live',
    template: '%s | Film Production Bahrain'
  },
  description: 'Hire a local film crew in Bahrain for corporate films, documentaries, interviews and exhibitions. Watch our work and request a quote for your shoot.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  keywords: [
    'film production bahrain',
    'video production bahrain',
    'video production company bahrain',
    'commercial production bahrain',
    'corporate video production bahrain',
    'event videography bahrain',
    'wedding videography bahrain',
    'cinematic video bahrain',
    'music video production bahrain',
    'real estate video bahrain',
    'restaurant video production bahrain',
    'premiera live',
    'professional videography bahrain',
    'tv commercial bahrain',
    'brand films bahrain',
  ],
  authors: [{ name: 'Premiera Live' }],
  creator: 'Premiera Live',
  publisher: 'Premiera Live',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.filmproductionbahrain.com',
    siteName: 'Premiera Live',
    title: 'Film Production in Bahrain | Premiera Live',
    description: 'Hire a local film crew in Bahrain for corporate films, documentaries, interviews and exhibitions. Watch our work and request a quote for your shoot.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Film Production Bahrain by Premiera Live',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Film Production in Bahrain | Premiera Live',
    description: 'Hire a local film crew in Bahrain for corporate films, documentaries, interviews and exhibitions. Watch our work and request a quote for your shoot.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.filmproductionbahrain.com',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.filmproductionbahrain.com/#organization',
  name: 'Premiera Live',
  alternateName: 'Film Production Bahrain',
  url: 'https://www.filmproductionbahrain.com',
  logo: 'https://www.filmproductionbahrain.com/logo-white.png',
  image: 'https://www.filmproductionbahrain.com/og-image.jpg',
  description: 'Hire a local film crew in Bahrain for corporate films, documentaries, interviews and exhibitions. Watch our work and request a quote for your shoot.',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'BH',
    addressLocality: 'Manama',
    addressRegion: 'Capital Governorate',
  },
  telephone: '+973-3900-7750',
  email: 'ceo@bahrainnights.com',
  sameAs: ['https://www.instagram.com/hdvideos'],
  areaServed: [
    { '@type': 'Country', name: 'Bahrain' },
    { '@type': 'Country', name: 'Saudi Arabia' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Qatar' },
    { '@type': 'Country', name: 'Kuwait' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Video Production Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate Video Production' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Production' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Event Videography' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Music Video Production' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Real Estate Video Tours' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Restaurant Video Production' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Videography' } },
    ],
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
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className="antialiased">
        <GoogleAnalytics />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
