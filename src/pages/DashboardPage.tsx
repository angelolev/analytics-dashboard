import { dailyMetrics } from '../data/mock'
import { useDateFilter } from '../hooks/useDateFilter'
import KPIGrid from '../components/dashboard/KPIGrid'
import OverviewChart from '../components/dashboard/OverviewChart'
import DateFilter from '../components/shared/DateFilter'

export default function DashboardPage() {
  const { filter, setRange, filterByDate } = useDateFilter()
  const filtered = filterByDate(dailyMetrics)

  return (
    <div className="p-5 md:p-8 space-y-6 max-w-7xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-text-primary">Dashboard</h2>
          <p className="text-text-muted text-sm mt-0.5">Resumen general de métricas</p>
        </div>
      </div>

      <KPIGrid data={filtered} />

      <OverviewChart
        data={filtered}
        filterSlot={<DateFilter active={filter.range} onSelect={setRange} />}
      />
    </div>
  )
}
