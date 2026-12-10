import { useRef, useCallback } from 'react';

export const useHUDSound = () => {
  const audioCtx = useRef<AudioContext | null>(null);
  const lastPlay = useRef<{ frequency: number; at: number } | null>(null);
  const lastVibrate = useRef(0);

  // HUD audio is ON unless the visitor explicitly turns it off (e.g. on mobile).
  const isEnabled = () => {
    return localStorage.getItem('portfolio_sound_enabled') !== 'false';
  };

  const isVibrationEnabled = () => {
    return localStorage.getItem('portfolio_hud_vibration') !== 'false';
  };

  // Short haptic tap on touch devices, alongside the audio feedback.
  const vibrate = useCallback((duration: number = 15) => {
    if (!isVibrationEnabled()) return;
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    if (!window.matchMedia?.('(pointer: coarse)').matches) return;
    const now = Date.now();
    if (now - lastVibrate.current < 80) return;
    lastVibrate.current = now;
    try {
      navigator.vibrate(duration);
    } catch {
      // Vibration is best-effort and unsupported on some browsers.
    }
  }, []);

  const playSound = useCallback((frequency: number, type: OscillatorType = 'sine', duration: number = 0.1, volume: number = 0.05) => {
    if (!isEnabled()) return;

    // Avoid double audio when a component handler and the global click listener fire together.
    const now = Date.now();
    if (lastPlay.current && lastPlay.current.frequency === frequency && now - lastPlay.current.at < 80) return;
    lastPlay.current = { frequency, at: now };

    vibrate(frequency === 440 ? 15 : 8);

    try {
      if (!audioCtx.current) {
        audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      if (audioCtx.current.state === 'suspended') {
        audioCtx.current.resume();
      }

      const osc = audioCtx.current.createOscillator();
      const gain = audioCtx.current.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, audioCtx.current.currentTime);
      
      // Pitch slide for "tech" feel
      osc.frequency.exponentialRampToValueAtTime(frequency * 0.5, audioCtx.current.currentTime + duration);

      gain.gain.setValueAtTime(volume, audioCtx.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.current.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.current.destination);

      osc.start();
      osc.stop(audioCtx.current.currentTime + duration);
    } catch (e) {
      // Audio might be blocked by browser policy until first interaction
    }
  }, [vibrate]);

  const playHover = useCallback(() => playSound(880, 'sine', 0.05, 0.02), [playSound]);
  const playClick = useCallback(() => playSound(440, 'square', 0.1, 0.03), [playSound]);
  const playError = useCallback(() => playSound(220, 'sawtooth', 0.3, 0.05), [playSound]);

  return { playHover, playClick, playError, vibrate };
};
