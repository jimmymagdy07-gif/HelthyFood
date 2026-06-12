import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../lib/api';

const tabs = [
  { id: 'general', label: 'عام' },
  { id: 'delivery', label: 'التوصيل' },
  { id: 'payment', label: 'الدفع' },
];

const fieldsByTab: Record<string, Array<{ key: string; label: string; type?: string }>> = {
  general: [
    { key: 'storeName', label: 'اسم المتجر' },
    { key: 'storePhone', label: 'هاتف المتجر' },
    { key: 'storeEmail', label: 'البريد الإلكتروني' },
    { key: 'whatsappNumber', label: 'رقم WhatsApp' },
  ],
  delivery: [
    { key: 'DELIVERY_FEE_CAIRO', label: 'رسوم توصيل القاهرة والجيزة (ج)' },
    { key: 'DELIVERY_FEE_ALEX', label: 'رسوم توصيل الإسكندرية (ج)' },
    { key: 'DELIVERY_FEE_OTHER', label: 'رسوم توصيل باقي المحافظات (ج)' },
    { key: 'COLD_PACK_FEE', label: 'رسوم التغليف البارد (ج)' },
    { key: 'FREE_DELIVERY_THRESHOLD', label: 'حد الشحن المجاني (ج)' },
  ],
  payment: [
    { key: 'paymobEnabled', label: 'تفعيل الدفع بالبطاقة (PayMob)', type: 'checkbox' },
    { key: 'codEnabled', label: 'تفعيل الدفع عند الاستلام', type: 'checkbox' },
  ],
};

const inpStyle: React.CSSProperties = {
  width: '100%', padding: '9px 12px', borderRadius: 8,
  background: 'var(--bg-hover)', border: '1px solid var(--border)',
  color: 'var(--text-main)', fontSize: 13, fontFamily: 'var(--font-body)',
};

export default function Settings() {
  const qc = useQueryClient();
  const [tab, setTab] = useState('general');
  const [form, setForm] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const { data } = useQuery({
    queryKey: ['settings'],
    queryFn: () => settingsApi.get().then((r) => r.data),
  });

  const settings: Record<string, string> = data?.settings ?? {};

  useEffect(() => { setForm({}); }, [data]);

  const save = useMutation({
    mutationFn: (d: Record<string, string>) => settingsApi.update(d),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['settings'] });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    },
  });

  const val = (key: string) => form[key] ?? settings[key] ?? '';
  const set = (key: string, v: string) => setForm((f) => ({ ...f, [key]: v }));
  const handleSave = () => save.mutate({ ...settings, ...form });

  const fields = fieldsByTab[tab] ?? [];

  return (
    <div className="fade-in" style={{ maxWidth: 600 }}>
      {/* Tabs */}
      <div style={{
        display: 'flex', gap: 4, background: 'var(--bg-card)',
        border: '1px solid var(--border)', borderRadius: 12,
        padding: 6, marginBottom: 20, width: 'fit-content',
      }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '7px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
              background: tab === t.id ? 'var(--earth)' : 'transparent',
              color: tab === t.id ? '#0F0F0F' : 'var(--text-soft)',
              fontWeight: tab === t.id ? 700 : 400,
              fontSize: 13, fontFamily: 'var(--font-body)',
              transition: 'all 0.15s',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
        {fields.map((f) => (
          <div key={f.key} style={{ marginBottom: 18 }}>
            <label style={{ fontSize: 13, color: 'var(--text-soft)', display: 'block', marginBottom: 6 }}>
              {f.label}
            </label>
            {f.type === 'checkbox' ? (
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={val(f.key) === 'true'}
                  onChange={(e) => set(f.key, e.target.checked ? 'true' : 'false')}
                  style={{ width: 16, height: 16, cursor: 'pointer', accentColor: 'var(--earth)' }}
                />
                <span style={{ fontSize: 13 }}>مفعّل</span>
              </label>
            ) : (
              <input
                value={val(f.key)}
                onChange={(e) => set(f.key, e.target.value)}
                style={inpStyle}
              />
            )}
          </div>
        ))}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
          <button
            onClick={handleSave}
            disabled={save.isPending}
            style={{
              padding: '10px 24px', borderRadius: 8, border: 'none',
              background: 'var(--earth)', color: '#0F0F0F', fontWeight: 700,
              fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font-body)',
            }}
          >
            {save.isPending ? 'جارٍ الحفظ...' : 'حفظ الإعدادات'}
          </button>
          {saved && (
            <span style={{ fontSize: 13, color: 'var(--green)' }}>تم الحفظ بنجاح ✓</span>
          )}
        </div>
      </div>
    </div>
  );
}
