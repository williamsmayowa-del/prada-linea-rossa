import { useState } from 'react';
import { DIRECTIONS, type CatalogSku } from '../content';
import { CharRoll } from './CharRoll';

interface DirectionPanelsProps {
  onSelectDirection: (filterKey: CatalogSku['family'], jumpTarget: string) => void;
}

export function DirectionPanels({ onSelectDirection }: DirectionPanelsProps) {
  const [activeId, setActiveId] = useState(DIRECTIONS[0].id);

  return (
    <section className="dir-sec" id="collections" data-theme-zone="dark">
      <div className="dir-head">
        <div>
          <div className="eyebrow" style={{ color: '#e31b23' }}>
            03 // Collection Architecture
          </div>
          <h2>
            Three Optical <span className="serif-italic">Directions</span>
          </h2>
        </div>
        <p style={{ maxWidth: 360, margin: 0, fontSize: 13.5, color: 'var(--fg-light-75)' }}>
          Hover or tap a panel to expand each Prada optics discipline &mdash; alpine shields, magnetic dual-clips, or architectural studio frames.
        </p>
      </div>

      <div className="dir-grid">
        {DIRECTIONS.map((dir) => {
          const isActive = dir.id === activeId;
          return (
            <div
              key={dir.id}
              className={`dir-panel ${isActive ? 'is-active' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              onMouseEnter={() => setActiveId(dir.id)}
              onFocus={() => setActiveId(dir.id)}
              onClick={() => setActiveId(dir.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(dir.id);
                }
              }}
            >
              <img src={dir.img} alt={dir.title} />
              <div className="dir-panel__vert">{dir.vert}</div>
              <div className="dir-panel__content">
                <div className="eyebrow" style={{ color: '#e31b23' }}>
                  {dir.index}
                </div>
                <h3>{dir.title}</h3>
                <p>{dir.sub}</p>
                <button
                  type="button"
                  className="btn-roll btn-roll--light"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectDirection(
                      dir.filterKey,
                      dir.filterKey === 'goggle' ? 'configure' : 'archive'
                    );
                  }}
                >
                  <CharRoll label={dir.cta} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
