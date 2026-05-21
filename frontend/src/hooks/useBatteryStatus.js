import { useState, useEffect } from 'react'

export default function useBatteryStatus() {
  const [batteryState, setBatteryState] = useState({
    charging: false,
    level: 1.0,
    isSupported: true,
    isSimulated: false,
  })

  useEffect(() => {
    const checkOverridesAndSet = (liveBattery) => {
      try {
        const simBattery = localStorage.getItem('pokedex-sim-battery')
        const simCharging = localStorage.getItem('pokedex-sim-charging')
        
        if (simBattery !== null) {
          setBatteryState({
            charging: simCharging === 'true',
            level: Number(simBattery),
            isSupported: true,
            isSimulated: true,
          })
          return true
        }
      } catch (e) {}
      
      if (liveBattery) {
        setBatteryState({
          charging: liveBattery.charging,
          level: liveBattery.level,
          isSupported: true,
          isSimulated: false,
        })
        return true
      }
      return false
    }

    if (!navigator.getBattery) {
      const hasOverride = checkOverridesAndSet(null)
      if (!hasOverride) {
        setBatteryState(prev => ({ ...prev, isSupported: false }))
      }
      
      const handleSimUpdate = () => checkOverridesAndSet(null)
      window.addEventListener('pokedex-sim-update', handleSimUpdate)
      return () => window.removeEventListener('pokedex-sim-update', handleSimUpdate)
    }

    let batteryObj = null

    const updateBattery = () => {
      checkOverridesAndSet(batteryObj)
    }

    navigator.getBattery()
      .then((bat) => {
        batteryObj = bat
        updateBattery()

        bat.addEventListener('chargingchange', updateBattery)
        bat.addEventListener('levelchange', updateBattery)
      })
      .catch((err) => {
        console.warn('Battery status API not accessible:', err)
        const hasOverride = checkOverridesAndSet(null)
        if (!hasOverride) {
          setBatteryState(prev => ({ ...prev, isSupported: false }))
        }
      })

    const handleSimUpdate = () => checkOverridesAndSet(batteryObj)
    window.addEventListener('pokedex-sim-update', handleSimUpdate)

    return () => {
      if (batteryObj) {
        batteryObj.removeEventListener('chargingchange', updateBattery)
        batteryObj.removeEventListener('levelchange', updateBattery)
      }
      window.removeEventListener('pokedex-sim-update', handleSimUpdate)
    }
  }, [])

  return batteryState
}
