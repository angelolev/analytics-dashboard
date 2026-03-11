import type { ReportRow } from '../../types'
import { usePagination } from '../../hooks/usePagination'
import Pagination from '../shared/Pagination'

interface Props {
  data: ReportRow[]
}

export default function ReportsTable({ data }: Props) {
  const { currentPage, totalPages, paginatedItems, goToPage, next, prev } = usePagination(data, 10)

  return (
    <div className="card overflow-hidden animate-slide-up">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="table-header">Fecha</th>
              <th className="table-header">Página</th>
              <th className="table-header">Fuente</th>
              <th className="table-header text-right">Visitas</th>
              <th className="table-header text-right">Usuarios</th>
              <th className="table-header text-right">Conv.</th>
              <th className="table-header text-right">Ingresos</th>
            </tr>
          </thead>
          <tbody>
            {paginatedItems.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0 hover:bg-bg-hover transition-colors">
                <td className="px-5 py-3 text-sm text-text-muted whitespace-nowrap">{row.fecha}</td>
                <td className="px-5 py-3 text-sm text-text-primary font-medium max-w-[200px] truncate">{row.pagina}</td>
                <td className="px-5 py-3 text-sm text-text-secondary">{row.fuente}</td>
                <td className="px-5 py-3 text-sm text-text-secondary text-right">{row.visitas.toLocaleString('es')}</td>
                <td className="px-5 py-3 text-sm text-text-secondary text-right">{row.usuarios.toLocaleString('es')}</td>
                <td className="px-5 py-3 text-sm text-text-secondary text-right">{row.conversiones}</td>
                <td className="px-5 py-3 text-sm text-accent text-right font-medium">${row.ingresos.toLocaleString('es')}</td>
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
