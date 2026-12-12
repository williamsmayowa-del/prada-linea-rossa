import { useState } from 'react';
import {
  CATALOG_SKUS,
  COLORWAYS,
  FITS,
  KITS,
  SPEC_ROWS,
  type CartItem,
  type CatalogSku,
} from '../content';
import { CharRoll } from './CharRoll';

interface FlagshipConfiguratorProps {
  activeFilter: CatalogSku['family'];
  onFilterChange: (f: CatalogSku['family']) => void;
  onAddToCart: (item: Omit<CartItem, 'qty'>) => void;
}

const FILTER_OPTIONS: { key: CatalogSku['family']; label: string }[] = [
  { key: 'all', label: 'All Capsules (06)' },
  { key: 'goggle', label: 'Snow Shields' },
  { key: 'dualclip', label: 'Dual-Clip' },
  { key: 'sun', label: 'Sun Editorial' },
  { key: 'optical', label: 'Optical' },
];

export function FlagshipConfigurator({
  activeFilter,
  onFilterChange,
  onAddToCart,
}: FlagshipConfiguratorProps) {
  const [colorId, setColorId] = useState<'crimson' | 'cobalt'>('crimson');
  const [kitId, setKitId] = useState<'single' | 'pro'>('single');
  const [fitId, setFitId] = useState<'m' | 'l'>('m');
  const [thumbIdx, setThumbIdx] = useState(0);

  const colorway = COLORWAYS.find((c) => c.id === colorId) ?? COLORWAYS[0];
  const kit = KITS.find((k) => k.id === kitId) ?? KITS[0];
  const fit = FITS.find((f) => f.id === fitId) ?? FITS[0];

  const totalPrice = colorway.price + kit.delta;
  const activeSpecId = `spsb01-${colorId}-${fitId}`;
  const currentThumb = colorway.thumbs[thumbIdx] ?? colorway.thumbs[0];
  const isCoverShot = /model|dual-lenses/i.test(currentThumb);
  const dialAngle = thumbIdx * 36;

  const visibleSkus =
    activeFilter === 'all'
      ? CATALOG_SKUS
      : CATALOG_SKUS.filter((sku) => sku.family === activeFilter);

  const handleColorSwitch = (id: 'crimson' | 'cobalt') => {
    setColorId(id);
    setThumbIdx(0);
  };

  const handleAddConfigured = () => {
    onAddToCart({
      id: `${colorway.code}-${kit.id}-${fit.id}`,
      code: colorway.code,
      title: `PRADA LINEA ROSSA SPSB01 — ${colorway.id === 'crimson' ? 'Crimson Torch' : 'Cobalt Ice'}`,
      variantLabel: `${kit.label} · ${fit.label}`,
      price: totalPrice,
      img: colorway.thumbs[0],
    });
  };

  return (
    <section className="config-sec" id="configure" data-theme-zone="light">
      <div className="config-wrap">
        <div style={{ marginBottom: 32 }}>
          <div className="eyebrow" style={{ color: '#e31b23' }}>
            04 // Studio Configurator
          </div>
          <h2
            style={{
              fontSize: 'clamp(32px, 4.2vw, 60px)',
              fontWeight: 300,
              letterSpacing: '-0.04em',
              margin: '8px 0 0',
              lineHeight: 1.02,
            }}
          >
            SPSB01 <span className="serif-italic">Atelier Build</span>
          </h2>
        </div>

        {/* 3-Column Atelier Stage: Vertical Thumbs | Rotating Tick Dial | Solid Dark Buy Panel */}
        <div className="config-grid">
          <div className="thumb-rail" role="tablist" aria-label="SPSB01 angles">
            {colorway.thumbs.map((src, idx) => (
              <button
                key={src + idx}
                type="button"
                role="tab"
                aria-selected={idx === thumbIdx}
                className={`thumb-btn ${idx === thumbIdx ? 'is-on' : ''}`}
                onClick={() => setThumbIdx(idx)}
              >
                <img src={src} alt={`${colorway.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>

          <div className="dial-stage">
            <div className="dial-ghost" aria-hidden="true">
              SPSB01
            </div>
            <svg
              className="dial-svg"
              viewBox="0 0 220 220"
              style={{ transform: `rotate(${dialAngle}deg)` }}
              aria-hidden="true"
            >
              <circle cx="110" cy="110" r="102" fill="none" stroke="#111112" strokeDasharray="2 7" strokeWidth="1.2" />
              <circle cx="110" cy="110" r="76" fill="none" stroke="#e31b23" strokeDasharray="1 11" strokeWidth="1" />
            </svg>
            <img
              className={`dial-stage__img ${isCoverShot ? 'dial-stage__img--cover' : 'dial-stage__img--product'}`}
              src={currentThumb}
              alt={`${colorway.name} — angle ${thumbIdx + 1}`}
            />
            <div className="dial-counter">
              {String(thumbIdx + 1).padStart(2, '0')} / {String(colorway.thumbs.length).padStart(2, '0')}
            </div>
          </div>

          <div className="buy-panel">
            <div className="eyebrow" style={{ color: '#e31b23' }}>
              {colorway.code}
            </div>
            <h3 className="buy-panel__title">{colorway.name}</h3>
            <div className="buy-panel__price">
              &euro;{totalPrice}{' '}
              <span style={{ fontSize: 12, color: 'rgba(246,244,239,0.6)', fontWeight: 400 }}>
                / {colorway.vlt}
              </span>
            </div>

            <div className="opt-group">
              <span className="opt-label">Iridium Lens &amp; Chassis</span>
              <div className="opt-pills">
                {COLORWAYS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`opt-pill ${c.id === colorId ? 'is-on' : ''}`}
                    onClick={() => handleColorSwitch(c.id)}
                  >
                    <span className="opt-swatch" style={{ background: c.swatch }} />
                    <span>{c.id === 'crimson' ? 'Crimson Torch' : 'Cobalt Ice'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="opt-group">
              <span className="opt-label">Alpine Visor Kit</span>
              <div className="opt-pills">
                {KITS.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    className={`opt-pill ${k.id === kitId ? 'is-on' : ''}`}
                    onClick={() => setKitId(k.id)}
                  >
                    <span>
                      {k.label} {k.delta > 0 ? `(+\u20ac${k.delta})` : ''}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="opt-group">
              <span className="opt-label">Chassis Caliber &amp; Bridge</span>
              <div className="opt-pills">
                {FITS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`opt-pill ${f.id === fitId ? 'is-on' : ''}`}
                    onClick={() => setFitId(f.id)}
                  >
                    <span>{f.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="cfg-summary">
              <div>OPTIC // {colorway.lensSpec}</div>
              <div>PACKAGE // {kit.sub}</div>
              <div>FIT // {fit.widthMm} &mdash; {fit.bridgeNote}</div>
            </div>

            <button
              type="button"
              className="btn-roll btn-roll--crimson"
              style={{ width: '100%' }}
              onClick={handleAddConfigured}
            >
              <CharRoll label={`Add Configured SPSB01 — \u20ac${totalPrice}`} />
            </button>
          </div>
        </div>

        {/* Synchronized Caliber & Fit Spec Matrix */}
        <div className="specs-box" id="specs">
          <div className="specs-top">
            <div>
              <div className="eyebrow" style={{ color: '#e31b23' }}>
                Millimeter Calibration
              </div>
              <h3>
                Measurements &amp; <span className="serif-italic">Chassis Specs</span>
              </h3>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-dark-70)' }}>
              Active selection highlighted in Linea Rossa crimson
            </div>
          </div>

          <div className="specs-table-wrap">
            <table className="specs-table">
              <thead>
                <tr>
                  <th>Family</th>
                  <th>Model / Configuration</th>
                  <th>Bridge</th>
                  <th>Temple / Strap</th>
                  <th>Shield / Caliber</th>
                  <th>Optical Rating</th>
                </tr>
              </thead>
              <tbody>
                {SPEC_ROWS.map((row) => {
                  const isActive = row.id === activeSpecId;
                  return (
                    <tr
                      key={row.id}
                      className={`specs-row ${isActive ? 'is-active' : ''}`}
                      onClick={() => {
                        if (row.id.includes('crimson')) handleColorSwitch('crimson');
                        if (row.id.includes('cobalt')) handleColorSwitch('cobalt');
                        if (row.id.endsWith('-m')) setFitId('m');
                        if (row.id.endsWith('-l')) setFitId('l');
                      }}
                    >
                      <td>{row.family}</td>
                      <td style={{ fontWeight: isActive ? 600 : 400 }}>{row.model}</td>
                      <td>{row.bridge}</td>
                      <td>{row.temple}</td>
                      <td>{row.lens}</td>
                      <td>
                        {isActive ? (
                          <span className="status-badge status-badge--fit">ACTIVE SPEC</span>
                        ) : (
                          row.fit
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 05 // 0px Capsule Eyewear Archive Grid with Hover Model Swap */}
        <div className="archive-sec" id="archive">
          <div className="archive-head">
            <div>
              <div className="eyebrow" style={{ color: '#e31b23' }}>
                05 // Capsule Catalog
              </div>
              <h2>
                Prada Eyewear <span className="serif-italic">Archive</span>
              </h2>
            </div>

            <div className="filter-pills" role="tablist" aria-label="Filter catalog by family">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === opt.key}
                  className={`filter-pill ${activeFilter === opt.key ? 'is-on' : ''}`}
                  onClick={() => onFilterChange(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sku-grid">
            {visibleSkus.map((sku) => (
              <article key={sku.id} className="sku-card">
                <div className="sku-card__media">
                  <img className="sku-card__prod" src={sku.productImg} alt={sku.alt} />
                  <img className="sku-card__model" src={sku.modelImg} alt={`${sku.name} worn on model`} />
                </div>
                <div className="sku-card__body">
                  <div className="sku-card__code">
                    {sku.code} &middot; {sku.categoryLabel}
                  </div>
                  <h3 className="sku-card__title">{sku.name}</h3>
                  <div className="sku-card__meta">{sku.caliber}</div>
                  <div className="sku-card__foot">
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15 }}>
                      &euro;{sku.price}
                    </span>
                    <button
                      type="button"
                      className="btn-roll btn-roll--dark"
                      style={{ padding: '10px 16px' }}
                      onClick={() =>
                        onAddToCart({
                          id: sku.id,
                          code: sku.code,
                          title: sku.name,
                          variantLabel: sku.caliber,
                          price: sku.price,
                          img: sku.productImg,
                        })
                      }
                    >
                      <CharRoll label="Add to Bag" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
