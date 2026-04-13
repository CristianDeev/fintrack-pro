import React, { useState, useEffect } from 'react'
import { Modal, Button, Input, Select } from '../ui'
import { useFinanceStore, useUIStore } from '../../store'
import { CARD_COLORS, CARD_ICONS } from '../../lib/utils'

export function CardModal() {
  const { addCard, updateCard } = useFinanceStore()
  const { modal, editingCard, closeModal, showToast } = useUIStore()
  const isEdit = !!editingCard

  const [form, setForm] = useState({ name: '', icon: '💳', color: '#7c3aed', css: 'card-nequi' })

  useEffect(() => {
    if (modal === 'card' && editingCard) {
      setForm({ name: editingCard.name, icon: editingCard.icon, color: editingCard.color, css: editingCard.cssClass })
    } else if (modal === 'card') {
      setForm({ name: '', icon: '💳', color: '#7c3aed', css: 'card-nequi' })
    }
  }, [modal, editingCard])

  const save = () => {
    if (!form.name.trim()) return showToast('⚠️ Escribe un nombre', 'error')
    const payload = { name: form.name.trim(), icon: form.icon, color: form.color, cssClass: form.css }
    if (isEdit) updateCard(editingCard.id, payload)
    else addCard(payload)
    showToast(isEdit ? '✅ Tarjeta actualizada' : '✅ Tarjeta creada')
    closeModal()
  }

  return (
    <Modal id="card" title={isEdit ? 'Editar tarjeta' : 'Nueva tarjeta'}>
      <div className="flex flex-col gap-5">
        <Input
          label="Nombre de la tarjeta"
          placeholder="Ej: Daviplata, Efectivo..."
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        />

        {/* Icon picker */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-white/50">Ícono</span>
          <div className="flex flex-wrap gap-2">
            {CARD_ICONS.map(ic => (
              <button
                key={ic}
                onClick={() => setForm(f => ({ ...f, icon: ic }))}
                className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${
                  form.icon === ic ? 'bg-accent/20 border-2 border-accent scale-110' : 'bg-dark-700 border border-dark-500 hover:bg-dark-600'
                }`}
              >
                {ic}
              </button>
            ))}
          </div>
        </div>

        {/* Color picker */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-white/50">Color</span>
          <div className="flex flex-wrap gap-2">
            {CARD_COLORS.map(({ label, value, css }) => (
              <button
                key={value}
                title={label}
                onClick={() => setForm(f => ({ ...f, color: value, css }))}
                className={`w-10 h-10 rounded-xl transition-all border-2 ${
                  form.color === value ? 'border-white scale-110' : 'border-transparent hover:scale-105'
                }`}
                style={{ background: `linear-gradient(135deg, ${value}99, ${value})` }}
              />
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-white/50">Vista previa</span>
          <div className={`${form.css || 'card-custom'} rounded-2xl p-4 flex items-center gap-3`}>
            <span className="text-2xl">{form.icon}</span>
            <span className="font-display font-bold text-white">{form.name || 'Mi tarjeta'}</span>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" className="flex-1" onClick={closeModal}>Cancelar</Button>
          <Button className="flex-1" onClick={save}>{isEdit ? 'Guardar' : 'Crear tarjeta'}</Button>
        </div>
      </div>
    </Modal>
  )
}

export function EditBalanceModal() {
  const { setCardBalance } = useFinanceStore()
  const { modal, editingCard, closeModal, showToast } = useUIStore()
  const [value, setValue] = useState('')

  useEffect(() => {
    if (modal === 'editBalance' && editingCard) setValue(String(editingCard.balance ?? 0))
  }, [modal, editingCard])

  const save = () => {
    const num = parseFloat(value)
    if (isNaN(num)) return showToast('⚠️ Valor inválido', 'error')
    setCardBalance(editingCard.id, num)
    showToast('✅ Saldo actualizado')
    closeModal()
  }

  return (
    <Modal id="editBalance" title={`Editar saldo — ${editingCard?.name ?? ''}`}>
      <div className="flex flex-col gap-5">
        <Input
          label="Nuevo saldo (COP)"
          type="number"
          inputMode="numeric"
          placeholder="0"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && save()}
        />
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={closeModal}>Cancelar</Button>
          <Button className="flex-1" onClick={save}>Guardar</Button>
        </div>
      </div>
    </Modal>
  )
}

export function DeleteCardModal() {
  const { deleteCard } = useFinanceStore()
  const { modal, editingCard, closeModal, showToast } = useUIStore()

  const confirm = () => {
    deleteCard(editingCard.id)
    showToast('🗑️ Tarjeta eliminada')
    closeModal()
  }

  return (
    <Modal id="deleteCard" title="Eliminar tarjeta" size="sm">
      <div className="flex flex-col gap-5">
        <p className="text-white/70 font-body text-sm">
          ¿Estás seguro de eliminar <strong className="text-white">{editingCard?.name}</strong>? También se eliminarán todos sus movimientos. Esta acción no se puede deshacer.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={closeModal}>Cancelar</Button>
          <Button variant="danger" className="flex-1" onClick={confirm}>Eliminar</Button>
        </div>
      </div>
    </Modal>
  )
}
