import { Eye, Users, Target, DollarSign } from 'lucide-react'
import KPICard from '../shared/KPICard'
import type { DailyMetric } from '../../types'

interface Props {
  data: DailyMetric[]
}

export default function KPIGrid({ data }: Props) {
  const totalVisitas = data.reduce((s, d) => s + d.visitas, 0)
  const totalUsuarios = data.reduce((s, d) => s + d.usuarios, 0)
  const totalConversiones = data.reduce((s, d) => s + d.conversiones, 0)
  const totalIngresos = data.reduce((s, d) => s + d.ingresos, 0)

  const half = Math.floor(data.length / 2)
  const firstHalf = data.slice(0, half)
  const secondHalf = data.slice(half)
  const calcDelta = (key: keyof DailyMetric) => {
    const prev = firstHalf.reduce((s, d) => s + (d[key] as number), 0)
    const curr = secondHalf.reduce((s, d) => s + (d[key] as number), 0)
    if (prev === 0) return 0
    return Math.round(((curr - prev) / prev) * 100)
  }

  const fmt = (n: number) => n.toLocaleString('es')
  const fmtMoney = (n: number) => `$${n.toLocaleString('es', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`

  const cards = [
    { titulo: 'Visitas', valor: fmt(totalVisitas), delta: calcDelta('visitas'), Icon: Eye },
    { titulo: 'Usuarios', valor: fmt(totalUsuarios), delta: calcDelta('usuarios'), Icon: Users },
    { titulo: 'Conversiones', valor: fmt(totalConversiones), delta: calcDelta('conversiones'), Icon: Target },
    { titulo: 'Ingresos', valor: fmtMoney(totalIngresos), delta: calcDelta('ingresos'), Icon: DollarSign },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <KPICard key={card.titulo} {...card} delay={i * 75} />
      ))}
    </div>
  )
}
