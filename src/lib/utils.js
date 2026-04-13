import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export const CATEGORIES = {
  comida:          { label: 'Comida',          icon: '🍔', color: '#f97316' },
  transporte:      { label: 'Transporte',      icon: '🚌', color: '#3b82f6' },
  entretenimiento: { label: 'Entretenimiento', icon: '🎬', color: '#a855f7' },
  salud:           { label: 'Salud',           icon: '💊', color: '#10b981' },
  servicios:       { label: 'Servicios',       icon: '💡', color: '#eab308' },
  ropa:            { label: 'Ropa',            icon: '👗', color: '#ec4899' },
  ingreso:         { label: 'Ingreso',         icon: '💰', color: '#34d399' },
  otro:            { label: 'Otro',            icon: '📦', color: '#6b7280' },
}

export const CARD_COLORS = [
  { label: 'Morado',    value: '#7c3aed', css: 'card-nequi' },
  { label: 'Azul',      value: '#1d4ed8', css: 'card-bancolombia' },
  { label: 'Naranja',   value: '#d97706', css: 'card-mio' },
  { label: 'Verde',     value: '#10b981', css: 'card-efectivo' },
  { label: 'Personalizado', value: '#2563eb', css: 'card-custom' },
]

export const CARD_ICONS = ['💳', '💜', '🔵', '🟠', '🟢', '🔴', '⚫', '🟡', '💵', '🏦', '💰', '🪙']

export function fmtCOP(n) {
  return '$' + Math.abs(n ?? 0).toLocaleString('es-CO', { maximumFractionDigits: 0 })
}

export function fmtDate(dateStr) {
  try {
    return format(parseISO(dateStr + 'T12:00:00'), "d 'de' MMMM, yyyy", { locale: es })
  } catch { return dateStr }
}

export function fmtDateShort(dateStr) {
  try {
    return format(parseISO(dateStr + 'T12:00:00'), 'd MMM', { locale: es })
  } catch { return dateStr }
}

export function monthLabel(date) {
  return format(date, 'MMMM yyyy', { locale: es })
}

export function txsInMonth(transactions, date) {
  const start = startOfMonth(date)
  const end   = endOfMonth(date)
  return transactions.filter(t => {
    try { return isWithinInterval(parseISO(t.date + 'T12:00:00'), { start, end }) }
    catch { return false }
  })
}

export function totalBalance(cards) {
  return cards.reduce((sum, c) => sum + (c.balance || 0), 0)
}

export function monthStats(transactions, date) {
  const txs = txsInMonth(transactions, date)
  const inc = txs.filter(t => t.type === 'ingreso').reduce((s, t) => s + t.amount, 0)
  const exp = txs.filter(t => t.type === 'egreso').reduce((s, t) => s + t.amount, 0)
  return { inc, exp, bal: inc - exp, count: txs.length, txs }
}

export function clsx(...classes) {
  return classes.filter(Boolean).join(' ')
}
