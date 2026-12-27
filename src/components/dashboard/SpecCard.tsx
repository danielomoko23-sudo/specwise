import type { LucideIcon } from 'lucide-react'

interface SpecCardProps {
  label: string
  value: string | number | null
  unit?: string
  icon: LucideIcon
  explanation: string
}

export default function SpecCard({ label, value, unit, icon: Icon, explanation }: SpecCardProps) {
  return (
    <article className="rounded-lg border-t-4 border-copper bg-panel p-5">
      <div className="flex items-center gap-2 text-muted">
        <Icon size={20} aria-hidden="true" />
        <h2>{label}</h2>
      </div>
      <p className="mt-3 text-xl font-semibold">
        {value === null ? 'Not added yet' : `${value} ${unit ?? ''}`}
      </p>
      <details className="mt-3">
        <summary className="cursor-pointer text-sm text-copper">What is this?</summary>
        <p className="mt-2 text-sm text-muted">{explanation}</p>
      </details>
    </article>
  )
}