import { Home, ShoppingBag, Grid, Phone } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

const tabs = [
  { icon: <Home size={22} />,       label: 'الرئيسية', href: '#' },
  { icon: <Grid size={22} />,       label: 'المنتجات', href: '#products' },
  { icon: <ShoppingBag size={22} />, label: 'السلة',   href: null, cart: true },
  { icon: <Phone size={22} />,      label: 'تواصل',    href: '#footer' },
];

export default function MobileNav() {
  const { toggleCart, totalItems } = useCartStore();
  const count = totalItems();

  return (
    <nav style={{
      position: 'fixed', bottom: 0, right: 0, left: 0,
      background: 'rgba(253,250,244,0.95)', backdropFilter: 'blur(14px)',
      borderTop: '1px solid var(--sand)',
      display: 'none', zIndex: 200,
      padding: '8px 0 max(8px, env(safe-area-inset-bottom))',
    }} className="mobile-nav">
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        {tabs.map((t, i) => (
          t.cart ? (
            <button key={i} onClick={toggleCart} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              position: 'relative',
            }}>
              {count > 0 && (
                <span style={{
                  position: 'absolute', top: -4, right: -4,
                  background: 'var(--terracotta)', color: '#fff',
                  borderRadius: '50%', width: 16, height: 16,
                  fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{count}</span>
              )}
              <span style={{ color: 'var(--dark)' }}>{t.icon}</span>
              <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 10, color: 'var(--text-soft)', fontWeight: 700 }}>{t.label}</span>
            </button>
          ) : (
            <a key={i} href={t.href} style={{
              textDecoration: 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            }}>
              <span style={{ color: 'var(--dark)' }}>{t.icon}</span>
              <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 10, color: 'var(--text-soft)', fontWeight: 700 }}>{t.label}</span>
            </a>
          )
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-nav { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
