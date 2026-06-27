import { useCallback, useRef, useState, useEffect } from 'react';
import littlerootSrc from '../assets/littleroot.webm';
import palletTownSrc from '../assets/pallet-town.webm';
import accumulaSrc from '../assets/accumula-town.webm';

// ─── Track list ───────────────────────────────────────────────────────────────
const TRACKS = [
  { name: 'Littleroot Town', src: littlerootSrc },
  { name: 'Pallet Town', src: palletTownSrc },
  { name: 'Accumula Town', src: accumulaSrc },
];

// ─── Hook ────────────────────────────────────────────────────────────────────

export default function usePokeRadio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const audioRef = useRef(null); // active HTMLAudioElement (reused)
  const trackIdxRef = useRef(0);    // shadow ref for callbacks
  const isPlayingRef = useRef(false);

  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);

  // Initialize the single audio element once on mount
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    audio.crossOrigin = 'anonymous';

    let savedVol = 50;
    let savedMuted = false;
    try {
      const vol = localStorage.getItem('pokedex-bgm-volume');
      if (vol !== null) savedVol = Number(vol);
      savedMuted = localStorage.getItem('pokedex-muted') === 'true';
    } catch {}

    audio.volume = (savedVol / 100) * 0.3; // scale by 0.3
    audio.muted = savedMuted;

    // Load initial track
    const initialTrack = TRACKS[0];
    if (initialTrack) {
      audio.src = initialTrack.src;
    }

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Update volume and muted state when preference updates are received
  useEffect(() => {
    const handlePrefUpdate = (e) => {
      const { bgmVolume: nextVol, isMuted: nextMuted } = e.detail || {};
      if (audioRef.current) {
        if (nextVol !== undefined) {
          audioRef.current.volume = (nextVol / 100) * 0.3;
        }
        if (nextMuted !== undefined) {
          audioRef.current.muted = nextMuted;
        }
      }
    };

    const handleReset = () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    };

    window.addEventListener('pokedex-pref-update', handlePrefUpdate);
    window.addEventListener('pokedex-reset', handleReset);
    return () => {
      window.removeEventListener('pokedex-pref-update', handlePrefUpdate);
      window.removeEventListener('pokedex-reset', handleReset);
    };
  }, []);

  // Keep refs in sync with state
  useEffect(() => { trackIdxRef.current = trackIndex; }, [trackIndex]);
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);

  /** Initialize Web Audio API components using a try-catch error boundary */
  const initAudioContext = useCallback(() => {
    if (audioContextRef.current) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64; // Low FFT size for simple bars (32 bins)
      
      analyserRef.current = analyser;
      audioContextRef.current = ctx;

      // Connect our single reusable audio element
      if (audioRef.current) {
        const source = ctx.createMediaElementSource(audioRef.current);
        source.connect(analyser);
        analyser.connect(ctx.destination);
        sourceRef.current = source;
      }
    } catch (e) {
      console.warn('[PokeRadio] Audio Context initialization failed:', e);
    }
  }, []);

  /** Load track by swapping the src of the single audio element */
  const loadTrack = useCallback((idx) => {
    const track = TRACKS[idx];
    if (!track || !audioRef.current) return null;

    audioRef.current.pause();
    audioRef.current.src = track.src;
    audioRef.current.load();

    return audioRef.current;
  }, []);

  /** Play the current track */
  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    initAudioContext();

    // Resume context if suspended (browser requirement)
    if (audioContextRef.current?.state === 'suspended') {
      audioContextRef.current.resume().catch(() => {});
    }

    const promise = audio.play();
    if (promise !== undefined) {
      promise
        .then(() => setIsPlaying(true))
        .catch((e) => {
          if (e.name !== 'AbortError') console.warn('[PokeRadio] play blocked:', e.message);
        });
    }
  }, [initAudioContext]);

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
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume().catch(() => {});
      }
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

  return {
    isPlaying,
    trackIndex,
    trackName: TRACKS[trackIndex]?.name ?? '',
    totalTracks: TRACKS.length,
    togglePlay,
    nextTrack,
    prevTrack,
    analyser: analyserRef.current,
  };
}
