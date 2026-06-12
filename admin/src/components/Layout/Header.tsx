import { Bell, Search } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header style={{
      height: 60,
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      background: 'var(--bg-card)',
      position: 'sticky',
      top: 0,
      zIndex: 10,
      flexShrink: 0,
    }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'var(--bg-hover)', borderRadius: 8, padding: '6px 12px',
          border: '1px solid var(--border)',
        }}>
          <Search size={14} color="var(--text-soft)" />
          <input
            placeholder="بحث..."
            style={{
              background: 'none', border: 'none', outline: 'none',
              color: 'var(--text-main)', fontSize: 13, width: 140,
              fontFamily: 'var(--font-body)',
            }}
          />
        </div>
        <button style={{
          background: 'var(--bg-hover)', border: '1px solid var(--border)',
          borderRadius: 8, padding: 8, cursor: 'pointer', position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Bell size={16} color="var(--text-soft)" />
          <span style={{
            position: 'absolute', top: 4, right: 4,
            width: 6, height: 6, borderRadius: '50%', background: 'var(--red)',
          }} />
        </button>
      </div>
    </header>
  );
}
