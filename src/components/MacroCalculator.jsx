import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';

const goals = [
  { id: 'loss',     label: 'تخسيس',         factor: 1.6 },
  { id: 'maintain', label: 'الحفاظ',         factor: 1.8 },
  { id: 'gain',     label: 'بناء عضل',       factor: 2.2 },
];

const activities = [
  { id: 'low',  label: 'خفيف',   mult: 1 },
  { id: 'mid',  label: 'متوسط',  mult: 1.15 },
  { id: 'high', label: 'عالي',   mult: 1.35 },
];

function AnimatedNum({ value }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    const steps = 25;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setDisplay(Math.round(start + (diff * step) / steps));
      if (step >= steps) clearInterval(timer);
    }, 20);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}

export default function MacroCalculator() {
  const [weight, setWeight] = useState(70);
  const [goal, setGoal] = useState('maintain');
  const [activity, setActivity] = useState('mid');
  const titleRef = useScrollAnimation();
  const { addItem } = useCartStore();

  const goalFactor = goals.find(g => g.id === goal)?.factor ?? 1.8;
  const actMult    = activities.find(a => a.id === activity)?.mult ?? 1.15;
  const dailyProtein = Math.round(weight * goalFactor * actMult);

  const suggestions = products.filter(p => p.macros.protein >= 15).slice(0, 2);
  const barCoverage = Math.round((products[0].macros.protein / dailyProtein) * 100);

  return (
    <section style={{
      background: 'linear-gradient(135deg, var(--earth) 0%, #a07840 100%)',
      padding: '100px 24px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Deco circle */}
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)',
        top: '-10%', left: '-8%', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 2 }}>

        <div ref={titleRef} className="fade-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
            letterSpacing: '3px', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.6)', marginBottom: 12,
          }}>
            Protein Calculator / حاسبة البروتين
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(30px, 4vw, 48px)', color: '#fff', margin: 0, lineHeight: 1.1,
          }}>
            اعرف إيه اللي
            <span style={{ color: 'var(--dark)' }}> تاكله النهارده</span>
          </h2>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)',
          borderRadius: 24, padding: '44px 40px', border: '1px solid rgba(255,255,255,0.2)',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48,
        }} className="calc-grid">

          {/* Inputs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

            {/* Weight */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <label style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 15, color: '#fff' }}>
                  وزنك
                </label>
                <span style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: '#fff',
                }}>
                  {weight} <span style={{ fontSize: 14, fontFamily: 'var(--font-arabic)' }}>kg</span>
                </span>
              </div>
              <input type="range" min={40} max={150} value={weight}
                onChange={e => setWeight(+e.target.value)}
                style={{ width: '100%', height: 6, cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>40kg</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>150kg</span>
              </div>
            </div>

            {/* Goal */}
            <div>
              <label style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 15, color: '#fff', display: 'block', marginBottom: 12 }}>
                هدفك
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                {goals.map(g => (
                  <button key={g.id} onClick={() => setGoal(g.id)} style={{
                    flex: 1, padding: '10px 4px', borderRadius: 10,
                    border: goal === g.id ? '2px solid #fff' : '2px solid rgba(255,255,255,0.25)',
                    background: goal === g.id ? 'rgba(255,255,255,0.2)' : 'transparent',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 13,
                    color: '#fff', transition: 'all 0.2s',
                  }}>
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div>
              <label style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 15, color: '#fff', display: 'block', marginBottom: 12 }}>
                نشاطك اليومي
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                {activities.map(a => (
                  <button key={a.id} onClick={() => setActivity(a.id)} style={{
                    flex: 1, padding: '10px 4px', borderRadius: 10,
                    border: activity === a.id ? '2px solid #fff' : '2px solid rgba(255,255,255,0.25)',
                    background: activity === a.id ? 'rgba(255,255,255,0.2)' : 'transparent',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 13,
                    color: '#fff', transition: 'all 0.2s',
                  }}>
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Output */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center' }}>
            {/* Result */}
            <div style={{
              background: 'rgba(255,255,255,0.15)', borderRadius: 16, padding: 28,
              textAlign: 'center', border: '1px solid rgba(255,255,255,0.25)',
            }}>
              <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 8 }}>
                البروتين اليومي المطلوب
              </div>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 72, color: '#fff', lineHeight: 1,
              }}>
                <AnimatedNum value={dailyProtein} />
                <span style={{ fontSize: 24, marginRight: 4 }}>g</span>
              </div>
              <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 8 }}>
                بروتين يومياً لتحقيق هدفك
              </div>
            </div>

            {/* Coverage */}
            <div style={{
              background: 'rgba(28,20,9,0.25)', borderRadius: 14, padding: '18px 20px',
              border: '1px solid rgba(28,20,9,0.2)',
            }}>
              <p style={{
                fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'rgba(255,255,255,0.85)',
                margin: '0 0 10px', lineHeight: 1.6,
              }}>
                🔥 البروتين بار بتاعنا هيغطيلك
                <strong style={{ color: '#fff' }}> {barCoverage}٪ </strong>
                من احتياجك اليومي
              </p>
              <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 6, height: 8, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: '#fff', borderRadius: 6,
                  width: `${Math.min(barCoverage, 100)}%`, transition: 'width 0.6s ease',
                }} />
              </div>
            </div>

            {/* Suggestion */}
            <div>
              <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10 }}>
                المنتجات المناسبة ليك:
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {suggestions.map(p => (
                  <button key={p.id} onClick={() => addItem(p)} style={{
                    flex: 1, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
                    borderRadius: 12, padding: '10px 8px', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                    transition: 'background 0.2s',
                  }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
                    onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                  >
                    <span style={{ fontSize: 24 }}>{p.emoji}</span>
                    <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 12, color: '#fff', fontWeight: 700 }}>{p.name}</span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{p.macros.protein}g protein</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .calc-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
