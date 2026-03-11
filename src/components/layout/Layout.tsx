import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'

export default function Layout() {
  return (
    <div className="flex h-screen overflow-hidden bg-bg-base relative">
      <div className="ambient-glow inset-0" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0 relative z-[1]">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
