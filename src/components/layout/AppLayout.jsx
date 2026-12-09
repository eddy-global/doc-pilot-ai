import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import GlobalAssistantPanel from '../chat/GlobalAssistantPanel';
import { useApp } from '../../context/AppContext';

export default function AppLayout() {
  const [collapsed,   setCollapsed]   = useState(() => window.innerWidth < 1280 && window.innerWidth >= 1024);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const location  = useLocation();
  const navigate  = useNavigate();
  const { error } = useApp();

  // Close mobile sidebar on navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Ctrl+K → search
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        navigate('/search');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [navigate]);

  return (
    <div className="flex h-screen overflow-hidden bg-bg text-ink">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(v => !v)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onOpenMobile={() => setMobileOpen(true)} />

        {error && (
          <div className="px-4 pt-3 shrink-0">
            <div className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-2.5 text-[12px] text-danger">
              {error}
            </div>
          </div>
        )}

        <main className="flex-1 overflow-y-auto min-w-0">
          <Outlet />
        </main>
      </div>

      {/* Global AI Assistant — always available on every page */}
      <GlobalAssistantPanel />
    </div>
  );
}
