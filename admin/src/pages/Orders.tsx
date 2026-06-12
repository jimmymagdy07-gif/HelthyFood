import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ordersApi } from '../lib/api';
import StatusBadge from '../components/StatusBadge';
import { Search, ChevronLeft, ChevronRight, X, Phone, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

const ALL_STATUSES = ['pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled'];
const STATUS_AR: Record<string, string> = {
  pending: 'معلق', confirmed: 'مؤكد', preparing: 'تحضير',
  shipped: 'شحن', delivered: 'تسليم', cancelled: 'إلغاء',
};

export default function Orders() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<any>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['orders', { search, status, page }],
    queryFn: () => ordersApi.list({ search: search || undefined, status: status || undefined, page, limit: 20 }).then((r) => r.data),
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => ordersApi.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }),
  });

  const notify = useMutation({
    mutationFn: (id: string) => ordersApi.notify(id),
  });

  const orders = data?.orders ?? [];
  const total = data?.total ?? 0;
  const pages = Math.ceil(total / 20);

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Filters */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 12, padding: 16,
        display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 200,
          background: 'var(--bg-hover)', borderRadius: 8, padding: '8px 12px',
          border: '1px solid var(--border)',
        }}>
          <Search size={14} color="var(--text-soft)" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="بحث بالاسم أو رقم الطلب..."
            style={{
              background: 'none', border: 'none', outline: 'none',
              color: 'var(--text-main)', fontSize: 13, flex: 1, fontFamily: 'var(--font-body)',
            }}
          />
        </div>
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          style={{
            background: 'var(--bg-hover)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '8px 12px', color: 'var(--text-main)',
            fontSize: 13, fontFamily: 'var(--font-body)', cursor: 'pointer',
          }}
        >
          <option value="">كل الحالات</option>
          {ALL_STATUSES.map((s) => <option key={s} value={s}>{STATUS_AR[s]}</option>)}
        </select>
        <div style={{ fontSize: 13, color: 'var(--text-soft)', marginRight: 'auto' }}>{total} طلب</div>
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 12, overflow: 'hidden',
      }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-soft)' }}>جارٍ التحميل...</div>
        ) : (
          <>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>العميل</th>
                  <th>المبلغ</th>
                  <th>الدفع</th>
                  <th>الحالة</th>
                  <th>التاريخ</th>
                  <th>تعديل</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o: any) => (
                  <tr key={o.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(o)}>
                    <td style={{ fontFamily: 'var(--font-en)', color: 'var(--earth)', fontWeight: 600 }}>
                      #{o.id.slice(-6).toUpperCase()}
                    </td>
                    <td>
                      <div style={{ fontSize: 14 }}>{o.customer?.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-soft)', fontFamily: 'var(--font-en)' }}>{o.customer?.phone}</div>
                    </td>
                    <td style={{ fontFamily: 'var(--font-en)', fontWeight: 600 }}>{o.total?.toLocaleString()} ج</td>
                    <td><StatusBadge status={o.paymentStatus} /></td>
                    <td><StatusBadge status={o.status} /></td>
                    <td style={{ fontSize: 12, color: 'var(--text-soft)' }}>
                      {format(new Date(o.createdAt), 'dd/MM/yyyy', { locale: ar })}
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <select
                        value={o.status}
                        onChange={(e) => updateStatus.mutate({ id: o.id, status: e.target.value })}
                        style={{
                          background: 'var(--bg-hover)', border: '1px solid var(--border)',
                          borderRadius: 6, padding: '4px 8px', color: 'var(--text-main)',
                          fontSize: 12, fontFamily: 'var(--font-body)', cursor: 'pointer',
                        }}
                      >
                        {ALL_STATUSES.map((s) => <option key={s} value={s}>{STATUS_AR[s]}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {pages > 1 && (
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: '12px 20px', borderTop: '1px solid var(--border)',
              }}>
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer', color: 'var(--text-main)' }}
                >
                  <ChevronRight size={16} />
                </button>
                <span style={{ fontSize: 13, color: 'var(--text-soft)' }}>{page} / {pages}</span>
                <button
                  onClick={() => setPage((p) => Math.min(pages, p + 1))}
                  disabled={page === pages}
                  style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer', color: 'var(--text-main)' }}
                >
                  <ChevronLeft size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Order drawer */}
      {selected && (
        <>
          <div
            onClick={() => setSelected(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }}
          />
          <div className="slide-in-right" style={{
            position: 'fixed', top: 0, right: 0, bottom: 0, width: 420,
            background: 'var(--bg-card)', borderLeft: '1px solid var(--border)',
            zIndex: 50, overflowY: 'auto', padding: 24,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>
                طلب #{selected.id.slice(-6).toUpperCase()}
              </h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="var(--text-soft)" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Customer */}
              <div style={{ background: 'var(--bg-hover)', borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 12, color: 'var(--text-soft)', marginBottom: 8 }}>بيانات العميل</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <Phone size={13} color="var(--earth)" />
                  <span style={{ fontSize: 13 }}>{selected.customer?.name}</span>
                  <span style={{ fontSize: 13, color: 'var(--text-soft)', fontFamily: 'var(--font-en)' }}>{selected.customer?.phone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <MapPin size={13} color="var(--earth)" style={{ marginTop: 2 }} />
                  <span style={{ fontSize: 13 }}>{selected.address}</span>
                </div>
              </div>

              {/* Items */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>المنتجات</div>
                {(selected.items ?? []).map((item: any) => (
                  <div key={item.id} style={{
                    display: 'flex', justifyContent: 'space-between',
                    padding: '8px 0', borderBottom: '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: 13 }}>{item.product?.nameAr} × {item.qty}</span>
                    <span style={{ fontSize: 13, fontFamily: 'var(--font-en)' }}>
                      {(item.price * item.qty).toLocaleString()} ج
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={{ background: 'var(--bg-hover)', borderRadius: 10, padding: 16 }}>
                {[
                  { label: 'المجموع الفرعي', val: selected.subtotal },
                  { label: 'التوصيل', val: selected.deliveryFee },
                ].map(({ label, val }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                    <span style={{ color: 'var(--text-soft)' }}>{label}</span>
                    <span>{val?.toLocaleString()} ج</span>
                  </div>
                ))}
                {selected.discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                    <span style={{ color: 'var(--green)' }}>خصم</span>
                    <span style={{ color: 'var(--green)' }}>- {selected.discount?.toLocaleString()} ج</span>
                  </div>
                )}
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontWeight: 700, fontSize: 15,
                  borderTop: '1px solid var(--border)', paddingTop: 8, marginTop: 4,
                }}>
                  <span>الإجمالي</span>
                  <span style={{ color: 'var(--earth)' }}>{selected.total?.toLocaleString()} ج</span>
                </div>
              </div>

              {/* Status update */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>تحديث الحالة</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {ALL_STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        updateStatus.mutate({ id: selected.id, status: s });
                        setSelected({ ...selected, status: s });
                      }}
                      style={{
                        padding: '6px 14px', borderRadius: 20, fontSize: 12,
                        border: selected.status === s ? 'none' : '1px solid var(--border)',
                        background: selected.status === s ? 'var(--earth)' : 'var(--bg-hover)',
                        color: selected.status === s ? '#0F0F0F' : 'var(--text-soft)',
                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                      }}
                    >
                      {STATUS_AR[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* WhatsApp notify */}
              <button
                onClick={() => notify.mutate(selected.id)}
                disabled={notify.isPending}
                style={{
                  padding: '10px', borderRadius: 8,
                  background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.3)',
                  color: '#25D366', fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
                }}
              >
                {notify.isPending ? 'جارٍ الإرسال...' : 'إرسال إشعار WhatsApp'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
