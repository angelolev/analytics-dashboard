import { NavLink } from 'react-router-dom'
import { BarChart3, Globe, FileText, ClipboardList } from 'lucide-react'
import ThemeToggle from '../shared/ThemeToggle'

const navItems = [
  { to: '/', label: 'Dashboard', Icon: BarChart3 },
  { to: '/trafico', label: 'Tráfico', Icon: Globe },
  { to: '/paginas', label: 'Páginas', Icon: FileText },
  { to: '/reportes', label: 'Reportes', Icon: ClipboardList },
]

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 shrink-0 bg-bg-sidebar border-r border-border flex-col relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-border">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/25 flex items-center justify-center shadow-accent-glow">
          <BarChart3 size={18} className="text-accent" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-text-primary text-[15px] leading-tight tracking-tight">
            Analytics
          </h1>
          <p className="text-text-muted text-[11px] mt-0.5">Dashboard</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        {navItems.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              ['nav-item', isActive ? 'nav-item-active' : 'nav-item-inactive'].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                  isActive ? 'bg-accent/15' : 'bg-bg-hover'
                }`}>
                  <Icon size={16} className={isActive ? 'text-accent' : 'text-text-muted'} />
                </div>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-soft" />
          <p className="text-text-muted text-xs">En vivo</p>
        </div>
        <ThemeToggle />
      </div>
    </aside>
  )
}
