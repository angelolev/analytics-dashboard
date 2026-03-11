import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'

const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const TrafficPage = lazy(() => import('./pages/TrafficPage'))
const PagesPage = lazy(() => import('./pages/PagesPage'))
const ReportsPage = lazy(() => import('./pages/ReportsPage'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Suspense fallback={null}><DashboardPage /></Suspense>} />
          <Route path="trafico" element={<Suspense fallback={null}><TrafficPage /></Suspense>} />
          <Route path="paginas" element={<Suspense fallback={null}><PagesPage /></Suspense>} />
          <Route path="reportes" element={<Suspense fallback={null}><ReportsPage /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
