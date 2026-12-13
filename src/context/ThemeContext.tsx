import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ThemeMode } from '../data/catalog';

interface ThemeContextValue {
  mode: ThemeMode;
  t: number;
  isDragging: boolean;
  prefersReducedMotion: boolean;
  collectionFilter: 'todos' | 'luz' | 'trevas';
  setCollectionFilter: (filter: 'todos' | 'luz' | 'trevas') => void;
  setMode: (mode: ThemeMode, syncFilter?: boolean) => void;
  setDragT: (nextT: number) => void;
  commitT: (finalT: number) => void;
  startDragging: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Non-linear surface curve:
 * - t in [0..0.34] maps smoothly down to 0 (Luz ivory/graphite)
 * - t = 0.5 (Crepúsculo) remains at 0.92 (rich dark twilight so body text has >12:1 contrast)
 * - t in [0.66..1] maps to 1 (Trevas deep obsidian)
 */
export function computeSurfaceT(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped <= 0.12) return 0;
  if (clamped <= 0.44) {
    const p = (clamped - 0.12) / 0.32;
    const smooth = p * p * (3 - 2 * p);
    return smooth * 0.92;
  }
  const p = (clamped - 0.44) / 0.56;
  return 0.92 + 0.08 * p;
}

export const MODE_TO_T: Record<ThemeMode, number> = {
  luz: 0,
  crepusculo: 0.5,
  trevas: 1,
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>('crepusculo');
  const [t, setT] = useState<number>(0.5);
  const [isDragging, setIsDragging] = useState(false);
  const [collectionFilter, setCollectionFilter] = useState<'todos' | 'luz' | 'trevas'>('todos');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const currentTRef = useRef(0.5);
  const animFrameRef = useRef<number | null>(null);

  const applyCssVars = useCallback((nextT: number) => {
    const clamped = Math.max(0, Math.min(1, nextT));
    currentTRef.current = clamped;
    const root = document.documentElement;
    root.style.setProperty('--t', clamped.toFixed(4));
    root.style.setProperty('--surface-t', computeSurfaceT(clamped).toFixed(4));
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    applyCssVars(0.5);
    return () => {
      mq.removeEventListener('change', update);
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, [applyCssVars]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  const animateToT = useCallback(
    (targetT: number) => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      if (prefersReducedMotion) {
        applyCssVars(targetT);
        setT(targetT);
        return;
      }

      const startT = currentTRef.current;
      const delta = targetT - startT;
      if (Math.abs(delta) < 0.002) {
        applyCssVars(targetT);
        setT(targetT);
        return;
      }

      const duration = 420;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = Math.max(0, now - startTime);
        const raw = Math.max(0, Math.min(1, elapsed / duration));
        // Cubic ease-out for calm physical settling
        const eased = 1 - Math.pow(1 - raw, 3);
        const value = Math.max(0, Math.min(1, startT + delta * eased));
        applyCssVars(value);
        setT(value);

        if (raw < 1) {
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          animFrameRef.current = null;
        }
      };

      animFrameRef.current = requestAnimationFrame(step);
    },
    [applyCssVars, prefersReducedMotion]
  );

  const setMode = useCallback(
    (nextMode: ThemeMode, syncFilter = true) => {
      setIsDragging(false);
      setModeState(nextMode);
      animateToT(MODE_TO_T[nextMode]);
      if (syncFilter) {
        if (nextMode === 'luz') setCollectionFilter('luz');
        else if (nextMode === 'trevas') setCollectionFilter('trevas');
        else setCollectionFilter('todos');
      }
    },
    [animateToT]
  );

  const startDragging = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    setIsDragging(true);
  }, []);

  const setDragT = useCallback(
    (nextT: number) => {
      const clamped = Math.max(0, Math.min(1, nextT));
      applyCssVars(clamped);
      setT(clamped);
      if (clamped <= 0.34) setModeState('luz');
      else if (clamped >= 0.66) setModeState('trevas');
      else setModeState('crepusculo');
    },
    [applyCssVars]
  );

  const commitT = useCallback(
    (finalT: number) => {
      setIsDragging(false);
      if (finalT <= 0.34) {
        setMode('luz', true);
      } else if (finalT >= 0.66) {
        setMode('trevas', true);
      } else {
        setMode('crepusculo', true);
      }
    },
    [setMode]
  );

  return (
    <ThemeContext.Provider
      value={{
        mode,
        t,
        isDragging,
        prefersReducedMotion,
        collectionFilter,
        setCollectionFilter,
        setMode,
        setDragT,
        commitT,
        startDragging,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
