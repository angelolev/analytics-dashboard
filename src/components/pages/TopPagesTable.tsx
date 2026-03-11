import type { PageMetric } from '../../types'
import { usePagination } from '../../hooks/usePagination'
import Pagination from '../shared/Pagination'

interface Props {
  data: PageMetric[]
}

export default function TopPagesTable({ data }: Props) {
  const { currentPage, totalPages, paginatedItems, goToPage, next, prev } = usePagination(data, 8)

  return (
    <div className="card overflow-hidden animate-slide-up">
      <div className="px-5 pt-5 pb-3">
        <h3 className="font-heading font-semibold text-text-primary">Top Páginas</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="table-header">Página</th>
              <th className="table-header">Ruta</th>
              <th className="table-header text-right">Visitas</th>
              <th className="table-header text-right">Tiempo Prom.</th>
              <th className="table-header text-right">Tasa Rebote</th>
            </tr>
          </thead>
          <tbody>
            {paginatedItems.map((page) => (
              <tr key={page.ruta} className="border-b border-border last:border-0 hover:bg-bg-hover transition-colors">
                <td className="px-5 py-3.5 text-sm text-text-primary font-medium">{page.titulo}</td>
                <td className="px-5 py-3.5 text-sm text-text-muted font-mono">{page.ruta}</td>
                <td className="px-5 py-3.5 text-sm text-text-secondary text-right">{page.visitas.toLocaleString('es')}</td>
                <td className="px-5 py-3.5 text-sm text-text-secondary text-right">{page.tiempoPromedio}s</td>
                <td className="px-5 py-3.5 text-sm text-right">
                  <span className={page.tasaRebote > 50 ? 'text-danger' : 'text-success'}>
                    {page.tasaRebote}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-5 pb-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPrev={prev}
          onNext={next}
          onGoTo={goToPage}
        />
      </div>
    </div>
  )
}
