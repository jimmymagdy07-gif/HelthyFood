import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Leaf, Eye, EyeOff } from 'lucide-react';
import { authApi } from '../lib/api';
import { useAuthStore } from '../store/useStore';

interface LoginForm {
  phone: string;
  password: string;
}

export default function Login() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { isSubmitting } } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    setError('');
    try {
      const res = await authApi.login(data.phone, data.password);
      setAuth(res.data.user, res.data.accessToken);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'خطأ في تسجيل الدخول');
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg-main)', padding: 20,
    }}>
      <div style={{
        width: '100%', maxWidth: 380,
        background: 'var(--bg-card)', borderRadius: 16, padding: 32,
        border: '1px solid var(--border)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: 'var(--earth)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 12,
          }}>
            <Leaf size={26} color="#0F0F0F" />
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-main)' }}>صح وحلو</div>
          <div style={{ fontSize: 13, color: 'var(--text-soft)', marginTop: 4 }}>تسجيل دخول المشرف</div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: 'var(--text-soft)', display: 'block', marginBottom: 6 }}>
              رقم الهاتف
            </label>
            <input
              {...register('phone', { required: true })}
              type="tel"
              placeholder="01xxxxxxxxx"
              dir="ltr"
              style={{
                width: '100%', padding: '10px 14px', borderRadius: 8,
                background: 'var(--bg-hover)', border: '1px solid var(--border)',
                color: 'var(--text-main)', fontSize: 14, fontFamily: 'var(--font-en)',
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: 13, color: 'var(--text-soft)', display: 'block', marginBottom: 6 }}>
              كلمة المرور
            </label>
            <div style={{ position: 'relative' }}>
              <input
                {...register('password', { required: true })}
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                style={{
                  width: '100%', padding: '10px 14px', paddingLeft: 40, borderRadius: 8,
                  background: 'var(--bg-hover)', border: '1px solid var(--border)',
                  color: 'var(--text-main)', fontSize: 14,
                }}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                style={{
                  position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', display: 'flex',
                }}
              >
                {showPw
                  ? <EyeOff size={16} color="var(--text-soft)" />
                  : <Eye size={16} color="var(--text-soft)" />}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              padding: '10px 14px', borderRadius: 8,
              background: 'rgba(224,82,82,0.1)', border: '1px solid rgba(224,82,82,0.3)',
              color: 'var(--red)', fontSize: 13,
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: '12px', borderRadius: 8, border: 'none',
              background: isSubmitting ? 'var(--border)' : 'var(--earth)',
              color: '#0F0F0F', fontWeight: 700, fontSize: 15,
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              fontFamily: 'var(--font-body)', marginTop: 4,
            }}
          >
            {isSubmitting ? 'جارٍ الدخول...' : 'دخول'}
          </button>
        </form>
      </div>
    </div>
  );
}
