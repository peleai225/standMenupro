import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const SIGNUP_URL = 'https://menupro.ci/inscription?type=stand'

export function CtaButton({
  children = 'Je commence, c’est cadeau',
  className,
  variant = 'primary',
}: {
  children?: React.ReactNode
  className?: string
  variant?: 'primary' | 'ghost'
}) {
  return (
    <Link
      href={SIGNUP_URL}
      className={cn(
        'group inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full px-7 text-base font-bold tracking-tight transition-transform duration-150 active:scale-[0.97]',
        variant === 'primary' &&
          'bg-primary text-primary-foreground shadow-[0_10px_30px_-8px_rgba(212,94,12,0.7)] hover:brightness-110',
        variant === 'ghost' &&
          'border border-border bg-transparent text-foreground hover:bg-secondary',
        className,
      )}
    >
      {children}
      <ArrowRight className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
    </Link>
  )
}

export { SIGNUP_URL }
