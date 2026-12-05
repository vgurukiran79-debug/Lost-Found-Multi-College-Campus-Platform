import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Search,
  FilePlus2,
  PackageCheck,
  FolderKanban,
  ClipboardCheck,
  UserCircle2,
  ShieldCheck,
  LogOut,
  RotateCcw,
  Menu,
  X,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import { useToast } from '../context/ToastContext';
import { UserRole } from '../types';
import { Modal } from './Modal';

interface WorkspaceShellProps {
  title: string;
  subtitle?: string;
  breadcrumb: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function WorkspaceShell({
  title,
  subtitle,
  breadcrumb,
  headerAction,
  children,
}: WorkspaceShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const { user, switchDemoRole, logout } = useAuth();
  const { resetAllDemoData } = useItems();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleRoleSwitch = (role: UserRole) => {
    const next = switchDemoRole(role);
    showToast({
      title: `Switched to ${role} demo account`,
      description: `Now exploring as ${next.name} (${next.college.split('(')[0].trim()}).`,
      variant: 'info',
    });
    if (role === 'Admin') {
      navigate('/admin');
    } else if (window.location.pathname === '/admin') {
      navigate('/dashboard');
    }
    setDrawerOpen(false);
  };

  const handleResetDemo = () => {
    resetAllDemoData();
    setResetModalOpen(false);
    showToast({
      title: 'Demo data restored',
      description: 'All 22 Karnataka KCET campus listings, claims, and demo profiles have been reset.',
      variant: 'success',
    });
  };

  const handleLogout = () => {
    logout();
    showToast({
      title: 'Signed out of demo session',
      description: 'You can sign back in anytime with a demo account.',
      variant: 'info',
    });
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/browse', label: 'Browse Items', icon: Search },
    { to: '/report-lost', label: 'Report Lost', icon: FilePlus2 },
    { to: '/report-found', label: 'Report Found', icon: PackageCheck },
    { to: '/my-reports', label: 'My Reports', icon: FolderKanban },
    { to: '/my-claims', label: 'My Claims', icon: ClipboardCheck },
    { to: '/profile', label: 'Profile', icon: UserCircle2 },
    { to: '/admin', label: 'Admin Console', icon: ShieldCheck },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/90">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
        <Link to="/" className="flex items-center gap-2.5 text-slate-900 font-bold text-base">
          <span className="w-8 h-8 rounded-xl bg-indigo-700 text-white flex items-center justify-center">
            <Compass className="w-4.5 h-4.5 stroke-[2.2]" />
          </span>
          <span className="font-display">Lost &amp; Found</span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 py-4 border-b border-slate-100">
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 font-bold text-sm flex items-center justify-center shrink-0">
              {(user?.name ?? 'Guest')
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {user?.name ?? 'Guest Preview'}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {user ? `${user.role} · ${user.campusIdCode}` : 'Not signed in'}
              </p>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-200/70">
            <p className="text-[11px] font-medium text-slate-500 mb-1.5 flex items-center gap-1">
              <Users className="w-3 h-3 text-indigo-600" />
              Quick Demo Role Switcher
            </p>
            <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-slate-200/70">
              {(['Student', 'Faculty', 'Admin'] as UserRole[]).map((role) => {
                const active = user?.role === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleRoleSwitch(role)}
                    className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-indigo-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Workspace navigation">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-800'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <Icon className="w-4.5 h-4.5 shrink-0" />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-100 space-y-1.5">
        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-amber-50 hover:text-amber-800 transition-colors"
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          <span>Reset Demo Data</span>
        </button>
        {user ? (
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        ) : (
          <Link
            to="/login"
            className="w-full flex items-center justify-center px-3.5 py-2.5 rounded-xl text-sm font-medium bg-indigo-700 text-white hover:bg-indigo-800 transition-colors"
          >
            Sign In to Demo Account
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/40 backdrop-blur-[1px]"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="w-72 max-w-[85vw] h-full" onClick={(e) => e.stopPropagation()}>
            {sidebarContent}
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open workspace menu"
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-500 truncate">
              <Link to="/" className="hover:text-slate-900 transition-colors hidden sm:inline">
                Lost &amp; Found
              </Link>
              <span className="hidden sm:inline text-slate-300">/</span>
              <span className="font-medium text-slate-900 truncate">{breadcrumb}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {headerAction ?? (
              <Link
                to="/report-lost"
                className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-medium hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0"
              >
                Report Item
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-7 max-w-6xl w-full mx-auto">
          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm sm:text-base text-slate-600">{subtitle}</p>}
          </div>
          {children}
        </main>
      </div>

      <Modal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title="Reset Local Demo Data?"
        subtitle="Restores the initial Karnataka KCET campus dataset in browser storage."
        size="sm"
      >
        <p className="text-sm text-slate-600 leading-relaxed">
          This will clear any custom reports, edits, or claims you added during this session and restore the 22 sample listings, 4 sample claims, and default demo accounts.
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setResetModalOpen(false)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleResetDemo}
            className="px-4 py-2.5 rounded-xl bg-amber-600 text-white text-sm font-medium hover:bg-amber-700 transition-colors"
          >
            Restore Sample Data
          </button>
        </div>
      </Modal>
    </div>
  );
}
