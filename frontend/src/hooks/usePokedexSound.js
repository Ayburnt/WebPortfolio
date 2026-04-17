import { useCallback, useRef, useState } from 'react'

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

  const audioCtxRef = useRef(null)
  const isMutedRef = useRef(isMuted)
  isMutedRef.current = isMuted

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

    scheduleTone(ctx, { frequency: 880, type: 'square', duration: 0.07, gain: 0.1, startDelay: 0 })
    scheduleTone(ctx, { frequency: 440, type: 'square', duration: 0.05, gain: 0.07, startDelay: 0.08 })
  }, [getCtx])

  /** Rising 3-note jingle — used when the warp transition fires */
  const playBegin = useCallback(() => {
    if (isMutedRef.current) return
    const ctx = getCtx()
    if (!ctx) return
    if (ctx.state === 'suspended') ctx.resume()

    scheduleTone(ctx, { frequency: 523, type: 'square', duration: 0.1, gain: 0.13, startDelay: 0 })
    scheduleTone(ctx, { frequency: 659, type: 'square', duration: 0.1, gain: 0.13, startDelay: 0.12 })
    scheduleTone(ctx, { frequency: 784, type: 'square', duration: 0.18, gain: 0.15, startDelay: 0.24 })
  }, [getCtx])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev
      try {
        localStorage.setItem(MUTE_STORAGE_KEY, String(next))
      } catch {
        // ignore storage errors
      }
      return next
    })
  }, [])

  return { playClick, playBegin, isMuted, toggleMute }
}

export default usePokedexSound
