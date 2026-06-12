import { MessageCircle, Phone, Clock } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './Icons';

const quickLinks = [
  { label: 'المنتجات', href: '#products' },
  { label: 'كيف بنعمله', href: '#how-made' },
  { label: 'المكونات', href: '#ingredients' },
  { label: 'آراء العملاء', href: '#testimonials' },
  { label: 'التوصيل', href: '#delivery' },
];

export default function Footer() {
  return (
    <footer id="footer" style={{ background: 'var(--dark)', padding: '72px 24px 0' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr',
          gap: 48, paddingBottom: 56,
          borderBottom: '1px solid rgba(245,239,224,0.1)',
        }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{
                fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 32,
                color: 'var(--cream)', lineHeight: 1,
              }}>
                صح <span style={{ color: 'var(--earth)' }}>وحلو</span>
              </div>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: 10,
                color: 'rgba(245,239,224,0.4)', letterSpacing: '2.5px', textTransform: 'uppercase', marginTop: 4,
              }}>
                Sah w Helw
              </div>
            </div>
            <p style={{
              fontFamily: 'var(--font-arabic)', fontSize: 14, color: 'rgba(245,239,224,0.55)',
              lineHeight: 1.9, maxWidth: 320, margin: '0 0 28px',
            }}>
              أكل صحي مصري أصيل — بنصنع منتجات بروتينية طبيعية تناسب أسلوب حياتك وتحقق أهدافك من غير ما تتنازل عن المذاق.
            </p>

            <div style={{ display: 'flex', gap: 14 }}>
              {[
                { icon: <InstagramIcon size={18} />, href: '#' },
                { icon: <FacebookIcon size={18} />, href: '#' },
                { icon: <MessageCircle size={18} />, href: 'https://wa.me/201000000000' },
              ].map((s, i) => (
                <a key={i} href={s.href} style={{
                  width: 40, height: 40, borderRadius: '50%',
                  border: '1px solid rgba(245,239,224,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(245,239,224,0.5)', textDecoration: 'none',
                  transition: 'border-color 0.2s, color 0.2s, background 0.2s',
                }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--earth)'; e.currentTarget.style.color = 'var(--earth)'; e.currentTarget.style.background = 'rgba(196,149,90,0.1)'; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(245,239,224,0.15)'; e.currentTarget.style.color = 'rgba(245,239,224,0.5)'; e.currentTarget.style.background = 'transparent'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16,
              color: 'var(--cream)', margin: '0 0 24px',
            }}>
              روابط سريعة
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {quickLinks.map(l => (
                <a key={l.label} href={l.href} style={{
                  fontFamily: 'var(--font-arabic)', fontSize: 14,
                  color: 'rgba(245,239,224,0.55)', textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                  onMouseOver={e => e.target.style.color = 'var(--earth)'}
                  onMouseOut={e => e.target.style.color = 'rgba(245,239,224,0.55)'}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16,
              color: 'var(--cream)', margin: '0 0 24px',
            }}>
              تواصل معنا
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <a href="https://wa.me/201000000000" style={{
                display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none',
                background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)',
                padding: '12px 16px', borderRadius: 12,
                transition: 'background 0.2s',
              }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(37,211,102,0.18)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(37,211,102,0.1)'}
              >
                <MessageCircle size={18} color="#25D366" />
                <div>
                  <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 13, color: '#25D366' }}>واتساب مباشر</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(245,239,224,0.45)' }}>010 0000 0000</div>
                </div>
              </a>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <Clock size={16} color="rgba(245,239,224,0.4)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 600, fontSize: 13, color: 'var(--cream)', marginBottom: 4 }}>
                    ساعات العمل
                  </div>
                  <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'rgba(245,239,224,0.5)', lineHeight: 1.8 }}>
                    السبت – الخميس: ١٠ص – ١٠م<br />
                    الجمعة: ٢م – ١٠م
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          padding: '20px 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'rgba(245,239,224,0.35)', margin: 0 }}>
            صُنع بـ ❤️ في مصر — جميع الحقوق محفوظة ©٢٠٢٥ صح وحلو
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(245,239,224,0.25)', margin: 0 }}>
            Made with love in Egypt 🇪🇬
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
