import type { DailyMetric, TrafficSource, PageMetric, ReportRow } from '../types'

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return s / 2147483647
  }
}

const rand = seededRandom(42)
const randBetween = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min

// 90 days of daily metrics
function generateDailyMetrics(): DailyMetric[] {
  const metrics: DailyMetric[] = []
  const today = new Date()

  for (let i = 89; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dayOfWeek = date.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const baseVisitas = isWeekend ? randBetween(800, 1500) : randBetween(1500, 3500)
    const visitas = baseVisitas
    const usuarios = Math.floor(visitas * (0.6 + rand() * 0.2))
    const conversiones = Math.floor(visitas * (0.02 + rand() * 0.04))
    const ingresos = Math.round(conversiones * (25 + rand() * 75) * 100) / 100

    metrics.push({
      fecha: date.toISOString().split('T')[0],
      visitas,
      usuarios,
      conversiones,
      ingresos,
    })
  }
  return metrics
}

const fuentes = ['Google', 'Directo', 'Facebook', 'Twitter', 'LinkedIn', 'Email', 'Reddit', 'Referido']

function generateTrafficSources(): TrafficSource[] {
  const rawValues = fuentes.map(() => randBetween(500, 8000))
  const total = rawValues.reduce((a, b) => a + b, 0)
  return fuentes.map((fuente, i) => ({
    fuente,
    visitas: rawValues[i],
    porcentaje: Math.round((rawValues[i] / total) * 1000) / 10,
  })).sort((a, b) => b.visitas - a.visitas)
}

const pagePaths = [
  { ruta: '/', titulo: 'Inicio' },
  { ruta: '/productos', titulo: 'Productos' },
  { ruta: '/productos/detalle', titulo: 'Detalle de Producto' },
  { ruta: '/carrito', titulo: 'Carrito de Compras' },
  { ruta: '/checkout', titulo: 'Checkout' },
  { ruta: '/blog', titulo: 'Blog' },
  { ruta: '/blog/articulo-1', titulo: 'Cómo elegir el mejor producto' },
  { ruta: '/blog/articulo-2', titulo: 'Guía de compras 2026' },
  { ruta: '/contacto', titulo: 'Contacto' },
  { ruta: '/nosotros', titulo: 'Sobre Nosotros' },
  { ruta: '/faq', titulo: 'Preguntas Frecuentes' },
  { ruta: '/terminos', titulo: 'Términos y Condiciones' },
  { ruta: '/privacidad', titulo: 'Política de Privacidad' },
  { ruta: '/ofertas', titulo: 'Ofertas Especiales' },
  { ruta: '/categorias', titulo: 'Categorías' },
  { ruta: '/cuenta', titulo: 'Mi Cuenta' },
  { ruta: '/cuenta/pedidos', titulo: 'Mis Pedidos' },
  { ruta: '/cuenta/perfil', titulo: 'Mi Perfil' },
  { ruta: '/soporte', titulo: 'Soporte Técnico' },
  { ruta: '/envios', titulo: 'Información de Envíos' },
]

function generatePageMetrics(): PageMetric[] {
  return pagePaths.map((p) => ({
    ...p,
    visitas: randBetween(200, 12000),
    tiempoPromedio: Math.round((30 + rand() * 270) * 10) / 10,
    tasaRebote: Math.round((20 + rand() * 60) * 10) / 10,
  })).sort((a, b) => b.visitas - a.visitas)
}

function generateReportRows(): ReportRow[] {
  const rows: ReportRow[] = []
  const today = new Date()

  for (let i = 0; i < 120; i++) {
    const daysAgo = randBetween(0, 89)
    const date = new Date(today)
    date.setDate(date.getDate() - daysAgo)
    const page = pagePaths[randBetween(0, pagePaths.length - 1)]
    const fuente = fuentes[randBetween(0, fuentes.length - 1)]
    const visitas = randBetween(10, 500)
    const usuarios = Math.floor(visitas * (0.6 + rand() * 0.2))
    const conversiones = Math.floor(visitas * (0.02 + rand() * 0.04))
    const ingresos = Math.round(conversiones * (25 + rand() * 75) * 100) / 100

    rows.push({
      id: `rpt-${String(i).padStart(3, '0')}`,
      fecha: date.toISOString().split('T')[0],
      pagina: page.titulo,
      fuente,
      visitas,
      usuarios,
      conversiones,
      ingresos,
    })
  }

  return rows.sort((a, b) => b.fecha.localeCompare(a.fecha))
}

export const dailyMetrics = generateDailyMetrics()
export const trafficSources = generateTrafficSources()
export const pageMetrics = generatePageMetrics()
export const reportRows = generateReportRows()
