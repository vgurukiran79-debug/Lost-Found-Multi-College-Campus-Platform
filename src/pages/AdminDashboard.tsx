import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  FolderKanban,
  ClipboardCheck,
  Users,
  CheckCircle2,
  XCircle,
  Trash2,
  Award,
  Search,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { WorkspaceShell } from '../components/Sidebar';
import { StatCard } from '../components/StatCard';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import { useToast } from '../context/ToastContext';
import { ClaimRecord, ItemReport } from '../types';
import { formatDisplayDate, formatRelativeTime } from '../utils/storage';

type AdminTab = 'claims' | 'items' | 'users' | 'activity';

export default function AdminDashboard() {
  const { user, users, isAdmin, switchDemoRole, toggleUserStatus } = useAuth();
  const { items, claims, activity, updateClaimStatus, updateItemStatus, deleteItem } = useItems();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<AdminTab>('claims');
  const [itemSearch, setItemSearch] = useState('');
  const [removingItem, setRemovingItem] = useState<ItemReport | null>(null);
  const [reviewClaim, setReviewClaim] = useState<ClaimRecord | null>(null);
  const [reviewNote, setReviewNote] = useState('');

  const pendingClaimsCount = claims.filter((c) => c.status === 'Pending').length;
  const recoveredCount = items.filter((i) => i.status === 'recovered').length;

  const filteredItems = useMemo(() => {
    const q = itemSearch.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.college.toLowerCase().includes(q) ||
        i.id.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q)
    );
  }, [items, itemSearch]);

  const handleClaimAction = (claim: ClaimRecord, nextStatus: 'Approved' | 'Rejected' | 'Completed', note?: string) => {
    updateClaimStatus(
      claim.id,
      nextStatus,
      note ||
        (nextStatus === 'Approved'
          ? 'Verified ownership proof. Approved for campus help desk handoff.'
          : nextStatus === 'Completed'
            ? 'Item handed over after student ID check.'
            : 'Provided proof details did not match item records.')
    );
    showToast({
      title: `Claim ${claim.id} marked ${nextStatus}`,
      description: `${claim.itemTitle} updated in local prototype storage.`,
      variant: nextStatus === 'Rejected' ? 'warning' : 'success',
    });
    setReviewClaim(null);
    setReviewNote('');
  };

  return (
    <WorkspaceShell
      breadcrumb="Admin Console"
      title="Campus Admin Moderation Console"
      subtitle="Review ownership claims, moderate multi-college listings, and oversee recovery activity."
      headerAction={
        !isAdmin ? (
          <button
            type="button"
            onClick={() => {
              switchDemoRole('Admin');
              showToast({
                title: 'Demo Admin session active',
                description: 'Signed in as Rohan Shetty (Campus Coordinator).',
                variant: 'success',
              });
            }}
            className="px-4 py-2 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800 transition-colors whitespace-nowrap"
          >
            Switch to Demo Admin
          </button>
        ) : (
          <Link
            to="/browse"
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 whitespace-nowrap"
          >
            View Marketplace
          </Link>
        )
      }
    >
      {/* Clear Prototype Security Disclosure */}
      <div className="mb-6 rounded-2xl bg-violet-50/70 border border-violet-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-violet-700 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-violet-950">Simulated Admin Prototype:</strong> Moderation actions operate on browser <span className="font-mono text-xs">localStorage</span> for demonstration. This is not a secured production administrative backend.
          </p>
        </div>
        {!isAdmin && (
          <button
            type="button"
            onClick={() => {
              switchDemoRole('Admin');
              showToast({
                title: 'Demo Admin Activated',
                description: 'Now acting as Rohan Shetty (Admin).',
                variant: 'info',
              });
            }}
            className="px-4 py-2 rounded-xl bg-violet-700 text-white text-xs font-semibold hover:bg-violet-800 whitespace-nowrap shrink-0"
          >
            Demo Admin Login
          </button>
        )}
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        <StatCard
          label="Total Listings"
          value={items.length}
          helper={`${items.filter((i) => i.status === 'active').length} active across campuses`}
          icon={<FolderKanban className="w-5 h-5" />}
          tone="indigo"
        />
        <StatCard
          label="Pending Claims"
          value={pendingClaimsCount}
          helper={`${claims.length} total claims filed`}
          icon={<ClipboardCheck className="w-5 h-5" />}
          tone="amber"
        />
        <StatCard
          label="Recovered Items"
          value={recoveredCount}
          helper="Verified returns"
          icon={<CheckCircle2 className="w-5 h-5" />}
          tone="emerald"
        />
        <StatCard
          label="Campus Accounts"
          value={users.length}
          helper={`${users.filter((u) => u.status === 'Active').length} active profiles`}
          icon={<Users className="w-5 h-5" />}
          tone="violet"
        />
      </div>

      {/* Section Tabs */}
      <div className="mb-6 overflow-x-auto">
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-200/70 gap-1">
          {(
            [
              { id: 'claims', label: `Claims Review (${claims.length})` },
              { id: 'items', label: `Reported Items (${items.length})` },
              { id: 'users', label: `Manage Users (${users.length})` },
              { id: 'activity', label: 'Recent Activity' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-indigo-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: CLAIMS REVIEW */}
      {activeTab === 'claims' && (
        <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
          {claims.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-600">
              No ownership claims in queue.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {claims.map((claim) => (
                <div
                  key={claim.id}
                  className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono tabular-nums text-slate-500">{claim.id}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span
                        className={`font-semibold ${
                          claim.status === 'Approved'
                            ? 'text-emerald-700'
                            : claim.status === 'Completed'
                              ? 'text-indigo-700'
                              : claim.status === 'Rejected'
                                ? 'text-rose-700'
                                : 'text-amber-800'
                        }`}
                      >
                        {claim.status}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-mono tabular-nums text-slate-400">
                        {formatDisplayDate(claim.submittedAt)}
                      </span>
                    </div>

                    <Link
                      to={`/item/${claim.itemId}`}
                      className="text-base font-semibold text-slate-900 hover:text-indigo-700 block"
                    >
                      {claim.itemTitle}
                    </Link>

                    <p className="text-xs text-slate-500">
                      Claimant: <strong className="text-slate-700">{claim.claimantName}</strong> ·{' '}
                      {claim.itemCollege.split(',')[0]} · Pickup: {claim.pickupPreference}
                    </p>

                    <p className="text-sm text-slate-600 bg-slate-50 border border-slate-200/70 rounded-xl p-3 mt-2 leading-relaxed">
                      {claim.proofDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {claim.status !== 'Approved' && claim.status !== 'Completed' && (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewClaim(claim);
                          setReviewNote(claim.adminNote ?? '');
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Review &amp; Approve
                      </button>
                    )}
                    {claim.status === 'Approved' && (
                      <button
                        type="button"
                        onClick={() => handleClaimAction(claim, 'Completed')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-700 text-white text-xs font-semibold hover:bg-indigo-800 transition-colors"
                      >
                        <Award className="w-3.5 h-3.5" />
                        Mark Completed
                      </button>
                    )}
                    {claim.status !== 'Rejected' && claim.status !== 'Completed' && (
                      <button
                        type="button"
                        onClick={() => handleClaimAction(claim, 'Rejected')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: REPORTED ITEMS */}
      {activeTab === 'items' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-3.5 py-2 max-w-md">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={itemSearch}
              onChange={(e) => setItemSearch(e.target.value)}
              placeholder="Filter items by title, ID, or college..."
              className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                    <th className="py-3.5 px-5">ID</th>
                    <th className="py-3.5 px-5">Item &amp; Campus</th>
                    <th className="py-3.5 px-5">Type / Status</th>
                    <th className="py-3.5 px-5">Reporter</th>
                    <th className="py-3.5 px-5 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-5 font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap">
                        {item.id}
                      </td>
                      <td className="py-3.5 px-5 max-w-xs">
                        <Link
                          to={`/item/${item.id}`}
                          className="font-semibold text-slate-900 hover:text-indigo-700 truncate block"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {item.college.split(',')[0]} · {item.location}
                        </p>
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap text-xs">
                        <span className="font-semibold text-slate-800 capitalize">{item.type}</span>
                        <span className="text-slate-300 mx-1.5">·</span>
                        <span
                          className={`font-medium capitalize ${
                            item.status === 'recovered'
                              ? 'text-indigo-700'
                              : item.status === 'claimed'
                                ? 'text-violet-700'
                                : 'text-emerald-700'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-600 whitespace-nowrap">
                        {item.reporterName}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to={`/item/${item.id}`}
                            aria-label={`Inspect ${item.title}`}
                            className="p-2 rounded-lg text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                          {item.status !== 'recovered' && (
                            <button
                              type="button"
                              onClick={() => {
                                updateItemStatus(item.id, 'recovered');
                                showToast({
                                  title: 'Item marked recovered',
                                  description: `${item.title} updated to recovered.`,
                                  variant: 'success',
                                });
                              }}
                              className="px-2.5 py-1.5 rounded-lg border border-emerald-200 text-emerald-700 text-xs font-semibold hover:bg-emerald-50 transition-colors"
                            >
                              Mark Recovered
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setRemovingItem(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MANAGE USERS */}
      {activeTab === 'users' && (
        <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                  <th className="py-3.5 px-5">User</th>
                  <th className="py-3.5 px-5">Role</th>
                  <th className="py-3.5 px-5">College</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </td>
                    <td className="py-3.5 px-5 text-xs font-medium text-slate-700 whitespace-nowrap">
                      {u.role}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-slate-600 max-w-[220px] truncate">
                      {u.college.split(',')[0]}
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <span
                        className={`text-xs font-semibold ${
                          u.status === 'Active' ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      {u.id === user?.id ? (
                        <span className="text-xs text-slate-400">Current session</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            toggleUserStatus(u.id);
                            showToast({
                              title: `${u.name} status updated`,
                              description: `Demo account is now ${u.status === 'Active' ? 'Suspended' : 'Active'}.`,
                              variant: 'info',
                            });
                          }}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          {u.status === 'Active' ? 'Suspend' : 'Reactivate'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: RECENT ACTIVITY */}
      {activeTab === 'activity' && (
        <div className="rounded-2xl bg-white border border-slate-200/90 divide-y divide-slate-100">
          {activity.map((ev) => (
            <div key={ev.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-slate-800">
                <strong className="text-slate-900">{ev.actorName}</strong>{' '}
                <span className="text-slate-500">({ev.actorRole})</span> {ev.action}{' '}
                <span className="font-semibold text-indigo-900">{ev.targetTitle}</span>
              </p>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 shrink-0">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-mono tabular-nums">{formatRelativeTime(ev.timestamp)}</span>
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Approve Claim Modal */}
      <Modal
        isOpen={Boolean(reviewClaim)}
        onClose={() => setReviewClaim(null)}
        title="Approve Ownership Claim"
        subtitle={reviewClaim ? `${reviewClaim.id} · ${reviewClaim.itemTitle}` : undefined}
        size="sm"
      >
        {reviewClaim && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              Add an optional campus help desk pickup note for <strong>{reviewClaim.claimantName}</strong>.
            </p>
            <textarea
              rows={3}
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              placeholder="e.g., Ownership verified. Please collect with your college ID card from the Help Desk between 10 AM and 4 PM."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-indigo-600"
            />
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setReviewClaim(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleClaimAction(reviewClaim, 'Approved', reviewNote.trim() || undefined)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
              >
                <ShieldCheck className="w-4 h-4" />
                Confirm Approval
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Remove Listing Confirmation Modal */}
      <Modal
        isOpen={Boolean(removingItem)}
        onClose={() => setRemovingItem(null)}
        title="Remove Listing?"
        subtitle={removingItem ? `${removingItem.id} · ${removingItem.title}` : undefined}
        size="sm"
      >
        <p className="text-sm text-slate-600 leading-relaxed">
          Remove this listing if it is duplicate, resolved, or inappropriate. This updates local prototype storage immediately.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setRemovingItem(null)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (!removingItem) return;
              const title = removingItem.title;
              deleteItem(removingItem.id);
              setRemovingItem(null);
              showToast({
                title: 'Listing removed',
                description: `"${title}" was removed by campus moderation.`,
                variant: 'info',
              });
            }}
            className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700"
          >
            Remove Listing
          </button>
        </div>
      </Modal>
    </WorkspaceShell>
  );
}
