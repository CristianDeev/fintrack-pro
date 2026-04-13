# FinTrack Pro 💳

> Control inteligente de finanzas personales — React 18 + Vite + Tailwind CSS + PHP + MySQL

---

## 🚀 Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Frontend | React 18 + Vite |
| Estilos | Tailwind CSS v3 |
| Estado | Zustand (persistido en localStorage) |
| Routing | React Router v6 |
| Gráficas | Recharts |
| Exportación | jsPDF + jspdf-autotable |
| Backend | PHP 8+ |
| Base de datos | MySQL (XAMPP) |
| Auth | JWT hecho a mano (sin dependencias externas) |

---

## ⚙️ Instalación

### 1. Frontend (Node.js)

```bash
# Clona o copia el proyecto
cd fintrack-pro

# Instala dependencias
npm install

# Desarrollo local
npm run dev

# Build para producción
npm run build
```

### 2. Backend (XAMPP)

1. Copia la carpeta `backend/` dentro de:
   ```
   C:/xampp/htdocs/fintrack-pro/backend/
   ```

2. Abre **phpMyAdmin** (`http://localhost/phpmyadmin`) y ejecuta el archivo:
   ```
   backend/database.sql
   ```

3. Edita `backend/config/db.php` con tus credenciales:
   ```php
   define('DB_USER', 'root');   // tu usuario
   define('DB_PASS', '');       // tu contraseña (vacío por defecto en XAMPP)
   define('JWT_SECRET', 'cambia_esto_en_produccion');
   ```

4. El proxy de Vite ya está configurado — las llamadas a `/api/*` se redirigen a:
   ```
   http://localhost/fintrack-pro/backend/api/*
   ```

---

## 📁 Estructura del proyecto

```
fintrack-pro/
├── src/
│   ├── components/
│   │   ├── ui/           # Button, Input, Modal, Toast, Badge, StatCard
│   │   ├── cards/        # WalletCard, AddCardButton, CardModal
│   │   ├── transactions/ # TxItem, TxList, TxModal
│   │   └── layout/       # AppShell (sidebar + bottom nav)
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Movimientos.jsx
│   │   ├── Graficas.jsx
│   │   ├── Historial.jsx
│   │   ├── Tarjetas.jsx
│   │   └── Auth.jsx      # Login + Register
│   ├── store/
│   │   └── index.js      # Zustand: useAuthStore, useFinanceStore, useUIStore
│   ├── hooks/
│   │   └── useReminder.js
│   ├── lib/
│   │   ├── api.js         # Axios con token automático
│   │   └── utils.js       # fmtCOP, fmtDate, CATEGORIES, etc.
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── config/
│   │   ├── db.php         # Conexión PDO + helpers
│   │   └── jwt.php        # createJWT / verifyJWT / requireAuth
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login.php
│   │   │   └── register.php
│   │   └── data/
│   │       ├── sync.php   # Guarda datos del usuario
│   │       └── load.php   # Carga datos del usuario
│   └── database.sql
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✨ Funcionalidades

- 🔐 **Login / Registro** con JWT y MySQL
- 💳 **Tarjetas personalizadas** — nombre, ícono, color, saldo
- 💸 **Movimientos** — ingresos y gastos con categoría, fecha, nota
- ✏️ **Editar / Eliminar** movimientos y tarjetas
- 🔍 **Búsqueda y filtros** por tipo, tarjeta y categoría
- 📊 **4 gráficas interactivas** con Recharts
- 📅 **Historial por mes** con navegación
- ⬇️ **Exportar PDF y CSV** del historial
- 🔔 **Recordatorio día 4** con Notifications API
- ☁️ **Sincronización** con servidor (XAMPP)
- 📱 **Responsive** — sidebar en desktop, bottom nav en mobile
- 🌑 **Dark theme** nativo

---

## 🔔 Recordatorio del Día 4

El sistema usa la **Notifications API** nativa del navegador:
- Al hacer login, se solicitan permisos
- Cada vez que el usuario abre la app en día 4, se envía una notificación
- Se guarda en localStorage para no repetir en el mismo mes

---

## 🛠️ Variables a personalizar

| Archivo | Variable | Descripción |
|---|---|---|
| `backend/config/db.php` | `DB_USER`, `DB_PASS` | Credenciales MySQL |
| `backend/config/db.php` | `JWT_SECRET` | Clave secreta JWT (cámbiala) |
| `vite.config.js` | `target` | URL del backend en producción |

---

## 📦 Deploy en producción

1. Ejecuta `npm run build` — genera `dist/`
2. Sube `dist/` a tu hosting (Netlify, Vercel, cPanel...)
3. Sube `backend/` al hosting PHP
4. Actualiza `vite.config.js` con la URL real del backend
5. Reconstruye el frontend

---

*Hecho con ❤️ — FinTrack Pro*
