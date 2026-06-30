// ── Pokémon-themed profanity filter ──────────────────────────────
// Bad words are replaced with funny Pokémon cries so the portfolio
// stays safe for recruiters while keeping the theme intact.

const POKE_CRIES = [
  'Pika!', 'Koffing!', 'Bulba!', 'Gengar!',
  'Wooper!', 'Magikarp!', 'Pichu!', 'Mudkip!',
  'Jigglypuff!', 'Snorlax!', 'Psyduck!', 'Togepi!',
]

// Common profanity list (kept short & maintainable)
const BAD_WORDS = [
  'fuck', 'fucker', 'fucking', 'f.u.c.k',
  'shit', 'bullshit',
  'ass', 'asshole', 'asses',
  'bitch', 'bitches',
  'cunt', 'cunts',
  'dick', 'dicks',
  'cock', 'cocks',
  'pussy', 'pussies',
  'whore', 'slut',
  'bastard',
  'damn',
  'piss',
  'crap',
  'nigger', 'nigga',
  'faggot', 'fag',
  'retard',
  'motherfucker',
]

function randomCry() {
  return POKE_CRIES[Math.floor(Math.random() * POKE_CRIES.length)]
}

/**
 * Replaces profanity in `text` with random Pokémon cries.
 * Uses word-boundary matching to avoid false positives (e.g. "class", "bass").
 */
export function filterProfanity(text) {
  if (!text) return text
  let result = text
  for (const word of BAD_WORDS) {
    // Escape any regex special chars in the word
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi')
    result = result.replace(regex, randomCry)
  }
  return result
}

/**
 * Returns true if the text contains any profanity (for UI hints).
 */
export function hasProfanity(text) {
  if (!text) return false
  return BAD_WORDS.some((word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`\\b${escaped}\\b`, 'i').test(text)
  })
}
