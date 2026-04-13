import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api'

// ─── Auth Store ───────────────────────────────────────────────
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          const res = await api.post('/auth/login.php', { email, password })
          set({ user: res.data.user, token: res.data.token, isLoading: false })
          return true
        } catch (err) {
          set({ error: err.response?.data?.message || 'Error al iniciar sesión', isLoading: false })
          return false
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null })
        try {
          const res = await api.post('/auth/register.php', { name, email, password })
          set({ user: res.data.user, token: res.data.token, isLoading: false })
          return true
        } catch (err) {
          set({ error: err.response?.data?.message || 'Error al registrarse', isLoading: false })
          return false
        }
      },

      logout: () => {
        set({ user: null, token: null })
        useFinanceStore.getState().reset()
      },

      clearError: () => set({ error: null }),
    }),
    { name: 'fintrack-auth', partialize: (s) => ({ user: s.user, token: s.token }) }
  )
)

// ─── Finance Store ────────────────────────────────────────────
const DEFAULT_CARDS = [
  { id: 'nequi',       name: 'Nequi',       color: '#7c3aed', cssClass: 'card-nequi',       icon: '💜', balance: 0 },
  { id: 'bancolombia', name: 'Bancolombia', color: '#1d4ed8', cssClass: 'card-bancolombia', icon: '🔵', balance: 0 },
  { id: 'mio',         name: 'MIO',         color: '#d97706', cssClass: 'card-mio',         icon: '🟠', balance: 0 },
]

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      cards: DEFAULT_CARDS,
      transactions: [],
      isSynced: false,

      // ── Cards ──────────────────────────────
      addCard: (card) => {
        const newCard = {
          id: Date.now().toString(),
          balance: 0,
          cssClass: 'card-custom',
          ...card,
        }
        set(s => ({ cards: [...s.cards, newCard] }))
        get().syncToServer()
      },

      updateCard: (id, updates) => {
        set(s => ({ cards: s.cards.map(c => c.id === id ? { ...c, ...updates } : c) }))
        get().syncToServer()
      },

      deleteCard: (id) => {
        set(s => ({
          cards: s.cards.filter(c => c.id !== id),
          transactions: s.transactions.filter(t => t.cardId !== id)
        }))
        get().syncToServer()
      },

      setCardBalance: (id, balance) => {
        set(s => ({ cards: s.cards.map(c => c.id === id ? { ...c, balance } : c) }))
        get().syncToServer()
      },

      // ── Transactions ───────────────────────
      addTransaction: (tx) => {
        const newTx = { id: Date.now().toString(), createdAt: new Date().toISOString(), ...tx }
        set(s => ({
          cards: s.cards.map(c =>
            c.id === tx.cardId
              ? { ...c, balance: c.balance + (tx.type === 'ingreso' ? tx.amount : -tx.amount) }
              : c
          ),
          transactions: [newTx, ...s.transactions],
        }))
        get().syncToServer()
        return newTx
      },

      deleteTransaction: (id) => {
        const tx = get().transactions.find(t => t.id === id)
        if (!tx) return
        set(s => ({
          cards: s.cards.map(c =>
            c.id === tx.cardId
              ? { ...c, balance: c.balance + (tx.type === 'ingreso' ? -tx.amount : tx.amount) }
              : c
          ),
          transactions: s.transactions.filter(t => t.id !== id),
        }))
        get().syncToServer()
      },

      editTransaction: (id, updates) => {
        const old = get().transactions.find(t => t.id === id)
        if (!old) return
        // Revert old amount
        set(s => ({
          cards: s.cards.map(c =>
            c.id === old.cardId
              ? { ...c, balance: c.balance + (old.type === 'ingreso' ? -old.amount : old.amount) }
              : c
          ),
        }))
        const updated = { ...old, ...updates }
        // Apply new amount
        set(s => ({
          cards: s.cards.map(c =>
            c.id === updated.cardId
              ? { ...c, balance: c.balance + (updated.type === 'ingreso' ? updated.amount : -updated.amount) }
              : c
          ),
          transactions: s.transactions.map(t => t.id === id ? updated : t),
        }))
        get().syncToServer()
      },

      // ── Sync ───────────────────────────────
      syncToServer: async () => {
        const token = useAuthStore.getState().token
        if (!token) return
        try {
          const { cards, transactions } = get()
          await api.post('/data/sync.php', { cards, transactions }, {
            headers: { Authorization: `Bearer ${token}` }
          })
        } catch (e) { /* silent — local data is source of truth */ }
      },

      loadFromServer: async () => {
        const token = useAuthStore.getState().token
        if (!token) return
        try {
          const res = await api.get('/data/load.php', {
            headers: { Authorization: `Bearer ${token}` }
          })
          if (res.data?.cards) set({ cards: res.data.cards, transactions: res.data.transactions, isSynced: true })
        } catch (e) { /* use local */ }
      },

      reset: () => set({ cards: DEFAULT_CARDS, transactions: [], isSynced: false }),
    }),
    { name: 'fintrack-data' }
  )
)

// ─── UI Store ─────────────────────────────────────────────────
export const useUIStore = create((set) => ({
  toast: null,
  modal: null,
  editingTx: null,
  editingCard: null,

  showToast: (msg, type = 'success') => {
    set({ toast: { msg, type, id: Date.now() } })
    setTimeout(() => set({ toast: null }), 3500)
  },

  openModal: (name, data = null) => set({
    modal: name,
    editingTx:   name === 'tx' ? data : null,
    editingCard: ['card', 'editBalance', 'deleteCard'].includes(name) ? data : null,
  }),
  closeModal: () => set({ modal: null, editingTx: null, editingCard: null }),
}))

// ─── Reminders Store ──────────────────────────────────────────
export const useReminderStore = create(
  persist(
    (set, get) => ({
      // Array of day numbers (1-31) the user wants reminders on
      reminderDays: [4],
      permission: 'default',

      setPermission: (p) => set({ permission: p }),

      addDay: (day) => {
        const days = get().reminderDays
        if (days.includes(day)) return
        set({ reminderDays: [...days, day].sort((a, b) => a - b) })
      },

      removeDay: (day) => {
        set({ reminderDays: get().reminderDays.filter(d => d !== day) })
      },

      toggleDay: (day) => {
        const days = get().reminderDays
        if (days.includes(day)) set({ reminderDays: days.filter(d => d !== day) })
        else set({ reminderDays: [...days, day].sort((a, b) => a - b) })
      },

      // Check if today is a reminder day and fire notification
      checkToday: () => {
        const today = new Date().getDate()
        const { reminderDays } = get()
        if (!reminderDays.includes(today)) return false

        const key = `fintrack-notif-${new Date().getFullYear()}-${new Date().getMonth()}-${today}`
        if (localStorage.getItem(key)) return false

        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('📊 FinTrack Pro — Recordatorio', {
            body: `¡Hoy es día ${today}! Revisa y registra tus finanzas del mes.`,
            tag: `fintrack-day-${today}`,
            requireInteraction: true,
          })
          localStorage.setItem(key, '1')
          return true
        }
        return false
      },
    }),
    { name: 'fintrack-reminders' }
  )
)
