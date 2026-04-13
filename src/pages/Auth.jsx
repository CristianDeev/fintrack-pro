import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useAuthStore } from '../store'

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-900/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Grid bg */}
      <div className="absolute inset-0 bg-grid-dark bg-grid opacity-60 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-4xl font-display font-black text-white tracking-tight">
            Fin<span className="text-accent">Track</span>
          </span>
          <span className="ml-2 text-sm font-mono text-white/20">Pro</span>
          <p className="text-white/40 font-body text-sm mt-2">{subtitle}</p>
        </div>

        {/* Card */}
        <div className="bg-dark-800/80 backdrop-blur-xl border border-dark-600 rounded-3xl p-8 shadow-modal">
          <h2 className="text-xl font-display font-bold text-white mb-6">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  )
}

// ─── Login ────────────────────────────────────────────────────
export function Login() {
  const navigate = useNavigate()
  const { login, isLoading, error, clearError, user } = useAuthStore()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPwd, setShowPwd] = useState(false)

  useEffect(() => { if (user) navigate('/') }, [user])
  useEffect(() => { clearError() }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    await login(form.email, form.password)
  }

  return (
    <AuthLayout title="Bienvenido de vuelta" subtitle="Control inteligente de tus finanzas">
      <form onSubmit={submit} className="flex flex-col gap-4">
        {error && (
          <div className="px-4 py-3 bg-danger/10 border border-danger/20 rounded-xl text-danger text-sm font-body">
            {error}
          </div>
        )}

        <Field label="Correo electrónico">
          <input
            type="email"
            autoComplete="email"
            placeholder="tu@correo.com"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            required
            className="input-auth"
          />
        </Field>

        <Field label="Contraseña">
          <div className="relative">
            <input
              type={showPwd ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => set('password', e.target.value)}
              required
              className="input-auth pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPwd(v => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
            >
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </Field>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3.5 rounded-xl bg-accent text-dark-950 font-display font-bold text-sm hover:bg-accent-dark active:scale-95 transition-all disabled:opacity-60 disabled:pointer-events-none flex items-center justify-center gap-2 shadow-glow"
        >
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          Iniciar sesión
        </button>

        <p className="text-center text-sm font-body text-white/40 mt-2">
          ¿No tienes cuenta?{' '}
          <Link to="/register" className="text-accent hover:text-accent-dark font-semibold transition-colors">
            Regístrate
          </Link>
        </p>
      </form>

      <style>{`
        .input-auth {
          width: 100%;
          padding: 12px 16px;
          border-radius: 12px;
          background: #1a1a2e;
          border: 1px solid #22223b;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          transition: all 0.2s;
          outline: none;
        }
        .input-auth:focus { border-color: rgba(110,231,183,0.5); background: #13131f; }
        .input-auth::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
    </AuthLayout>
  )
}

// ─── Register ─────────────────────────────────────────────────
export function Register() {
  const navigate = useNavigate()
  const { register, isLoading, error, clearError, user } = useAuthStore()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [localError, setLocalError] = useState('')

  useEffect(() => { if (user) navigate('/') }, [user])
  useEffect(() => { clearError() }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setLocalError('')
    if (form.password !== form.confirm) return setLocalError('Las contraseñas no coinciden')
    if (form.password.length < 6) return setLocalError('La contraseña debe tener al menos 6 caracteres')
    await register(form.name, form.email, form.password)
  }

  const anyError = localError || error

  return (
    <AuthLayout title="Crea tu cuenta" subtitle="Empieza a controlar tus finanzas hoy">
      <form onSubmit={submit} className="flex flex-col gap-4">
        {anyError && (
          <div className="px-4 py-3 bg-danger/10 border border-danger/20 rounded-xl text-danger text-sm font-body">
            {anyError}
          </div>
        )}

        <Field label="Nombre completo">
          <input type="text" autoComplete="name" placeholder="Juan Pérez" value={form.name}
            onChange={e => set('name', e.target.value)} required className="input-auth" />
        </Field>

        <Field label="Correo electrónico">
          <input type="email" autoComplete="email" placeholder="tu@correo.com" value={form.email}
            onChange={e => set('email', e.target.value)} required className="input-auth" />
        </Field>

        <Field label="Contraseña">
          <div className="relative">
            <input type={showPwd ? 'text' : 'password'} placeholder="Mínimo 6 caracteres" value={form.password}
              onChange={e => set('password', e.target.value)} required className="input-auth pr-12" />
            <button type="button" onClick={() => setShowPwd(v => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </Field>

        <Field label="Confirmar contraseña">
          <input type="password" placeholder="Repite la contraseña" value={form.confirm}
            onChange={e => set('confirm', e.target.value)} required className="input-auth" />
        </Field>

        <button type="submit" disabled={isLoading}
          className="w-full mt-2 py-3.5 rounded-xl bg-accent text-dark-950 font-display font-bold text-sm hover:bg-accent-dark active:scale-95 transition-all disabled:opacity-60 disabled:pointer-events-none flex items-center justify-center gap-2 shadow-glow">
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          Crear cuenta
        </button>

        <p className="text-center text-sm font-body text-white/40 mt-2">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-accent hover:text-accent-dark font-semibold transition-colors">
            Inicia sesión
          </Link>
        </p>
      </form>

      <style>{`
        .input-auth { width:100%; padding:12px 16px; border-radius:12px; background:#1a1a2e; border:1px solid #22223b; color:#fff; font-family:'DM Sans',sans-serif; font-size:14px; transition:all 0.2s; outline:none; }
        .input-auth:focus { border-color:rgba(110,231,183,0.5); background:#13131f; }
        .input-auth::placeholder { color:rgba(255,255,255,0.2); }
      `}</style>
    </AuthLayout>
  )
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-display font-semibold uppercase tracking-widest text-white/40">{label}</label>
      {children}
    </div>
  )
}
