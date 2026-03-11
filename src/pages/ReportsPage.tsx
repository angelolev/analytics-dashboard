import { useState, useMemo } from 'react'
import { reportRows } from '../data/mock'
import { useDateFilter } from '../hooks/useDateFilter'
import ReportsFilters from '../components/reports/ReportsFilters'
import ReportsTable from '../components/reports/ReportsTable'

const allFuentes = [...new Set(reportRows.map((r) => r.fuente))].sort()

export default function ReportsPage() {
  const { filter, setRange, filterByDate } = useDateFilter()
  const [fuente, setFuente] = useState('')

  const filtered = useMemo(() => {
    let data = filterByDate(reportRows)
    if (fuente) data = data.filter((r) => r.fuente === fuente)
    return data
  }, [filter, fuente, filterByDate])

  return (
    <div className="p-5 md:p-8 space-y-6 max-w-7xl">
      <div>
        <h2 className="text-xl font-heading font-bold text-text-primary">Reportes</h2>
        <p className="text-text-muted text-sm mt-0.5">Datos detallados con filtros</p>
      </div>

      <ReportsFilters
        dateRange={filter.range}
        onDateChange={setRange}
        fuente={fuente}
        onFuenteChange={setFuente}
        fuentes={allFuentes}
      />

      <ReportsTable data={filtered} />
    </div>
  )
}
