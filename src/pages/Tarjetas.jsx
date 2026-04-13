import React from 'react'
import { Plus } from 'lucide-react'
import { useFinanceStore, useUIStore } from '../store'
import { fmtCOP, CATEGORIES } from '../lib/utils'
import { WalletCard, AddCardButton } from '../components/cards/WalletCard'
import { Button, Badge } from '../components/ui'

export default function Tarjetas() {
  const { cards, transactions } = useFinanceStore()
  const { openModal } = useUIStore()

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-white">
          Tar<span className="text-accent">jetas</span>
        </h1>
        <Button onClick={() => openModal('card')}>
          <Plus size={16} /> Nueva tarjeta
        </Button>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(c => <WalletCard key={c.id} card={c} />)}
        <AddCardButton />
      </div>

      {/* Per-card detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {cards.map(card => {
          const txs = transactions.filter(t => t.cardId === card.id)
          const inc = txs.filter(t => t.type === 'ingreso').reduce((s, t) => s + t.amount, 0)
          const exp = txs.filter(t => t.type === 'egreso').reduce((s, t) => s + t.amount, 0)

          // Top categories for this card
          const catMap = {}
          txs.filter(t => t.type === 'egreso').forEach(t => {
            catMap[t.category] = (catMap[t.category] || 0) + t.amount
          })
          const topCats = Object.entries(catMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)

          return (
            <div key={card.id} className="bg-dark-800 border border-dark-600 rounded-2xl p-5 flex flex-col gap-4">
              {/* Mini card header */}
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl ${card.cssClass || 'card-custom'} flex items-center justify-center text-xl shadow-card`}>
                  {card.icon}
                </div>
                <div>
                  <p className="font-display font-bold text-white">{card.name}</p>
                  <p className="text-xs text-white/40 font-body">{txs.length} movimientos en total</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-xs text-white/30 font-body">Saldo</p>
                  <p className={`font-mono font-bold ${card.balance >= 0 ? 'text-accent' : 'text-danger'}`}>
                    {card.balance < 0 ? '-' : ''}{fmtCOP(card.balance)}
                  </p>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Ingresos', value: fmtCOP(inc), color: 'text-success' },
                  { label: 'Gastos',   value: fmtCOP(exp), color: 'text-danger'  },
                  { label: 'Movs.',    value: txs.length,  color: 'text-white'   },
                ].map(s => (
                  <div key={s.label} className="bg-dark-700 rounded-xl p-3 text-center">
                    <p className="text-[10px] font-display font-bold uppercase tracking-wider text-white/30 mb-0.5">{s.label}</p>
                    <p className={`font-mono font-bold text-sm ${s.color}`}>{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Top categories */}
              {topCats.length > 0 && (
                <div>
                  <p className="text-[10px] font-display font-bold uppercase tracking-widest text-white/30 mb-2">Categorías principales</p>
                  <div className="flex flex-col gap-2">
                    {topCats.map(([cat, amount]) => {
                      const c = CATEGORIES[cat] || CATEGORIES.otro
                      const pct = exp > 0 ? (amount / exp) * 100 : 0
                      return (
                        <div key={cat} className="flex items-center gap-2">
                          <span className="text-sm">{c.icon}</span>
                          <div className="flex-1">
                            <div className="flex justify-between mb-0.5">
                              <span className="text-xs font-body text-white/60">{c.label}</span>
                              <span className="text-xs font-mono text-white/60">{fmtCOP(amount)}</span>
                            </div>
                            <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                              <div className="h-full bg-accent/60 rounded-full transition-all" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => useUIStore.getState().openModal('editBalance', card)}
                  className="flex-1 py-2 text-xs font-display font-semibold bg-dark-700 hover:bg-dark-600 border border-dark-500 rounded-xl transition-colors text-white/60 hover:text-white"
                >
                  ✏️ Editar saldo
                </button>
                <button
                  onClick={() => useUIStore.getState().openModal('card', card)}
                  className="flex-1 py-2 text-xs font-display font-semibold bg-dark-700 hover:bg-dark-600 border border-dark-500 rounded-xl transition-colors text-white/60 hover:text-white"
                >
                  🎨 Personalizar
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
