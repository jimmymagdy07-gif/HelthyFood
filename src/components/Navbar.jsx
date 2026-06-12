import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

const navLinks = [
  { label: 'المنتجات', href: '#products' },
  { label: 'قصتنا', href: '#how-made' },
  { label: 'المكونات', href: '#ingredients' },
  { label: 'اتصل بنا', href: '#footer' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { toggleCart, totalItems } = useCartStore();
  const count = totalItems();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        style={{
          position: 'fixed', top: 0, right: 0, left: 0, zIndex: 100,
          background: scrolled ? 'rgba(245,239,224,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(196,149,90,0.18)' : 'none',
          transition: 'all 0.35s ease',
        }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>

          {/* Logo — right side (RTL) */}
          <a href="#" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', lineHeight: 1 }}>
            <span style={{ fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 26, color: 'var(--dark)', letterSpacing: '-0.5px' }}>
              صح <span style={{ color: 'var(--earth)' }}>وحلو</span>
            </span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: 'var(--text-soft)', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Sah w Helw
            </span>
          </a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="hidden-mobile">
            {navLinks.map(l => (
              <a key={l.label} href={l.href} className="nav-link"
                style={{ fontFamily: 'var(--font-arabic)', fontWeight: 600, fontSize: 15, color: 'var(--text-main)', textDecoration: 'none' }}>
                {l.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Cart */}
            <button onClick={toggleCart} style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
              <ShoppingCart size={22} color="var(--dark)" />
              {count > 0 && (
                <span style={{
                  position: 'absolute', top: 2, left: 2,
                  background: 'var(--terracotta)', color: '#fff',
                  borderRadius: '50%', width: 18, height: 18,
                  fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-arabic)',
                  animation: 'fadeUp 0.3s ease',
                }}>{count}</span>
              )}
            </button>

            {/* CTA */}
            <a href="#products" className="hidden-mobile" style={{
              background: 'var(--terracotta)', color: '#fff',
              padding: '10px 20px', borderRadius: 8, textDecoration: 'none',
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 14,
              transition: 'transform 0.2s, filter 0.2s',
            }}
              onMouseOver={e => { e.target.style.transform = 'scale(1.04)'; e.target.style.filter = 'brightness(1.1)'; }}
              onMouseOut={e => { e.target.style.transform = 'scale(1)'; e.target.style.filter = 'brightness(1)'; }}
            >
              اطلب دلوقتي
            </a>

            {/* Hamburger */}
            <button onClick={() => setMenuOpen(v => !v)} className="show-mobile"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile slide-in menu */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 280,
        background: 'var(--white)', zIndex: 200,
        transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(.4,0,.2,1)',
        boxShadow: '-8px 0 40px rgba(28,20,9,0.15)',
        padding: '80px 28px 32px',
        display: 'flex', flexDirection: 'column', gap: 28,
      }}>
        <button onClick={() => setMenuOpen(false)} style={{
          position: 'absolute', top: 20, left: 20,
          background: 'none', border: 'none', cursor: 'pointer'
        }}>
          <X size={24} />
        </button>
        {navLinks.map(l => (
          <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
            style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 20, color: 'var(--dark)', textDecoration: 'none' }}>
            {l.label}
          </a>
        ))}
        <a href="#products" onClick={() => setMenuOpen(false)} style={{
          marginTop: 'auto', background: 'var(--terracotta)', color: '#fff',
          padding: '14px 24px', borderRadius: 10, textDecoration: 'none',
          fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16, textAlign: 'center'
        }}>اطلب دلوقتي</a>
      </div>

      {menuOpen && (
        <div onClick={() => setMenuOpen(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(28,20,9,0.4)',
          zIndex: 150, backdropFilter: 'blur(2px)'
        }} />
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
