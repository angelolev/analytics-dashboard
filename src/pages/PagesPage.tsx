import { pageMetrics } from '../data/mock'
import TopPagesTable from '../components/pages/TopPagesTable'

export default function PagesPage() {
  return (
    <div className="p-5 md:p-8 space-y-6 max-w-7xl">
      <div>
        <h2 className="text-xl font-heading font-bold text-text-primary">Páginas</h2>
        <p className="text-text-muted text-sm mt-0.5">Rendimiento por página</p>
      </div>

      <TopPagesTable data={pageMetrics} />
    </div>
  )
}
