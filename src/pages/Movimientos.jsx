import React, { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, Plus } from 'lucide-react'
import { useFinanceStore, useUIStore } from '../store'
import { CATEGORIES } from '../lib/utils'
import { TxList } from '../components/transactions/TxList'
import { Button } from '../components/ui'

const FILTERS = [
  { id: 'todos',   label: 'Todos' },
  { id: 'ingreso', label: 'Ingresos' },
  { id: 'egreso',  label: 'Gastos' },
]

export default function Movimientos() {
  const { transactions, cards } = useFinanceStore()
  const { openModal } = useUIStore()
  const [filter, setFilter] = useState('todos')
  const [cardFilter, setCardFilter] = useState('todos')
  const [catFilter, setCatFilter] = useState('todos')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return [...transactions]
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
      .filter(tx => {
        if (filter !== 'todos' && tx.type !== filter) return false
        if (cardFilter !== 'todos' && tx.cardId !== cardFilter) return false
        if (catFilter !== 'todos' && tx.category !== catFilter) return false
        if (search) {
          const q = search.toLowerCase()
          return tx.description?.toLowerCase().includes(q) || tx.note?.toLowerCase().includes(q)
        }
        return true
      })
  }, [transactions, filter, cardFilter, catFilter, search])

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-white">
          Movi<span className="text-accent">mientos</span>
        </h1>
        <Button onClick={() => openModal('tx')} className="hidden lg:flex">
          <Plus size={16} /> Nuevo
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          placeholder="Buscar movimientos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-dark-800 border border-dark-600 text-white placeholder-white/25 text-sm font-body focus:outline-none focus:border-accent/50 transition-colors"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        {/* Type filter */}
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-xl font-display font-semibold text-sm transition-all ${
                filter === f.id
                  ? 'bg-accent text-dark-950'
                  : 'bg-dark-800 border border-dark-600 text-white/50 hover:text-white hover:border-dark-500'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Card filter */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setCardFilter('todos')}
            className={`px-3 py-1.5 rounded-xl font-display font-semibold text-xs transition-all ${
              cardFilter === 'todos'
                ? 'bg-dark-600 text-white border border-dark-400'
                : 'bg-dark-800 border border-dark-600 text-white/40 hover:text-white'
            }`}
          >
            Todas las tarjetas
          </button>
          {cards.map(c => (
            <button
              key={c.id}
              onClick={() => setCardFilter(c.id)}
              className={`px-3 py-1.5 rounded-xl font-display font-semibold text-xs transition-all ${
                cardFilter === c.id
                  ? 'bg-dark-600 text-white border border-dark-400'
                  : 'bg-dark-800 border border-dark-600 text-white/40 hover:text-white'
              }`}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setCatFilter('todos')}
            className={`px-3 py-1.5 rounded-xl font-display font-semibold text-xs transition-all ${
              catFilter === 'todos'
                ? 'bg-dark-600 text-white border border-dark-400'
                : 'bg-dark-800 border border-dark-600 text-white/40 hover:text-white'
            }`}
          >
            Todas las categorías
          </button>
          {Object.entries(CATEGORIES).map(([k, v]) => (
            <button
              key={k}
              onClick={() => setCatFilter(k)}
              className={`px-3 py-1.5 rounded-xl font-display font-semibold text-xs transition-all ${
                catFilter === k
                  ? 'bg-dark-600 text-white border border-dark-400'
                  : 'bg-dark-800 border border-dark-600 text-white/40 hover:text-white'
              }`}
            >
              {v.icon} {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-white/30 font-body">
        {filtered.length} movimiento{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* List */}
      <TxList
        transactions={filtered}
        cards={cards}
        emptyTitle="Sin resultados"
        emptySubtitle="Prueba con otros filtros o busca otro término"
      />
    </div>
  )
}
