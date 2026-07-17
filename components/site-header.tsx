import Link from 'next/link'
import { Logo } from './logo'
import { CtaButton } from './cta-button'

const NAV = [
  { label: 'Comment ça marche', href: '#comment' },
  { label: 'Ce qui est inclus', href: '#inclus' },
  { label: 'Prix', href: '#prix' },
  { label: 'FAQ', href: '#faq' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="#top" aria-label="MenuPro Stand, accueil">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <CtaButton className="hidden min-h-[44px] px-5 text-sm sm:inline-flex">
          Commencer
        </CtaButton>
      </div>
    </header>
  )
}
