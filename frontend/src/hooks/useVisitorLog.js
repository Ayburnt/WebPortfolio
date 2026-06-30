import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { supabase, isSupabaseConfigured } from '../config/supabase'

const TABLE      = 'visitor_log'
const REACT_TBL  = 'message_reactions'
const PAGE_SIZE  = 20
const COOLDOWN_S = 5   // seconds between posts

// ── Stable session ID (survives re-renders, persists across tabs) ──────────
function getSessionId() {
  try {
    let id = localStorage.getItem('oak-session-id')
    if (!id) {
      id = `trainer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      localStorage.setItem('oak-session-id', id)
    }
    return id
  } catch {
    return `trainer-${Math.random().toString(36).slice(2)}`
  }
}

export default function useVisitorLog() {
  const [messages,      setMessages]      = useState([])
  const [reactions,     setReactions]     = useState({}) // { [msgId]: { [emoji]: count } }
  const [newMessageIds, setNewMessageIds] = useState(new Set())
  const [isLoading,     setIsLoading]     = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [hasMore,       setHasMore]       = useState(false)
  const [error,         setError]         = useState(null)
  const [onlineCount,   setOnlineCount]   = useState(1)
  const [cooldownLeft,  setCooldownLeft]  = useState(0)

  const rtChannelRef      = useRef(null)
  const presenceChannelRef = useRef(null)
  const cooldownTimerRef  = useRef(null)
  const oldestCreatedAt   = useRef(null)
  const sessionId = useMemo(getSessionId, [])

  // ── Fetch reactions for a set of message IDs ──────────────────────────────
  const fetchReactions = useCallback(async (messageIds) => {
    if (!isSupabaseConfigured || !messageIds.length) return
    try {
      const { data } = await supabase
        .from(REACT_TBL)
        .select('message_id, emoji')
        .in('message_id', messageIds)
      if (!data) return
      const map = {}
      data.forEach(({ message_id, emoji }) => {
        if (!map[message_id]) map[message_id] = {}
        map[message_id][emoji] = (map[message_id][emoji] || 0) + 1
      })
      setReactions(prev => ({ ...prev, ...map }))
    } catch (err) {
      console.warn('[useVisitorLog] fetchReactions error', err)
    }
  }, [])

  // ── Initial fetch (latest PAGE_SIZE messages) ─────────────────────────────
  const fetchInitial = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setIsLoading(false)
      setError('offline')
      return
    }
    try {
      const { data, error: e } = await supabase
        .from(TABLE)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(PAGE_SIZE)
      if (e) throw e

      const msgs = (data || []).reverse()
      setMessages(msgs)
      setHasMore((data || []).length === PAGE_SIZE)
      if (msgs.length) oldestCreatedAt.current = msgs[0].created_at
      setError(null)
      if (msgs.length) fetchReactions(msgs.map(m => m.id))
    } catch (err) {
      console.error('[useVisitorLog] fetchInitial error:', err)
      setError('fetch')
    } finally {
      setIsLoading(false)
    }
  }, [fetchReactions])

  // ── Load older messages (scroll-to-top pagination) ────────────────────────
  const loadMore = useCallback(async () => {
    if (!isSupabaseConfigured || isLoadingMore || !hasMore || !oldestCreatedAt.current) return
    setIsLoadingMore(true)
    try {
      const { data, error: e } = await supabase
        .from(TABLE)
        .select('*')
        .order('created_at', { ascending: false })
        .lt('created_at', oldestCreatedAt.current)
        .limit(PAGE_SIZE)
      if (e) throw e

      const older = (data || []).reverse()
      setMessages(prev => [...older, ...prev])
      setHasMore((data || []).length === PAGE_SIZE)
      if (older.length) oldestCreatedAt.current = older[0].created_at
      if (older.length) fetchReactions(older.map(m => m.id))
    } catch (err) {
      console.error('[useVisitorLog] loadMore error:', err)
    } finally {
      setIsLoadingMore(false)
    }
  }, [isLoadingMore, hasMore, fetchReactions])

  // ── Real-time subscriptions + Presence ───────────────────────────────────
  useEffect(() => {
    fetchInitial()
    if (!isSupabaseConfigured) return

    // ① Messages + reactions realtime channel
    rtChannelRef.current = supabase
      .channel('oak_rt_channel')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: TABLE },
        (payload) => {
          setMessages(prev => {
            if (prev.some(m => m.id === payload.new.id)) return prev
            return [...prev, payload.new]
          })
          // Mark as "new" for entrance animation (removed after 900ms)
          setNewMessageIds(prev => new Set([...prev, payload.new.id]))
          setTimeout(() => {
            setNewMessageIds(prev => {
              const next = new Set(prev); next.delete(payload.new.id); return next
            })
          }, 900)
        }
      )
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: REACT_TBL },
        (payload) => {
          const { message_id, emoji } = payload.new
          setReactions(prev => ({
            ...prev,
            [message_id]: {
              ...(prev[message_id] || {}),
              [emoji]: ((prev[message_id]?.[emoji]) || 0) + 1,
            },
          }))
        }
      )
      .subscribe()

    // ② Presence channel — tracks online trainers count
    presenceChannelRef.current = supabase
      .channel('oak_presence')
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannelRef.current.presenceState()
        const count = Object.values(state).flat().length
        setOnlineCount(Math.max(1, count))
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await presenceChannelRef.current.track({
            session: sessionId,
            at: new Date().toISOString(),
          })
        }
      })

    return () => {
      if (rtChannelRef.current)       supabase.removeChannel(rtChannelRef.current)
      if (presenceChannelRef.current) supabase.removeChannel(presenceChannelRef.current)
      if (cooldownTimerRef.current)   clearInterval(cooldownTimerRef.current)
    }
  }, [fetchInitial, sessionId])

  // ── Post a message ────────────────────────────────────────────────────────
  const postMessage = useCallback(async (trainerName, spriteId, message) => {
    if (!isSupabaseConfigured) return { success: false, reason: 'offline' }
    if (cooldownLeft > 0)       return { success: false, reason: 'cooldown' }

    const trimName = trainerName.trim().slice(0, 20)
    const trimMsg  = message.trim().slice(0, 200)
    if (!trimName || !trimMsg) return { success: false, reason: 'empty' }

    try {
      const { error: e } = await supabase.from(TABLE).insert([{
        trainer_name: trimName,
        sprite_id:    spriteId,
        message:      trimMsg,
      }])
      if (e) throw e

      // Start cooldown
      setCooldownLeft(COOLDOWN_S)
      cooldownTimerRef.current = setInterval(() => {
        setCooldownLeft(prev => {
          if (prev <= 1) { clearInterval(cooldownTimerRef.current); return 0 }
          return prev - 1
        })
      }, 1000)

      return { success: true }
    } catch (err) {
      console.error('[useVisitorLog] postMessage error:', err)
      return { success: false, reason: 'error' }
    }
  }, [cooldownLeft])

  // ── Add an emoji reaction ─────────────────────────────────────────────────
  const addReaction = useCallback(async (messageId, emoji) => {
    if (!isSupabaseConfigured) return
    // Guard: one reaction per emoji per message per session (localStorage)
    const key = `oak-rx-${messageId}-${emoji}`
    try {
      if (localStorage.getItem(key)) return   // already reacted
      localStorage.setItem(key, '1')
    } catch {}

    try {
      await supabase.from(REACT_TBL).insert([{ message_id: messageId, emoji }])
    } catch (err) {
      console.warn('[useVisitorLog] addReaction error:', err)
      // Revert localStorage if insert failed
      try { localStorage.removeItem(key) } catch {}
    }
  }, [])

  // ── Check if this session reacted ────────────────────────────────────────
  const hasReacted = useCallback((messageId, emoji) => {
    try {
      return !!localStorage.getItem(`oak-rx-${messageId}-${emoji}`)
    } catch { return false }
  }, [])

  return {
    messages,
    reactions,
    newMessageIds,
    isLoading,
    isLoadingMore,
    hasMore,
    error,
    onlineCount,
    cooldownLeft,
    postMessage,
    addReaction,
    hasReacted,
    loadMore,
    refetch: fetchInitial,
  }
}
