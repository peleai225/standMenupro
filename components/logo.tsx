import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <Image
        src="/menupro-logo.png"
        alt="MenuPro"
        width={140}
        height={45}
        className="h-9 w-auto"
        priority
      />
      <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
        Stand
      </span>
    </span>
  )
}
