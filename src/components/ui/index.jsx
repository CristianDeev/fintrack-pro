import React, { useEffect, useRef } from 'react'
import { X, Loader2 } from 'lucide-react'
import { useUIStore } from '../../store'

// ─── Button ──────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', loading, className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900 disabled:opacity-50 disabled:pointer-events-none active:scale-95'
  const variants = {
    primary:   'bg-accent text-dark-950 hover:bg-accent-dark focus:ring-accent shadow-glow',
    secondary: 'bg-dark-700 text-white hover:bg-dark-600 focus:ring-white/20 border border-dark-500',
    danger:    'bg-danger/10 text-danger hover:bg-danger/20 focus:ring-danger border border-danger/20',
    ghost:     'text-white/70 hover:text-white hover:bg-dark-700 focus:ring-white/20',
    outline:   'border border-dark-500 text-white hover:bg-dark-700 focus:ring-white/20',
  }
  const sizes = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && <Loader2 size={14} className="animate-spin" />}
      {children}
    </button>
  )
}

// ─── Input ───────────────────────────────────────────────────
export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-display font-semibold uppercase tracking-widest text-white/50">{label}</label>}
      <input
        className={`w-full px-4 py-3 rounded-xl bg-dark-700 border border-dark-500 text-white placeholder-white/25 font-body text-sm transition-all focus:outline-none focus:border-accent/60 focus:bg-dark-600 focus:ring-1 focus:ring-accent/30 ${error ? 'border-danger/60' : ''} ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  )
}

// ─── Select ──────────────────────────────────────────────────
export function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-display font-semibold uppercase tracking-widest text-white/50">{label}</label>}
      <select
        className={`w-full px-4 py-3 rounded-xl bg-dark-700 border border-dark-500 text-white font-body text-sm transition-all focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 ${error ? 'border-danger/60' : ''} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  )
}

// ─── Modal ───────────────────────────────────────────────────
export function Modal({ id, title, children, size = 'md' }) {
  const { modal, closeModal } = useUIStore()
  const open = modal === id
  const overlayRef = useRef()
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl' }

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div
      ref={overlayRef}
      onClick={e => { if (e.target === overlayRef.current) closeModal() }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
    >
      <div className={`w-full ${sizes[size]} bg-dark-800 border border-dark-600 rounded-t-3xl sm:rounded-2xl shadow-modal animate-slide-up`}>
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-dark-600">
          <h2 className="text-lg font-display font-bold text-white">{title}</h2>
          <button onClick={closeModal} className="p-2 rounded-xl hover:bg-dark-700 text-white/50 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5 overflow-y-auto max-h-[80vh]">{children}</div>
      </div>
    </div>
  )
}

// ─── Toast ───────────────────────────────────────────────────
export function Toast() {
  const { toast } = useUIStore()
  if (!toast) return null

  const colors = {
    success: 'bg-dark-700 border-accent/30 text-accent',
    error:   'bg-dark-700 border-danger/30 text-danger',
    info:    'bg-dark-700 border-white/20 text-white',
  }

  return (
    <div
      key={toast.id}
      className={`fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl border font-display font-semibold text-sm shadow-modal animate-toast-in whitespace-nowrap ${colors[toast.type] || colors.success}`}
    >
      {toast.msg}
    </div>
  )
}

// ─── Badge ───────────────────────────────────────────────────
export function Badge({ children, color = 'accent', className = '' }) {
  const colors = {
    accent:  'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
    danger:  'bg-danger/10 text-danger',
    warn:    'bg-warn/10 text-warn',
    muted:   'bg-white/5 text-white/50',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-display font-semibold ${colors[color]} ${className}`}>
      {children}
    </span>
  )
}

// ─── Stat Card ───────────────────────────────────────────────
export function StatCard({ label, value, valueClass = '', icon, trend }) {
  return (
    <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 flex flex-col gap-3">
      {icon && <div className="text-2xl">{icon}</div>}
      <div>
        <p className="text-xs font-display font-semibold uppercase tracking-widest text-white/40 mb-1">{label}</p>
        <p className={`text-2xl font-display font-bold ${valueClass}`}>{value}</p>
      </div>
      {trend !== undefined && (
        <p className={`text-xs font-body ${trend >= 0 ? 'text-success' : 'text-danger'}`}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend).toLocaleString('es-CO')}% vs mes anterior
        </p>
      )}
    </div>
  )
}

// ─── Empty State ─────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
      <div className="text-5xl opacity-50">{icon}</div>
      <p className="font-display font-bold text-white/60 text-base">{title}</p>
      {subtitle && <p className="font-body text-sm text-white/30 max-w-xs">{subtitle}</p>}
      {action}
    </div>
  )
}
