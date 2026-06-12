import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { promosApi } from '../lib/api';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { format } from 'date-fns';

interface PromoForm {
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: number;
  minOrder: number;
  maxUses: number;
  expiresAt: string;
}

const lbl: React.CSSProperties = { fontSize: 12, color: 'var(--text-soft)', display: 'block', marginBottom: 5 };
const inp: React.CSSProperties = {
  width: '100%', padding: '8px 12px', borderRadius: 7,
  background: 'var(--bg-hover)', border: '1px solid var(--border)',
  color: 'var(--text-main)', fontSize: 13, fontFamily: 'var(--font-body)',
};

export default function Promos() {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const { data } = useQuery({ queryKey: ['promos'], queryFn: () => promosApi.list().then((r) => r.data) });

  const create = useMutation({
    mutationFn: (d: unknown) => promosApi.create(d),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['promos'] }); closeModal(); },
  });
  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: unknown }) => promosApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['promos'] }); closeModal(); },
  });
  const remove = useMutation({
    mutationFn: (id: string) => promosApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['promos'] }),
  });

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<PromoForm>();

  const closeModal = () => { setShowModal(false); setEditing(null); };
  const openAdd = () => { reset({}); setEditing(null); setShowModal(true); };
  const openEdit = (p: any) => { reset({ ...p, expiresAt: p.expiresAt?.slice(0, 10) }); setEditing(p); setShowModal(true); };

  const onSubmit = (data: PromoForm) => {
    if (editing) update.mutate({ id: editing.id, data });
    else create.mutate(data);
  };

  const promos = data?.promos ?? [];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Toolbar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 16,
      }}>
        <div style={{ fontSize: 14, color: 'var(--text-soft)' }}>{promos.length} كود خصم</div>
        <button
          onClick={openAdd}
          style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px',
            borderRadius: 8, border: 'none', background: 'var(--earth)', color: '#0F0F0F',
            fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}
        >
          <Plus size={15} /> إضافة كود
        </button>
      </div>

      {/* Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
        {promos.map((p: any) => {
          const expired = p.expiresAt && new Date(p.expiresAt) < new Date();
          return (
            <div key={p.id} style={{
              background: 'var(--bg-card)', borderRadius: 12, padding: 18,
              border: `1px solid ${expired ? 'rgba(224,82,82,0.3)' : 'var(--border)'}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{
                    fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-en)', letterSpacing: 1,
                    color: expired ? 'var(--text-soft)' : 'var(--earth)',
                  }}>{p.code}</div>
                  {expired && <div style={{ fontSize: 11, color: 'var(--red)', marginTop: 2 }}>منتهي الصلاحية</div>}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => openEdit(p)} style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 8px', cursor: 'pointer', display: 'flex' }}>
                    <Edit size={13} color="var(--text-soft)" />
                  </button>
                  <button onClick={() => { if (window.confirm('حذف الكود؟')) remove.mutate(p.id); }} style={{ background: 'rgba(224,82,82,0.1)', border: '1px solid rgba(224,82,82,0.3)', borderRadius: 6, padding: '5px 8px', cursor: 'pointer', display: 'flex' }}>
                    <Trash2 size={13} color="var(--red)" />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                <span style={{ fontSize: 13, background: 'var(--earth-dim)', color: 'var(--earth)', padding: '3px 10px', borderRadius: 20 }}>
                  {p.type === 'PERCENTAGE' ? `${p.value}%` : `${p.value} ج`} خصم
                </span>
                {p.minOrder > 0 && (
                  <span style={{ fontSize: 12, color: 'var(--text-soft)', alignSelf: 'center' }}>
                    حد أدنى {p.minOrder} ج
                  </span>
                )}
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-soft)', display: 'flex', justifyContent: 'space-between' }}>
                <span>استخدم {p.usedCount ?? 0} / {p.maxUses ?? '∞'}</span>
                {p.expiresAt && <span>{format(new Date(p.expiresAt), 'dd/MM/yyyy')}</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <>
          <div onClick={closeModal} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }} />
          <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            width: 440, background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 16, zIndex: 50, padding: 24,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>
                {editing ? 'تعديل الكود' : 'إضافة كود خصم'}
              </h2>
              <button onClick={closeModal} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="var(--text-soft)" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={lbl}>الكود</label>
                <input {...register('code', { required: true })} dir="ltr" placeholder="SAHW20" style={{ ...inp, textTransform: 'uppercase' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={lbl}>النوع</label>
                  <select {...register('type')} style={inp}>
                    <option value="PERCENTAGE">نسبة مئوية %</option>
                    <option value="FIXED">مبلغ ثابت ج</option>
                  </select>
                </div>
                <div>
                  <label style={lbl}>القيمة</label>
                  <input {...register('value', { required: true, valueAsNumber: true })} type="number" style={inp} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={lbl}>الحد الأدنى للطلب (ج)</label>
                  <input {...register('minOrder', { valueAsNumber: true })} type="number" placeholder="0" style={inp} />
                </div>
                <div>
                  <label style={lbl}>أقصى عدد استخدام</label>
                  <input {...register('maxUses', { valueAsNumber: true })} type="number" placeholder="∞" style={inp} />
                </div>
              </div>
              <div>
                <label style={lbl}>تاريخ الانتهاء</label>
                <input {...register('expiresAt')} type="date" style={inp} />
              </div>
              <button type="submit" disabled={isSubmitting} style={{
                padding: '11px', borderRadius: 8, border: 'none',
                background: 'var(--earth)', color: '#0F0F0F', fontWeight: 700,
                fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font-body)',
              }}>
                {isSubmitting ? 'جارٍ الحفظ...' : editing ? 'حفظ التعديلات' : 'إضافة الكود'}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
