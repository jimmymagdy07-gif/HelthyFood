import { useQuery } from '@tanstack/react-query';
import { statsApi } from '../lib/api';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

export default function Analytics() {
  const { data: revenue } = useQuery({
    queryKey: ['revenue'],
    queryFn: () => statsApi.revenue().then((r) => r.data),
  });
  const { data: topProducts } = useQuery({
    queryKey: ['topProducts'],
    queryFn: () => statsApi.topProducts().then((r) => r.data),
  });

  const chart = revenue?.chart ?? [];
  const products = topProducts?.products ?? [];
  const maxSold = products[0]?.totalSold ?? 1;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Revenue area */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: '0 0 20px' }}>
          الإيرادات اليومية (30 يوم)
        </h2>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chart}>
            <defs>
              <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C4955A" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#C4955A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8A7A6A' }} tickFormatter={(v) => v.slice(5)} />
            <YAxis tick={{ fontSize: 11, fill: '#8A7A6A' }} />
            <Tooltip
              contentStyle={{ background: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: 8 }}
              formatter={(v: number) => [`${v.toLocaleString()} ج`, 'الإيرادات']}
            />
            <Area type="monotone" dataKey="revenue" stroke="#C4955A" strokeWidth={2} fill="url(#revArea)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Orders bar */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: '0 0 20px' }}>
            الطلبات اليومية
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#8A7A6A' }} tickFormatter={(v) => v.slice(8)} />
              <YAxis tick={{ fontSize: 10, fill: '#8A7A6A' }} />
              <Tooltip
                contentStyle={{ background: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: 8 }}
                formatter={(v: number) => [v, 'طلبات']}
              />
              <Bar dataKey="orders" fill="#5B9BD5" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top products */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: '0 0 20px' }}>
            أكثر المنتجات مبيعاً
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {products.map((p: any, i: number) => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: 6, flexShrink: 0,
                  background: i === 0 ? '#C4955A' : i === 1 ? '#5B9BD5' : '#222222',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: i < 2 ? '#0F0F0F' : '#8A7A6A',
                }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.nameAr}
                  </div>
                  <div style={{ height: 4, background: 'var(--bg-hover)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', borderRadius: 2, background: '#C4955A',
                      width: `${Math.min(100, (p.totalSold / maxSold) * 100)}%`,
                      transition: 'width 0.5s ease',
                    }} />
                  </div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--earth)', fontFamily: 'var(--font-en)', flexShrink: 0 }}>
                  {p.totalSold}
                </div>
              </div>
            ))}
            {products.length === 0 && (
              <div style={{ fontSize: 13, color: 'var(--text-soft)' }}>لا توجد بيانات بعد</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
