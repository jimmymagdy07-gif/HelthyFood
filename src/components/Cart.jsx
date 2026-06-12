import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { products } from '../data/products';

export default function Cart() {
  const { isOpen, closeCart, items, updateQty, removeItem, totalPrice } = useCartStore();
  const total = totalPrice();
  const FREE_DELIVERY = 200;
  const remaining = Math.max(0, FREE_DELIVERY - total);
  const progress = Math.min(100, (total / FREE_DELIVERY) * 100);

  const upsell = products.find(p => !items.some(i => i.id === p.id));

  const handleWhatsApp = () => {
    const lines = items.map(i => `• ${i.name} x${i.qty} = ${i.price * i.qty} جنيه`).join('\n');
    const msg = `مرحبا 👋، عايز أطلب:\n\n${lines}\n\nالإجمالي: ${total} جنيه\n${total >= FREE_DELIVERY ? '✅ توصيل مجاني' : `🚚 باقي ${remaining} جنيه للتوصيل المجاني`}`;
    window.open(`https://wa.me/201000000000?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div onClick={closeCart} style={{
        position: 'fixed', inset: 0, background: 'rgba(28,20,9,0.5)',
        zIndex: 300, backdropFilter: 'blur(3px)',
      }} />

      {/* Drawer — opens from left (RTL = start side) */}
      <div style={{
        position: 'fixed', top: 0, bottom: 0, right: 0,
        width: 'min(420px, 100vw)',
        background: 'var(--white)',
        zIndex: 400,
        boxShadow: '-12px 0 50px rgba(28,20,9,0.18)',
        display: 'flex', flexDirection: 'column',
        animation: 'slideInRight 0.35s cubic-bezier(.4,0,.2,1)',
      }}>

        <style>{`
          @keyframes slideInRight {
            from { transform: translateX(100%); }
            to   { transform: translateX(0); }
          }
        `}</style>

        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid var(--sand)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="var(--earth)" />
            <span style={{ fontFamily: 'var(--font-arabic)', fontWeight: 900, fontSize: 18, color: 'var(--dark)' }}>
              سلتك
            </span>
            <span style={{
              background: 'var(--earth)', color: '#fff',
              borderRadius: '50%', width: 22, height: 22,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 12,
            }}>
              {items.reduce((s, i) => s + i.qty, 0)}
            </span>
          </div>
          <button onClick={closeCart} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 4, borderRadius: 8,
            transition: 'background 0.2s',
          }}
            onMouseOver={e => e.currentTarget.style.background = 'var(--sand)'}
            onMouseOut={e => e.currentTarget.style.background = 'none'}
          >
            <X size={22} />
          </button>
        </div>

        {/* Free delivery progress */}
        <div style={{
          padding: '12px 24px',
          background: total >= FREE_DELIVERY ? 'rgba(122,140,110,0.1)' : 'rgba(196,149,90,0.08)',
          borderBottom: '1px solid var(--sand)',
        }}>
          {total >= FREE_DELIVERY ? (
            <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'var(--sage)', fontWeight: 700 }}>
              ✅ حصلت على توصيل مجاني!
            </div>
          ) : (
            <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 13, color: 'var(--text-soft)' }}>
              باقيلك <strong style={{ color: 'var(--earth)' }}>{remaining} ج</strong> للتوصيل المجاني
            </div>
          )}
          <div style={{
            height: 4, background: 'var(--sand)', borderRadius: 2, marginTop: 8, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', borderRadius: 2,
              background: total >= FREE_DELIVERY ? 'var(--sage)' : 'var(--earth)',
              width: `${progress}%`, transition: 'width 0.5s ease',
            }} />
          </div>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', paddingTop: 60 }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🛒</div>
              <p style={{ fontFamily: 'var(--font-arabic)', fontSize: 15, color: 'var(--text-soft)' }}>
                السلة فاضية — أضف منتجات!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {items.map(item => (
                <div key={item.id} style={{
                  display: 'flex', gap: 14, padding: '14px 0',
                  borderBottom: '1px solid var(--sand)',
                }}>
                  {/* Thumb */}
                  <div style={{
                    width: 64, height: 64, borderRadius: 12,
                    background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 30, flexShrink: 0,
                  }}>
                    {item.emoji}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 14, color: 'var(--dark)', marginBottom: 4 }}>
                      {item.name}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--earth)' }}>
                      {item.price * item.qty} ج
                    </div>
                  </div>

                  {/* Qty controls */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--sand)', borderRadius: 8, padding: '4px 8px' }}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
                        <Minus size={14} />
                      </button>
                      <span style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 14, minWidth: 20, textAlign: 'center' }}>
                        {item.qty}
                      </span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
                        <Plus size={14} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
                      <Trash2 size={14} color="var(--terracotta)" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Upsell */}
              {upsell && (
                <div style={{
                  background: 'rgba(196,149,90,0.07)', borderRadius: 12, padding: '14px 16px',
                  border: '1px dashed rgba(196,149,90,0.3)',
                }}>
                  <div style={{ fontFamily: 'var(--font-arabic)', fontSize: 12, color: 'var(--text-soft)', marginBottom: 10 }}>
                    ناس اشترت ده اشترت كمان:
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 28 }}>{upsell.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 13, color: 'var(--dark)' }}>{upsell.name}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--earth)', fontWeight: 700 }}>{upsell.price} ج</div>
                    </div>
                    <button onClick={() => useCartStore.getState().addItem(upsell)} style={{
                      background: 'var(--earth)', color: '#fff', border: 'none',
                      borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
                      fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 12,
                    }}>
                      أضف
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--sand)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 16, color: 'var(--dark)' }}>الإجمالي</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 26, color: 'var(--earth)' }}>{total} ج</span>
            </div>

            <button onClick={handleWhatsApp} style={{
              width: '100%', padding: '15px 0',
              background: '#25D366', color: '#fff',
              border: 'none', borderRadius: 12, cursor: 'pointer',
              fontFamily: 'var(--font-arabic)', fontWeight: 700, fontSize: 15,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              transition: 'filter 0.2s',
            }}
              onMouseOver={e => e.currentTarget.style.filter = 'brightness(1.1)'}
              onMouseOut={e => e.currentTarget.style.filter = 'brightness(1)'}
            >
              <MessageCircle size={20} />
              اكمل الطلب عبر واتساب
            </button>
          </div>
        )}
      </div>
    </>
  );
}
