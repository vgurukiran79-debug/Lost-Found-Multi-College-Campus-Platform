import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Menu, X, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('about');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#about');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 ${
      isActive
        ? 'text-indigo-700 border-indigo-700'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-slate-900 font-bold text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-xl bg-indigo-700 text-white flex items-center justify-center">
            <Compass className="w-4.5 h-4.5 stroke-[2.2]" />
          </span>
          <span className="font-display">Lost &amp; Found</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/browse" className={navLinkClass}>
            Browse Items
          </NavLink>
          <NavLink to="/report-lost" className={navLinkClass}>
            Report Lost
          </NavLink>
          <NavLink to="/report-found" className={navLinkClass}>
            Report Found
          </NavLink>
          <a
            href="/#about"
            onClick={handleAboutClick}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 border-b-2 border-transparent hover:border-slate-300 pb-0.5 transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {isAuthenticated && user ? (
            <>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-700 hover:text-violet-900 whitespace-nowrap shrink-0 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin
                </Link>
              )}
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-medium hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0"
              >
                <LayoutDashboard className="w-4 h-4" />
                {user.name.split(' ')[0]}&apos;s Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-700 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-medium hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-1 shadow-lg">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/browse"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Browse Items
          </NavLink>
          <NavLink
            to="/report-lost"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Report Lost
          </NavLink>
          <NavLink
            to="/report-found"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Report Found
          </NavLink>
          <a
            href="/#about"
            onClick={handleAboutClick}
            className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            About
          </a>

          <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-700 text-white text-sm font-medium text-center hover:bg-indigo-800 transition-colors"
                >
                  Open Dashboard ({user.name.split(' ')[0]})
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 px-4 rounded-xl border border-violet-200 text-violet-800 text-sm font-medium text-center hover:bg-violet-50 transition-colors"
                  >
                    Admin Console
                  </Link>
                )}
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-4 rounded-xl border border-slate-200 text-slate-800 text-sm font-medium text-center hover:bg-slate-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-4 rounded-xl bg-indigo-700 text-white text-sm font-medium text-center hover:bg-indigo-800 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
