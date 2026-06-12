import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    const items = titleRef.current?.querySelectorAll('.hero-item');
    items?.forEach((el, i) => {
      el.style.animationDelay = `${i * 200}ms`;
      el.classList.add('visible');
    });
  }, []);

  return (
    <section style={{
      minHeight: '100vh', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(135deg, var(--cream) 0%, var(--sand) 60%, #ead5a8 100%)',
      display: 'flex', alignItems: 'center',
      paddingTop: 70,
    }} className="grain-overlay">

      {/* Large decorative circle */}
      <div style={{
        position: 'absolute', width: 700, height: 700,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,149,90,0.14) 0%, transparent 70%)',
        top: '50%', left: '20%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '60px 24px', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}
          className="hero-grid">

          {/* Text — right side */}
          <div ref={titleRef} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Overline */}
            <div className="hero-item fade-up" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'rgba(196,149,90,0.12)', border: '1px solid rgba(196,149,90,0.3)',
              padding: '6px 16px', borderRadius: 100, width: 'fit-content',
            }}>
              <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'var(--earth)', fontWeight: 700 }}>
                ١٠٠٪ طبيعي
              </span>
              <span style={{ color: 'var(--earth)', opacity: 0.5 }}>•</span>
              <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'var(--earth)', fontWeight: 700 }}>
                صُنع في مصر
              </span>
            </div>

            {/* Main title */}
            <div className="hero-item fade-up" style={{ lineHeight: 1.05 }}>
              <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 'clamp(64px, 8vw, 96px)', color: 'var(--dark)', lineHeight: 1.05 }}>
                اكل حلو
              </div>
              <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 'clamp(64px, 8vw, 96px)', color: 'var(--dark)', lineHeight: 1.05 }}>
                بدون
              </div>
              <div style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
                fontSize: 'clamp(64px, 8vw, 96px)', color: 'var(--earth)', lineHeight: 1.05,
              }}>
                ذنب.
              </div>
            </div>

            {/* Subtitle */}
            <p className="hero-item fade-up" style={{
              fontFamily: 'var(--font-arabic)', fontSize: 17, color: 'var(--text-soft)',
              fontWeight: 400, lineHeight: 1.8, maxWidth: 420,
            }}>
              بروتين بار، كاسترد، بسكويت — وصفات منزلية بأعلى جودة.<br />
              <span style={{ fontWeight: 600, color: 'var(--sage)' }}>بدون سكر. بدون مواد حافظة. بدون تنازلات.</span>
            </p>

            {/* CTAs */}
            <div className="hero-item fade-up" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a href="#products" style={{
                background: 'var(--dark)', color: 'var(--cream)',
                padding: '14px 32px', borderRadius: 10, textDecoration: 'none',
                fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16,
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 6px 24px rgba(28,20,9,0.18)',
              }}
                onMouseOver={e => { e.target.style.transform = 'scale(1.04)'; e.target.style.boxShadow = '0 10px 32px rgba(28,20,9,0.28)'; }}
                onMouseOut={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 6px 24px rgba(28,20,9,0.18)'; }}
              >
                تسوق دلوقتي
              </a>
              <a href="#how-made" style={{
                border: '2px solid var(--earth)', color: 'var(--earth)',
                padding: '14px 28px', borderRadius: 10, textDecoration: 'none',
                fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16,
                display: 'flex', alignItems: 'center', gap: 8,
                transition: 'background 0.2s, color 0.2s',
                background: 'transparent',
              }}
                onMouseOver={e => { e.currentTarget.style.background = 'var(--earth)'; e.currentTarget.style.color = '#fff'; }}
                onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--earth)'; }}
              >
                اعرف أكتر
                <ArrowDown size={18} />
              </a>
            </div>

            {/* Stats */}
            <div className="hero-item fade-up" style={{ display: 'flex', gap: 32, paddingTop: 8 }}>
              {[
                { num: '٢٠+', label: 'جرام بروتين' },
                { num: '٠', label: 'سكر مضاف' },
                { num: '١٠٠٪', label: 'طبيعي' },
              ].map(s => (
                <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 28, color: 'var(--earth)' }}>{s.num}</span>
                  <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 12, color: 'var(--text-soft)', fontWeight: 600 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image — left side */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {/* Blob background */}
            <div style={{
              position: 'absolute', width: '90%', height: '90%',
              background: 'radial-gradient(ellipse, rgba(232,217,188,0.7) 0%, rgba(245,239,224,0.3) 70%)',
              borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%',
              filter: 'blur(2px)',
            }} />

            {/* Product visual */}
            <div className="float-anim" style={{ position: 'relative', zIndex: 2 }}>
              <div style={{
                width: 'clamp(280px, 35vw, 460px)', height: 'clamp(280px, 35vw, 460px)',
                borderRadius: '30% 70% 60% 40% / 40% 50% 50% 60%',
                background: 'linear-gradient(135deg, var(--sand) 0%, var(--cream) 50%, #dfc99e 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 30px 80px rgba(196,149,90,0.25), 0 8px 24px rgba(28,20,9,0.1)',
                position: 'relative', overflow: 'hidden',
              }}>
                {/* Placeholder product image */}
                <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
                  <div style={{ fontSize: 90, lineHeight: 1 }}>🍫</div>
                  <div style={{ fontSize: 52, lineHeight: 1, marginTop: -10, marginRight: 40 }}>🍪</div>
                  <div style={{ fontSize: 68, lineHeight: 1, marginTop: -10, marginLeft: 30 }}>🍮</div>
                </div>
                {/* Grain on image */}
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: 'inherit',
                  background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.07\'/%3E%3C/svg%3E")',
                  opacity: 0.3,
                }} />
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute', top: '12%', left: '5%',
              background: 'var(--terracotta)', color: '#fff',
              padding: '8px 16px', borderRadius: 8,
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 13,
              transform: 'rotate(-8deg)',
              boxShadow: '0 6px 20px rgba(193,68,14,0.35)',
              zIndex: 3,
            }}>
              🔥 الأكثر طلباً
            </div>

            {/* Second badge */}
            <div style={{
              position: 'absolute', bottom: '16%', right: '2%',
              background: 'var(--white)', color: 'var(--dark)',
              padding: '8px 14px', borderRadius: 8,
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 12,
              boxShadow: '0 6px 20px rgba(28,20,9,0.12)',
              zIndex: 3, border: '1px solid var(--sand)',
            }}>
              ✅ مرخص صحياً
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .hero-grid > div:last-child {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
