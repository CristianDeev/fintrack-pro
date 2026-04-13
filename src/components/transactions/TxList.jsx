import React from 'react'
import { Trash2, Pencil } from 'lucide-react'
import { CATEGORIES, fmtCOP, fmtDate } from '../../lib/utils'
import { useFinanceStore, useUIStore } from '../../store'
import { EmptyState, Badge } from '../ui'

export function TxItem({ tx, cards }) {
  const { deleteTransaction } = useFinanceStore()
  const { openModal, showToast } = useUIStore()
  const cat = CATEGORIES[tx.category] || CATEGORIES.otro
  const card = cards.find(c => c.id === tx.cardId)
  const isIncome = tx.type === 'ingreso'

  const handleDelete = () => {
    deleteTransaction(tx.id)
    showToast('🗑️ Movimiento eliminado')
  }

  return (
    <div className="group flex items-center gap-4 px-4 py-3.5 rounded-2xl bg-dark-800 border border-dark-600 hover:border-dark-500 hover:bg-dark-700/50 transition-all duration-200">
      {/* Category icon */}
      <div className="w-10 h-10 rounded-xl bg-dark-700 border border-dark-500 flex items-center justify-center text-lg shrink-0">
        {cat.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-white text-sm truncate">{tx.description}</p>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <span className="text-xs text-white/40 font-body">{fmtDate(tx.date)}</span>
          {card && (
            <Badge color="muted" className="text-[10px] !px-2 !py-0">{card.icon} {card.name}</Badge>
          )}
          <Badge color="muted" className="text-[10px] !px-2 !py-0">{cat.label}</Badge>
        </div>
        {tx.note && <p className="text-xs text-white/30 font-body mt-0.5 truncate">💬 {tx.note}</p>}
      </div>

      {/* Amount */}
      <div className="text-right shrink-0">
        <p className={`font-mono font-bold text-sm ${isIncome ? 'text-success' : 'text-danger'}`}>
          {isIncome ? '+' : '-'}{fmtCOP(tx.amount)}
        </p>
        <p className="text-xs text-white/30 font-body capitalize">{tx.type}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <button
          onClick={() => openModal('tx', tx)}
          className="p-2 rounded-xl hover:bg-dark-600 text-white/40 hover:text-white transition-colors"
        >
          <Pencil size={13} />
        </button>
        <button
          onClick={handleDelete}
          className="p-2 rounded-xl hover:bg-danger/10 text-white/40 hover:text-danger transition-colors"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}

export function TxList({ transactions, cards, emptyTitle = 'Sin movimientos', emptySubtitle }) {
  if (!transactions.length) {
    return <EmptyState icon="💸" title={emptyTitle} subtitle={emptySubtitle} />
  }
  return (
    <div className="flex flex-col gap-2">
      {transactions.map(tx => (
        <TxItem key={tx.id} tx={tx} cards={cards} />
      ))}
    </div>
  )
}
