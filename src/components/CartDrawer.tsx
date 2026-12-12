import { useEffect, useState } from 'react';
import { FREE_SHIP_THRESHOLD, type CartItem } from '../content';
import { CharRoll } from './CharRoll';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export function CartDrawer({ open, items, onClose, onQty, onRemove }: CartDrawerProps) {
  const [guardOpen, setGuardOpen] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!open) {
      setGuardOpen(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (guardOpen) {
          setGuardOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('is-locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [open, guardOpen, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const remaining = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);
  const barPct = Math.min(100, Math.round((subtotal / FREE_SHIP_THRESHOLD) * 100));

  return (
    <div
      className="drawer-veil"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__head">
          <div>
            <div className="eyebrow" style={{ color: '#e31b23', fontSize: 9.5 }}>
              Prada Linea Rossa Bag
            </div>
            <div style={{ fontSize: 18, fontWeight: 400, marginTop: 2 }}>
              {items.reduce((s, it) => s + it.qty, 0)} Item(s)
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              borderRadius: 999,
              padding: '7px 13px',
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5,
              cursor: 'pointer',
            }}
          >
            CLOSE
          </button>
        </div>

        <div className="drawer__ship">
          <div>
            {remaining === 0 ? (
              <strong>Complimentary Priority Alpine Courier unlocked (&ge;&euro;{FREE_SHIP_THRESHOLD})</strong>
            ) : (
              <span>
                Add <strong>&euro;{remaining}</strong> for complimentary insured Express Delivery
              </span>
            )}
          </div>
          <div className="drawer__bar">
            <i style={{ width: `${barPct}%` }} />
          </div>
        </div>

        <div className="drawer__items">
          {items.length === 0 ? (
            <div style={{ padding: '48px 12px', textAlign: 'center', color: 'var(--fg-dark-70)' }}>
              <p style={{ margin: '0 0 12px', fontSize: 14 }}>Your Prada Optics bag is empty.</p>
              <button type="button" className="btn-roll btn-roll--dark" onClick={onClose}>
                <CharRoll label="Explore Catalog" />
              </button>
            </div>
          ) : (
            items.map((it) => (
              <div key={it.id} className="cart-row">
                <img src={it.img} alt={it.title} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ fontSize: 13 }}>{it.title}</strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600 }}>
                      &euro;{it.price * it.qty}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--fg-dark-70)' }}>{it.variantLabel}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(17,17,18,0.16)' }}>
                      <button
                        type="button"
                        aria-label={`Decrease quantity for ${it.title}`}
                        onClick={() => onQty(it.id, -1)}
                        style={{ padding: '2px 9px', border: 'none', background: 'transparent', cursor: 'pointer' }}
                      >
                        &minus;
                      </button>
                      <span style={{ padding: '2px 8px', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                        {it.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity for ${it.title}`}
                        onClick={() => onQty(it.id, 1)}
                        style={{ padding: '2px 9px', border: 'none', background: 'transparent', cursor: 'pointer' }}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(it.id)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        textDecoration: 'underline',
                        color: 'var(--fg-dark-50)',
                        cursor: 'pointer',
                      }}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer__foot">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontFamily: 'var(--font-mono)' }}>
            <span style={{ fontSize: 12, color: 'var(--fg-light-75)' }}>ESTIMATED TOTAL</span>
            <strong style={{ fontSize: 18 }}>&euro;{subtotal}</strong>
          </div>
          {checkedOut ? (
            <div
              style={{
                padding: '12px 14px',
                border: '1px solid #17603c',
                background: 'rgba(23, 96, 60, 0.2)',
                fontSize: 12.5,
                textAlign: 'center',
              }}
            >
              Demo Order Dispatched &mdash; Prada Linea Rossa Atelier Preview
            </div>
          ) : (
            <button
              type="button"
              className="btn-roll btn-roll--crimson"
              style={{ width: '100%', opacity: items.length === 0 ? 0.5 : 1 }}
              disabled={items.length === 0}
              onClick={() => setGuardOpen(true)}
            >
              <CharRoll label="Proceed to Checkout" />
            </button>
          )}
        </div>
      </div>

      {guardOpen && (
        <div className="guard-modal" onClick={(e) => { e.stopPropagation(); setGuardOpen(false); }}>
          <div className="guard-card" onClick={(e) => e.stopPropagation()}>
            <div className="eyebrow" style={{ color: '#e31b23' }}>
              Atelier Verification
            </div>
            <h3 style={{ margin: '8px 0 10px', fontSize: 22, fontWeight: 300 }}>
              Confirm Helmet Fit &amp; Lens Tint
            </h3>
            <p style={{ fontSize: 13, color: 'var(--fg-light-75)', margin: '0 0 18px' }}>
              {remaining > 0
                ? `Your order is €${remaining} below the €${FREE_SHIP_THRESHOLD} priority courier threshold, or proceed directly with standard insured dispatch.`
                : 'Your order qualifies for complimentary insured Alpine Priority Courier from Milan.'}
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-roll btn-roll--crimson"
                onClick={() => {
                  setGuardOpen(false);
                  setCheckedOut(true);
                }}
              >
                <CharRoll label="Confirm Dispatch" />
              </button>
              <button
                type="button"
                className="btn-roll btn-roll--light"
                onClick={() => setGuardOpen(false)}
              >
                <CharRoll label="Back to Bag" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
