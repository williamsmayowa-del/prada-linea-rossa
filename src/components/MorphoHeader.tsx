import { useEffect, useRef, useState } from 'react';
import { MEGA_NAV } from '../content';
import { CharRoll } from './CharRoll';

interface MorphoHeaderProps {
  theme: 'dark' | 'light';
  bagCount: number;
  onOpenBag: () => void;
  onJump: (id: string) => void;
}

export function MorphoHeader({ theme, bagCount, onOpenBag, onJump }: MorphoHeaderProps) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const activeMega = MEGA_NAV.find((m) => m.key === openKey) ?? null;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenKey(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenKey(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', mobileOpen);
    return () => {
      document.body.classList.remove('is-locked');
    };
  }, [mobileOpen]);

  const handleLinkJump = (href: string) => {
    setOpenKey(null);
    setMobileOpen(false);
    onJump(href.replace('#', ''));
  };

  return (
    <>
      <header className="m-header" data-theme={theme}>
        <a
          href="#top"
          className="m-brand"
          onClick={(e) => {
            e.preventDefault();
            handleLinkJump('#top');
          }}
        >
          <span className="m-brand__badge">
            PRADA <span className="m-brand__redbar" aria-hidden="true" /> LINEA ROSSA
          </span>
        </a>

        <div className="m-notch-wrap" ref={wrapRef}>
          <nav className="m-notch" aria-label="Primary navigation">
            {MEGA_NAV.map((item) => {
              const isOpen = openKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  className="m-nav-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey(isOpen ? null : item.key)}
                >
                  <span>{item.label}</span>
                  <svg className="m-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M2.5 4.5L6 8l3.5-3.5" />
                  </svg>
                </button>
              );
            })}
            <a
              href="#configure"
              className="m-nav-btn"
              onClick={(e) => {
                e.preventDefault();
                handleLinkJump('#configure');
              }}
            >
              Configure
            </a>
            <a
              href="#archive"
              className="m-nav-btn"
              onClick={(e) => {
                e.preventDefault();
                handleLinkJump('#archive');
              }}
            >
              Archive
            </a>
          </nav>

          {activeMega && (
            <div className="m-mega" role="region" aria-label={`${activeMega.label} submenu`}>
              <div className="m-mega__body">
                <div className="m-mega__story">
                  <img src={activeMega.storyImg} alt={activeMega.storyCaption} />
                  <div className="m-mega__story-cap">
                    <span>LOOKBOOK // MILAN</span>
                    <strong>{activeMega.label}</strong>
                    <span style={{ marginTop: 4, marginBottom: 0 }}>{activeMega.storyCaption}</span>
                  </div>
                </div>

                <div className="m-mega__links">
                  <div>
                    <div className="eyebrow" style={{ opacity: 0.65 }}>
                      {activeMega.label} Index
                    </div>
                    <div className="m-mega__list">
                      {activeMega.links.map((lnk) => (
                        <a
                          key={lnk.num}
                          href={lnk.href}
                          className="m-mega__item"
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkJump(lnk.href);
                          }}
                        >
                          <span>
                            <span className="m-mega__num">{lnk.num}</span>
                            {lnk.label}
                          </span>
                          <span style={{ fontSize: 11, opacity: 0.55 }}>{lnk.note}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="m-mega__note">{activeMega.footNote}</div>
                </div>

                <div className="m-mega__promo">
                  <div>
                    <div className="eyebrow" style={{ color: '#e31b23', fontSize: 9.5 }}>
                      {activeMega.promo.tag}
                    </div>
                    <h4 style={{ margin: '6px 0 6px', fontSize: 19, fontWeight: 400, lineHeight: 1.15 }}>
                      {activeMega.promo.title}
                    </h4>
                    <p style={{ margin: 0, fontSize: 12, color: 'rgba(17,17,18,0.72)', lineHeight: 1.4 }}>
                      {activeMega.promo.sub}
                    </p>
                  </div>
                  <img className="m-mega__promo-img" src={activeMega.promo.img} alt={activeMega.promo.title} />
                  <a
                    href={activeMega.promo.href}
                    className="btn-roll btn-roll--dark"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkJump(activeMega.promo.href);
                    }}
                  >
                    <CharRoll label="Explore Kit" />
                  </a>
                </div>
              </div>
              <div className="m-mega__foot">
                <span>PRADA LINEA ROSSA // OPTICAL DIVISION</span>
                <span>ESC TO CLOSE</span>
              </div>
            </div>
          )}
        </div>

        <div className="m-header-actions">
          <button type="button" className="m-bag-btn" onClick={onOpenBag}>
            Bag ({bagCount})
          </button>
          <button
            type="button"
            className="m-burger"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {mobileOpen ? (
                <path d="M3 3l10 10M13 3L3 13" />
              ) : (
                <path d="M2 5h12M2 11h12" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="m-mobile-drawer is-open" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="eyebrow" style={{ color: '#e31b23' }}>
              Prada Linea Rossa Navigation
            </div>
            {[
              { href: '#top', label: '01 · Exploded Hero' },
              { href: '#optics', label: '02 · Prizm Architecture' },
              { href: '#collections', label: '03 · Three Directions' },
              { href: '#configure', label: '04 · SPSB01 Configurator' },
              { href: '#specs', label: '05 · Caliber & Fit Matrix' },
              { href: '#archive', label: '06 · Eyewear Archive' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{
                  fontSize: 22,
                  fontWeight: 300,
                  paddingBottom: 12,
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkJump(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn-roll btn-roll--crimson"
              style={{
                background: '#e31b23',
                border: 'none',
                borderRadius: 999,
                padding: '14px 22px',
                fontSize: 12,
                textAlign: 'center',
              }}
              onClick={() => {
                setMobileOpen(false);
                onOpenBag();
              }}
            >
              <CharRoll label={`Open Bag (${bagCount})`} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
