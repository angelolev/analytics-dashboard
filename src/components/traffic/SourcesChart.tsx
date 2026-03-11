import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import type { TrafficSource } from '../../types'

interface Props {
  data: TrafficSource[]
}

export default function SourcesChart({ data }: Props) {
  return (
    <div className="card p-5 animate-slide-up">
      <h3 className="font-heading font-semibold text-text-primary mb-4">Fuentes de Tráfico</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" horizontal={false} />
            <XAxis type="number" tick={{ fill: 'var(--chart-text)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis dataKey="fuente" type="category" tick={{ fill: 'var(--chart-text)', fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
            <Tooltip
              contentStyle={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                color: 'var(--text-primary)',
                fontSize: '13px',
              }}
            />
            <Bar dataKey="visitas" fill="#10B981" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
