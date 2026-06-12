import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingCart, Package, Users,
  BarChart3, Tag, Settings, LogOut, Leaf,
} from 'lucide-react';
import { useAuthStore } from '../../store/useStore';
import { authApi } from '../../lib/api';

const nav = [
  { to: '/', icon: LayoutDashboard, label: 'الرئيسية', end: true },
  { to: '/orders', icon: ShoppingCart, label: 'الطلبات' },
  { to: '/products', icon: Package, label: 'المنتجات' },
  { to: '/customers', icon: Users, label: 'العملاء' },
  { to: '/analytics', icon: BarChart3, label: 'التحليلات' },
  { to: '/promos', icon: Tag, label: 'الكوبونات' },
  { to: '/settings', icon: Settings, label: 'الإعدادات' },
];

export default function Sidebar() {
  const { user, clearAuth } = useAuthStore();

  const handleLogout = async () => {
    await authApi.logout().catch(() => {});
    clearAuth();
  };

  return (
    <aside style={{
      width: 220,
      background: 'var(--bg-card)',
      borderLeft: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      flexShrink: 0,
    }}>
      <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--earth)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Leaf size={18} color="#0F0F0F" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-main)' }}>صح وحلو</div>
            <div style={{ fontSize: 11, color: 'var(--text-soft)' }}>لوحة التحكم</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        {nav.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 8,
              marginBottom: 2,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'var(--earth)' : 'var(--text-soft)',
              background: isActive ? 'var(--earth-dim)' : 'transparent',
              transition: 'all 0.15s',
            })}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '16px 12px', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 13, color: 'var(--text-main)', fontWeight: 600, marginBottom: 2 }}>{user?.name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-soft)', marginBottom: 12, fontFamily: 'var(--font-en)' }}>{user?.phone}</div>
        <button
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 13, color: 'var(--red)', background: 'none',
            border: 'none', cursor: 'pointer', padding: '6px 0', fontFamily: 'var(--font-body)',
          }}
        >
          <LogOut size={15} />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}
