import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../lib/api';
import StatusBadge from '../components/StatusBadge';
import { Search, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { format } from 'date-fns';

export default function Customers() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<any>(null);
  const [note, setNote] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['customers', { search, page }],
    queryFn: () => customersApi.list({ search: search || undefined, page, limit: 20 }).then((r) => r.data),
  });

  const { data: custDetail } = useQuery({
    queryKey: ['customer', selected?.id],
    queryFn: () => customersApi.get(selected!.id).then((r) => r.data),
    enabled: !!selected,
  });

  const addNote = useMutation({
    mutationFn: () => customersApi.addNote(selected!.id, note),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['customer', selected?.id] }); setNote(''); },
  });

  const customers = data?.customers ?? [];
  const total = data?.total ?? 0;
  const pages = Math.ceil(total / 20);

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Toolbar */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 16,
        display: 'flex', gap: 12, alignItems: 'center',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, flex: 1,
          background: 'var(--bg-hover)', borderRadius: 8, padding: '8px 12px', border: '1px solid var(--border)',
        }}>
          <Search size={14} color="var(--text-soft)" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="بحث بالاسم أو الهاتف..."
            style={{
              background: 'none', border: 'none', outline: 'none',
              color: 'var(--text-main)', fontSize: 13, flex: 1, fontFamily: 'var(--font-body)',
            }}
          />
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-soft)' }}>{total} عميل</div>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-soft)' }}>جارٍ التحميل...</div>
        ) : (
          <>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>الاسم</th>
                  <th>الهاتف</th>
                  <th>عدد الطلبات</th>
                  <th>إجمالي الإنفاق</th>
                  <th>انضم في</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c: any) => (
                  <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(c)}>
                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                    <td style={{ fontFamily: 'var(--font-en)', fontSize: 13 }}>{c.phone}</td>
                    <td style={{ fontFamily: 'var(--font-en)' }}>{c._count?.orders ?? 0}</td>
                    <td style={{ fontFamily: 'var(--font-en)' }}>{(c.totalSpent ?? 0).toLocaleString()} ج</td>
                    <td style={{ fontSize: 12, color: 'var(--text-soft)' }}>
                      {format(new Date(c.createdAt), 'dd/MM/yyyy')}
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
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                  style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer', color: 'var(--text-main)' }}>
                  <ChevronRight size={16} />
                </button>
                <span style={{ fontSize: 13, color: 'var(--text-soft)' }}>{page} / {pages}</span>
                <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages}
                  style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer', color: 'var(--text-main)' }}>
                  <ChevronLeft size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Customer drawer */}
      {selected && (
        <>
          <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }} />
          <div className="slide-in-right" style={{
            position: 'fixed', top: 0, right: 0, bottom: 0, width: 420,
            background: 'var(--bg-card)', borderLeft: '1px solid var(--border)',
            zIndex: 50, overflowY: 'auto', padding: 24,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{selected.name}</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="var(--text-soft)" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ background: 'var(--bg-hover)', borderRadius: 10, padding: 14, textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--earth)', fontFamily: 'var(--font-en)' }}>
                    {custDetail?.customer?._count?.orders ?? 0}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-soft)', marginTop: 4 }}>الطلبات</div>
                </div>
                <div style={{ background: 'var(--bg-hover)', borderRadius: 10, padding: 14, textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--earth)', fontFamily: 'var(--font-en)' }}>
                    {(custDetail?.customer?.totalSpent ?? 0).toLocaleString()} ج
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-soft)', marginTop: 4 }}>إجمالي الإنفاق</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>آخر الطلبات</div>
                {(custDetail?.customer?.orders ?? []).slice(0, 5).map((o: any) => (
                  <div key={o.id} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '8px 0', borderBottom: '1px solid var(--border)',
                  }}>
                    <div>
                      <div style={{ fontSize: 13, fontFamily: 'var(--font-en)', color: 'var(--earth)' }}>
                        #{o.id.slice(-6).toUpperCase()}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-soft)' }}>
                        {format(new Date(o.createdAt), 'dd/MM/yyyy')}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13, fontFamily: 'var(--font-en)' }}>{o.total} ج</span>
                      <StatusBadge status={o.status} />
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>ملاحظة</div>
                {custDetail?.customer?.note && (
                  <div style={{
                    padding: 12, background: 'var(--earth-dim)', borderRadius: 8, fontSize: 13,
                    color: 'var(--text-main)', marginBottom: 10, border: '1px solid rgba(196,149,90,0.2)',
                  }}>
                    {custDetail.customer.note}
                  </div>
                )}
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="أضف ملاحظة..."
                  rows={3}
                  style={{
                    width: '100%', padding: '10px 12px', borderRadius: 8,
                    background: 'var(--bg-hover)', border: '1px solid var(--border)',
                    color: 'var(--text-main)', fontSize: 13, resize: 'vertical', fontFamily: 'var(--font-body)',
                  }}
                />
                <button
                  onClick={() => addNote.mutate()}
                  disabled={!note || addNote.isPending}
                  style={{
                    marginTop: 8, padding: '8px 16px', borderRadius: 8, border: 'none',
                    background: note ? 'var(--earth)' : 'var(--border)',
                    color: note ? '#0F0F0F' : 'var(--text-soft)',
                    fontSize: 13, cursor: note ? 'pointer' : 'not-allowed', fontFamily: 'var(--font-body)',
                  }}
                >
                  حفظ الملاحظة
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
