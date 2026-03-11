import { trafficSources } from '../data/mock'
import SourcesChart from '../components/traffic/SourcesChart'
import SourcesTable from '../components/traffic/SourcesTable'

export default function TrafficPage() {
  return (
    <div className="p-5 md:p-8 space-y-6 max-w-7xl">
      <div>
        <h2 className="text-xl font-heading font-bold text-text-primary">Tráfico</h2>
        <p className="text-text-muted text-sm mt-0.5">Análisis por fuentes de tráfico</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SourcesChart data={trafficSources} />
        <SourcesTable data={trafficSources} />
      </div>
    </div>
  )
}
