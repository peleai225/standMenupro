import Link from 'next/link'
import { Logo } from './logo'
import { CtaButton } from './cta-button'

export function SiteFooter() {
  return (
    <footer className="relative bg-grid">
      {/* Final CTA band */}
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/40 bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="glow-orange pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Prête à mettre ton stand en ligne ?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-pretty text-lg text-muted-foreground">
              Commence aujourd’hui, c’est gratuit pendant 7 jours. Ça va aller !
            </p>
            <div className="mt-8 flex justify-center">
              <CtaButton />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              7 jours cadeau · Sans carte bancaire · Tu arrêtes quand tu veux
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-12 md:flex-row md:px-8">
        <Logo />
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="https://menupro.ci/terms" className="hover:text-foreground">
            Conditions
          </Link>
          <Link href="https://menupro.ci/privacy" className="hover:text-foreground">
            Confidentialité
          </Link>
        </nav>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} MenuPro · Fait en Côte d’Ivoire
        </p>
      </div>
    </footer>
  )
}
