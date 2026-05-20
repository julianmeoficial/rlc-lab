"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";
import {
  unlockAudio,
  playHoverSound,
  playClickSound,
  playTransitionSound,
  startAmbientLoop,
  stopAmbientLoop,
} from "@/lib/audio/landingSounds";

const STORAGE_KEY = "rlc-landing-muted";
const MUTE_CHANGE_EVENT = "rlc-landing-mute-change";

function getMutedSnapshot(): boolean {
  return sessionStorage.getItem(STORAGE_KEY) === "true";
}

function getServerMutedSnapshot(): boolean {
  return true;
}

function subscribeMuted(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener(MUTE_CHANGE_EVENT, handler);
  return () => window.removeEventListener(MUTE_CHANGE_EVENT, handler);
}

function notifyMuteChange() {
  window.dispatchEvent(new Event(MUTE_CHANGE_EVENT));
}

export function useLandingAudio() {
  const muted = useSyncExternalStore(
    subscribeMuted,
    getMutedSnapshot,
    getServerMutedSnapshot
  );
  const [unlocked, setUnlocked] = useState(false);

  const startAmbient = useCallback(async () => {
    if (muted || prefersReducedMotion()) return;
    await unlockAudio();
    setUnlocked(true);
    startAmbientLoop();
  }, [muted]);

  const stopAmbient = useCallback(() => {
    stopAmbientLoop();
  }, []);

  const ensureUnlocked = useCallback(async () => {
    if (!unlocked) {
      await unlockAudio();
      setUnlocked(true);
    }
  }, [unlocked]);

  const toggleMute = useCallback(() => {
    const next = !getMutedSnapshot();
    sessionStorage.setItem(STORAGE_KEY, String(next));
    notifyMuteChange();
    if (next) {
      stopAmbientLoop();
    } else {
      void unlockAudio().then(() => {
        setUnlocked(true);
        startAmbientLoop();
      });
    }
  }, []);

  const playHover = useCallback(async () => {
    if (muted) return;
    await ensureUnlocked();
    playHoverSound();
  }, [muted, ensureUnlocked]);

  const playClick = useCallback(async () => {
    if (muted) return;
    await ensureUnlocked();
    playClickSound();
  }, [muted, ensureUnlocked]);

  const playTransition = useCallback(async () => {
    if (muted) return;
    await ensureUnlocked();
    playTransitionSound();
  }, [muted, ensureUnlocked]);

  useEffect(() => {
    return () => {
      stopAmbientLoop(0.2);
    };
  }, []);

  return {
    muted,
    hydrated: true,
    unlocked,
    toggleMute,
    playHover,
    playClick,
    playTransition,
    ensureUnlocked,
    startAmbient,
    stopAmbient,
  };
}
