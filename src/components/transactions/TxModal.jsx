import React, { useState, useEffect } from 'react'
import { Modal, Button, Input, Select } from '../ui'
import { useFinanceStore, useUIStore } from '../../store'
import { CATEGORIES } from '../../lib/utils'

const EXPENSE_CATS = Object.entries(CATEGORIES).filter(([k]) => k !== 'ingreso')
const INCOME_CATS  = [['ingreso', CATEGORIES.ingreso], ['otro', CATEGORIES.otro]]

const INITIAL = {
  type: 'egreso',
  description: '',
  amount: '',
  cardId: '',
  category: 'comida',
  date: new Date().toISOString().split('T')[0],
  note: '',
}

export function TxModal() {
  const { cards, addTransaction, editTransaction } = useFinanceStore()
  const { modal, editingTx, closeModal, showToast } = useUIStore()
  const isEdit = !!(editingTx && editingTx.id)

  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (modal === 'tx') {
      if (editingTx && editingTx.id) {
        // Editing existing tx
        setForm({
          type: editingTx.type,
          description: editingTx.description,
          amount: String(editingTx.amount),
          cardId: editingTx.cardId,
          category: editingTx.category,
          date: editingTx.date,
          note: editingTx.note || '',
        })
      } else {
        // New tx (maybe pre-filled cardId)
        setForm({ ...INITIAL, cardId: editingTx?.cardId || cards[0]?.id || '', date: new Date().toISOString().split('T')[0] })
      }
      setErrors({})
    }
  }, [modal, editingTx])

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const cats = form.type === 'ingreso' ? INCOME_CATS : EXPENSE_CATS

  const validate = () => {
    const e = {}
    if (!form.description.trim()) e.description = 'Escribe una descripción'
    if (!form.amount || parseFloat(form.amount) <= 0) e.amount = 'Ingresa un monto válido'
    if (!form.cardId) e.cardId = 'Selecciona una tarjeta'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const save = () => {
    if (!validate()) return
    const payload = {
      type: form.type,
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      cardId: form.cardId,
      category: form.category,
      date: form.date,
      note: form.note.trim(),
    }
    if (isEdit && editingTx?.id) editTransaction(editingTx.id, payload)
    else addTransaction(payload)
    showToast(isEdit ? '✅ Movimiento actualizado' : '✅ Movimiento registrado')
    closeModal()
  }

  return (
    <Modal id="tx" title={isEdit ? 'Editar movimiento' : 'Nuevo movimiento'} size="lg">
      <div className="flex flex-col gap-4">
        {/* Type toggle */}
        <div className="flex gap-2">
          {['egreso', 'ingreso'].map(t => (
            <button
              key={t}
              onClick={() => {
                set('type', t)
                set('category', t === 'ingreso' ? 'ingreso' : 'comida')
              }}
              className={`flex-1 py-3 rounded-xl font-display font-bold text-sm transition-all ${
                form.type === t
                  ? t === 'ingreso'
                    ? 'bg-success/15 text-success border-2 border-success/40'
                    : 'bg-danger/15 text-danger border-2 border-danger/40'
                  : 'bg-dark-700 text-white/50 border-2 border-transparent hover:border-dark-500'
              }`}
            >
              {t === 'ingreso' ? '+ Ingreso' : '− Egreso'}
            </button>
          ))}
        </div>

        <Input
          label="Descripción"
          placeholder="Ej: Almuerzo en restaurante"
          value={form.description}
          onChange={e => set('description', e.target.value)}
          error={errors.description}
          autoComplete="off"
        />

        <Input
          label="Monto (COP)"
          type="number"
          inputMode="numeric"
          placeholder="0"
          value={form.amount}
          onChange={e => set('amount', e.target.value)}
          error={errors.amount}
        />

        <div className="grid grid-cols-2 gap-3">
          <Select label="Tarjeta" value={form.cardId} onChange={e => set('cardId', e.target.value)} error={errors.cardId}>
            <option value="">Seleccionar...</option>
            {cards.map(c => (
              <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
            ))}
          </Select>

          <Select label="Categoría" value={form.category} onChange={e => set('category', e.target.value)}>
            {cats.map(([k, v]) => (
              <option key={k} value={k}>{v.icon} {v.label}</option>
            ))}
          </Select>
        </div>

        <Input
          label="Fecha"
          type="date"
          value={form.date}
          onChange={e => set('date', e.target.value)}
        />

        <Input
          label="Nota (opcional)"
          placeholder="Nota adicional..."
          value={form.note}
          onChange={e => set('note', e.target.value)}
          autoComplete="off"
        />

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" className="flex-1" onClick={closeModal}>Cancelar</Button>
          <Button className="flex-1" onClick={save}>{isEdit ? 'Guardar cambios' : 'Registrar'}</Button>
        </div>
      </div>
    </Modal>
  )
}