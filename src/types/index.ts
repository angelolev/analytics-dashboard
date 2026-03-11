export interface DailyMetric {
  fecha: string
  visitas: number
  usuarios: number
  conversiones: number
  ingresos: number
}

export interface TrafficSource {
  fuente: string
  visitas: number
  porcentaje: number
}

export interface PageMetric {
  ruta: string
  titulo: string
  visitas: number
  tiempoPromedio: number
  tasaRebote: number
}

export interface ReportRow {
  id: string
  fecha: string
  pagina: string
  fuente: string
  visitas: number
  usuarios: number
  conversiones: number
  ingresos: number
}

export type DateRange = '7d' | '30d' | '90d' | 'custom'

export interface DateFilter {
  range: DateRange
  startDate?: string
  endDate?: string
}
