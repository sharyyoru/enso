import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CartProvider } from '@/components/cart/cart-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: {
    default: 'ENSO | Wear Your Story',
    template: '%s | ENSO',
  },
  description: 'Premium T-shirts inspired by Zen philosophy. Each design tells a story. Crafted from 100% organic cotton.',
  keywords: ['t-shirts', 'zen', 'minimalist fashion', 'organic cotton', 'japanese design', 'enso', 'streetwear'],
  authors: [{ name: 'ENSO' }],
  creator: 'ENSO',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://enso.com',
    siteName: 'ENSO',
    title: 'ENSO | Wear Your Story',
    description: 'Premium T-shirts inspired by Zen philosophy. Each design tells a story.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ENSO - Wear Your Story',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ENSO | Wear Your Story',
    description: 'Premium T-shirts inspired by Zen philosophy.',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <CartProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  )
}
