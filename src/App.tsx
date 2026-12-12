import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { CHAPTERS, type CartItem, type CatalogSku } from './content';
import { MorphoHeader } from './components/MorphoHeader';
import { ChapterRail } from './components/ChapterRail';
import { ExplodedHeroStage } from './components/ExplodedHeroStage';
import { VisorStatementBand } from './components/VisorStatementBand';
import { DirectionPanels } from './components/DirectionPanels';
import { FlagshipConfigurator } from './components/FlagshipConfigurator';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [loadPct, setLoadPct] = useState(0);
  const [loadDone, setLoadDone] = useState(false);
  const [navTheme, setNavTheme] = useState<'dark' | 'light'>('dark');
  const [railTheme, setRailTheme] = useState<'dark' | 'light'>('dark');
  const [activeChapter, setActiveChapter] = useState(0);
  const [hideRail, setHideRail] = useState(false);

  const [archiveFilter, setArchiveFilter] = useState<CatalogSku['family']>('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'SPSB01_E1AB_F05S0-single-m',
      code: 'SPSB01_E1AB_F05S0',
      title: 'PRADA LINEA ROSSA SPSB01 — Crimson Torch',
      variantLabel: 'Single Visor Edition · Regular M (138 mm)',
      price: 540,
      qty: 1,
      img: 'assets/products/spsb01-crimson-front.jpg',
    },
  ]);

  const lenisRef = useRef<Lenis | null>(null);

  const handleLoadProgress = useCallback((pct: number, done: boolean) => {
    setLoadPct((prev) => Math.max(prev, pct));
    if (done) {
      window.setTimeout(() => setLoadDone(true), 160);
    }
  }, []);

  // Safety timeout so preloader never locks view if an image stalls
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoadPct(100);
      setLoadDone(true);
    }, 1100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-loading', !loadDone);
    return () => {
      document.body.classList.remove('is-loading');
    };
  }, [loadDone]);

  // Lenis smooth scroll + polarity / active chapter detection
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reduced
      ? null
      : new Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
    lenisRef.current = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis?.raf(time);

      const probeNavY = 44;
      const probeRailY = window.innerHeight * 0.5;
      const zones = Array.from(document.querySelectorAll<HTMLElement>('[data-theme-zone]'));

      let nextNav: 'dark' | 'light' = 'dark';
      let nextRail: 'dark' | 'light' = 'dark';
      for (const z of zones) {
        const r = z.getBoundingClientRect();
        const zoneTheme = z.dataset.themeZone === 'light' ? 'light' : 'dark';
        if (r.top <= probeNavY && r.bottom >= probeNavY) {
          nextNav = zoneTheme;
        }
        if (r.top <= probeRailY && r.bottom >= probeRailY) {
          nextRail = zoneTheme;
        }
      }
      setNavTheme((prev) => (prev === nextNav ? prev : nextNav));
      setRailTheme((prev) => (prev === nextRail ? prev : nextRail));

      let currentIdx = 0;
      CHAPTERS.forEach((chap, idx) => {
        const el = document.getElementById(chap.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            currentIdx = idx;
          }
        }
      });
      setActiveChapter((prev) => (prev === currentIdx ? prev : currentIdx));

      const footerEl = document.querySelector<HTMLElement>('footer.site-footer');
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        const hide = fRect.top < window.innerHeight * 0.72;
        setHideRail((prev) => (prev === hide ? prev : hide));
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const jumpToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === 'top' ? 0 : -12 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectDirection = useCallback(
    (filterKey: CatalogSku['family'], jumpTarget: string) => {
      if (filterKey !== 'goggle') {
        setArchiveFilter(filterKey);
      }
      jumpToId(jumpTarget);
    },
    [jumpToId]
  );

  const handleAddToCart = useCallback((item: Omit<CartItem, 'qty'>) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const handleQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    );
  }, []);

  const handleRemove = useCallback((id: string) => {
    setCart((prev) => prev.filter((it) => it.id !== id));
  }, []);

  const bagCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <>
      <div className={`loader ${loadDone ? 'is-done' : ''}`} aria-hidden={loadDone}>
        <div className="loader__box">
          <div className="loader__stripe">PRADA</div>
          <div className="loader__bar">
            <i style={{ transform: `scaleX(${Math.max(0.05, loadPct / 100)})` }} />
          </div>
          <div className="loader__pct">CALIBRATING OPTICS // {loadPct}%</div>
        </div>
      </div>

      <MorphoHeader
        theme={navTheme}
        bagCount={bagCount}
        onOpenBag={() => setCartOpen(true)}
        onJump={jumpToId}
      />

      <ChapterRail
        activeIdx={activeChapter}
        theme={railTheme}
        hidden={hideRail}
        onJump={jumpToId}
      />

      <main>
        <ExplodedHeroStage
          onLoadProgress={handleLoadProgress}
          onJumpConfigure={() => jumpToId('configure')}
        />

        <VisorStatementBand />

        <DirectionPanels onSelectDirection={handleSelectDirection} />

        <FlagshipConfigurator
          activeFilter={archiveFilter}
          onFilterChange={setArchiveFilter}
          onAddToCart={handleAddToCart}
        />
      </main>

      <footer className="site-footer" data-theme-zone="dark">
        <div>
          <span className="m-brand__badge" style={{ color: '#fff' }}>
            PRADA <span className="m-brand__redbar" aria-hidden="true" /> LINEA ROSSA
          </span>
          <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--fg-light-75)' }}>
            SPSB01 Alpine Shield &amp; Optical Capsule Showcase &mdash; Concept Flagship Build.
          </p>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-light-75)' }}>
          MILAN OPTICAL ARCHIVE // PRIZM&trade; TORCH &amp; DUAL-CLIP 51&square;20
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onQty={handleQty}
        onRemove={handleRemove}
      />
    </>
  );
}
