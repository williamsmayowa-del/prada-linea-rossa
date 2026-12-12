import { useEffect, useRef, useState } from 'react';
import { HERO_FRAME_COUNT, HERO_FRAME_PATH, RETICLES } from '../content';
import { CharRoll } from './CharRoll';

interface ExplodedHeroStageProps {
  onLoadProgress: (pct: number, done: boolean) => void;
  onJumpConfigure: () => void;
}

export function ExplodedHeroStage({ onLoadProgress, onJumpConfigure }: ExplodedHeroStageProps) {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(HERO_FRAME_COUNT).fill(null));
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeReticle, setActiveReticle] = useState<string>('lens');

  // Detect reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Track cover-fit frame box so reticles stay locked to hardware at any aspect ratio
  const [reticleBox, setReticleBox] = useState({ width: 1280, height: 720, left: 0, top: 0 });

  const computeCoverRect = (cw: number, ch: number, imgRatio = 16 / 9) => {
    const canvasRatio = cw / ch;
    let dw = cw;
    let dh = ch;
    if (canvasRatio > imgRatio) {
      dh = cw / imgRatio;
    } else {
      dw = ch * imgRatio;
    }
    return {
      dw,
      dh,
      dx: (cw - dw) / 2,
      dy: (ch - dh) / 2,
    };
  };

  // Draw helper preserving full-bleed cover framing across 1280x720, 1440x900, 1920x1080+
  const drawFrame = (idx: number, scrubProgress = 0) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[idx] || imagesRef.current[0];
    if (!img || !img.complete || !img.naturalWidth) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const parent = canvas.parentElement ?? canvas;
    const rect = parent.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width * dpr));
    const ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    ctx.clearRect(0, 0, cw, ch);
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const { dw, dh } = computeCoverRect(cw, ch, imgRatio);

    // On wide desktop assembled view, nudge goggles slightly right so headline never overlaps;
    // scale cover-fit slightly to avoid any left-edge seam, then glide back to dead center on explode.
    const isDesktopWide = rect.width >= 1024;
    const shiftT = isDesktopWide ? 1 - Math.min(1, scrubProgress * 1.4) : 0;
    const drawW = dw * (1 + shiftT * 0.12);
    const drawH = dh * (1 + shiftT * 0.12);
    const baseDx = (cw - drawW) / 2;
    const baseDy = (ch - drawH) / 2;
    const shiftRight = shiftT * Math.min(cw * 0.06, -baseDx);

    ctx.drawImage(img, baseDx + shiftRight, baseDy, drawW, drawH);
  };

  // Preload all 75 reverse-scrubbed frames (0 = 3.85s assembled, 74 = 1.0s exploded)
  useEffect(() => {
    let loaded = 0;
    let cancelled = false;

    const updateReticleBox = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const parent = canvas.parentElement ?? canvas;
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const { dw, dh, dx, dy } = computeCoverRect(rect.width, rect.height, 16 / 9);
      setReticleBox({ width: dw, height: dh, left: dx, top: dy });
    };

    const img0 = new Image();
    img0.src = HERO_FRAME_PATH(0);
    imagesRef.current[0] = img0;
    img0.onload = () => {
      if (cancelled) return;
      loaded += 1;
      updateReticleBox();
      drawFrame(0, 0);
      onLoadProgress(Math.round((loaded / HERO_FRAME_COUNT) * 100), loaded >= HERO_FRAME_COUNT);
    };

    for (let i = 1; i < HERO_FRAME_COUNT; i += 1) {
      const im = new Image();
      im.src = HERO_FRAME_PATH(i);
      imagesRef.current[i] = im;
      const done = () => {
        if (cancelled) return;
        loaded += 1;
        onLoadProgress(Math.round((loaded / HERO_FRAME_COUNT) * 100), loaded >= HERO_FRAME_COUNT);
      };
      im.onload = done;
      im.onerror = done;
    }

    const onResize = () => {
      updateReticleBox();
      drawFrame(
        Math.round(currentFrameRef.current),
        currentFrameRef.current / Math.max(1, HERO_FRAME_COUNT - 1)
      );
    };
    window.addEventListener('resize', onResize);
    updateReticleBox();
    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, [onLoadProgress]);

  // Smooth scroll progress computation + interpolated canvas playback
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const el = trackRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
        const scrolled = Math.min(maxScroll, Math.max(0, -rect.top));
        const p = scrolled / maxScroll;
        targetFrameRef.current = p * (HERO_FRAME_COUNT - 1);

        const diff = targetFrameRef.current - currentFrameRef.current;
        if (Math.abs(diff) > 0.08) {
          currentFrameRef.current += diff * 0.22;
        } else {
          currentFrameRef.current = targetFrameRef.current;
        }
        const frameIdx = Math.min(HERO_FRAME_COUNT - 1, Math.max(0, Math.round(currentFrameRef.current)));
        drawFrame(frameIdx, currentFrameRef.current / Math.max(1, HERO_FRAME_COUNT - 1));

        setProgress((prev) => (Math.abs(prev - p) > 0.008 ? p : prev));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const isExploded = progress >= 0.78;
  const copyFade = Math.max(0, 1 - progress * 3.1);
  const copyLift = progress * 48;

  const handleToggleAssembly = () => {
    const el = trackRef.current;
    if (!el) return;
    if (reducedMotion) {
      const next = isExploded ? 0 : 1;
      currentFrameRef.current = next * (HERO_FRAME_COUNT - 1);
      targetFrameRef.current = currentFrameRef.current;
      drawFrame(Math.round(currentFrameRef.current), next);
      setProgress(next);
      return;
    }
    const targetY = isExploded
      ? el.offsetTop
      : el.offsetTop + el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section className="hero-track" id="top" data-theme-zone="dark" ref={trackRef}>
      <div className="hero-pin">
        <div className="hero-canvas-wrap">
          <canvas
            ref={canvasRef}
            className="hero-canvas"
            aria-label="Prada Linea Rossa SPSB01 exploded alpine goggle assembly"
          />
        </div>

        {/* Aligned unmasked layer matching exact cover-fit frame so reticles stay locked on 1280/1440/1920 */}
        <div
          className="hero-reticle-layer"
          style={{
            position: 'absolute',
            width: reticleBox.width,
            height: reticleBox.height,
            left: reticleBox.left,
            top: reticleBox.top,
            pointerEvents: 'none',
            zIndex: 6,
          }}
        >
          {RETICLES.map((item, idx) => (
            <div
              key={item.id}
              className={`reticle reticle--${item.variant} ${isExploded ? 'is-on' : ''} ${activeReticle === item.id ? 'is-focused' : ''}`}
              style={{ left: item.x, top: item.y }}
            >
              <div className="reticle__target" data-num={String(idx + 1)} />
              <div className="reticle__stem" />
              <div className="reticle__card">
                <div className="reticle__code">{item.code}</div>
                <div className="reticle__title">{item.title}</div>
                <div className="reticle__desc">{item.spec}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-hud">
          <div
            className="hero-copy"
            style={{
              opacity: copyFade,
              transform: `translateY(${-copyLift}px)`,
              pointerEvents: copyFade > 0.2 ? 'auto' : 'none',
            }}
          >
            <div className="eyebrow" style={{ color: '#e31b23' }}>
              Prada Linea Rossa // AW26 Alpine Series
            </div>
            <h1 className="hero-copy__title">
              PRADA LINEA ROSSA <br />
              <span className="serif-italic">SPSB01 Prizm&trade;</span>
            </h1>
            <p className="hero-copy__sub">
              Scroll to disassemble the 4-layer optical chassis &mdash; Prizm&trade; Torch Iridium lens, matte frame, acoustic face foam &amp; woven Linea Rossa strap.
            </p>
            <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn-roll btn-roll--crimson" onClick={onJumpConfigure}>
                <CharRoll label="Configure SPSB01" />
              </button>
              <button
                type="button"
                className="btn-roll btn-roll--light"
                onClick={handleToggleAssembly}
              >
                <CharRoll label={isExploded ? 'Assemble View' : 'Explode Layers'} />
              </button>
            </div>
          </div>

          {/* Mobile-only 2x2 teardown spec deck rendered cleanly beneath the exploded goggles */}
          <div
            className={`mobile-reticle-deck ${isExploded ? 'is-on' : ''}`}
            aria-hidden={!isExploded}
          >
            {RETICLES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-reticle-card ${activeReticle === item.id ? 'is-active' : ''}`}
                onClick={() => setActiveReticle(item.id)}
              >
                <div className="reticle__code">
                  {String(idx + 1).padStart(2, '0')} &middot; {item.code.split(' / ')[1] ?? item.code}
                </div>
                <div className="reticle__title">{item.title}</div>
                <div className="reticle__desc">{item.spec}</div>
              </button>
            ))}
          </div>

          <div className="hero-substep">
            <span>{isExploded ? 'LAYER TEARDOWN // 1.0S' : 'ASSEMBLED // 3.85S'}</span>
            <div className="hero-substep__line">
              <i style={{ width: `${Math.round(progress * 100)}%` }} />
            </div>
            <span>{String(Math.round(progress * 100)).padStart(2, '0')}%</span>
          </div>

          <div className="hero-controls">
            <button
              type="button"
              className={`hero-toggle ${isExploded ? 'is-exploded' : ''}`}
              onClick={handleToggleAssembly}
            >
              {isExploded ? 'Re-Assemble 3/4' : 'Inspect Exploded'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
