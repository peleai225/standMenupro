import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: "MenuPro Stand — Digitalisez votre stand. Vendez plus simplement.",
  description:
    "Que vous vendiez des paninis, tacos, shawarmas, pizzas ou jus, MenuPro permet à vos clients de scanner un QR Code, consulter votre menu, commander et payer en quelques secondes. 7 jours gratuits.",
  metadataBase: new URL('https://stand.menupro.ci'),
  alternates: {
    canonical: '/',
  },
  keywords: [
    'menu digital',
    'QR code restaurant',
    'commande WhatsApp',
    "stand Côte d'Ivoire",
    'menu en ligne',
    'vendeuse stand',
    "attiéké",
    'garba',
    'MenuPro',
    'menu QR code Abidjan',
    "commande en ligne Côte d'Ivoire",
  ],
  openGraph: {
    type: 'website',
    locale: 'fr_CI',
    url: 'https://stand.menupro.ci',
    siteName: 'MenuPro Stand',
    title: "MenuPro Stand — Digitalisez votre stand. Vendez plus simplement.",
    description:
      "Paninis, tacos, shawarmas, pizzas, jus — vos clients scannent un QR Code, consultent votre menu, commandent et paient en quelques secondes.",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: "MenuPro Stand — Menu digital et commandes WhatsApp pour ton stand",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "MenuPro Stand — Le menu digital pour ton stand",
    description:
      "Tes clients scannent ton QR code, voient ton menu et commandent. Garba, panini, drom — digitalise ton stand.",
    images: ['/og-image.png'],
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

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0b0c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${dmSans.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
