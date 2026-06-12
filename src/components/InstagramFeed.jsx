import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { InstagramIcon } from './Icons';

const posts = [
  { id: 1, emoji: '🍫', label: 'بروتين بار شوكولاتة', likes: '٢.٣k', bg: '#E8D9BC' },
  { id: 2, emoji: '🍪', label: 'بسكويت لوز وعسل',   likes: '١.٨k', bg: '#F0E6D2' },
  { id: 3, emoji: '🍮', label: 'كاسترد فانيليا',     likes: '٣.١k', bg: '#EDE0C8' },
  { id: 4, emoji: '🫓', label: 'كريب أرز صباحي',     likes: '١.٢k', bg: '#F5EDE0' },
  { id: 5, emoji: '💪', label: 'بعد التمرين',        likes: '٤.٥k', bg: '#DFC99E' },
  { id: 6, emoji: '🌿', label: 'مكونات طبيعية',     likes: '٢.٧k', bg: '#E2D4B7' },
];

function PostCard({ post, delay }) {
  const [hov, setHov] = useState(false);
  const ref = useScrollAnimation(0.1);

  return (
    <div ref={ref} className="fade-up" style={{ animationDelay: `${delay}ms` }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
          aspectRatio: '1', position: 'relative',
          background: post.bg,
        }}
      >
        {/* Content */}
        <div style={{
          width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 60, transition: 'transform 0.4s ease',
          transform: hov ? 'scale(1.08)' : 'scale(1)',
        }}>
          {post.emoji}
        </div>

        {/* Hover overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(196,149,90,0.85)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 8,
          opacity: hov ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}>
          <InstagramIcon size={28} color="#fff" />
          <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: '#fff', fontWeight: 700, textAlign: 'center', padding: '0 10px' }}>
            {post.label}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
            ❤️ {post.likes}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(255,255,255,0.7)', letterSpacing: '1px' }}>
            @sah_w_helw
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InstagramFeed() {
  const titleRef = useScrollAnimation();

  return (
    <section style={{ background: 'var(--sand)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        <div ref={titleRef} className="fade-up" style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
            <InstagramIcon size={20} color="var(--earth)" />
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
              letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--earth)',
            }}>
              @sah_w_helw
            </div>
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(30px, 4vw, 46px)', color: 'var(--dark)', margin: 0, lineHeight: 1.1,
          }}>
            تابعنا على
            <span style={{ color: 'var(--earth)' }}> Instagram</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
          marginBottom: 36,
        }} className="insta-grid">
          {posts.map((p, i) => <PostCard key={p.id} post={p} delay={i * 80} />)}
        </div>

        <div style={{ textAlign: 'center' }}>
          <a href="https://instagram.com/sah_w_helw" target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            border: '2px solid var(--dark)', color: 'var(--dark)',
            padding: '13px 28px', borderRadius: 10, textDecoration: 'none',
            fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 15,
            transition: 'background 0.2s, color 0.2s',
          }}
            onMouseOver={e => { e.currentTarget.style.background = 'var(--dark)'; e.currentTarget.style.color = 'var(--cream)'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--dark)'; }}
          >
            <InstagramIcon size={18} />
            شوف أكتر على Instagram
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .insta-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
