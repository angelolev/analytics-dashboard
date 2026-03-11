import type { TrafficSource } from '../../types'

interface Props {
  data: TrafficSource[]
}

export default function SourcesTable({ data }: Props) {
  return (
    <div className="card overflow-hidden animate-slide-up" style={{ animationDelay: '100ms' }}>
      <div className="px-5 pt-5 pb-3">
        <h3 className="font-heading font-semibold text-text-primary">Desglose por Fuente</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="table-header">Fuente</th>
              <th className="table-header text-right">Visitas</th>
              <th className="table-header text-right">Porcentaje</th>
              <th className="table-header">Distribución</th>
            </tr>
          </thead>
          <tbody>
            {data.map((source) => (
              <tr key={source.fuente} className="border-b border-border last:border-0 hover:bg-bg-hover transition-colors">
                <td className="px-5 py-3.5 text-sm text-text-primary font-medium">{source.fuente}</td>
                <td className="px-5 py-3.5 text-sm text-text-secondary text-right">{source.visitas.toLocaleString('es')}</td>
                <td className="px-5 py-3.5 text-sm text-text-secondary text-right">{source.porcentaje}%</td>
                <td className="px-5 py-3.5">
                  <div className="h-1.5 rounded-full bg-border overflow-hidden w-32">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-700"
                      style={{ width: `${source.porcentaje}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
