import { useState, useMemo } from 'react'
import type { DateRange, DateFilter } from '../types'

export function useDateFilter() {
  const [filter, setFilter] = useState<DateFilter>({ range: '30d' })

  const setRange = (range: DateRange) => setFilter({ range })
  const setCustom = (startDate: string, endDate: string) =>
    setFilter({ range: 'custom', startDate, endDate })

  const dateRange = useMemo(() => {
    const end = new Date()
    let start: Date

    if (filter.range === 'custom' && filter.startDate && filter.endDate) {
      return { start: filter.startDate, end: filter.endDate }
    }

    const days = filter.range === '7d' ? 7 : filter.range === '30d' ? 30 : 90
    start = new Date(end)
    start.setDate(start.getDate() - days + 1)

    return {
      start: start.toISOString().split('T')[0],
      end: end.toISOString().split('T')[0],
    }
  }, [filter])

  const filterByDate = <T extends { fecha: string }>(items: T[]): T[] => {
    return items.filter((item) => item.fecha >= dateRange.start && item.fecha <= dateRange.end)
  }

  return { filter, setRange, setCustom, dateRange, filterByDate }
}
