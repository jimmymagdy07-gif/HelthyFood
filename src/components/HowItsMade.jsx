import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  { num: '01', icon: '🌾', title: 'مكونات طبيعية مختارة', desc: 'بنختار كل مكون بعناية — دقيق أرز، جبنة قريش طازجة، بيض بلدي، عسل طبيعي من مصر العليا' },
  { num: '02', icon: '👩‍🍳', title: 'طهي يدوي في مطبخ معتمد', desc: 'كل قطعة بتتعمل باليد في مطبخنا المرخص صحياً — مفيش خطوط إنتاج آلية، كل حاجة تحت إشراف مباشر' },
  { num: '03', icon: '📦', title: 'تغليف محكم وصحي', desc: 'بنغلف بمواد صحية معتمدة محكمة الإغلاق — المبردات بتتوضع في عبوات عازلة للحفاظ على الجودة' },
  { num: '04', icon: '🚀', title: 'توصيل لبابك', desc: 'توصيل نفس اليوم في القاهرة والجيزة — بنتأكد إن منتجاتك توصلك طازجة وفي أحسن حالة' },
];

function Step({ step, index }) {
  const ref = useScrollAnimation(0.1);
  return (
    <div ref={ref} className="fade-up" style={{ animationDelay: `${index * 150}ms` }}>
      <div style={{ position: 'relative', padding: '28px 24px' }}>
        {/* Giant bg number */}
        <div style={{
          position: 'absolute', top: 0, right: 0,
          fontFamily: 'var(--font-display)', fontWeight: 900,
          fontSize: 160, lineHeight: 1, color: 'rgba(253,250,244,0.04)',
          pointerEvents: 'none', userSelect: 'none',
        }}>
          {step.num}
        </div>

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: 20, alignItems: 'flex-start' }}>
          {/* Icon */}
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: 'rgba(196,149,90,0.15)', border: '1px solid rgba(196,149,90,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, flexShrink: 0,
          }}>
            {step.icon}
          </div>

          <div>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--earth)',
              letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6,
            }}>
              STEP {step.num}
            </div>
            <h3 style={{
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 18,
              color: 'var(--cream)', margin: '0 0 8px',
            }}>
              {step.title}
            </h3>
            <p style={{
              fontFamily: 'var(--font-arabic)', fontSize: 14, color: 'rgba(245,239,224,0.6)',
              lineHeight: 1.8, margin: 0,
            }}>
              {step.desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HowItsMade() {
  const titleRef = useScrollAnimation();

  return (
    <section id="how-made" style={{
      background: 'var(--dark)', padding: '100px 24px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative circle */}
      <div style={{
        position: 'absolute', width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,149,90,0.07) 0%, transparent 70%)',
        top: '50%', right: '-10%', transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}
          className="how-grid">

          {/* Left — Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {/* Divider line */}
            <div style={{ width: 2, height: '100%', background: 'rgba(196,149,90,0.15)', position: 'absolute', right: '50%' }} />
            {steps.map((s, i) => <Step key={s.num} step={s} index={i} />)}
          </div>

          {/* Right — Text */}
          <div ref={titleRef} className="fade-up" style={{ paddingRight: 20 }}>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
              letterSpacing: '3px', textTransform: 'uppercase',
              color: 'var(--earth)', marginBottom: 16,
            }}>
              How We Make It / كيف بنعمله
            </div>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
              fontSize: 'clamp(36px, 4vw, 52px)', color: 'var(--cream)',
              lineHeight: 1.1, margin: '0 0 24px',
            }}>
              من المطبخ<br />
              <span style={{ color: 'var(--earth)' }}>لبابك مباشرة</span>
            </h2>
            <p style={{
              fontFamily: 'var(--font-arabic)', fontSize: 16, color: 'rgba(245,239,224,0.65)',
              lineHeight: 1.9, marginBottom: 36,
            }}>
              مش مصنع. مش خطوط إنتاج. كل منتج بيتعمل يومياً في مطبخنا المعتمد — عشان توصلك بأقصى درجة طزاجة وجودة.
            </p>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              {[
                { val: '٣ سنين', label: 'خبرة في تطوير الوصفات' },
                { val: '+٢٠٠٠', label: 'عميل سعيد' },
                { val: '١٠٠٪', label: 'رضا مضمون' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 32, color: 'var(--earth)' }}>{s.val}</div>
                  <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 12, color: 'rgba(245,239,224,0.5)', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .how-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
