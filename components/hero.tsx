import Image from 'next/image'
import { CtaButton } from './cta-button'
import { ShieldCheck } from 'lucide-react'

const AVATARS = [
  { initials: 'AK', bg: 'bg-primary' },
  { initials: 'MB', bg: 'bg-accent' },
  { initials: 'FD', bg: 'bg-primary/70' },
  { initials: 'YT', bg: 'bg-accent/70' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-grid">
      {/* warm glow */}
      <div
        aria-hidden
        className="glow-orange pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-16 md:px-8 lg:grid-cols-2 lg:gap-8 lg:pb-32 lg:pt-24">
        {/* Left — copy */}
        <div className="max-w-xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Spécial vendeuses de stand
          </span>

          <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Digitalisez votre stand.{' '}
            <span className="text-primary">Vendez plus simplement.</span>
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Que vous vendiez des paninis, tacos, shawarmas, pizzas, jus ou tout
            autre repas, MenuPro permet à vos clients de scanner un QR Code,
            consulter votre menu, commander et payer en quelques secondes.
          </p>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <CtaButton />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              7 jours cadeau · sans carte bancaire
            </div>
          </div>

          {/* social proof */}
          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {AVATARS.map((a) => (
                <span
                  key={a.initials}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-background text-xs font-bold text-primary-foreground ${a.bg}`}
                >
                  {a.initials}
                </span>
              ))}
            </div>
            <div>
              <div className="text-lg font-extrabold leading-none">1 200+</div>
              <div className="text-sm text-muted-foreground">
                vendeuses déjà inscrites
              </div>
            </div>
          </div>
        </div>

        {/* Right — floating phones */}
        <div className="relative mx-auto h-[480px] w-full max-w-lg sm:h-[580px] lg:h-[640px]">
          <div className="glow-orange pointer-events-none absolute inset-0 scale-110" aria-hidden />
          <div className="animate-float absolute left-0 top-0 w-[72%] drop-shadow-2xl">
            <Image
              src="/images/phone-menu.png"
              alt="Application MenuPro affichant le menu d’un stand : attiéké, garba, jus, beignets avec les prix en FCFA"
              width={640}
              height={640}
              priority
              className="h-auto w-full rounded-3xl"
            />
          </div>
          <div className="animate-float-delayed absolute right-0 top-24 w-[66%] drop-shadow-2xl">
            <Image
              src="/images/phone-orders.png"
              alt="Commandes des clients reçues directement sur WhatsApp"
              width={600}
              height={600}
              className="h-auto w-full rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
