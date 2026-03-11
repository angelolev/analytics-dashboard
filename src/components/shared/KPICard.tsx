import type { LucideIcon } from 'lucide-react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface Props {
  titulo: string
  valor: string
  delta: number
  Icon: LucideIcon
  delay?: number
}

export default function KPICard({ titulo, valor, delta, Icon, delay = 0 }: Props) {
  const isPositive = delta >= 0

  return (
    <div
      className="card p-5 animate-stagger-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
          <Icon size={18} className="text-accent" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${
          isPositive ? 'text-success' : 'text-danger'
        }`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isPositive ? '+' : ''}{delta}%
        </div>
      </div>
      <p className="text-text-muted text-xs font-medium uppercase tracking-wide mb-1">{titulo}</p>
      <p className="text-2xl font-heading font-bold text-text-primary">{valor}</p>
    </div>
  )
}
