import { useState, useEffect, useRef } from 'react';
import { Star, ChevronRight, ChevronLeft } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { testimonials } from '../data/products';

function Stars() {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {Array(5).fill(0).map((_, i) => (
        <Star key={i} size={14} fill="var(--earth)" color="var(--earth)" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const titleRef = useScrollAnimation();
  const intervalRef = useRef(null);

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setActive(v => (v + 1) % testimonials.length);
    }, 4000);
  };

  useEffect(() => {
    startAuto();
    return () => clearInterval(intervalRef.current);
  }, []);

  const goTo = (i) => {
    clearInterval(intervalRef.current);
    setActive(i);
    startAuto();
  };

  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((active + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section style={{ background: 'var(--sand)', padding: '100px 24px', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        <div ref={titleRef} className="fade-up" style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
            letterSpacing: '3px', textTransform: 'uppercase',
            color: 'var(--earth)', marginBottom: 12,
          }}>
            Testimonials / آراء العملاء
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(32px, 4.5vw, 50px)', color: 'var(--dark)', margin: 0, lineHeight: 1.1,
          }}>
            عملاؤنا
            <span style={{ color: 'var(--earth)' }}> بيتكلموا</span>
          </h2>
        </div>

        {/* Main testimonial */}
        <div style={{
          maxWidth: 760, margin: '0 auto', textAlign: 'center',
          padding: '0 20px',
        }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(22px, 3.5vw, 34px)', color: 'var(--earth)',
            lineHeight: 1.5, marginBottom: 32,
            minHeight: 120,
            transition: 'opacity 0.4s ease',
          }}>
            "{t.text}"
          </div>

          {/* Author */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            {/* Avatar */}
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'var(--earth)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 20, color: '#fff',
              border: '3px solid var(--cream)',
              boxShadow: '0 4px 16px rgba(196,149,90,0.3)',
            }}>
              {t.avatar[0]}
            </div>

            <Stars />

            <div>
              <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16, color: 'var(--dark)' }}>
                {t.name}
              </div>
              <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'var(--text-soft)' }}>
                {t.area}
              </div>
            </div>

            <div style={{
              background: 'var(--earth)', color: '#fff',
              padding: '4px 14px', borderRadius: 20,
              fontFamily: 'var(--font-arabic)', fontSize: 12, fontWeight: 700,
            }}>
              {t.product}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, marginTop: 48 }}>
          <button onClick={prev} style={{
            background: 'var(--white)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(28,20,9,0.1)',
          }}>
            <ChevronRight size={20} color="var(--dark)" />
          </button>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} className={`swiper-dot ${i === active ? 'active' : ''}`}
                style={{ border: 'none', cursor: 'pointer', padding: 0 }} />
            ))}
          </div>

          <button onClick={next} style={{
            background: 'var(--white)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(28,20,9,0.1)',
          }}>
            <ChevronLeft size={20} color="var(--dark)" />
          </button>
        </div>
      </div>
    </section>
  );
}
