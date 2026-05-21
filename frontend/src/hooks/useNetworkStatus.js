import { useState, useEffect } from 'react'

export default function useNetworkStatus() {
  const [status, setStatus] = useState({
    online: navigator.onLine,
    bars: navigator.onLine ? 4 : 0,
    effectiveType: '4g',
    isSimulated: false,
  })

  useEffect(() => {
    const checkOverridesAndSet = () => {
      try {
        const simBars = localStorage.getItem('pokedex-sim-network-bars')
        if (simBars !== null) {
          const barsVal = Number(simBars)
          setStatus({
            online: barsVal > 0,
            bars: barsVal,
            effectiveType: 
              barsVal === 4 ? '4g' : 
              barsVal === 3 ? '3g' : 
              barsVal === 2 ? '2g' : 
              barsVal === 1 ? 'slow-2g' : 'offline',
            isSimulated: true,
          })
          return true
        }
      } catch (e) {}
      return false
    }

    const updateStatus = () => {
      if (checkOverridesAndSet()) return

      const isOnline = navigator.onLine
      let activeBars = 0

      if (isOnline) {
        activeBars = 4
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
        if (conn) {
          const type = conn.effectiveType
          if (type === 'slow-2g') activeBars = 1
          else if (type === '2g') activeBars = 2
          else if (type === '3g') activeBars = 3
          else if (type === '4g') activeBars = 4
        }
      }

      setStatus({
        online: isOnline,
        bars: activeBars,
        effectiveType: (navigator.connection && navigator.connection.effectiveType) || (isOnline ? '4g' : 'offline'),
        isSimulated: false,
      })
    }

    window.addEventListener('online', updateStatus)
    window.addEventListener('offline', updateStatus)

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    if (conn) {
      conn.addEventListener('change', updateStatus)
    }

    updateStatus()

    const handleSimUpdate = () => updateStatus()
    window.addEventListener('pokedex-sim-update', handleSimUpdate)

    return () => {
      window.removeEventListener('online', updateStatus)
      window.removeEventListener('offline', updateStatus)
      if (conn) {
        conn.removeEventListener('change', updateStatus)
      }
      window.removeEventListener('pokedex-sim-update', handleSimUpdate)
    }
  }, [])

  return status
}
