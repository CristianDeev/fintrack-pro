import React, { useState, useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, CartesianGrid
} from 'recharts'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useFinanceStore } from '../store'
import { monthStats, monthLabel, fmtCOP, CATEGORIES } from '../lib/utils'
import { format, addMonths, subMonths, parseISO, getDaysInMonth } from 'date-fns'
import { es } from 'date-fns/locale'

const CHART_COLORS = ['#6ee7b7','#f43f5e','#7c3aed','#f59e0b','#3b82f6','#ec4899','#10b981']

const TIP_STYLE = {
  backgroundColor: '#13131f',
  border: '1px solid #22223b',
  borderRadius: 12,
  color: '#fff',
  fontSize: 12,
  fontFamily: 'DM Sans, sans-serif',
}

const AXIS_STYLE = { fill: '#ffffff40', fontSize: 11, fontFamily: 'Space Mono, monospace' }

function fmtK(v) {
  if (v >= 1_000_000) return `$${(v/1_000_000).toFixed(1)}M`
  if (v >= 1_000)     return `$${(v/1_000).toFixed(0)}k`
  return `$${v}`
}

export default function Graficas() {
  const { transactions, cards } = useFinanceStore()
  const [month, setMonth] = useState(new Date())

  const stats = useMemo(() => monthStats(transactions, month), [transactions, month])

  // Category pie
  const catData = useMemo(() => {
    const map = {}
    stats.txs.filter(t => t.type === 'egreso').forEach(t => {
      const cat = CATEGORIES[t.category] || CATEGORIES.otro
      map[cat.label] = (map[cat.label] || 0) + t.amount
    })
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  }, [stats])

  // Card distribution
  const cardData = useMemo(() => {
    return cards.map(c => {
      const total = stats.txs.filter(t => t.cardId === c.id && t.type === 'egreso').reduce((s, t) => s + t.amount, 0)
      return { name: `${c.icon} ${c.name}`, value: total }
    }).filter(c => c.value > 0)
  }, [stats, cards])

  // Daily evolution
  const dailyData = useMemo(() => {
    const days = getDaysInMonth(month)
    const arr = Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      Ingresos: 0,
      Gastos: 0,
    }))
    stats.txs.forEach(t => {
      const d = parseInt(t.date.split('-')[2]) - 1
      if (arr[d]) {
        if (t.type === 'ingreso') arr[d].Ingresos += t.amount
        else arr[d].Gastos += t.amount
      }
    })
    return arr
  }, [stats, month])

  // Last 6 months bar
  const monthlyData = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const m = subMonths(month, 5 - i)
      const s = monthStats(transactions, m)
      return {
        mes: format(m, 'MMM', { locale: es }),
        Ingresos: s.inc,
        Gastos: s.exp,
      }
    })
  }, [transactions, month])

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-white">
          Grá<span className="text-accent">ficas</span>
        </h1>
        <div className="flex items-center gap-2 bg-dark-800 border border-dark-600 rounded-2xl px-3 py-2">
          <button onClick={() => setMonth(m => subMonths(m, 1))} className="p-1 hover:text-accent transition-colors rounded-lg">
            <ChevronLeft size={18} />
          </button>
          <span className="font-display font-semibold text-sm capitalize min-w-[130px] text-center">
            {monthLabel(month)}
          </span>
          <button onClick={() => setMonth(m => addMonths(m, 1))} className="p-1 hover:text-accent transition-colors rounded-lg">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Summary pills */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Ingresos', value: stats.inc, color: 'text-success' },
          { label: 'Gastos',   value: stats.exp, color: 'text-danger'  },
          { label: 'Balance',  value: stats.bal, color: stats.bal >= 0 ? 'text-accent' : 'text-danger' },
        ].map(s => (
          <div key={s.label} className="bg-dark-800 border border-dark-600 rounded-2xl p-4 text-center">
            <p className="text-xs font-display font-bold uppercase tracking-widest text-white/30 mb-1">{s.label}</p>
            <p className={`font-mono font-bold text-sm ${s.color}`}>{s.value < 0 ? '-' : ''}{fmtCOP(s.value)}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Gastos por categoría */}
        <ChartCard title="Gastos por categoría" icon="🥧">
          {catData.length ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={catData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={50} paddingAngle={3}>
                  {catData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={TIP_STYLE} formatter={v => fmtCOP(v)} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontFamily: 'DM Sans' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <EmptyChart />}
        </ChartCard>

        {/* Distribución por tarjeta */}
        <ChartCard title="Gastos por tarjeta" icon="💳">
          {cardData.length ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={cardData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={50} paddingAngle={3}>
                  {cardData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={TIP_STYLE} formatter={v => fmtCOP(v)} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontFamily: 'DM Sans' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <EmptyChart />}
        </ChartCard>

        {/* Evolución diaria */}
        <ChartCard title="Evolución diaria" icon="📈" full>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dailyData} margin={{ left: 0, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#22223b" />
              <XAxis dataKey="day" tick={AXIS_STYLE} />
              <YAxis tick={AXIS_STYLE} tickFormatter={fmtK} width={50} />
              <Tooltip contentStyle={TIP_STYLE} formatter={v => fmtCOP(v)} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'DM Sans' }} />
              <Line type="monotone" dataKey="Ingresos" stroke="#10b981" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="Gastos"   stroke="#f43f5e" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Últimos 6 meses */}
        <ChartCard title="Últimos 6 meses" icon="📊" full>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyData} margin={{ left: 0, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#22223b" />
              <XAxis dataKey="mes" tick={AXIS_STYLE} />
              <YAxis tick={AXIS_STYLE} tickFormatter={fmtK} width={50} />
              <Tooltip contentStyle={TIP_STYLE} formatter={v => fmtCOP(v)} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'DM Sans' }} />
              <Bar dataKey="Ingresos" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={32} />
              <Bar dataKey="Gastos"   fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}

function ChartCard({ title, icon, children, full }) {
  return (
    <div className={`bg-dark-800 border border-dark-600 rounded-2xl p-5 ${full ? 'lg:col-span-2' : ''}`}>
      <h3 className="font-display font-bold text-white/80 text-sm mb-4 flex items-center gap-2">
        <span>{icon}</span>{title}
      </h3>
      {children}
    </div>
  )
}

function EmptyChart() {
  return (
    <div className="h-48 flex items-center justify-center text-white/20 text-sm font-body">
      Sin datos para este mes
    </div>
  )
}
