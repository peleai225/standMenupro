import { UserPlus, Utensils, Printer } from 'lucide-react'
import { CtaButton } from './cta-button'

const STEPS = [
  {
    num: '01',
    icon: UserPlus,
    title: 'Crée ton compte',
    text: 'En 2 minutes, sans papiers qui fatiguent.',
    highlight: false,
  },
  {
    num: '02',
    icon: Utensils,
    title: 'Mets tes plats et tes prix',
    text: 'Jusqu’à 15 articles : attiéké, garba, jus, beignets…',
    highlight: true,
  },
  {
    num: '03',
    icon: Printer,
    title: 'Imprime ton QR code',
    text: 'Tu le colles sur ton stand et c’est parti !',
    highlight: false,
  },
]

export function HowItWorks() {
  return (
    <section id="comment" className="relative bg-grid">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            C’est simple dê
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Comment ça marche ?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            3 étapes, même si le téléphone c’est pas ton fort.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon
            const highlighted = step.highlight
            return (
              <div
                key={step.num}
                className={[
                  'flex flex-col justify-between rounded-3xl border p-8 lg:min-h-[340px]',
                  highlighted
                    ? 'border-primary bg-primary text-primary-foreground lg:-translate-y-4'
                    : 'border-border bg-card text-card-foreground',
                ].join(' ')}
              >
                <div>
                  <div
                    className={[
                      'flex h-14 w-14 items-center justify-center rounded-2xl',
                      highlighted ? 'bg-primary-foreground/15' : 'bg-secondary',
                    ].join(' ')}
                  >
                    <Icon
                      className={[
                        'h-7 w-7',
                        highlighted ? 'text-primary-foreground' : 'text-primary',
                      ].join(' ')}
                    />
                  </div>
                  <div
                    className={[
                      'mt-8 text-5xl font-extrabold tracking-tight',
                      highlighted
                        ? 'text-primary-foreground/70'
                        : 'text-muted-foreground/40',
                    ].join(' ')}
                  >
                    {step.num}
                  </div>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight">
                    {step.title}
                  </h3>
                </div>
                <p
                  className={[
                    'mt-4 text-pretty text-base leading-relaxed',
                    highlighted
                      ? 'text-primary-foreground/90'
                      : 'text-muted-foreground',
                  ].join(' ')}
                >
                  {step.text}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <CtaButton />
        </div>
      </div>
    </section>
  )
}
