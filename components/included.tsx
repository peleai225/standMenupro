import Image from 'next/image'
import { Check, X } from 'lucide-react'

const YES = [
  'QR Code perso à imprimer',
  'Jusqu’à 15 plats',
  'Commandes sur WhatsApp',
  'Menu visible sur téléphone',
  'Paiement Wave & Orange Money',
  '1 compte rien que pour toi',
]

const NO = ['Pas besoin d’ordinateur', 'Pas besoin d’être calée en info']

export function Included() {
  return (
    <section id="inclus" className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Visual */}
        <div className="relative order-2 lg:order-1">
          <div className="glow-orange pointer-events-none absolute inset-0 scale-90" aria-hidden />
          <div className="relative overflow-hidden rounded-3xl border border-border">
            <Image
              src="/images/qr-stand.png"
              alt="QR code MenuPro imprimé et collé sur un stand de rue"
              width={720}
              height={720}
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* List */}
        <div className="order-1 lg:order-2">
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Tout est dedans
          </span>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Ce que tu reçois
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {YES.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
            {NO.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/50 px-4 py-3.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <X className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
