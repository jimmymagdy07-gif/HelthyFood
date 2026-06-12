import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi } from '../lib/api';
import { Plus, Edit, Trash2, X, Search } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface ProductForm {
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  price: number;
  stock: number;
  categoryId: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  requiresCold: boolean;
}

const lbl: React.CSSProperties = { fontSize: 12, color: 'var(--text-soft)', display: 'block', marginBottom: 5 };
const inp: React.CSSProperties = {
  width: '100%', padding: '8px 12px', borderRadius: 7,
  background: 'var(--bg-hover)', border: '1px solid var(--border)',
  color: 'var(--text-main)', fontSize: 13, fontFamily: 'var(--font-body)',
};

export default function Products() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const { data } = useQuery({
    queryKey: ['products', search],
    queryFn: () => productsApi.list({ search: search || undefined }).then((r) => r.data),
  });
  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => productsApi.categories().then((r) => r.data),
  });

  const create = useMutation({
    mutationFn: (d: unknown) => productsApi.create(d),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['products'] }); closeModal(); },
  });
  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: unknown }) => productsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['products'] }); closeModal(); },
  });
  const remove = useMutation({
    mutationFn: (id: string) => productsApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }),
  });

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ProductForm>();

  const closeModal = () => { setShowModal(false); setEditing(null); };
  const openAdd = () => { reset({}); setEditing(null); setShowModal(true); };
  const openEdit = (p: any) => {
    reset({ ...p, categoryId: p.category?.id });
    setEditing(p);
    setShowModal(true);
  };

  const onSubmit = (data: ProductForm) => {
    if (editing) update.mutate({ id: editing.id, data });
    else create.mutate(data);
  };

  const products = data?.products ?? [];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Toolbar */}
      <div style={{
        display: 'flex', gap: 12, alignItems: 'center',
        background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 16,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, flex: 1,
          background: 'var(--bg-hover)', borderRadius: 8, padding: '8px 12px', border: '1px solid var(--border)',
        }}>
          <Search size={14} color="var(--text-soft)" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث عن منتج..."
            style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text-main)', fontSize: 13, flex: 1, fontFamily: 'var(--font-body)' }}
          />
        </div>
        <button
          onClick={openAdd}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 16px', borderRadius: 8, border: 'none',
            background: 'var(--earth)', color: '#0F0F0F', fontWeight: 700,
            fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}
        >
          <Plus size={15} /> إضافة منتج
        </button>
      </div>

      {/* Product grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {products.map((p: any) => (
          <div key={p.id} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden',
          }}>
            {p.imageUrl && (
              <img src={p.imageUrl} alt={p.nameAr} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
            )}
            {!p.imageUrl && (
              <div style={{ width: '100%', height: 100, background: 'var(--earth-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 32 }}>🥗</span>
              </div>
            )}
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{p.nameAr}</div>
              <div style={{ fontSize: 12, color: 'var(--text-soft)', marginBottom: 10 }}>{p.nameEn}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--earth)', fontFamily: 'var(--font-en)' }}>
                  {p.price} ج
                </span>
                <span style={{ fontSize: 12, color: p.stock <= 10 ? 'var(--red)' : 'var(--text-soft)' }}>
                  مخزون: {p.stock}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
                {[
                  { label: 'سعرات', val: p.calories ?? '-' },
                  { label: 'بروتين', val: p.protein ? `${p.protein}g` : '-' },
                  { label: 'كارب', val: p.carbs ? `${p.carbs}g` : '-' },
                ].map((m) => (
                  <div key={m.label} style={{
                    flex: 1, background: 'var(--bg-hover)', borderRadius: 6, padding: '4px 6px', textAlign: 'center',
                  }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--earth)', fontFamily: 'var(--font-en)' }}>{m.val}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-soft)' }}>{m.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => openEdit(p)}
                  style={{
                    flex: 1, padding: '7px', borderRadius: 7, border: '1px solid var(--border)',
                    background: 'var(--bg-hover)', color: 'var(--text-main)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 12,
                  }}
                >
                  <Edit size={12} /> تعديل
                </button>
                <button
                  onClick={() => { if (window.confirm('حذف المنتج؟')) remove.mutate(p.id); }}
                  style={{
                    padding: '7px 10px', borderRadius: 7, border: '1px solid rgba(224,82,82,0.3)',
                    background: 'rgba(224,82,82,0.1)', color: 'var(--red)', cursor: 'pointer',
                  }}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit modal */}
      {showModal && (
        <>
          <div onClick={closeModal} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }} />
          <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            width: 540, maxHeight: '90vh', overflowY: 'auto',
            background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16,
            zIndex: 50, padding: 24,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>
                {editing ? 'تعديل المنتج' : 'إضافة منتج جديد'}
              </h2>
              <button onClick={closeModal} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="var(--text-soft)" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={lbl}>الاسم بالعربي</label>
                  <input {...register('nameAr', { required: true })} style={inp} />
                </div>
                <div>
                  <label style={lbl}>الاسم بالإنجليزي</label>
                  <input {...register('nameEn')} dir="ltr" style={inp} />
                </div>
              </div>

              <div>
                <label style={lbl}>الوصف</label>
                <textarea {...register('descriptionAr')} rows={3} style={{ ...inp, resize: 'vertical' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={lbl}>السعر (ج)</label>
                  <input {...register('price', { required: true, valueAsNumber: true })} type="number" style={inp} />
                </div>
                <div>
                  <label style={lbl}>المخزون</label>
                  <input {...register('stock', { required: true, valueAsNumber: true })} type="number" style={inp} />
                </div>
              </div>

              <div>
                <label style={lbl}>الفئة</label>
                <select {...register('categoryId')} style={inp}>
                  <option value="">-- اختر --</option>
                  {(catData?.categories ?? []).map((c: any) => (
                    <option key={c.id} value={c.id}>{c.nameAr}</option>
                  ))}
                </select>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                <div style={{ fontSize: 12, color: 'var(--text-soft)', marginBottom: 10 }}>القيم الغذائية</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                  {([
                    { name: 'calories', label: 'سعرات' },
                    { name: 'protein', label: 'بروتين g' },
                    { name: 'carbs', label: 'كارب g' },
                    { name: 'fat', label: 'دهون g' },
                  ] as const).map((m) => (
                    <div key={m.name}>
                      <label style={lbl}>{m.label}</label>
                      <input {...register(m.name, { valueAsNumber: true })} type="number" step="0.1" style={inp} />
                    </div>
                  ))}
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer' }}>
                <input {...register('requiresCold')} type="checkbox" />
                <span>يحتاج تبريد (رسوم تغليف بارد إضافية)</span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  padding: '11px', borderRadius: 8, border: 'none',
                  background: 'var(--earth)', color: '#0F0F0F', fontWeight: 700,
                  fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font-body)',
                }}
              >
                {isSubmitting ? 'جارٍ الحفظ...' : editing ? 'حفظ التعديلات' : 'إضافة المنتج'}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
