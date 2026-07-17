import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ProblemSolution } from '@/components/problem-solution'
import { HowItWorks } from '@/components/how-it-works'
import { Included } from '@/components/included'
import { Pricing } from '@/components/pricing'
import { Testimonial } from '@/components/testimonial'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MenuPro Stand',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    "Menu digital avec QR code pour les stands en Côte d'Ivoire. Vos clients commandent sur place ou depuis chez eux.",
  offers: {
    '@type': 'Offer',
    price: '5000',
    priceCurrency: 'XOF',
    description: "Abonnement mensuel avec 7 jours d'essai gratuit",
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '1200',
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <Included />
        <Pricing />
        <Testimonial />
        <Faq />
        <SiteFooter />
        <WhatsappFloat />
      </main>
    </>
  )
}
