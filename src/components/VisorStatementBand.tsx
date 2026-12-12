import { useEffect, useMemo, useRef, useState } from 'react';
import { BENTO_CARDS, STATEMENT_TEXT } from '../content';

export function VisorStatementBand() {
  const leadRef = useRef<HTMLDivElement>(null);
  const [litRatio, setLitRatio] = useState(0);
  const words = useMemo(() => STATEMENT_TEXT.split(' '), []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = leadRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const start = window.innerHeight * 0.85;
        const end = window.innerHeight * 0.25;
        const ratio = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
        setLitRatio((prev) => (Math.abs(prev - ratio) > 0.015 ? ratio : prev));
      }
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  const litCount = Math.round(litRatio * words.length);
  const rollingGrams = Math.round(92 + litRatio * 56);

  return (
    <section className="optics-sec" id="optics" data-theme-zone="dark">
      <div className="optics-inner">
        <div className="eyebrow" style={{ color: '#e31b23', marginBottom: 18 }}>
          02 // Umbra Optical Telemetry
        </div>

        <div className="statement-lead" ref={leadRef}>
          {words.map((word, idx) => {
            if (word === '0148g') {
              return (
                <span key={idx} className="odo-chip">
                  <span>{String(rollingGrams).padStart(4, '0')} g</span>
                </span>
              );
            }
            return (
              <span
                key={idx}
                className={`statement-word ${idx < litCount ? 'is-lit' : ''}`}
              >
                {word}{' '}
              </span>
            );
          })}
        </div>

        <div className="optics-bento">
          {BENTO_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className="optics-card"
              style={idx === 2 ? { gridColumn: '1 / -1' } : undefined}
            >
              <div
                className="optics-card__media"
                style={idx === 2 ? { aspectRatio: '21 / 8' } : undefined}
              >
                <img
                  src={card.img}
                  alt={card.alt}
                  style={idx === 2 ? { objectFit: 'contain', background: '#efefef' } : undefined}
                />
              </div>
              <div className="optics-card__body">
                <div className="eyebrow" style={{ color: '#e31b23' }}>
                  {card.tag}
                </div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
