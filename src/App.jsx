import React, { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuthStore, useFinanceStore } from './store'
import { AppShell } from './components/layout/AppShell'
import { Toast } from './components/ui'
import { TxModal } from './components/transactions/TxModal'
import { CardModal, EditBalanceModal, DeleteCardModal } from './components/cards/CardModal'
import Dashboard    from './pages/Dashboard'
import Movimientos  from './pages/Movimientos'
import Graficas     from './pages/Graficas'
import Historial    from './pages/Historial'
import Tarjetas     from './pages/Tarjetas'
import { Login, Register } from './pages/Auth'

// Guard: requires auth
function PrivateRoute({ children }) {
  const { user } = useAuthStore()
  if (!user) return <Navigate to="/login" replace />
  return children
}

// Guard: already logged in
function PublicRoute({ children }) {
  const { user } = useAuthStore()
  if (user) return <Navigate to="/" replace />
  return children
}

function AppContent() {
  const { loadFromServer } = useFinanceStore()
  const { user } = useAuthStore()
  const location = useLocation()

  // Load server data on auth
  useEffect(() => {
    if (user) loadFromServer()
  }, [user])

  return (
    <>
      <Routes>
        {/* Public */}
        <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

        {/* Private — wrapped in AppShell */}
        <Route path="/" element={<PrivateRoute><AppShell><Dashboard /></AppShell></PrivateRoute>} />
        <Route path="/movimientos" element={<PrivateRoute><AppShell><Movimientos /></AppShell></PrivateRoute>} />
        <Route path="/graficas"    element={<PrivateRoute><AppShell><Graficas /></AppShell></PrivateRoute>} />
        <Route path="/historial"   element={<PrivateRoute><AppShell><Historial /></AppShell></PrivateRoute>} />
        <Route path="/tarjetas"    element={<PrivateRoute><AppShell><Tarjetas /></AppShell></PrivateRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global modals */}
      <TxModal />
      <CardModal />
      <EditBalanceModal />
      <DeleteCardModal />

      {/* Global toast */}
      <Toast />
    </>
  )
}

export default function App() {
  return <AppContent />
}
