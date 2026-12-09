import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, Search, Bell, ChevronDown, Building2, FolderKanban,
  User, Settings, LogOut, Sparkles,
} from 'lucide-react';

const TITLES = {
  '/':          'Dashboard',
  '/documents': 'My Documents',
  '/assistant': 'AI Assistant',
  '/analysis':  'Document Analysis',
  '/search':    'Search',
  '/settings':  'Settings',
};

const WORKSPACES = ['Acme Corp — HQ', 'Acme Corp — EU', 'Northwind Consulting'];
const PROJECTS   = ['All projects', 'Compliance', 'Product', 'Finance'];

export default function Topbar({ onOpenMobile, documentTitle }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [wsOpen,      setWsOpen]      = useState(false);
  const [projOpen,    setProjOpen]    = useState(false);
  const [bellOpen,    setBellOpen]    = useState(false);
  const [ws,          setWs]          = useState(WORKSPACES[0]);
  const [project,     setProject]     = useState(PROJECTS[0]);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Customer Refund Policy.pdf finished processing.', time: '5 min ago', unread: true },
    { id: 2, text: 'Weekly digest: 4 documents analysed.',            time: '2 h ago',   unread: true },
    { id: 3, text: 'Q4 Marketing Budget.xlsx uploaded.',              time: '1 d ago',   unread: false },
  ]);

  const profileRef = useRef(null);
  const wsRef      = useRef(null);
  const projRef    = useRef(null);
  const bellRef    = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (wsRef.current      && !wsRef.current.contains(e.target))      setWsOpen(false);
      if (projRef.current    && !projRef.current.contains(e.target))    setProjOpen(false);
      if (bellRef.current    && !bellRef.current.contains(e.target))    setBellOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const h = () => navigate('/settings');
    window.addEventListener('open-settings', h);
    return () => window.removeEventListener('open-settings', h);
  }, [navigate]);

  const title  = documentTitle || TITLES[location.pathname] || 'DocPilot AI';
  const unread = notifications.filter((n) => n.unread).length;

  const pill =
    'flex items-center gap-1.5 rounded-lg border border-line bg-panel px-2.5 py-1.5 text-[12px] text-ink2 hover:text-ink hover:border-line2 transition-colors cursor-pointer';

  const dropdownItem =
    'w-full text-left px-3.5 py-2 text-[12px] text-ink2 hover:text-ink hover:bg-panel2 flex items-center gap-2.5 cursor-pointer transition-colors';

  return (
    <header className="h-13 shrink-0 flex items-center gap-2 px-4 border-b border-line bg-bg/90 backdrop-blur-md sticky top-0 z-20" style={{height:'52px'}}>
      <button
        onClick={onOpenMobile}
        className="lg:hidden p-1.5 rounded-md text-ink2 hover:text-ink hover:bg-panel cursor-pointer"
      >
        <Menu size={17} />
      </button>

      <h1 className="text-[14px] font-semibold truncate max-w-[200px] sm:max-w-xs">{title}</h1>

      <div className="flex-1" />

      {/* Workspace */}
      <div className="relative hidden md:block" ref={wsRef}>
        <button className={pill} onClick={() => { setWsOpen(v => !v); setProjOpen(false); }}>
          <Building2 size={13} className="text-accent/70" />
          <span className="max-w-[100px] truncate">{ws}</span>
          <ChevronDown size={11} />
        </button>
        {wsOpen && (
          <div className="absolute right-0 mt-1.5 w-52 rounded-xl border border-line bg-panel shadow-2xl py-1 animate-fadein">
            {WORKSPACES.map(w => (
              <button key={w} onClick={() => { setWs(w); setWsOpen(false); }} className={`${dropdownItem} ${w === ws ? 'text-accent' : ''}`}>
                <Building2 size={13} /> {w}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Project */}
      <div className="relative hidden lg:block" ref={projRef}>
        <button className={pill} onClick={() => { setProjOpen(v => !v); setWsOpen(false); }}>
          <FolderKanban size={13} className="text-ink3" />
          <span className="max-w-[90px] truncate">{project}</span>
          <ChevronDown size={11} />
        </button>
        {projOpen && (
          <div className="absolute right-0 mt-1.5 w-44 rounded-xl border border-line bg-panel shadow-2xl py-1 animate-fadein">
            {PROJECTS.map(p => (
              <button key={p} onClick={() => { setProject(p); setProjOpen(false); }} className={`${dropdownItem} ${p === project ? 'text-accent' : ''}`}>
                <FolderKanban size={13} /> {p}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search */}
      <button
        onClick={() => navigate('/search')}
        className={`${pill} hidden sm:flex`}
        title="Search (Ctrl+K)"
      >
        <Search size={13} />
        <span className="hidden xl:inline">Search</span>
        <kbd className="hidden xl:inline rounded border border-line px-1 py-0.5 text-[10px] font-mono text-ink3">⌘K</kbd>
      </button>

      {/* Notifications */}
      <div className="relative" ref={bellRef}>
        <button
          onClick={() => setBellOpen(v => !v)}
          className="relative p-1.5 rounded-lg text-ink2 hover:text-ink hover:bg-panel cursor-pointer transition-colors"
        >
          <Bell size={16} />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-accent text-[8px] font-bold text-white flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
        {bellOpen && (
          <div className="absolute right-0 mt-1.5 w-76 rounded-xl border border-line bg-panel shadow-2xl overflow-hidden animate-fadein" style={{width:'300px'}}>
            <div className="px-4 py-2.5 border-b border-line flex items-center justify-between">
              <span className="text-[12px] font-semibold">Notifications</span>
              <button
                className="text-[11px] text-accent hover:underline cursor-pointer"
                onClick={() => setNotifications(ns => ns.map(n => ({ ...n, unread: false })))}
              >
                Mark all read
              </button>
            </div>
            {notifications.map(n => (
              <div key={n.id} className={`px-4 py-3 border-b border-line/50 ${n.unread ? 'bg-accent/[0.03]' : ''}`}>
                <p className={`text-[12px] leading-relaxed ${n.unread ? 'text-ink' : 'text-ink2'}`}>{n.text}</p>
                <p className="text-[10px] text-ink3 mt-1">{n.time}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Avatar / profile */}
      <div className="relative" ref={profileRef}>
        <button
          onClick={() => setProfileOpen(v => !v)}
          className="w-7 h-7 rounded-full bg-accent/20 text-accent text-[10px] font-bold flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-accent/40 transition-all ring-1 ring-accent/20"
        >
          SM
        </button>
        {profileOpen && (
          <div className="absolute right-0 mt-1.5 w-52 rounded-xl border border-line bg-panel shadow-2xl py-1 animate-fadein">
            <div className="px-4 py-2.5 border-b border-line/70">
              <p className="text-[12px] font-semibold">Sarah Mensah</p>
              <p className="text-[11px] text-ink3 mt-0.5">sarah.mensah@acmecorp.com</p>
            </div>
            <button onClick={() => { setProfileOpen(false); navigate('/settings'); }} className={dropdownItem}><User size={13} /> Profile</button>
            <button onClick={() => { setProfileOpen(false); navigate('/settings'); }} className={dropdownItem}><Settings size={13} /> Settings</button>
            <button onClick={() => { setProfileOpen(false); navigate('/assistant'); }} className={dropdownItem}><Sparkles size={13} /> Open Assistant</button>
            <button disabled className="w-full text-left px-3.5 py-2 text-[12px] text-ink3 flex items-center gap-2.5 cursor-not-allowed">
              <LogOut size={13} /> Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
