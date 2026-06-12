import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

const tagStyles = {
  terracotta: { bg: 'var(--terracotta)', color: '#fff' },
  sage:       { bg: 'var(--sage)',        color: '#fff' },
  earth:      { bg: 'var(--earth)',       color: '#fff' },
};

export default function ProductCard({ product, delay = 0 }) {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const ts = tagStyles[product.tagColor] || tagStyles.earth;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--white)',
        borderRadius: 20,
        overflow: 'hidden',
        border: hovered ? '2px solid var(--earth)' : '2px solid transparent',
        boxShadow: hovered
          ? '0 20px 60px rgba(196,149,90,0.22), 0 4px 12px rgba(28,20,9,0.08)'
          : '0 4px 20px rgba(28,20,9,0.07)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'all 0.32s cubic-bezier(.4,0,.2,1)',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Image area */}
      <div style={{
        height: 220, background: product.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
        transition: 'background 0.3s',
      }}>
        <span style={{
          fontSize: 90, lineHeight: 1,
          transform: hovered ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.4s ease',
          display: 'block',
        }}>
          {product.emoji}
        </span>

        {/* Tag */}
        <div style={{
          position: 'absolute', top: 14, right: 14,
          background: ts.bg, color: ts.color,
          padding: '4px 12px', borderRadius: 20,
          fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 12,
        }}>
          {product.tag}
        </div>

        {/* Weight */}
        <div style={{
          position: 'absolute', bottom: 12, left: 12,
          background: 'rgba(28,20,9,0.55)', color: 'rgba(255,255,255,0.9)',
          padding: '3px 10px', borderRadius: 20,
          fontFamily: 'var(--font-body)', fontSize: 11,
          backdropFilter: 'blur(4px)',
        }}>
          {product.weight}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px 20px 24px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        {/* Name & tagline */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 20, color: 'var(--dark)', margin: 0 }}>
            {product.name}
          </h3>
          <p style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'var(--text-soft)', marginTop: 4, fontWeight: 400 }}>
            {product.tagline}
          </p>
        </div>

        {/* Macros */}
        <div style={{ display: 'flex', gap: 14 }}>
          {[
            { label: 'بروتين', val: `${product.macros.protein}g` },
            { label: 'كارب',   val: `${product.macros.carbs}g` },
            { label: 'دهون',   val: `${product.macros.fat}g` },
          ].map(m => (
            <div key={m.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13, color: 'var(--sage)' }}>{m.val}</span>
              <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 10, color: 'var(--text-soft)' }}>{m.label}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'var(--sand)' }} />

        {/* Price + Flavor */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, color: 'var(--earth)',
          }}>
            {product.price} <span style={{ fontSize: 14, fontFamily: 'var(--font-arabic)' }}>ج</span>
          </span>
          <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 12, color: 'var(--text-soft)' }}>
            {product.flavor}
          </span>
        </div>

        {/* Add button */}
        <button onClick={handleAdd} style={{
          width: '100%', padding: '13px 0',
          background: added ? 'var(--sage)' : 'var(--dark)',
          color: 'var(--cream)',
          border: 'none', borderRadius: 10, cursor: 'pointer',
          fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 15,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          transition: 'background 0.3s, transform 0.15s',
          transform: added ? 'scale(0.98)' : 'scale(1)',
        }}>
          {added ? <Check size={18} /> : <ShoppingCart size={18} />}
          {added ? 'تمت الإضافة!' : 'أضف للسلة'}
        </button>
      </div>
    </div>
  );
}
