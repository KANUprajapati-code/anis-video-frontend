import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { api } from '../../utils/api';
import SeoHead from '../../components/seo/SeoHead';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/admin/auth/login', { email, password });
      localStorage.setItem('ras_admin_token', data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SeoHead title="Studio Admin Login | Rajvadi Anish Sinh" noIndex />
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-[#171717] rajvadi-border p-8 space-y-6">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto border border-[#D4B46A]/60 flex items-center justify-center text-[#D4B46A] mb-3">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-3xl text-[#F7F3E8]">Rajvadi Studio Admin</h1>
            <p className="text-xs text-[#B6B0A5] mt-1">
              Sign in to manage enquiries, portfolio, private galleries, and website settings.
            </p>
          </div>

          {error ? (
            <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-xs">{error}</div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@rajvadianishsinh.in"
                className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition disabled:opacity-60"
            >
              {loading ? 'Signing In...' : 'Enter Dashboard'}
            </button>
          </form>

          <div className="text-center pt-2">
            <Link to="/" className="text-xs text-[#B6B0A5] hover:text-[#D4B46A]">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
