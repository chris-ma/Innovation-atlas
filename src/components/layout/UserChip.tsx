import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogoutIcon } from '../../assets/icons';

export default function UserChip() {
  const { user, configured, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const name = user?.name || user?.email?.split('@')[0] || 'Christopher';
  const plan = (user?.prefs as { plan?: string } | undefined)?.plan ?? (configured ? 'Free Plan' : 'Pro Plan');

  async function handleSignOut() {
    setMenuOpen(false);
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="relative border-t border-stone px-2.5 pt-3.5 pb-0.5">
      <button
        type="button"
        onClick={() => configured && user && setMenuOpen((v) => !v)}
        className="flex w-full items-center gap-2.5 text-left"
      >
        <div className="size-[26px] shrink-0 rounded-full bg-stone" />
        <div className="flex min-w-0 flex-1 flex-col gap-px">
          <p className="truncate text-[11.5px] font-medium text-charcoal">{name}</p>
          <p className="truncate text-[10px] text-graphite">{plan}</p>
        </div>
        <p className="shrink-0 text-[13px] text-graphite">›</p>
      </button>

      {menuOpen && (
        <div className="absolute bottom-[calc(100%+4px)] left-2.5 w-[160px] rounded-[8px] border border-stone bg-white py-1 shadow-sm">
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[11.5px] text-charcoal hover:bg-stone/30"
          >
            <LogoutIcon className="size-3.5" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
