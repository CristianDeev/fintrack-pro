<div align="center">

<br/>

```
███████╗██╗███╗   ██╗████████╗██████╗  █████╗  ██████╗██╗  ██╗    ██████╗ ██████╗  ██████╗
██╔════╝██║████╗  ██║╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██║ ██╔╝    ██╔══██╗██╔══██╗██╔═══██╗
█████╗  ██║██╔██╗ ██║   ██║   ██████╔╝███████║██║     █████╔╝     ██████╔╝██████╔╝██║   ██║
██╔══╝  ██║██║╚██╗██║   ██║   ██╔══██╗██╔══██║██║     ██╔═██╗     ██╔═══╝ ██╔══██╗██║   ██║
██║     ██║██║ ╚████║   ██║   ██║  ██║██║  ██║╚██████╗██║  ██╗    ██║     ██║  ██║╚██████╔╝
╚═╝     ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝    ╚═╝     ╚═╝  ╚═╝ ╚═════╝
```

### Control inteligente de tus finanzas personales

<br/>

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PHP](https://img.shields.io/badge/PHP-8.1-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://php.net/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-6ee7b7?style=for-the-badge)](LICENSE)

<br/>

</div>

---

## ✦ ¿Qué es FinTrack Pro?

**FinTrack Pro** es una aplicación web de gestión de finanzas personales construida con un stack moderno. Permite registrar ingresos y gastos, administrar múltiples tarjetas/cuentas, visualizar datos con gráficas interactivas y configurar recordatorios mensuales — todo con autenticación propia sobre XAMPP/MySQL.

> Proyecto desarrollado para aprender y demostrar integración fullstack: **React + PHP + MySQL + JWT**.

---

## ✦ Vista general

```
┌─────────────────────────────────────────────────────┐
│  Dashboard    │  Balance total: $4,804,400           │
│  ─────────────┼─────────────────────────────────────│
│  💳 Tarjetas  │  📊 Ingresos del mes  $5,950,000    │
│  💸 Movims.   │  📉 Gastos del mes    $1,145,600    │
│  📈 Gráficas  │  ⚖️  Balance          $4,804,400    │
│  📅 Historial │                                     │
│  🔔 Recordat. │  [Nequi] [Bancolombia] [MIO] [+]   │
└─────────────────────────────────────────────────────┘
```

---

## ✦ Funcionalidades

### 🔐 Autenticación
- Registro e inicio de sesión con **email y contraseña**
- Tokens **JWT** generados desde PHP, sin librerías externas
- Sesión persistida en `localStorage`
- Sincronización automática de datos con el servidor al iniciar sesión

### 💳 Gestión de Tarjetas
- Crear tarjetas **personalizadas** con nombre, ícono y color
- Ver saldo actual de cada cuenta
- Editar saldo manualmente
- Eliminar tarjeta junto con todos sus movimientos
- Vista detallada con estadísticas y categorías principales por tarjeta

### 💸 Movimientos
- Registrar **ingresos y egresos** con categoría, fecha y nota
- Editar o eliminar cualquier movimiento
- El saldo de la tarjeta se actualiza automáticamente
- **Búsqueda** en tiempo real por descripción o nota
- **Filtros** por tipo, tarjeta y categoría simultáneamente

### 📊 Gráficas interactivas
- 🥧 Gastos por categoría — **Pie chart**
- 💳 Gastos por tarjeta — **Pie chart**
- 📈 Evolución diaria del mes — **Line chart**
- 📊 Comparativa últimos 6 meses — **Bar chart**
- Navegación por mes con flechas

### 📅 Historial
- Navegación mes a mes
- Resumen de ingresos, gastos y balance
- Exportar a **PDF** con tabla profesional formateada
- Exportar a **CSV** compatible con Excel

### 🔔 Recordatorios inteligentes
- Seleccionar **cualquier día del mes** para recibir notificaciones
- Calendario visual con los 31 días para activar/desactivar con un clic
- Presets rápidos: inicio de mes, quincena, fin de mes
- Notificación de prueba para verificar que los permisos funcionen
- Una sola notificación por día, no repetitiva

---

## ✦ Stack tecnológico

| Capa | Tecnología | Propósito |
|---|---|---|
| Framework UI | **React 18** | Componentes reactivos |
| Build tool | **Vite 5** | Dev server + bundling ultrarrápido |
| Estilos | **Tailwind CSS 3** | Utilidades + dark theme nativo |
| Estado global | **Zustand** | Auth + finanzas + UI + recordatorios |
| Routing | **React Router 6** | Navegación SPA sin recargas |
| Gráficas | **Recharts** | Visualización de datos |
| HTTP | **Axios** | Llamadas al backend con interceptores |
| Fechas | **date-fns** | Manipulación y formateo de fechas |
| Iconos | **Lucide React** | Iconografía consistente |
| Exportación | **jsPDF + autotable** | Generación de PDF con tabla |
| Backend | **PHP 8.1** | API REST liviana |
| Base de datos | **MySQL 8** | Persistencia de usuarios y datos |
| Auth | **JWT manual** | Sin dependencias externas en PHP |
| Servidor local | **XAMPP** | Apache + MySQL |

---

## ✦ Instalación y configuración

### Requisitos previos

- [Node.js 18+](https://nodejs.org/)
- [XAMPP](https://www.apachefriends.org/) con Apache y MySQL activos

---

### 1 · Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/fintrack-pro.git
cd fintrack-pro
```

### 2 · Instalar dependencias del frontend

```bash
npm install
```

### 3 · Configurar la base de datos

Abre **phpMyAdmin** en `http://localhost/phpmyadmin`, crea una base de datos llamada `fintrack_pro` e importa el archivo:

```
backend/database.sql
```

### 4 · Configurar el backend

Copia la carpeta `backend/` a tu directorio de XAMPP:

```
C:/xampp/htdocs/fintrack-pro/backend/
```

Abre `backend/config/db.php` y ajusta las credenciales:

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');           // tu usuario MySQL
define('DB_PASS', '');               // vacía por defecto en XAMPP
define('DB_NAME', 'fintrack_pro');
define('JWT_SECRET', 'tu_clave_secreta_aqui'); // ¡cámbiala siempre!
```

### 5 · Levantar el proyecto

```bash
npm run dev
```

Abre `http://localhost:5173` en tu navegador, regístrate y empieza. ✅

---

## ✦ Estructura del proyecto

```
fintrack-pro/
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── 📁 ui/                # Button · Input · Modal · Toast · Badge · StatCard
│   │   ├── 📁 cards/             # WalletCard · AddCardButton · CardModal
│   │   ├── 📁 transactions/      # TxItem · TxList · TxModal
│   │   └── 📁 layout/            # AppShell — sidebar desktop + bottom nav mobile
│   │
│   ├── 📁 pages/
│   │   ├── Dashboard.jsx         # Vista principal con resumen general
│   │   ├── Movimientos.jsx       # Lista completa con búsqueda y filtros
│   │   ├── Graficas.jsx          # 4 gráficas interactivas con Recharts
│   │   ├── Historial.jsx         # Por mes + exportar PDF y CSV
│   │   ├── Tarjetas.jsx          # Gestión y estadísticas de tarjetas
│   │   ├── Recordatorios.jsx     # Configurar días de recordatorio
│   │   └── Auth.jsx              # Login + Registro
│   │
│   ├── 📁 store/
│   │   └── index.js              # useAuthStore · useFinanceStore · useUIStore · useReminderStore
│   │
│   ├── 📁 hooks/
│   │   └── useReminder.js        # Lógica de notificaciones del navegador
│   │
│   ├── 📁 lib/
│   │   ├── api.js                # Axios con token JWT automático en headers
│   │   └── utils.js              # fmtCOP · fmtDate · CATEGORIES · monthStats
│   │
│   ├── App.jsx                   # Rutas + modales globales + toast
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Tailwind base + estilos globales
│
├── 📁 backend/
│   ├── 📁 config/
│   │   ├── db.php                # Conexión PDO + helpers de respuesta
│   │   └── jwt.php               # createJWT · verifyJWT · requireAuth
│   ├── 📁 api/
│   │   ├── 📁 auth/
│   │   │   ├── login.php         # POST — autenticación
│   │   │   └── register.php      # POST — registro de usuario
│   │   └── 📁 data/
│   │       ├── sync.php          # POST — guardar datos del usuario
│   │       └── load.php          # GET  — cargar datos del usuario
│   └── database.sql              # Schema completo listo para importar
│
├── index.html
├── vite.config.js                # Proxy /api → XAMPP configurado
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✦ API endpoints

| Método | Endpoint | Auth requerida | Descripción |
|---|---|---|---|
| `POST` | `/api/auth/register.php` | ❌ | Registro de nuevo usuario |
| `POST` | `/api/auth/login.php` | ❌ | Login, devuelve JWT |
| `GET` | `/api/data/load.php` | ✅ | Carga tarjetas y movimientos |
| `POST` | `/api/data/sync.php` | ✅ | Sincroniza datos al servidor |

El token JWT viaja en el header de cada petición autenticada:

```
Authorization: Bearer <token>
```

---

## ✦ Arquitectura del estado

```
useAuthStore      →  usuario, token, login(), logout(), register()
useFinanceStore   →  cards[], transactions[], addTransaction(), deleteCard()...
useUIStore        →  modal activo, toast, openModal(), closeModal(), showToast()
useReminderStore  →  reminderDays[], toggleDay(), checkToday(), permission
```

Todos los stores usan **Zustand persist** — los datos sobreviven recargas. Al iniciar sesión, los datos se sincronizan automáticamente desde MySQL.

---

## ✦ Deploy en producción

```bash
# 1. Generar el build optimizado
npm run build

# 2. Subir dist/ a tu hosting estático (Netlify, Vercel, cPanel...)

# 3. Subir backend/ a tu hosting PHP

# 4. Actualizar la URL del proxy en vite.config.js
#    target: 'https://tu-dominio.com'

# 5. Reconstruir
npm run build
```

---

## ✦ Roadmap

- [ ] Toggle modo claro / oscuro
- [ ] Metas de ahorro por tarjeta con barra de progreso
- [ ] Transferencias entre tarjetas propias
- [ ] PWA — instalar como app nativa en el celular
- [ ] Soporte multi-moneda
- [ ] Reporte mensual automático por email

---

## ✦ Contribuir

¡Las contribuciones son bienvenidas! Para cambios grandes, abre un **issue** primero.

```bash
# 1. Fork del repositorio
# 2. Crea tu rama
git checkout -b feature/nueva-funcionalidad

# 3. Haz tus cambios y commitea
git commit -m "feat: descripción clara del cambio"

# 4. Push y Pull Request
git push origin feature/nueva-funcionalidad
```

---

## ✦ Licencia

Distribuido bajo la licencia **MIT**. Consulta el archivo [`LICENSE`](LICENSE) para más información.

---

<div align="center">

<br/>

Hecho con 💚 en Colombia 🇨🇴

**⭐ Si este proyecto te fue útil, dale una estrella — significa mucho**

<br/>

</div>
