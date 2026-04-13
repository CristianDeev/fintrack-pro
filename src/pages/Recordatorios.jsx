import React, { useEffect, useState } from 'react'
import { Bell, BellOff, BellRing, Check, Plus, Trash2, Info } from 'lucide-react'
import { useReminderStore, useUIStore } from '../store'
import { Button } from '../components/ui'

const MONTH_DAYS = Array.from({ length: 31 }, (_, i) => i + 1)

const PRESET_GROUPS = [
  { label: 'Inicio de mes',  days: [1, 2, 3] },
  { label: 'Quincena',       days: [15, 16] },
  { label: 'Fin de mes',     days: [28, 29, 30] },
]

export default function Recordatorios() {
  const { reminderDays, toggleDay, addDay, removeDay, permission, setPermission, checkToday } = useReminderStore()
  const { showToast } = useUIStore()
  const [customDay, setCustomDay] = useState('')
  const [testSent, setTestSent] = useState(false)

  // Sync permission state on mount
  useEffect(() => {
    if ('Notification' in window) setPermission(Notification.permission)
  }, [])

  // Check today on mount
  useEffect(() => { checkToday() }, [])

  const requestPermission = async () => {
    if (!('Notification' in window)) return showToast('⚠️ Tu navegador no soporta notificaciones', 'error')
    const result = await Notification.requestPermission()
    setPermission(result)
    if (result === 'granted') showToast('🔔 Notificaciones activadas')
    else showToast('⚠️ Permiso denegado. Actívalo desde la configuración del navegador', 'error')
  }

  const sendTest = () => {
    if (permission !== 'granted') return showToast('⚠️ Activa las notificaciones primero', 'error')
    new Notification('📊 FinTrack Pro — Prueba', {
      body: `¡Así se verá tu recordatorio! Revisa y registra tus finanzas.`,
      tag: 'fintrack-test',
    })
    setTestSent(true)
    showToast('✅ Notificación de prueba enviada')
    setTimeout(() => setTestSent(false), 3000)
  }

  const addCustomDay = () => {
    const d = parseInt(customDay)
    if (isNaN(d) || d < 1 || d > 31) return showToast('⚠️ Ingresa un día entre 1 y 31', 'error')
    if (reminderDays.includes(d)) return showToast('Ese día ya está agregado', 'info')
    addDay(d)
    setCustomDay('')
    showToast(`✅ Día ${d} agregado`)
  }

  const applyPreset = (days) => {
    days.forEach(d => { if (!reminderDays.includes(d)) addDay(d) })
    showToast('✅ Días agregados')
  }

  const permissionStatus = {
    granted: { icon: BellRing, label: 'Notificaciones activas', color: 'text-success', bg: 'bg-success/10 border-success/20' },
    denied:  { icon: BellOff,  label: 'Notificaciones bloqueadas', color: 'text-danger', bg: 'bg-danger/10 border-danger/20' },
    default: { icon: Bell,     label: 'Notificaciones sin configurar', color: 'text-warn', bg: 'bg-warn/10 border-warn/20' },
  }
  const status = permissionStatus[permission] || permissionStatus.default
  const StatusIcon = status.icon

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-display font-black text-white">
          Recorda<span className="text-accent">torios</span>
        </h1>
        <p className="text-white/40 font-body text-sm mt-1">
          Elige qué días del mes quieres recibir un recordatorio para revisar tus finanzas.
        </p>
      </div>

      {/* Permission status card */}
      <div className={`flex items-center gap-4 px-5 py-4 rounded-2xl border ${status.bg}`}>
        <StatusIcon size={22} className={status.color} />
        <div className="flex-1">
          <p className={`font-display font-bold text-sm ${status.color}`}>{status.label}</p>
          {permission === 'denied' && (
            <p className="text-xs text-white/40 font-body mt-0.5">
              Ve a Configuración del navegador → Privacidad → Notificaciones para habilitarlas.
            </p>
          )}
          {permission === 'default' && (
            <p className="text-xs text-white/40 font-body mt-0.5">
              Necesitas activar los permisos para recibir recordatorios.
            </p>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          {permission !== 'granted' && (
            <Button size="sm" onClick={requestPermission}>Activar</Button>
          )}
          {permission === 'granted' && (
            <Button size="sm" variant="secondary" onClick={sendTest}>
              {testSent ? <Check size={14} /> : <BellRing size={14} />}
              {testSent ? 'Enviada' : 'Probar'}
            </Button>
          )}
        </div>
      </div>

      {/* How it works info */}
      <div className="flex gap-3 px-4 py-3 bg-dark-800 border border-dark-600 rounded-2xl">
        <Info size={16} className="text-white/30 shrink-0 mt-0.5" />
        <p className="text-xs text-white/40 font-body leading-relaxed">
          Cada vez que abras la app en uno de tus días seleccionados, recibirás una notificación recordándote revisar tus finanzas. Solo se envía <strong className="text-white/60">una vez por día</strong> para no ser molesto.
        </p>
      </div>

      {/* Preset quick-add */}
      <div>
        <p className="text-xs font-display font-bold uppercase tracking-widest text-white/40 mb-3">Agregar rápido</p>
        <div className="flex flex-wrap gap-2">
          {PRESET_GROUPS.map(({ label, days }) => (
            <button
              key={label}
              onClick={() => applyPreset(days)}
              className="px-4 py-2 rounded-xl bg-dark-800 border border-dark-600 hover:border-accent/40 hover:bg-dark-700 text-white/60 hover:text-white font-display font-semibold text-sm transition-all"
            >
              {label} <span className="text-white/30 text-xs ml-1">({days.join(', ')})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Calendar grid — select days */}
      <div>
        <p className="text-xs font-display font-bold uppercase tracking-widest text-white/40 mb-3">
          Selecciona los días
        </p>
        <div className="grid grid-cols-7 gap-2">
          {MONTH_DAYS.map(day => {
            const selected = reminderDays.includes(day)
            return (
              <button
                key={day}
                onClick={() => {
                  toggleDay(day)
                  if (!selected) showToast(`✅ Día ${day} agregado`)
                  else showToast(`🗑️ Día ${day} eliminado`)
                }}
                className={`
                  aspect-square rounded-xl font-mono font-bold text-sm transition-all duration-200 relative
                  ${selected
                    ? 'bg-accent text-dark-950 shadow-glow scale-105'
                    : 'bg-dark-800 border border-dark-600 text-white/50 hover:border-accent/40 hover:text-white hover:bg-dark-700'
                  }
                `}
              >
                {day}
                {selected && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-dark-950" />
                )}
              </button>
            )
          })}
        </div>
        <p className="text-xs text-white/30 font-body mt-2 text-center">
          {reminderDays.length === 0
            ? 'Ningún día seleccionado'
            : `${reminderDays.length} día${reminderDays.length !== 1 ? 's' : ''} seleccionado${reminderDays.length !== 1 ? 's' : ''}: ${reminderDays.join(', ')}`
          }
        </p>
      </div>

      {/* Custom day input */}
      <div>
        <p className="text-xs font-display font-bold uppercase tracking-widest text-white/40 mb-3">Agregar día específico</p>
        <div className="flex gap-2">
          <input
            type="number"
            min={1}
            max={31}
            placeholder="Ej: 20"
            value={customDay}
            onChange={e => setCustomDay(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addCustomDay()}
            className="w-28 px-4 py-2.5 rounded-xl bg-dark-800 border border-dark-600 text-white font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors"
          />
          <Button onClick={addCustomDay} variant="secondary">
            <Plus size={16} /> Agregar
          </Button>
        </div>
      </div>

      {/* Active reminders list */}
      {reminderDays.length > 0 && (
        <div>
          <p className="text-xs font-display font-bold uppercase tracking-widest text-white/40 mb-3">
            Días activos
          </p>
          <div className="flex flex-col gap-2">
            {reminderDays.map(day => {
              const suffix = day === 1 ? 'ro' : day === 2 ? 'do' : day === 3 ? 'ro' : 'to'
              return (
                <div key={day} className="flex items-center gap-4 px-4 py-3 bg-dark-800 border border-dark-600 rounded-2xl group hover:border-dark-500 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center font-mono font-bold text-accent text-sm shrink-0">
                    {day}
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-semibold text-white text-sm">
                      Día {day}{suffix} de cada mes
                    </p>
                    <p className="text-xs text-white/30 font-body">
                      Recordatorio activo • Se envía al abrir la app
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse-soft" />
                    <button
                      onClick={() => {
                        removeDay(day)
                        showToast(`🗑️ Día ${day} eliminado`)
                      }}
                      className="p-2 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-danger/10 text-white/30 hover:text-danger transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {reminderDays.length === 0 && (
        <div className="flex flex-col items-center py-8 gap-3 text-center">
          <div className="text-5xl opacity-30">🔔</div>
          <p className="font-display font-bold text-white/40">Sin días configurados</p>
          <p className="text-sm text-white/20 font-body">Selecciona días en el calendario de arriba</p>
        </div>
      )}
    </div>
  )
}
