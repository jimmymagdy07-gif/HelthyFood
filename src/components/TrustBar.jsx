const items = [
  '🌾 دقيق أرز طبيعي',
  '🥚 بروتين عالي',
  '🚫 بدون سكر مضاف',
  '📦 توصيل سريع',
  '✅ مرخص صحياً',
  '💪 مناسب للـ Gym',
  '🇪🇬 صُنع في مصر',
  '🏠 وصفات منزلية',
];

export default function TrustBar() {
  const doubled = [...items, ...items];

  return (
    <div style={{
      background: 'var(--earth)', overflow: 'hidden',
      padding: '14px 0', position: 'relative', zIndex: 2,
    }}>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 14,
            color: '#fff', whiteSpace: 'nowrap', padding: '0 28px',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            {item}
            <span style={{ opacity: 0.45, marginRight: 8 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
