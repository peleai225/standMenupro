'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const FAQ_ITEMS = [
  {
    q: 'Est-ce que j’ai besoin d’internet ?',
    a: 'Juste un peu de connexion sur ton Android pour recevoir les commandes. Tes clients, eux, scannent avec leur propre téléphone. Ça gâte pas.',
  },
  {
    q: 'Comment mes clients commandent ?',
    a: 'Ils scannent le QR code collé sur ton stand, ils voient ton menu, ils choisissent, et hop, la commande tombe sur ton WhatsApp.',
  },
  {
    q: 'Comment je paie ?',
    a: 'Facile : Wave ou Orange Money, 5 000 FCFA le mois. Et les 7 premiers jours sont cadeau, sans carte bancaire.',
  },
  {
    q: 'Et si j’ai plus de 15 plats ?',
    a: 'L’offre Stand va jusqu’à 15 articles, c’est parfait pour un stand ou un kiosque. Si ton business bombe, on a d’autres offres — écris-nous et on te gère.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 md:px-8 lg:py-28">
      <div className="text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
          Tes questions
        </span>
        <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          On t’explique tout
        </h2>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = open === i
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-lg font-bold">{item.q}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  {isOpen ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>
              <div
                className={[
                  'grid transition-all duration-300 ease-out',
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0',
                ].join(' ')}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-pretty leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
