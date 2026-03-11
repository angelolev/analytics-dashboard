import type { DateRange } from '../../types'
import DateFilter from '../shared/DateFilter'

interface Props {
  dateRange: DateRange
  onDateChange: (range: DateRange) => void
  fuente: string
  onFuenteChange: (fuente: string) => void
  fuentes: string[]
}

export default function ReportsFilters({ dateRange, onDateChange, fuente, onFuenteChange, fuentes }: Props) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
      <DateFilter active={dateRange} onSelect={onDateChange} />
      <select
        value={fuente}
        onChange={(e) => onFuenteChange(e.target.value)}
        className="input-field w-auto min-w-[140px]"
      >
        <option value="">Todas las fuentes</option>
        {fuentes.map((f) => (
          <option key={f} value={f}>{f}</option>
        ))}
      </select>
    </div>
  )
}
