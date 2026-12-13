import React, { useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { DialEmblem } from './CarboniEmblem';
import './HeroTwilight.css';

export const HeroTwilight: React.FC = () => {
  const { mode, t, isDragging, startDragging, setDragT, commitT, setMode } = useTheme();
  const railRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    startT: number;
    axisLocked: 'none' | 'horizontal' | 'vertical';
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startT: 0.5,
    axisLocked: 'none',
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    // Allow right/middle click to do nothing
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startT: t,
      axisLocked: e.pointerType === 'mouse' ? 'horizontal' : 'none',
    };

    if (e.pointerType === 'mouse') {
      e.currentTarget.setPointerCapture(e.pointerId);
      startDragging();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    // On touch devices, wait to see if user intends vertical page scroll vs horizontal drag
    if (state.axisLocked === 'none') {
      if (Math.abs(dy) > 7 && Math.abs(dy) > Math.abs(dx)) {
        state.axisLocked = 'vertical';
        state.active = false;
        return;
      }
      if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        state.axisLocked = 'horizontal';
        e.currentTarget.setPointerCapture(e.pointerId);
        startDragging();
      } else {
        return;
      }
    }

    if (state.axisLocked !== 'horizontal') return;

    const railWidth = railRef.current?.getBoundingClientRect().width || 280;
    const deltaT = dx / railWidth;
    setDragT(state.startT + deltaT);
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;
    state.active = false;

    if (state.axisLocked === 'horizontal') {
      const railWidth = railRef.current?.getBoundingClientRect().width || 280;
      const dx = e.clientX - state.startX;
      commitT(Math.max(0, Math.min(1, state.startT + dx / railWidth)));
    }
  };

  const handleRailClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!railRef.current) return;
    const rect = railRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (ratio <= 0.34) setMode('luz', true);
    else if (ratio >= 0.66) setMode('trevas', true);
    else setMode('crepusculo', true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (mode === 'trevas') setMode('crepusculo', true);
      else setMode('luz', true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (mode === 'luz') setMode('crepusculo', true);
      else setMode('trevas', true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setMode('luz', true);
    } else if (e.key === 'End') {
      e.preventDefault();
      setMode('trevas', true);
    }
  };

  const valueText =
    mode === 'luz'
      ? 'Luz — Alvorada, mar e flores'
      : mode === 'trevas'
        ? 'Trevas — Mistério, especiarias e sombras'
        : 'Crepúsculo — Equilíbrio entre Luz e Trevas';

  return (
    <section id="inicio" className="hero-twilight" aria-label="Abertura em crepúsculo Luz e Trevas">
      <div className="hero-stage">
        {/* Luz Side (Base Layer) */}
        <div className="hero-pane hero-pane--luz">
          <img
            src="/images/hero-luz.jpg"
            alt="Vela escultural Guardiã da Luz em cera marfim acesa sobre areia clara em tigela de travertino com flores brancas, eucalipto, conchas e pequenas chamas"
            className="hero-pane__bg"
          />
          <div className="hero-pane__scrim" aria-hidden="true" />
        </div>

        {/* Trevas Side (Clipped dynamically with --t) */}
        <div className="hero-pane hero-pane--trevas">
          <img
            src="/images/hero-trevas.jpg"
            alt="Vela escultural preta Guardiã da Noite acesa sobre areia mineral em tigela de mármore escura cercada por pequenas chamas"
            className="hero-pane__bg"
          />
          <div className="hero-pane__scrim" aria-hidden="true" />
        </div>

        {/* Twilight Split Seam */}
        <div className="hero-seam" aria-hidden="true" />

        {/* Dual Editorial Copy */}
        <div className="hero-content">
          <div
            className="hero-side hero-side--luz"
            aria-hidden={t >= 0.85}
            style={{ pointerEvents: t >= 0.85 ? 'none' : 'auto' }}
          >
            <span className="hero-side__eyebrow">Albedo &middot; Manhã</span>
            <h1 className="hero-side__title">LUZ</h1>
            <p className="hero-side__sub">A Alvorada, o Mar e as Flores</p>
            <p className="hero-side__notes">
              Notas de sol, brisa marinha, bergamota e ervas frescas sobre cera vegetal clara.
            </p>
            <button
              type="button"
              className="btn btn--luz btn--sm"
              tabIndex={t >= 0.85 ? -1 : 0}
              onClick={() => setMode('luz', true)}
            >
              Entrar na Luz
            </button>
          </div>

          <div
            className="hero-side hero-side--trevas"
            aria-hidden={t <= 0.15}
            style={{ pointerEvents: t <= 0.15 ? 'none' : 'auto' }}
          >
            <span className="hero-side__eyebrow">Nigredo &middot; Noite</span>
            <h2 className="hero-side__title">TREVAS</h2>
            <p className="hero-side__sub">O Mistério, as Especiarias e as Sombras</p>
            <p className="hero-side__notes">
              Notas de mirra, vinho tinto, madeiras queimadas e especiarias quentes na penumbra.
            </p>
            <button
              type="button"
              className="btn btn--wine btn--sm"
              tabIndex={t <= 0.15 ? -1 : 0}
              onClick={() => setMode('trevas', true)}
            >
              Entrar nas Trevas
            </button>
          </div>
        </div>

        {/* Center Draggable Carboni Logo Switcher */}
        <div className="hero-dial-console">
          <p className="hero-dial-tagline">DUAS JORNADAS OLFATIVAS</p>

          <div className="dial-rail-wrap">
            <div className="dial-rail-shell">
              <div ref={railRef} className="dial-rail" onClick={handleRailClick} aria-hidden="true">
                <div className="dial-rail__line" />
                <span className="dial-rail__tick dial-rail__tick--left" />
                <span className="dial-rail__tick dial-rail__tick--mid" />
                <span className="dial-rail__tick dial-rail__tick--right" />
              </div>
            </div>

            <button
              type="button"
              role="slider"
              className="dial-knob"
              aria-label="Seletor alquímico Carboni: arraste para a esquerda para Luz ou para a direita para Trevas"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(t * 100)}
              aria-valuetext={valueText}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              onKeyDown={handleKeyDown}
            >
              <DialEmblem t={t} isDragging={isDragging} />
            </button>
          </div>

          <div className="dial-hints">
            <button type="button" className="dial-hint-btn" onClick={() => setMode('luz', true)}>
              &larr; Luz
            </button>
            <span>
              {mode === 'crepusculo' ? 'Arraste o selo' : mode === 'luz' ? 'Modo Luz' : 'Modo Trevas'}
            </span>
            <button type="button" className="dial-hint-btn" onClick={() => setMode('trevas', true)}>
              Trevas &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
