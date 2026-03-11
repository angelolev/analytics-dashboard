import BarChartCard from '../shared/BarChartCard'
import type { DailyMetric } from '../../types'
import type { ReactNode } from 'react'

interface Props {
  data: DailyMetric[]
  filterSlot?: ReactNode
}

export default function OverviewChart({ data, filterSlot }: Props) {
  const chartData = data.map((d) => ({
    fecha: d.fecha.slice(5),
    visitas: d.visitas,
  }))

  return (
    <BarChartCard
      title="Visitas Diarias"
      data={chartData}
      dataKey="visitas"
      xKey="fecha"
    >
      {filterSlot}
    </BarChartCard>
  )
}
