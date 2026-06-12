import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ingredients } from '../data/products';

function IngCard({ item, style }) {
  const ref = useScrollAnimation(0.1);
  const [hov, setHov] = React.useState(false);

  return (
    <div ref={ref} className="fade-up"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: item.size === 'badge' ? 'var(--dark)' : 'var(--sand)',
        borderRadius: 20, padding: 28, position: 'relative', overflow: 'hidden',
        cursor: 'default',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        transform: hov ? 'scale(1.03)' : 'scale(1)',
        boxShadow: hov ? '0 12px 40px rgba(28,20,9,0.12)' : '0 2px 10px rgba(28,20,9,0.06)',
        ...style,
      }}>

      {/* Big bg emoji */}
      <div style={{
        position: 'absolute', top: -10, left: -10,
        fontSize: item.size === 'large' ? 100 : 70,
        opacity: 0.12, transform: 'rotate(-15deg)',
        pointerEvents: 'none', userSelect: 'none',
      }}>
        {item.emoji}
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: item.size === 'large' ? 40 : 32, marginBottom: 12 }}>{item.emoji}</div>
        <h3 style={{
          fontFamily: 'var(--font-arabic)', fontWeight: 900,
          fontSize: item.size === 'large' ? 22 : 16,
          color: item.size === 'badge' ? 'var(--cream)' : 'var(--dark)',
          margin: '0 0 6px',
        }}>
          {item.name}
        </h3>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500,
          letterSpacing: '1.5px', textTransform: 'uppercase',
          color: item.size === 'badge' ? 'var(--earth)' : 'var(--text-soft)',
          margin: '0 0 8px',
        }}>
          {item.nameEn}
        </p>
        <p style={{
          fontFamily: 'var(--font-arabic)', fontSize: 13,
          color: item.size === 'badge' ? 'rgba(245,239,224,0.6)' : 'var(--text-soft)',
          margin: 0, lineHeight: 1.6,
        }}>
          {item.desc}
        </p>
      </div>
    </div>
  );
}

import React from 'react';

export default function Ingredients() {
  const titleRef = useScrollAnimation();

  return (
    <section id="ingredients" style={{ background: 'var(--cream)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        <div ref={titleRef} className="fade-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
            letterSpacing: '3px', textTransform: 'uppercase',
            color: 'var(--earth)', marginBottom: 12,
          }}>
            Ingredients / المكونات
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(32px, 4.5vw, 50px)', color: 'var(--dark)', margin: 0, lineHeight: 1.1,
          }}>
            بس أحسن
            <span style={{ color: 'var(--earth)' }}> المكونات</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'auto auto',
          gap: 16,
        }} className="bento-grid">
          <IngCard item={ingredients[0]} style={{ gridColumn: 'span 2', gridRow: 'span 2', minHeight: 280 }} />
          <IngCard item={ingredients[1]} style={{ gridColumn: 'span 1' }} />
          <IngCard item={ingredients[2]} style={{ gridColumn: 'span 1' }} />
          <IngCard item={ingredients[4]} style={{ gridColumn: 'span 1' }} />
          <IngCard item={ingredients[5]} style={{ gridColumn: 'span 1' }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .bento-grid { grid-template-columns: 1fr 1fr !important; }
          .bento-grid > div:first-child { grid-column: 1 / -1 !important; grid-row: auto !important; }
        }
      `}</style>
    </section>
  );
}
