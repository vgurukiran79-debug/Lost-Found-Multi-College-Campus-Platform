import React from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  HelpCircle,
  PackageCheck,
  CheckCircle2,
  ArrowUpRight,
  FilePlus2,
  Search,
  ClipboardCheck,
  Clock,
} from 'lucide-react';
import { WorkspaceShell } from '../components/Sidebar';
import { StatCard } from '../components/StatCard';
import { ItemMedia } from '../components/ItemMedia';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import { useToast } from '../context/ToastContext';
import { formatDisplayDate, formatRelativeTime } from '../utils/storage';

export default function Dashboard() {
  const { user, switchDemoRole } = useAuth();
  const { items, claims, activity } = useItems();
  const { showToast } = useToast();

  const activeUserId = user?.id ?? 'USR-101';
  const myReports = items.filter((item) => item.reporterId === activeUserId);
  const myClaims = claims.filter((c) => c.claimantId === activeUserId);

  const lostCount = myReports.filter((i) => i.type === 'lost').length;
  const foundCount = myReports.filter((i) => i.type === 'found').length;
  const recoveredCount = myReports.filter((i) => i.status === 'recovered').length;

  const recentMyReports = myReports.slice(0, 4);
  const recentActivity = activity.slice(0, 6);

  return (
    <WorkspaceShell
      breadcrumb="Dashboard Overview"
      title={`Welcome${user ? `, ${user.name.split(' ')[0]}` : ''}`}
      subtitle={
        user
          ? `${user.role} · ${user.college}`
          : 'Previewing demo workspace data. Sign in or switch roles from the sidebar to personalize.'
      }
      headerAction={
        <div className="flex items-center gap-2">
          <Link
            to="/report-lost"
            className="px-3.5 py-2 rounded-xl bg-indigo-700 text-white text-sm font-medium hover:bg-indigo-800 transition-colors whitespace-nowrap"
          >
            Report Lost
          </Link>
          <Link
            to="/report-found"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            Report Found
          </Link>
        </div>
      }
    >
      {!user && (
        <div className="mb-6 rounded-2xl bg-indigo-50/70 border border-indigo-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-indigo-950">
            You&apos;re viewing sample workspace stats. Activate a demo session to track your own reports and claims.
          </p>
          <button
            type="button"
            onClick={() => {
              const demo = switchDemoRole('Student');
              showToast({
                title: `Signed in as ${demo.name}`,
                description: 'Demo Student session activated in localStorage.',
                variant: 'success',
              });
            }}
            className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-semibold hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0"
          >
            Sign In as Demo Student
          </button>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total My Reports"
          value={myReports.length}
          helper={`${items.length} across all colleges`}
          icon={<FolderKanban className="w-5 h-5" />}
          tone="indigo"
        />
        <StatCard
          label="Lost Items"
          value={lostCount}
          helper="Reported missing"
          icon={<HelpCircle className="w-5 h-5" />}
          tone="amber"
        />
        <StatCard
          label="Found Items"
          value={foundCount}
          helper="Turned in or listed"
          icon={<PackageCheck className="w-5 h-5" />}
          tone="emerald"
        />
        <StatCard
          label="Recoveries & Claims"
          value={recoveredCount + myClaims.length}
          helper={`${recoveredCount} recovered · ${myClaims.length} claims`}
          icon={<CheckCircle2 className="w-5 h-5" />}
          tone="violet"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link
          to="/report-lost"
          className="rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-5 flex items-center gap-4 transition-all"
        >
          <span className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <FilePlus2 className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900">Report Lost Item</p>
            <p className="text-xs text-slate-500 mt-0.5">Post description &amp; campus spot</p>
          </div>
        </Link>

        <Link
          to="/report-found"
          className="rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-300 p-5 flex items-center gap-4 transition-all"
        >
          <span className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <PackageCheck className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900">Report Found Item</p>
            <p className="text-xs text-slate-500 mt-0.5">Help a student recover gear</p>
          </div>
        </Link>

        <Link
          to="/browse"
          className="rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-5 flex items-center gap-4 transition-all"
        >
          <span className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <Search className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900">Search KCET Campuses</p>
            <p className="text-xs text-slate-500 mt-0.5">Browse all {items.length} active listings</p>
          </div>
        </Link>
      </div>

      {/* Main Split: My Recent Reports + Recent Campus Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900">My Recent Reports</h2>
            <Link
              to="/my-reports"
              className="text-xs font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap"
            >
              Manage all &rarr;
            </Link>
          </div>

          {recentMyReports.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-slate-800">No reports filed under this profile yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Submit a lost or found report and it will appear here immediately.
              </p>
              <Link
                to="/report-lost"
                className="mt-4 inline-flex px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-semibold hover:bg-indigo-800"
              >
                Create First Report
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentMyReports.map((item) => (
                <div key={item.id} className="p-4 sm:px-6 flex items-center gap-4 hover:bg-slate-50/70 transition-colors">
                  <ItemMedia
                    title={item.title}
                    category={item.category}
                    imageUrl={item.imageUrl}
                    visualVariant={item.visualVariant}
                    className="w-16 h-12 rounded-xl shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/item/${item.id}`}
                      className="text-sm font-semibold text-slate-900 hover:text-indigo-700 truncate block"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      {item.type === 'lost' ? 'Lost' : 'Found'} · {item.location} ·{' '}
                      <span className="font-mono tabular-nums">{formatDisplayDate(item.date)}</span>
                    </p>
                  </div>
                  <Link
                    to={`/item/${item.id}`}
                    aria-label={`View ${item.title}`}
                    className="p-2 rounded-lg text-slate-400 hover:text-indigo-700 hover:bg-indigo-50 transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900">Recent Campus Activity</h2>
            <Link
              to="/my-claims"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-800"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              Claims ({myClaims.length})
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recentActivity.map((ev) => (
              <div key={ev.id} className="px-6 py-3.5">
                <p className="text-sm text-slate-800 leading-snug">
                  <span className="font-semibold text-slate-900">{ev.actorName}</span>{' '}
                  <span className="text-slate-600">{ev.action}</span>{' '}
                  <span className="font-medium text-indigo-900">{ev.targetTitle}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="font-mono tabular-nums">{formatRelativeTime(ev.timestamp)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{ev.college.split(',')[0]}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}
