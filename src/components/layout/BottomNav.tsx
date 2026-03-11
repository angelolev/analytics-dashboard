import { NavLink } from 'react-router-dom'
import { BarChart3, Globe, FileText, ClipboardList } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', Icon: BarChart3 },
  { to: '/trafico', label: 'Tráfico', Icon: Globe },
  { to: '/paginas', label: 'Páginas', Icon: FileText },
  { to: '/reportes', label: 'Reportes', Icon: ClipboardList },
]

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-sidebar/95 backdrop-blur-md border-t border-border">
      <div className="flex items-center justify-around py-2 px-1">
        {navItems.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[10px] font-medium transition-colors ${
                isActive ? 'text-accent' : 'text-text-muted'
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
