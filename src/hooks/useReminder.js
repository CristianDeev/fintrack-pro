import { useEffect, useRef } from 'react'

export function useReminder() {
  const checked = useRef(false)

  useEffect(() => {
    if (checked.current) return
    checked.current = true

    const checkAndNotify = () => {
      const now = new Date()
      if (now.getDate() !== 4) return
      const key = `fintrack-notif-${now.getFullYear()}-${now.getMonth()}`
      if (localStorage.getItem(key)) return

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('📊 FinTrack Pro — Revisión mensual', {
          body: '¡Hoy es día 4! Revisa tus finanzas y registra tus movimientos.',
          icon: '/icon.png',
          badge: '/icon.png',
          tag: 'fintrack-day4',
          requireInteraction: true,
        })
        localStorage.setItem(key, '1')
      }
    }

    checkAndNotify()

    // Check again every minute (in case page was open since before 00:00)
    const interval = setInterval(checkAndNotify, 60_000)
    return () => clearInterval(interval)
  }, [])

  const requestPermission = async () => {
    if (!('Notification' in window)) return 'unsupported'
    const result = await Notification.requestPermission()
    if (result === 'granted') {
      // Schedule via Service Worker if available
      if ('serviceWorker' in navigator) {
        try {
          const reg = await navigator.serviceWorker.ready
          // Show confirmation notification
          reg.showNotification('✅ FinTrack Pro', {
            body: 'Recibirás el recordatorio cada día 4 del mes.',
            tag: 'fintrack-setup',
          })
        } catch (_) {}
      }
    }
    return result
  }

  return { requestPermission, permission: 'Notification' in window ? Notification.permission : 'unsupported' }
}
