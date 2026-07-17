import { Check, Frown } from 'lucide-react'

const ITEMS = [
  {
    problem: 'Les clients oublient de commander',
    solution: 'Ils scannent ton QR code et commandent eux-mêmes',
  },
  {
    problem: 'Tu te fatigues à crier les prix toute la journée',
    solution: 'Ton menu est affiché, propre et toujours à jour',
  },
  {
    problem: 'Tu comptes tout dans ta tête, ça fatigue',
    solution: 'Les commandes tombent direct sur ton téléphone',
  },
]

export function ProblemSolution() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
          Fini les galères
        </span>
        <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          On règle tes petits soucis de{' '}
          <span className="text-primary">chaque jour</span>
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {ITEMS.map((item) => (
          <div
            key={item.problem}
            className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-7"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                <Frown className="h-5 w-5" />
              </span>
              <p className="text-lg font-semibold text-muted-foreground line-through decoration-muted-foreground/40">
                {item.problem}
              </p>
            </div>
            <div className="h-px w-full bg-border" />
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-5 w-5" />
              </span>
              <p className="text-lg font-bold leading-snug text-foreground">
                {item.solution}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
