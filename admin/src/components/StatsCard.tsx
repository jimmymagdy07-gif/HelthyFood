import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: string;
  trend?: number;
}

export default function StatsCard({
  title, value, subtitle, icon: Icon,
  color = 'var(--earth)', trend,
}: StatsCardProps) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-soft)', marginBottom: 6 }}>{title}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-en)' }}>{value}</div>
          {subtitle && <div style={{ fontSize: 12, color: 'var(--text-soft)', marginTop: 4 }}>{subtitle}</div>}
        </div>
        <div style={{
          width: 44, height: 44, borderRadius: 10,
          background: `${color}20`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={20} color={color} />
        </div>
      </div>
      {trend !== undefined && (
        <div style={{ fontSize: 12, color: trend >= 0 ? 'var(--green)' : 'var(--red)' }}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% مقارنة بالشهر الماضي
        </div>
      )}
    </div>
  );
}
