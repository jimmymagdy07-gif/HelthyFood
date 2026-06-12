import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/201000000000"
      target="_blank"
      rel="noreferrer"
      className="pulse-wa"
      title="تواصل معنا على واتساب"
      style={{
        position: 'fixed', bottom: 28, left: 28, zIndex: 250,
        width: 58, height: 58, borderRadius: '50%',
        background: '#25D366',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 6px 24px rgba(37,211,102,0.4)',
        textDecoration: 'none',
        transition: 'transform 0.2s, filter 0.2s',
      }}
      onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.1)'; }}
      onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      <MessageCircle size={26} color="#fff" fill="#fff" />
    </a>
  );
}
