import { useCallback, useRef, useState, useEffect } from 'react'

const MUTE_STORAGE_KEY = 'pokedex-muted'

/**
 * Schedules a tone on the Web Audio API context.
 * Uses the square wave oscillator for that classic Pokédex 8-bit feel.
 */
function scheduleTone(ctx, { frequency = 440, type = 'square', duration = 0.1, gain = 0.12, startDelay = 0 } = {}) {
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + startDelay)

  gainNode.gain.setValueAtTime(0, ctx.currentTime + startDelay)
  gainNode.gain.linearRampToValueAtTime(gain, ctx.currentTime + startDelay + 0.01)
  gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startDelay + duration)

  oscillator.start(ctx.currentTime + startDelay)
  oscillator.stop(ctx.currentTime + startDelay + duration + 0.02)
}

/**
 * Provides 8-bit Pokédex sound effects generated via Web Audio API.
 * No audio files required — everything is synthesized on the fly.
 *
 * Returns: { playClick, playBegin, isMuted, toggleMute }
 * - playClick  → short double-beep for button presses
 * - playBegin  → rising 3-note jingle for "Tap to Begin"
 * - isMuted    → current mute state (persisted to localStorage)
 * - toggleMute → flip the mute state
 */
function usePokedexSound() {
  const [isMuted, setIsMuted] = useState(() => {
    try {
      return localStorage.getItem(MUTE_STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })

  const [sfxVolume, setSfxVolume] = useState(() => {
    try {
      const stored = localStorage.getItem('pokedex-sfx-volume')
      return stored !== null ? Number(stored) : 50
    } catch {
      return 50
    }
  })

  const audioCtxRef = useRef(null)
  
  const isMutedRef = useRef(isMuted)
  isMutedRef.current = isMuted

  const sfxVolumeRef = useRef(sfxVolume)
  sfxVolumeRef.current = sfxVolume

  useEffect(() => {
    const handlePrefUpdate = (e) => {
      const { isMuted: nextMuted, sfxVolume: nextSfxVolume } = e.detail || {}
      if (nextMuted !== undefined) {
        setIsMuted(nextMuted)
      }
      if (nextSfxVolume !== undefined) {
        setSfxVolume(nextSfxVolume)
      }
    }
    window.addEventListener('pokedex-pref-update', handlePrefUpdate)
    return () => {
      window.removeEventListener('pokedex-pref-update', handlePrefUpdate)
    }
  }, [])

  const getCtx = useCallback(() => {
    if (audioCtxRef.current) return audioCtxRef.current
    const Ctor = window.AudioContext || window.webkitAudioContext
    if (!Ctor) return null
    audioCtxRef.current = new Ctor()
    return audioCtxRef.current
  }, [])

  /** Short double-beep — used on the "Tap to Begin" button click */
  const playClick = useCallback(() => {
    if (isMutedRef.current) return
    const ctx = getCtx()
    if (!ctx) return
    if (ctx.state === 'suspended') ctx.resume()

    const multiplier = sfxVolumeRef.current / 100
    scheduleTone(ctx, { frequency: 880, type: 'square', duration: 0.07, gain: 0.1 * multiplier, startDelay: 0 })
    scheduleTone(ctx, { frequency: 440, type: 'square', duration: 0.05, gain: 0.07 * multiplier, startDelay: 0.08 })
  }, [getCtx])

  /** Rising 3-note jingle — used when the warp transition fires */
  const playBegin = useCallback(() => {
    if (isMutedRef.current) return
    const ctx = getCtx()
    if (!ctx) return
    if (ctx.state === 'suspended') ctx.resume()

    const multiplier = sfxVolumeRef.current / 100
    scheduleTone(ctx, { frequency: 523, type: 'square', duration: 0.1, gain: 0.13 * multiplier, startDelay: 0 })
    scheduleTone(ctx, { frequency: 659, type: 'square', duration: 0.1, gain: 0.13 * multiplier, startDelay: 0.12 })
    scheduleTone(ctx, { frequency: 784, type: 'square', duration: 0.18, gain: 0.15 * multiplier, startDelay: 0.24 })
  }, [getCtx])

  /** Pokemon "Cry" - a descending digital sweep */
  const playCry = useCallback(() => {
    if (isMutedRef.current) return
    const ctx = getCtx()
    if (!ctx) return
    if (ctx.state === 'suspended') ctx.resume()

    const duration = 0.5
    const multiplier = sfxVolumeRef.current / 100

    const osc1 = ctx.createOscillator()
    const gain1 = ctx.createGain()
    osc1.type = 'sawtooth'
    osc1.frequency.setValueAtTime(350, ctx.currentTime)
    osc1.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + duration)
    
    gain1.gain.setValueAtTime(0.15 * multiplier, ctx.currentTime)
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    
    osc1.connect(gain1)
    gain1.connect(ctx.destination)
    
    const osc2 = ctx.createOscillator()
    const gain2 = ctx.createGain()
    osc2.type = 'square'
    osc2.frequency.setValueAtTime(600, ctx.currentTime)
    osc2.frequency.linearRampToValueAtTime(200, ctx.currentTime + duration)
    
    gain2.gain.setValueAtTime(0.1 * multiplier, ctx.currentTime)
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    
    osc2.connect(gain2)
    gain2.connect(ctx.destination)
    
    osc1.start(ctx.currentTime)
    osc2.start(ctx.currentTime)
    osc1.stop(ctx.currentTime + duration)
    osc2.stop(ctx.currentTime + duration)
  }, [getCtx])

  const playSave = useCallback(() => {
    if (isMutedRef.current) return
    const ctx = getCtx()
    if (!ctx) return
    if (ctx.state === 'suspended') ctx.resume()

    // Series of rapid beeps
    const beepDuration = 0.08
    const interval = 0.12
    const multiplier = sfxVolumeRef.current / 100
    for (let i = 0; i < 6; i++) {
      scheduleTone(ctx, { 
        frequency: 880 + (i * 110), // Rising pitch
        type: 'square', 
        duration: beepDuration, 
        gain: 0.08 * multiplier, 
        startDelay: i * interval 
      })
    }
  }, [getCtx])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev
      try {
        localStorage.setItem(MUTE_STORAGE_KEY, String(next))
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new CustomEvent('pokedex-pref-update', {
        detail: { isMuted: next }
      }))
      return next
    })
  }, [])

  return { playClick, playBegin, playCry, playSave, isMuted, toggleMute }
}

export default usePokedexSound
