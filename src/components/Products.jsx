import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ProductCard from './ProductCard';
import { products } from '../data/products';

function AnimatedCard({ product, delay }) {
  const ref = useScrollAnimation();
  return (
    <div ref={ref} className="fade-up" style={{ animationDelay: `${delay}ms` }}>
      <ProductCard product={product} />
    </div>
  );
}

export default function Products() {
  const titleRef = useScrollAnimation();

  return (
    <section id="products" style={{ background: 'var(--cream)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* Header */}
        <div ref={titleRef} className="fade-up" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{
            display: 'inline-block',
            fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
            letterSpacing: '3px', textTransform: 'uppercase',
            color: 'var(--earth)', marginBottom: 12,
          }}>
            منتجاتنا / Our Products
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(36px, 5vw, 56px)', color: 'var(--dark)',
            lineHeight: 1.1, margin: 0,
          }}>
            كل حاجة عملناها
            <span style={{ color: 'var(--earth)' }}> بإيدينا</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-arabic)', fontSize: 16, color: 'var(--text-soft)',
            marginTop: 16, maxWidth: 500, marginLeft: 'auto', marginRight: 'auto',
          }}>
            مكونات طبيعية مختارة، طهي يدوي في مطبخ معتمد، وصفات مطورة لتناسب أهدافك
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 28,
        }}>
          {products.map((p, i) => (
            <AnimatedCard key={p.id} product={p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
