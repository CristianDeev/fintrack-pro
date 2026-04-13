import React, { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, Download, FileText } from 'lucide-react'
import { useFinanceStore } from '../store'
import { monthStats, monthLabel, fmtCOP, fmtDate, CATEGORIES } from '../lib/utils'
import { addMonths, subMonths } from 'date-fns'
import { TxList } from '../components/transactions/TxList'
import { Button, StatCard } from '../components/ui'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export default function Historial() {
  const { transactions, cards } = useFinanceStore()
  const [month, setMonth] = useState(new Date())

  const stats = useMemo(() => monthStats(transactions, month), [transactions, month])
  const sorted = useMemo(() =>
    [...stats.txs].sort((a, b) => b.date.localeCompare(a.date)),
    [stats]
  )

  // ── Export CSV ─────────────────────────────────────────────
  const exportCSV = () => {
    const rows = [['Fecha','Tipo','Descripción','Monto','Tarjeta','Categoría','Nota']]
    sorted.forEach(t => {
      const card = cards.find(c => c.id === t.cardId)
      const cat  = CATEGORIES[t.category] || CATEGORIES.otro
      rows.push([t.date, t.type, t.description, t.amount, card?.name || t.cardId, cat.label, t.note || ''])
    })
    const csv  = rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n')
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url
    a.download = `fintrack-${month.getFullYear()}-${(month.getMonth()+1).toString().padStart(2,'0')}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // ── Export PDF ─────────────────────────────────────────────
  const exportPDF = () => {
    const doc = new jsPDF()
    const label = monthLabel(month)

    // Header
    doc.setFillColor(13, 13, 26)
    doc.rect(0, 0, 210, 40, 'F')
    doc.setTextColor(110, 231, 183)
    doc.setFontSize(22)
    doc.setFont('helvetica', 'bold')
    doc.text('FinTrack Pro', 14, 18)
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text(`Historial — ${label}`, 14, 30)

    // Summary
    doc.setTextColor(60, 60, 80)
    doc.setFontSize(10)
    doc.text(`Ingresos: ${fmtCOP(stats.inc)}   Gastos: ${fmtCOP(stats.exp)}   Balance: ${stats.bal < 0 ? '-' : ''}${fmtCOP(stats.bal)}   Movimientos: ${stats.count}`, 14, 50)

    // Table
    autoTable(doc, {
      startY: 58,
      head: [['Fecha','Tipo','Descripción','Monto','Tarjeta','Categoría']],
      body: sorted.map(t => {
        const card = cards.find(c => c.id === t.cardId)
        const cat  = CATEGORIES[t.category] || CATEGORIES.otro
        return [
          t.date,
          t.type === 'ingreso' ? '+ Ingreso' : '− Gasto',
          (t.description || '').slice(0, 40),
          `${t.type === 'ingreso' ? '+' : '-'}${fmtCOP(t.amount)}`,
          card?.name || t.cardId,
          cat.label,
        ]
      }),
      styles: { fontSize: 9, cellPadding: 4 },
      headStyles: { fillColor: [13, 13, 26], textColor: [110, 231, 183], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [245, 245, 250] },
      columnStyles: {
        1: { cellWidth: 22 },
        3: { halign: 'right', cellWidth: 28 },
      },
    })

    // Footer
    const pageCount = doc.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setFontSize(8)
      doc.setTextColor(150)
      doc.text(`FinTrack Pro — Página ${i} de ${pageCount}`, 14, doc.internal.pageSize.height - 8)
    }

    doc.save(`fintrack-${month.getFullYear()}-${(month.getMonth()+1).toString().padStart(2,'0')}.pdf`)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-white">
          Histo<span className="text-accent">rial</span>
        </h1>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Month nav */}
          <div className="flex items-center gap-2 bg-dark-800 border border-dark-600 rounded-2xl px-3 py-2">
            <button onClick={() => setMonth(m => subMonths(m, 1))} className="p-1 hover:text-accent transition-colors">
              <ChevronLeft size={18} />
            </button>
            <span className="font-display font-semibold text-sm capitalize min-w-[130px] text-center">
              {monthLabel(month)}
            </span>
            <button onClick={() => setMonth(m => addMonths(m, 1))} className="p-1 hover:text-accent transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>

          <Button variant="secondary" size="sm" onClick={exportCSV}>
            <Download size={14} /> CSV
          </Button>
          <Button variant="secondary" size="sm" onClick={exportPDF}>
            <FileText size={14} /> PDF
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Ingresos"     value={fmtCOP(stats.inc)} valueClass="text-success text-xl"  icon="📈" />
        <StatCard label="Gastos"       value={fmtCOP(stats.exp)} valueClass="text-danger text-xl"   icon="📉" />
        <StatCard label="Balance"      value={`${stats.bal < 0 ? '-' : ''}${fmtCOP(stats.bal)}`} valueClass={`${stats.bal >= 0 ? 'text-accent' : 'text-danger'} text-xl`} icon="⚖️" />
        <StatCard label="Movimientos"  value={stats.count}       valueClass="text-white text-xl"    icon="📋" />
      </div>

      {/* Transactions */}
      <TxList
        transactions={sorted}
        cards={cards}
        emptyTitle={`Sin movimientos en ${monthLabel(month)}`}
        emptySubtitle="Prueba navegando a otro mes"
      />
    </div>
  )
}
