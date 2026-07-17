import Image from 'next/image'
import { Star, Quote } from 'lucide-react'

export function Testimonial() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-card">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          {/* Photo */}
          <div className="relative min-h-[320px] lg:col-span-2">
            <Image
              src="/images/vendor.png"
              alt="Adjoua K., vendeuse d’attiéké à Yopougon, avec son téléphone"
              fill
              className="object-cover"
            />
          </div>

          {/* Quote */}
          <div className="flex flex-col justify-center gap-6 p-8 sm:p-12 lg:col-span-3">
            <Quote className="h-10 w-10 text-primary" />
            <div className="flex gap-1" aria-label="Note 5 étoiles sur 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="text-pretty text-xl font-semibold leading-relaxed sm:text-2xl">
              « Avant je criais les prix du matin au soir, ma voix était finie.
              Maintenant les clients scannent, ils commandent, et moi je prépare
              tranquille. Même ma nièce a capté en 5 minutes. Gbê, ça m’a
              sauvée. »
            </blockquote>
            <div>
              <div className="text-base font-bold">Adjoua K.</div>
              <div className="text-sm text-muted-foreground">
                Vendeuse d’attiéké · Yopougon, Abidjan
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
