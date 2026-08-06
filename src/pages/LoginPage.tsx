import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { login, configured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      const from = (location.state as { from?: Location })?.from?.pathname ?? '/';
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Welcome back to your studios."
      footer={
        <>
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-charcoal">
            Sign up
          </Link>
        </>
      }
    >
      {!configured && (
        <div className="rounded-[8px] border border-stone bg-parchment px-3 py-2.5 text-[11px] leading-[15px] text-graphite">
          Appwrite isn't connected yet in this build — sign-in is disabled. See{' '}
          <code className="text-[10px]">docs/APPWRITE_SETUP.md</code>.
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={!configured}
          className="rounded-[8px] border border-stone bg-white px-3.5 py-2.5 text-[12.5px] text-charcoal outline-none focus:border-graphite disabled:opacity-50"
        />
        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={!configured}
          className="rounded-[8px] border border-stone bg-white px-3.5 py-2.5 text-[12.5px] text-charcoal outline-none focus:border-graphite disabled:opacity-50"
        />
        {error && <p className="text-[11px] text-clay">{error}</p>}
        <button
          type="submit"
          disabled={!configured || submitting}
          className="mt-1 rounded-[8px] bg-charcoal py-2.5 text-[12.5px] font-medium text-white hover:bg-charcoal/90 disabled:opacity-50"
        >
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </AuthLayout>
  );
}
