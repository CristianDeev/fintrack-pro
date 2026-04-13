import React from 'react'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { fmtCOP } from '../../lib/utils'
import { useUIStore } from '../../store'

export function WalletCard({ card, showActions = true, compact = false }) {
  const { openModal, showToast } = useUIStore()

  return (
    <div className={`relative overflow-hidden rounded-2xl ${card.cssClass || 'card-custom'} shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 ${compact ? 'p-4' : 'p-5'}`}>
      {/* Shimmer overlay */}
      <div className="absolute inset-0 bg-shimmer bg-[length:200%] opacity-0 hover:opacity-100 transition-opacity duration-700 animate-shimmer pointer-events-none" />

      {/* Card header */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="card-chip" />
        <span className="text-xl">{card.icon}</span>
      </div>

      {/* Card name */}
      <p className="text-xs font-mono font-bold uppercase tracking-widest text-white/60 mb-1 relative z-10">
        {card.name}
      </p>

      {/* Balance */}
      <p className={`font-display font-black text-white relative z-10 ${compact ? 'text-xl' : 'text-2xl lg:text-3xl'}`}>
        {fmtCOP(card.balance)}
      </p>

      {showActions && !compact && (
        <div className="flex gap-2 mt-4 relative z-10">
          <button
            onClick={() => openModal('tx', { cardId: card.id })}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-display font-semibold px-3 py-2 rounded-xl backdrop-blur-sm transition-all active:scale-95"
          >
            <Plus size={13} /> Mover
          </button>
          <button
            onClick={() => openModal('editBalance', card)}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-display font-semibold px-3 py-2 rounded-xl backdrop-blur-sm transition-all active:scale-95"
          >
            <Pencil size={13} /> Editar
          </button>
          <button
            onClick={() => openModal('deleteCard', card)}
            className="ml-auto bg-black/20 hover:bg-black/40 text-white/70 p-2 rounded-xl backdrop-blur-sm transition-all active:scale-95"
          >
            <Trash2 size={13} />
          </button>
        </div>
      )}
    </div>
  )
}

export function AddCardButton() {
  const { openModal } = useUIStore()
  return (
    <button
      onClick={() => openModal('card')}
      className="relative overflow-hidden rounded-2xl border-2 border-dashed border-dark-500 hover:border-accent/50 p-5 h-full min-h-[160px] flex flex-col items-center justify-center gap-3 group transition-all duration-300 bg-dark-800/50 hover:bg-dark-700/50"
    >
      <div className="w-12 h-12 rounded-full bg-dark-700 group-hover:bg-accent/10 border border-dark-500 group-hover:border-accent/30 flex items-center justify-center transition-all">
        <Plus size={22} className="text-white/30 group-hover:text-accent transition-colors" />
      </div>
      <span className="text-sm font-display font-semibold text-white/30 group-hover:text-white/60 transition-colors">
        Nueva tarjeta
      </span>
    </button>
  )
}
