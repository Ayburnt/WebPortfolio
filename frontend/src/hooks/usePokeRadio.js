/**
 * usePokeRadio.js
 *
 * Pokémon-style radio player using the HTML Audio API —
 * the same pattern as the App.jsx background music.
 *
 * Tracks are loaded from .webm and .ogg files in src/assets/.
 * Add more tracks by:
 *  1. Dropping a .webm/.ogg into src/assets/
 *  2. Adding an import + entry to TRACKS below.
 *
 * Current tracks:
 *  0 — Littleroot Town  (littleroot.webm)
 *  1 — Pallet Town      (pallet-town.webm)
 *  2 — Accumula Town    (accumula-town.webm)
 *  3 — Pokémon Center   (pokemon-center.ogg)
 */

import { useCallback, useRef, useState, useEffect } from 'react';
import littlerootSrc from '../assets/littleroot.webm';
import palletTownSrc from '../assets/pallet-town.webm';
import accumulaSrc from '../assets/accumula-town.webm';

// ─── Track list ───────────────────────────────────────────────────────────────
// To add a track: import the file above, then add an entry here.
const TRACKS = [
  { name: 'Littleroot Town', src: littlerootSrc },
  { name: 'Pallet Town', src: palletTownSrc },
  { name: 'Accumula Town', src: accumulaSrc },
];


// ─── Hook ────────────────────────────────────────────────────────────────────

export default function usePokeRadio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const audioRef = useRef(null); // active HTMLAudioElement
  const trackIdxRef = useRef(0);    // shadow ref for callbacks
  const isPlayingRef = useRef(false);

  // Keep refs in sync with state
  useEffect(() => { trackIdxRef.current = trackIndex; }, [trackIndex]);
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);

  /** Create (or swap) the Audio element for a given track index */
  const loadTrack = useCallback((idx) => {
    const track = TRACKS[idx];
    if (!track) return null;

    // Tear down previous audio cleanly
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current.load();
    }

    const audio = new Audio(track.src);
    audio.loop = true;
    audio.volume = 0.25;
    audioRef.current = audio;
    return audio;
  }, []);

  /** Play the current track */
  const play = useCallback(() => {
    let audio = audioRef.current;

    // First call: initialise with track 0
    if (!audio) {
      audio = loadTrack(trackIdxRef.current);
    }
    if (!audio) return;

    const promise = audio.play();
    if (promise !== undefined) {
      promise
        .then(() => setIsPlaying(true))
        .catch((e) => {
          if (e.name !== 'AbortError') console.warn('[PokeRadio] play blocked:', e.message);
        });
    }
  }, [loadTrack]);

  /** Pause the current track (keeps position) */
  const pause = useCallback(() => {
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      pause();
    } else {
      play();
    }
  }, [play, pause]);

  /** Switch to a different track index */
  const switchTo = useCallback((idx) => {
    const wasPlaying = isPlayingRef.current;
    const audio = loadTrack(idx);
    setTrackIndex(idx);
    setIsPlaying(false);

    if (wasPlaying && audio) {
      const promise = audio.play();
      if (promise !== undefined) {
        promise
          .then(() => setIsPlaying(true))
          .catch((e) => {
            if (e.name !== 'AbortError') console.warn('[PokeRadio] play blocked:', e.message);
          });
      }
    }
  }, [loadTrack]);

  const nextTrack = useCallback(() => {
    const next = (trackIdxRef.current + 1) % TRACKS.length;
    switchTo(next);
  }, [switchTo]);

  const prevTrack = useCallback(() => {
    const prev = (trackIdxRef.current - 1 + TRACKS.length) % TRACKS.length;
    switchTo(prev);
  }, [switchTo]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  return {
    isPlaying,
    trackIndex,
    trackName: TRACKS[trackIndex]?.name ?? '',
    totalTracks: TRACKS.length,
    togglePlay,
    nextTrack,
    prevTrack,
  };
}
