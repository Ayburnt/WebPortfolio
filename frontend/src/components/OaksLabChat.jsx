import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from 'react'
import useVisitorLog from '../hooks/useVisitorLog'
import { filterProfanity } from '../utils/profanityFilter'
import { getRelativeTime } from '../utils/relativeTime'
import '../assets/styles/oaksLab.css'

// ── Constants ─────────────────────────────────────────────────────────────
const TRAINER_SPRITES = [
  { id: 1,   name: 'Bulbasaur'  },
  { id: 4,   name: 'Charmander' },
  { id: 7,   name: 'Squirtle'   },
  { id: 25,  name: 'Pikachu'    },
  { id: 39,  name: 'Jigglypuff' },
  { id: 52,  name: 'Meowth'     },
  { id: 54,  name: 'Psyduck'    },
  { id: 94,  name: 'Gengar'     },
  { id: 133, name: 'Eevee'      },
  { id: 143, name: 'Snorlax'    },
  { id: 175, name: 'Togepi'     },
  { id: 258, name: 'Mudkip'     },
]

const REACTION_EMOJIS = ['❤️', '👍', '⚡', '🌟', '🔴']

const SPRITE_BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/'
const spriteUrl = (id) => `${SPRITE_BASE}${id}.gif`

const OAK_LINES = [
  'Hello there! Welcome to the world of Pokémon!',
  "My name is Oak — everyone calls me the Pokémon Prof!",
  'This is my lab\'s visitor log. Leave your mark, trainer!',
]

// ── Group consecutive messages by same trainer ───────────────────────────
function groupMessages(messages) {
  const groups = []
  for (const msg of messages) {
    const last = groups[groups.length - 1]
    if (last && last.trainer_name === msg.trainer_name && last.sprite_id === msg.sprite_id) {
      last.entries.push(msg)
    } else {
      groups.push({ trainer_name: msg.trainer_name, sprite_id: msg.sprite_id, entries: [msg] })
    }
  }
  return groups
}

// ── Component ─────────────────────────────────────────────────────────────
export default function OaksLabChat() {
  const {
    messages, reactions, newMessageIds,
    isLoading, isLoadingMore, hasMore, error,
    onlineCount, cooldownLeft,
    postMessage, addReaction, hasReacted, loadMore,
  } = useVisitorLog()

  // Trainer identity
  const [trainerName,    setTrainerName]    = useState(() => { try { return localStorage.getItem('oak-lab-trainer-name') || '' } catch { return '' } })
  const [selectedSprite, setSelectedSprite] = useState(() => { try { return Number(localStorage.getItem('oak-lab-sprite-id')) || 25 } catch { return 25 } })
  const [msgText,        setMsgText]        = useState('')
  const [isSending,      setIsSending]      = useState(false)
  const [sendFeedback,   setSendFeedback]   = useState(null)  // 'ok' | 'err' | null
  const [showPicker,     setShowPicker]     = useState(false)

  // Reaction picker: id of the message whose picker is open
  const [activeReactionMsg, setActiveReactionMsg] = useState(null)

  // Timestamp ticker (re-render every 30s to keep relative times fresh)
  const [timeTick, setTimeTick] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTimeTick(k => k + 1), 30_000)
    return () => clearInterval(t)
  }, [])

  // Oak typing animation
  const [oakLineIndex, setOakLineIndex] = useState(0)
  const [oakDisplayed, setOakDisplayed] = useState('')
  const [oakDone,      setOakDone]      = useState(false)

  useEffect(() => {
    if (oakDone) return
    const line = OAK_LINES[oakLineIndex]
    if (!line) { setOakDone(true); return }
    let i = 0
    setOakDisplayed('')
    const tick = setInterval(() => {
      i++
      setOakDisplayed(line.slice(0, i))
      if (i >= line.length) {
        clearInterval(tick)
        setTimeout(() => {
          oakLineIndex < OAK_LINES.length - 1
            ? setOakLineIndex(n => n + 1)
            : setOakDone(true)
        }, 1400)
      }
    }, 28)
    return () => clearInterval(tick)
  }, [oakLineIndex, oakDone])

  // Persist trainer prefs
  useEffect(() => { try { localStorage.setItem('oak-lab-trainer-name', trainerName)  } catch {} }, [trainerName])
  useEffect(() => { try { localStorage.setItem('oak-lab-sprite-id', String(selectedSprite)) } catch {} }, [selectedSprite])

  // ── Infinite scroll & scroll preservation ────────────────────────────────
  const feedRef          = useRef(null)
  const feedEndRef       = useRef(null)
  const scrollSaveRef    = useRef(null) // saved scrollHeight before loadMore
  const wasNearBottomRef = useRef(true) // auto-scroll only if user was near bottom

  // Before loadMore, capture scroll state; after messages update, restore it
  const handleLoadMore = useCallback(async () => {
    if (!feedRef.current || isLoadingMore || !hasMore) return
    scrollSaveRef.current = feedRef.current.scrollHeight
    await loadMore()
  }, [loadMore, isLoadingMore, hasMore])

  useLayoutEffect(() => {
    if (scrollSaveRef.current !== null && feedRef.current) {
      const diff = feedRef.current.scrollHeight - scrollSaveRef.current
      feedRef.current.scrollTop = diff
      scrollSaveRef.current = null
    }
  }, [messages])

  // Auto-scroll to bottom only when user was near the bottom
  useEffect(() => {
    if (wasNearBottomRef.current) {
      feedEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  // Track whether user is near bottom (so new messages auto-scroll)
  const handleFeedScroll = useCallback(() => {
    const feed = feedRef.current
    if (!feed) return
    const distFromBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight
    wasNearBottomRef.current = distFromBottom < 120
    // Trigger loadMore when within 80px of the top
    if (feed.scrollTop < 80 && hasMore && !isLoadingMore) {
      handleLoadMore()
    }
  }, [hasMore, isLoadingMore, handleLoadMore])

  // Close reaction picker on outside click
  useEffect(() => {
    if (!activeReactionMsg) return
    const handler = () => setActiveReactionMsg(null)
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [activeReactionMsg])

  // ── Send handler ──────────────────────────────────────────────────────────
  const handleSend = useCallback(async () => {
    if (isSending || cooldownLeft > 0 || !msgText.trim() || !trainerName.trim()) return
    setIsSending(true)
    const filtered = filterProfanity(msgText)
    const result   = await postMessage(trainerName, selectedSprite, filtered)
    setIsSending(false)
    if (result.success) {
      setMsgText('')
      setSendFeedback('ok')
    } else {
      setSendFeedback(result.reason === 'cooldown' ? 'cooldown' : 'err')
    }
    setTimeout(() => setSendFeedback(null), 2500)
  }, [isSending, cooldownLeft, msgText, trainerName, selectedSprite, postMessage])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  // ── Reaction handler ──────────────────────────────────────────────────────
  const handleReact = (e, messageId, emoji) => {
    e.stopPropagation()
    addReaction(messageId, emoji)
    setActiveReactionMsg(null)
  }

  const isOffline = error === 'offline'
  const grouped   = groupMessages(messages)

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="oaks-lab">

      {/* ── Header ── */}
      <div className="oak-header">
        <img
          src={spriteUrl(143)}
          alt="Snorlax"
          className="oak-header-pokemon"
          aria-hidden="true"
        />
        <div className="oak-header-text">
          <span className="oak-title">OAK'S LAB</span>
          <span className="oak-subtitle">VISITOR LOG</span>
        </div>

        {/* Online presence badge */}
        <div className="oak-online-badge" title={`${onlineCount} trainer${onlineCount !== 1 ? 's' : ''} online`}>
          <span className="oak-online-dot" aria-hidden="true" />
          <span className="oak-online-count">{onlineCount}</span>
          <span className="oak-online-label">online</span>
        </div>

        <div
          className={`oak-status-dot ${isOffline ? 'offline' : isLoading ? 'loading' : 'online'}`}
          title={isOffline ? 'Offline' : isLoading ? 'Connecting…' : 'Live'}
        />
      </div>

      {/* ── Oak speech bubble (typing animation) ── */}
      {!oakDone && (
        <div className="oak-speech" aria-live="polite">
          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
            className="oak-speech-avatar"
            alt="Oak's Pokémon"
          />
          <div className="oak-speech-bubble">
            <span className="oak-speech-text">
              {oakDisplayed}<span className="oak-cursor" aria-hidden="true">▋</span>
            </span>
          </div>
        </div>
      )}

      {/* ── Message Feed ── */}
      <div
        className="oak-feed"
        ref={feedRef}
        onScroll={handleFeedScroll}
        role="log"
        aria-live="polite"
        aria-label="Visitor messages"
      >
        {/* Load-more top indicator */}
        {isLoadingMore && (
          <div className="oak-load-more-indicator">
            <span className="oak-spinner" aria-hidden="true">◐</span> Loading earlier messages…
          </div>
        )}
        {hasMore && !isLoadingMore && (
          <button className="oak-load-more-btn" onClick={handleLoadMore}>
            ▲ Load earlier messages
          </button>
        )}

        {/* States */}
        {isLoading && (
          <div className="oak-state-msg">
            <span className="oak-spinner" aria-hidden="true">◐</span> Connecting to PC…
          </div>
        )}
        {isOffline && !isLoading && (
          <div className="oak-state-msg oak-offline">
            <div className="oak-offline-icon">📡</div>
            <p><strong>PC Link is down, trainer!</strong></p>
            <p className="oak-offline-hint">Set up Supabase in your <code>.env</code> to go live.</p>
          </div>
        )}
        {error === 'fetch' && !isLoading && (
          <div className="oak-state-msg oak-offline">
            <div className="oak-offline-icon">⚠️</div>
            <p><strong>Failed to reach the PC Box.</strong></p>
            <p className="oak-offline-hint">Check your Supabase credentials.</p>
          </div>
        )}
        {!isLoading && !error && messages.length === 0 && (
          <div className="oak-state-msg oak-empty">
            <img src={spriteUrl(54)} alt="Psyduck" className="oak-empty-sprite" />
            <p><strong>No entries yet, trainer!</strong></p>
            <p>Be the first to sign Oak's visitor log!</p>
          </div>
        )}

        {/* Message groups */}
        {!isLoading && !error && grouped.map((group, gi) => (
          <div key={`g-${gi}-${group.entries[0]?.id}`} className="oak-msg-group">
            <div className="oak-msg-group-header">
              <img
                src={spriteUrl(group.sprite_id)}
                alt={TRAINER_SPRITES.find(s => s.id === group.sprite_id)?.name || 'Pokémon'}
                className="oak-msg-avatar"
                loading="lazy"
              />
              <span className="oak-msg-trainer">{group.trainer_name}</span>
            </div>

            <div className="oak-msg-bubbles">
              {group.entries.map((msg) => {
                const msgReactions = reactions[msg.id] || {}
                const hasAnyReaction = Object.values(msgReactions).some(c => c > 0)
                const isNew = newMessageIds.has(msg.id)

                return (
                  <div
                    key={msg.id}
                    className={`oak-msg-bubble ${isNew ? 'oak-msg-new' : ''}`}
                  >
                    <div className="oak-msg-bubble-inner">
                      <span className="oak-msg-text">{msg.message}</span>
                      <span className="oak-msg-time" title={new Date(msg.created_at).toLocaleString()}>
                        {/* timeTick dependency causes refresh */ getRelativeTime(msg.created_at, timeTick)}
                      </span>
                    </div>

                    {/* ── Reaction bar ── */}
                    <div className="oak-msg-reaction-row">
                      {/* Existing reaction counts */}
                      {REACTION_EMOJIS.map(emoji => {
                        const count = msgReactions[emoji] || 0
                        if (!count) return null
                        const reacted = hasReacted(msg.id, emoji)
                        return (
                          <button
                            key={emoji}
                            className={`oak-reaction-chip ${reacted ? 'reacted' : ''}`}
                            onClick={(e) => handleReact(e, msg.id, emoji)}
                            title={`${count} reaction${count !== 1 ? 's' : ''}`}
                            aria-label={`${emoji} ${count}`}
                          >
                            {emoji} <span className="oak-reaction-count">{count}</span>
                          </button>
                        )
                      })}

                      {/* Add reaction button */}
                      <div className="oak-reaction-picker-wrap" onClick={e => e.stopPropagation()}>
                        <button
                          className="oak-add-reaction-btn"
                          onClick={() => setActiveReactionMsg(activeReactionMsg === msg.id ? null : msg.id)}
                          title="Add reaction"
                          aria-label="Add emoji reaction"
                        >
                          +
                        </button>
                        {activeReactionMsg === msg.id && (
                          <div className="oak-reaction-picker" role="listbox" aria-label="Choose a reaction">
                            {REACTION_EMOJIS.map(emoji => (
                              <button
                                key={emoji}
                                className={`oak-reaction-opt ${hasReacted(msg.id, emoji) ? 'reacted' : ''}`}
                                onClick={(e) => handleReact(e, msg.id, emoji)}
                                title={emoji}
                                aria-label={emoji}
                                role="option"
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        <div ref={feedEndRef} />
      </div>

      {/* ── Compose Area ── */}
      <div className="oak-compose">
        {/* Identity row */}
        <div className="oak-compose-identity">
          <div
            className="oak-avatar-pick"
            onClick={() => setShowPicker(v => !v)}
            title="Choose your Pokémon companion"
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && setShowPicker(v => !v)}
            aria-label="Choose trainer Pokémon"
          >
            <img src={spriteUrl(selectedSprite)} alt="Trainer sprite" className="oak-avatar-img" />
            <span className="oak-avatar-change">▼</span>
          </div>
          <input
            id="oak-trainer-name"
            className="oak-input oak-name-input"
            type="text"
            placeholder="Trainer name…"
            maxLength={20}
            value={trainerName}
            onChange={e => setTrainerName(e.target.value)}
            aria-label="Your trainer name"
          />
        </div>

        {/* Sprite picker grid */}
        {showPicker && (
          <div className="oak-sprite-picker" role="listbox" aria-label="Pick a Pokémon companion">
            {TRAINER_SPRITES.map(s => (
              <button
                key={s.id}
                className={`oak-sprite-option ${selectedSprite === s.id ? 'selected' : ''}`}
                onClick={() => { setSelectedSprite(s.id); setShowPicker(false) }}
                title={s.name}
                role="option"
                aria-selected={selectedSprite === s.id}
              >
                <img src={spriteUrl(s.id)} alt={s.name} loading="lazy" />
              </button>
            ))}
          </div>
        )}

        {/* Message input row */}
        <div className="oak-compose-row">
          <textarea
            id="oak-message-input"
            className="oak-input oak-msg-input"
            placeholder="Leave a message for the professor… (Enter to send)"
            maxLength={200}
            rows={2}
            value={msgText}
            onChange={e => setMsgText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isOffline || isSending || cooldownLeft > 0}
            aria-label="Your message"
          />
          <button
            id="oak-send-btn"
            className={`oak-send-btn${isSending ? ' sending' : ''}${sendFeedback === 'ok' ? ' ok' : ''}${sendFeedback === 'err' ? ' err' : ''}${cooldownLeft > 0 ? ' cooldown' : ''}`}
            onClick={handleSend}
            disabled={isOffline || isSending || cooldownLeft > 0 || !msgText.trim() || !trainerName.trim()}
            aria-label={cooldownLeft > 0 ? `Cooldown: ${cooldownLeft}s` : 'Send message'}
            title={cooldownLeft > 0 ? `Wait ${cooldownLeft}s` : 'Send (Enter)'}
          >
            {cooldownLeft > 0 ? cooldownLeft : isSending ? '…' : sendFeedback === 'ok' ? '✓' : sendFeedback === 'err' ? '✗' : '▶'}
          </button>
        </div>

        {/* Cooldown progress bar */}
        {cooldownLeft > 0 && (
          <div className="oak-cooldown-bar" aria-label={`Cooldown: ${cooldownLeft} seconds`}>
            <div
              className="oak-cooldown-fill"
              style={{ width: `${(cooldownLeft / 5) * 100}%` }}
            />
            <span className="oak-cooldown-text">COOLDOWN… {cooldownLeft}s</span>
          </div>
        )}

        <div className="oak-char-count">{msgText.length}/200</div>
      </div>
    </div>
  )
}
