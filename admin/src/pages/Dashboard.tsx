import { useQuery } from '@tanstack/react-query';
import { statsApi, ordersApi } from '../lib/api';
import StatsCard from '../components/StatsCard';
import StatusBadge from '../components/StatusBadge';
import { ShoppingCart, DollarSign, Users, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => statsApi.summary().then((r) => r.data),
  });
  const { data: revenue } = useQuery({
    queryKey: ['revenue'],
    queryFn: () => statsApi.revenue().then((r) => r.data),
  });
  const { data: recentOrders } = useQuery({
    queryKey: ['orders', 'recent'],
    queryFn: () => ordersApi.list({ limit: 5, sort: 'createdAt_desc' }).then((r) => r.data),
  });

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        <StatsCard
          title="إجمالي الإيرادات"
          value={`${(stats?.totalRevenue ?? 0).toLocaleString()} ج`}
          icon={DollarSign}
          color="var(--earth)"
          trend={stats?.revenueTrend}
        />
        <StatsCard title="طلبات اليوم" value={stats?.todayOrders ?? 0} icon={ShoppingCart} color="var(--blue)" />
        <StatsCard title="طلبات معلقة" value={stats?.pendingOrders ?? 0} icon={Clock} color="var(--yellow)" />
        <StatsCard title="إجمالي العملاء" value={stats?.totalCustomers ?? 0} icon={Users} color="var(--green)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        {/* Revenue chart */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 12, padding: 20,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>الإيرادات (30 يوم)</h2>
            <TrendingUp size={18} color="var(--earth)" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenue?.chart ?? []}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C4955A" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C4955A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: '#8A7A6A' }}
                tickFormatter={(v) => v.slice(5)}
              />
              <YAxis tick={{ fontSize: 11, fill: '#8A7A6A' }} />
              <Tooltip
                contentStyle={{ background: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: 8 }}
                labelStyle={{ color: '#8A7A6A' }}
                itemStyle={{ color: '#C4955A' }}
                formatter={(v: number) => [`${v.toLocaleString()} ج`, 'الإيرادات']}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#C4955A"
                strokeWidth={2}
                fill="url(#revGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Low stock */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 12, padding: 20,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <AlertTriangle size={16} color="var(--yellow)" />
            <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>مخزون منخفض</h2>
          </div>
          {(stats?.lowStock ?? []).length === 0 ? (
            <div style={{ fontSize: 13, color: 'var(--text-soft)' }}>المخزون في مستوى جيد ✓</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(stats?.lowStock ?? []).map((p: any) => (
                <div key={p.id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '8px 12px', background: 'var(--bg-hover)', borderRadius: 8,
                }}>
                  <div style={{ fontSize: 13 }}>{p.nameAr}</div>
                  <span className="badge badge-pending">{p.stock} قطعة</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent orders */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 12, overflow: 'hidden',
      }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>آخر الطلبات</h2>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>رقم الطلب</th>
              <th>العميل</th>
              <th>المبلغ</th>
              <th>الحالة</th>
              <th>التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {(recentOrders?.orders ?? []).map((o: any) => (
              <tr key={o.id}>
                <td style={{ fontFamily: 'var(--font-en)', fontSize: 13, color: 'var(--earth)', fontWeight: 600 }}>
                  #{o.id.slice(-6).toUpperCase()}
                </td>
                <td style={{ fontSize: 13 }}>{o.customer?.name ?? 'عميل'}</td>
                <td style={{ fontFamily: 'var(--font-en)', fontSize: 13, fontWeight: 600 }}>
                  {o.total?.toLocaleString()} ج
                </td>
                <td><StatusBadge status={o.status} /></td>
                <td style={{ fontSize: 12, color: 'var(--text-soft)' }}>
                  {format(new Date(o.createdAt), 'dd MMM yyyy', { locale: ar })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
