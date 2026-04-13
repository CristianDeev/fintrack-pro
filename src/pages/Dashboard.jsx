import React from 'react'
import { TrendingUp, TrendingDown, Plus, BellRing } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFinanceStore, useUIStore, useReminderStore } from '../store'
import { fmtCOP, totalBalance, monthStats } from '../lib/utils'
import { WalletCard, AddCardButton } from '../components/cards/WalletCard'
import { TxList } from '../components/transactions/TxList'
import { Button, StatCard } from '../components/ui'

export default function Dashboard() {
  const { cards, transactions } = useFinanceStore()
  const { openModal } = useUIStore()
  const { reminderDays, permission } = useReminderStore()

  const now = new Date()
  const hour = now.getHours()
  const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches'
  const stats = monthStats(transactions, now)
  const total = totalBalance(cards)
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 6)
  const todayStr = now.toISOString().split('T')[0]
  const todayCount = transactions.filter(t => t.date === todayStr).length

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-white/40 text-sm font-body">{now.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <h1 className="text-2xl lg:text-3xl font-display font-black text-white mt-1">
            {greeting} 👋
          </h1>
        </div>
        <Button onClick={() => openModal('tx')} className="hidden lg:flex shrink-0">
          <Plus size={16} /> Nuevo movimiento
        </Button>
      </div>

      {/* Reminder summary */}
      {reminderDays.length > 0 ? (
        <Link to="/recordatorios" className="flex items-center gap-3 px-4 py-3 bg-dark-800 border border-dark-600 hover:border-accent/30 rounded-2xl transition-colors group">
          <BellRing size={18} className="text-accent shrink-0" />
          <p className="text-sm font-body text-white/60 flex-1">
            Tienes recordatorios activos los días <strong className="text-white">{reminderDays.join(', ')}</strong> de cada mes.
          </p>
          <span className="text-white/30 group-hover:text-white transition-colors text-xs font-display font-semibold">Gestionar →</span>
        </Link>
      ) : (
        <Link to="/recordatorios" className="flex items-center gap-3 px-4 py-3 bg-warn/5 border border-warn/20 hover:border-warn/40 rounded-2xl transition-colors group">
          <BellRing size={18} className="text-warn shrink-0 animate-pulse-soft" />
          <p className="text-sm font-body text-white/60 flex-1">
            No tienes recordatorios configurados.
          </p>
          <span className="text-warn/60 group-hover:text-warn transition-colors text-xs font-display font-semibold">Configurar →</span>
        </Link>
      )}

      {/* Total balance hero */}
      <div className="relative overflow-hidden bg-dark-800 border border-dark-600 rounded-3xl p-6 lg:p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
        <p className="text-xs font-display font-bold uppercase tracking-widest text-white/40 mb-2">Balance total</p>
        <p className={`text-4xl lg:text-5xl font-display font-black ${total < 0 ? 'text-danger' : 'text-accent'} relative z-10`}>
          {total < 0 ? '-' : ''}{fmtCOP(total)}
        </p>
        <div className="flex gap-4 mt-4 relative z-10">
          <div className="flex items-center gap-1.5 text-sm">
            <TrendingUp size={14} className="text-success" />
            <span className="text-success font-mono font-bold">{fmtCOP(stats.inc)}</span>
            <span className="text-white/30 font-body text-xs">ingresos</span>
          </div>
          <div className="w-px bg-dark-600" />
          <div className="flex items-center gap-1.5 text-sm">
            <TrendingDown size={14} className="text-danger" />
            <span className="text-danger font-mono font-bold">{fmtCOP(stats.exp)}</span>
            <span className="text-white/30 font-body text-xs">gastos</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Ingresos del mes" value={fmtCOP(stats.inc)} valueClass="text-success text-xl" icon="📈" />
        <StatCard label="Gastos del mes"   value={fmtCOP(stats.exp)} valueClass="text-danger text-xl"  icon="📉" />
        <StatCard label="Balance del mes"  value={fmtCOP(stats.bal)} valueClass={`${stats.bal >= 0 ? 'text-accent' : 'text-danger'} text-xl`} icon="⚖️" />
        <StatCard label="Hoy"              value={`${todayCount} movs.`} valueClass="text-white text-xl" icon="📅" />
      </div>

      {/* Cards */}
      <div>
        <h2 className="text-sm font-display font-bold uppercase tracking-widest text-white/40 mb-3">Mis tarjetas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map(c => <WalletCard key={c.id} card={c} />)}
          <AddCardButton />
        </div>
      </div>

      {/* Recent transactions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-display font-bold uppercase tracking-widest text-white/40">Recientes</h2>
          <Button variant="ghost" size="sm">Ver todos →</Button>
        </div>
        <TxList
          transactions={recent}
          cards={cards}
          emptyTitle="Sin movimientos aún"
          emptySubtitle="Presiona + para registrar tu primer movimiento"
        />
      </div>
    </div>
  )
}
