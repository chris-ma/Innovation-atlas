import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import { useAuth } from '../contexts/AuthContext';

export default function SignupPage() {
  const { signup, configured } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signup(name, email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create an account.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start tracking your studios through the gate."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-charcoal">
            Sign in
          </Link>
        </>
      }
    >
      {!configured && (
        <div className="rounded-[8px] border border-stone bg-parchment px-3 py-2.5 text-[11px] leading-[15px] text-graphite">
          Appwrite isn't connected yet in this build — sign-up is disabled. See{' '}
          <code className="text-[10px]">docs/APPWRITE_SETUP.md</code>.
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          required
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={!configured}
          className="rounded-[8px] border border-stone bg-white px-3.5 py-2.5 text-[12.5px] text-charcoal outline-none focus:border-graphite disabled:opacity-50"
        />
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
          minLength={8}
          placeholder="Password (min. 8 characters)"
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
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}
