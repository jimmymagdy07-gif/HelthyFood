import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Clock, Truck, MapPin, Thermometer } from 'lucide-react';

const areas = [
  {
    icon: '🏙️', region: 'القاهرة والجيزة',
    time: 'توصيل نفس اليوم', badge: 'الأسرع',
    badgeColor: 'var(--terracotta)',
    desc: 'جميع المنتجات بما فيها المبردة',
    cold: true,
  },
  {
    icon: '🌊', region: 'الإسكندرية',
    time: '٢٤ ساعة', badge: 'سريع',
    badgeColor: 'var(--sage)',
    desc: 'المنتجات الجافة فقط',
    cold: false,
  },
  {
    icon: '🇪🇬', region: 'باقي المحافظات',
    time: '٢–٣ أيام', badge: 'متاح',
    badgeColor: 'var(--earth)',
    desc: 'بسكويت وكريب أرز فقط',
    cold: false,
  },
];

function AreaCard({ area, delay }) {
  const ref = useScrollAnimation(0.1);
  return (
    <div ref={ref} className="fade-up" style={{ animationDelay: `${delay}ms` }}>
      <div style={{
        background: 'var(--white)', borderRadius: 20, padding: 28,
        border: '1px solid var(--sand)',
        boxShadow: '0 4px 20px rgba(28,20,9,0.06)',
        height: '100%',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div style={{ fontSize: 40 }}>{area.icon}</div>
          <div style={{
            background: area.badgeColor, color: '#fff',
            padding: '4px 12px', borderRadius: 20,
            fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 12,
          }}>
            {area.badge}
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 20, color: 'var(--dark)', margin: '0 0 8px' }}>
          {area.region}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Clock size={14} color="var(--earth)" />
          <span style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 15, color: 'var(--earth)' }}>
            {area.time}
          </span>
        </div>

        <p style={{ fontFamily: 'var(--font-arabic)', fontSize: 14, color: 'var(--text-soft)', margin: '0 0 16px', lineHeight: 1.6 }}>
          {area.desc}
        </p>

        {area.cold && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(122,140,110,0.1)', padding: '8px 14px', borderRadius: 10,
          }}>
            <Thermometer size={14} color="var(--sage)" />
            <span style={{ fontFamily: 'var(--font-arabic)', fontSize: 12, color: 'var(--sage)', fontWeight: 600 }}>
              يُوصَّل بعبوات عازلة للحرارة
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DeliveryAreas() {
  const titleRef = useScrollAnimation();

  return (
    <section style={{ background: 'var(--cream)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        <div ref={titleRef} className="fade-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
            letterSpacing: '3px', textTransform: 'uppercase',
            color: 'var(--earth)', marginBottom: 12,
          }}>
            Delivery / التوصيل
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(32px, 4.5vw, 50px)', color: 'var(--dark)', margin: 0, lineHeight: 1.1,
          }}>
            بنوصلك
            <span style={{ color: 'var(--earth)' }}> أينما كنت</span>
          </h2>
        </div>

        {/* Free delivery banner */}
        <div style={{
          background: 'var(--dark)', borderRadius: 16, padding: '18px 28px',
          display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36,
          flexWrap: 'wrap',
        }}>
          <Truck size={24} color="var(--earth)" />
          <div>
            <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16, color: 'var(--cream)' }}>
              🎁 توصيل مجاني لطلبات فوق ٢٠٠ جنيه
            </div>
            <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'rgba(245,239,224,0.55)', marginTop: 4 }}>
              في القاهرة والجيزة — أضف للسلة وشوف الوفر
            </div>
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
        }}>
          {areas.map((a, i) => <AreaCard key={a.region} area={a} delay={i * 100} />)}
        </div>
      </div>
    </section>
  );
}
