// Clean single-admin sign-in page using httpOnly session cookies.
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, ensureCsrfToken, getErrorMessage } from '../api/client';
import G6Logo from '../components/G6Logo';
import PageTitle from '../components/PageTitle';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    ensureCsrfToken().catch(() => {});
    api
      .get('/auth/me')
      .then(() => navigate('/admin/dashboard', { replace: true }))
      .catch(() => {});
  }, [navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/auth/login', { email, password });
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Invalid credentials.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F9F0E0] flex flex-col items-center justify-center px-5 py-12">
      <PageTitle title="Admin Sign In" />

      <div className="w-full max-w-md bg-[#FFFDF9] border border-[#5C1A3D]/20 p-8 sm:p-10 space-y-6">
        <div className="space-y-2">
          <Link to="/" className="inline-block">
            <G6Logo />
          </Link>
          <h1 className="font-display text-3xl text-[#5C1A3D] pt-2">Boutique Admin</h1>
          <p className="text-sm text-[#2E1622]/75">
            Sign in to manage services, lookbook pieces, client reviews, and enquiries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs uppercase tracking-wider text-[#2E1622]/80 mb-1.5">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F9F0E0]/50 border border-[#5C1A3D]/25 text-sm text-[#2E1622] focus:outline-none focus:border-[#5C1A3D]"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs uppercase tracking-wider text-[#2E1622]/80 mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F9F0E0]/50 border border-[#5C1A3D]/25 text-sm text-[#2E1622] focus:outline-none focus:border-[#5C1A3D]"
            />
          </div>

          {error && (
            <p className="text-sm text-[#8B1E3F]" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-[#5C1A3D] text-[#F9F0E0] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#47122E] disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="pt-2 border-t border-[#5C1A3D]/10 text-center">
          <Link to="/" className="text-xs text-[#5C1A3D] hover:underline">
            Return to boutique website
          </Link>
        </div>
      </div>
    </main>
  );
}
