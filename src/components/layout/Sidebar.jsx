import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Sparkles, BarChart3,
  Search, Settings, ChevronsLeft, Building2, ChevronDown,
  Zap,
} from 'lucide-react';

const NAV = [
  { to: '/',          label: 'Dashboard',         icon: LayoutDashboard, end: true },
  { to: '/documents', label: 'My Documents',       icon: FileText },
  { to: '/assistant', label: 'AI Assistant',       icon: Sparkles },
  { to: '/analysis',  label: 'Document Analysis',  icon: BarChart3 },
  { to: '/search',    label: 'Search',             icon: Search },
  { to: '/settings',  label: 'Settings',           icon: Settings },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-40 h-screen shrink-0 flex flex-col
          bg-sidebar border-r border-line
          transition-[width,transform] duration-300 ease-in-out
          ${collapsed ? 'w-[60px]' : 'w-[220px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center h-14 border-b border-line shrink-0 ${collapsed ? 'justify-center px-0' : 'px-4 gap-3'}`}>
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center shrink-0">
            <Zap size={14} className="text-white" fill="white" />
          </div>
          {!collapsed && (
            <span className="text-[15px] font-semibold tracking-tight">
              DocPilot<span className="text-accent"> AI</span>
            </span>
          )}
          <button
            onClick={onToggle}
            className={`hidden lg:flex p-1 rounded-md text-ink3 hover:text-ink hover:bg-panel2 cursor-pointer transition-colors ${collapsed ? '' : 'ml-auto'}`}
            aria-label="Toggle sidebar"
          >
            <ChevronsLeft
              size={14}
              className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onCloseMobile}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium
                 transition-colors cursor-pointer
                 ${collapsed ? 'justify-center' : ''}
                 ${isActive
                   ? 'bg-accent/10 text-accent'
                   : 'text-ink2 hover:text-ink hover:bg-panel2'
                 }`
              }
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom — workspace + user */}
        <div className="border-t border-line px-2 py-3 space-y-1 shrink-0">
          {!collapsed && (
            <button
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] text-ink2 hover:text-ink hover:bg-panel2 cursor-pointer transition-colors"
              onClick={() => {}}
            >
              <Building2 size={14} className="text-ink3 shrink-0" />
              <span className="truncate flex-1 text-left">Acme Corp</span>
              <ChevronDown size={12} className="text-ink3" />
            </button>
          )}
          <div
            className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-panel2 cursor-pointer transition-colors ${collapsed ? 'justify-center' : ''}`}
            title="Sarah Mensah"
          >
            <div className="w-6 h-6 rounded-full bg-accent/20 text-accent text-[10px] font-bold flex items-center justify-center shrink-0 ring-1 ring-accent/30">
              SM
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-[12px] font-medium truncate leading-none">Sarah Mensah</p>
                <p className="text-[11px] text-ink3 truncate mt-0.5">Compliance Lead</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
