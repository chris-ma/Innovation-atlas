import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import CompanionPanel from '../components/layout/CompanionPanel';
import MockDataBanner from '../components/layout/MockDataBanner';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [companionOpen, setCompanionOpen] = useState(false);
  const location = useLocation();
  const hideCompanionDrawer = location.pathname === '/companion';

  return (
    <div className="flex min-h-screen w-full bg-parchment lg:relative">
      {(sidebarOpen || companionOpen) && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => {
            setSidebarOpen(false);
            setCompanionOpen(false);
          }}
        />
      )}

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenSidebar={() => setSidebarOpen(true)} onOpenCompanion={() => setCompanionOpen(true)} />
        <MockDataBanner />

        <div className="flex min-w-0 flex-1">
          <main className="min-w-0 flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      {!hideCompanionDrawer && <CompanionPanel open={companionOpen} onClose={() => setCompanionOpen(false)} />}
    </div>
  );
}
