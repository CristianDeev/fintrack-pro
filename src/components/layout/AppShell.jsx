import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, ArrowLeftRight, BarChart3,
  CalendarDays, CreditCard, LogOut, Bell, Plus, User, BellRing
} from 'lucide-react'
import { useAuthStore, useUIStore, useReminderStore } from '../../store'
import { useReminder } from '../../hooks/useReminder'

const NAV = [
  { to: '/',              icon: LayoutDashboard, label: 'Dashboard'     },
  { to: '/movimientos',   icon: ArrowLeftRight,  label: 'Movimientos'   },
  { to: '/graficas',      icon: BarChart3,       label: 'Gráficas'      },
  { to: '/historial',     icon: CalendarDays,    label: 'Historial'     },
  { to: '/tarjetas',      icon: CreditCard,      label: 'Tarjetas'      },
  { to: '/recordatorios', icon: BellRing,        label: 'Recordatorios' },
]

export function AppShell({ children }) {
  const { user, logout } = useAuthStore()
  const { openModal, showToast } = useUIStore()
  const navigate = useNavigate()
  const { permission, requestPermission } = useReminder()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleNotif = async () => {
    const result = await requestPermission()
    if (result === 'granted') showToast('🔔 Notificaciones activadas para el día 4')
    else if (result === 'denied') showToast('⚠️ Notificaciones bloqueadas en el navegador', 'error')
  }

  return (
    <div className="flex h-screen bg-dark-950 noise">
      {/* ── Sidebar (Desktop) ── */}
      <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-dark-900 border-r border-dark-700 py-8 px-5 gap-2 shrink-0">
        {/* Logo */}
        <div className="px-2 mb-8">
          <span className="text-2xl font-display font-black text-white tracking-tight">
            Fin<span className="text-accent">Track</span>
            <span className="text-xs font-mono font-normal text-white/30 ml-1.5">Pro</span>
          </span>
        </div>

        {/* Nav */}
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-200 group ${
                isActive
                  ? 'bg-accent/10 text-accent border border-accent/20'
                  : 'text-white/50 hover:text-white hover:bg-dark-700'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={isActive ? 'text-accent' : 'text-white/40 group-hover:text-white/70'} />
                {label}
              </>
            )}
          </NavLink>
        ))}

        <div className="flex-1" />

        {/* Notification reminder */}
        {permission !== 'granted' && (
          <button
            onClick={handleNotif}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-dark-700 border border-dark-500 text-white/60 hover:text-white hover:border-accent/30 transition-all text-sm font-display font-semibold"
          >
            <Bell size={16} className="text-warn animate-pulse-soft" />
            <span>Activar recordatorio</span>
          </button>
        )}

        {/* User */}
        <div className="mt-2 pt-4 border-t border-dark-700 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent text-sm font-display font-bold shrink-0">
            {user?.name?.[0]?.toUpperCase() ?? <User size={14} />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-display font-semibold text-white truncate">{user?.name ?? 'Usuario'}</p>
            <p className="text-xs text-white/30 truncate">{user?.email}</p>
          </div>
          <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-dark-700 text-white/30 hover:text-danger transition-colors">
            <LogOut size={15} />
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center justify-between px-5 py-4 bg-dark-900 border-b border-dark-700 shrink-0">
          <span className="text-xl font-display font-black text-white">
            Fin<span className="text-accent">Track</span>
          </span>
          <div className="flex items-center gap-2">
            {permission !== 'granted' && (
              <button onClick={handleNotif} className="p-2 rounded-xl hover:bg-dark-700 text-warn transition-colors">
                <Bell size={18} className="animate-pulse-soft" />
              </button>
            )}
            <button
              onClick={() => openModal('tx')}
              className="flex items-center gap-1.5 bg-accent text-dark-950 px-4 py-2 rounded-xl font-display font-bold text-sm active:scale-95 transition-transform"
            >
              <Plus size={16} /> Nuevo
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-5 lg:p-8 bg-dark-950 bg-grid-dark bg-grid">
          <div className="max-w-6xl mx-auto page-enter">
            {children}
          </div>
        </div>
      </main>

      {/* ── Bottom Nav (Mobile) ── */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-dark-900/95 backdrop-blur-xl border-t border-dark-700 pb-safe">
        <div className="flex items-center justify-around px-2 py-2">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all ${
                  isActive ? 'text-accent' : 'text-white/40'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className={isActive ? 'text-accent' : ''} />
                  <span className="text-[10px] font-display font-semibold">{label.slice(0, 6)}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
