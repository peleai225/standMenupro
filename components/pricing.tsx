import { Check, Gift } from 'lucide-react'
import { CtaButton } from './cta-button'

const PERKS = [
  'QR code + menu digital',
  'Commandes sur WhatsApp',
  'Wave & Orange Money',
  'Jusqu’à 15 plats',
]

export function Pricing() {
  return (
    <section id="prix" className="relative bg-grid">
      <div className="mx-auto max-w-3xl px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Un seul prix, clair net
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Un prix pour tout le monde, pas de calcul
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-lg">
          <div className="glow-orange pointer-events-none absolute inset-0 scale-110" aria-hidden />
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 bg-card p-8 sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-sm font-bold text-primary">
              <Gift className="h-4 w-4" />
              Offre Stand
            </span>

            <div className="mt-6 flex items-end gap-2">
              <span className="text-6xl font-extrabold tracking-tight">
                5 000
              </span>
              <span className="mb-2 text-lg font-semibold text-muted-foreground">
                FCFA / mois
              </span>
            </div>
            <p className="mt-2 text-muted-foreground">
              Ça fait juste{' '}
              <span className="font-bold text-foreground">167 FCFA par jour</span>.
            </p>

            <div className="my-7 h-px w-full bg-border" />

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-sm font-medium">
                  <Check className="h-4 w-4 shrink-0 text-primary" />
                  {perk}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <CtaButton className="w-full" />
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              7 jours cadeau · Pas besoin de carte bancaire
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
