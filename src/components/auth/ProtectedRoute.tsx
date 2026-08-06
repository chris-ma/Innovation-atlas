import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function ProtectedRoute() {
  const { user, loading, configured } = useAuth();
  const location = useLocation();

  // No Appwrite project configured yet — let mock-data mode through so the
  // app is still browsable; pages themselves show a "connect Appwrite" banner.
  if (!configured) return <Outlet />;

  if (loading) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-parchment">
        <p className="text-[12px] text-graphite">Loading…</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
