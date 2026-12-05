import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  XCircle,
  Award,
  Eye,
  ClipboardList,
  ArrowUpRight,
} from 'lucide-react';
import { WorkspaceShell } from '../components/Sidebar';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import { ClaimRecord, ClaimStatus } from '../types';
import { formatDisplayDate } from '../utils/storage';

type ClaimFilter = 'All' | ClaimStatus;

export default function MyClaims() {
  const { user } = useAuth();
  const { claims } = useItems();
  const [filter, setFilter] = useState<ClaimFilter>('All');
  const [selectedClaim, setSelectedClaim] = useState<ClaimRecord | null>(null);

  const activeUserId = user?.id ?? 'USR-101';

  const myClaims = useMemo(
    () => claims.filter((c) => c.claimantId === activeUserId),
    [claims, activeUserId]
  );

  const visibleClaims = useMemo(() => {
    if (filter === 'All') return myClaims;
    return myClaims.filter((c) => c.status === filter);
  }, [myClaims, filter]);

  const renderStatus = (status: ClaimStatus) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Approved
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
            <Award className="w-3.5 h-3.5" />
            Completed
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
            <XCircle className="w-3.5 h-3.5" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
            <Clock className="w-3.5 h-3.5" />
            Pending Review
          </span>
        );
    }
  };

  return (
    <WorkspaceShell
      breadcrumb="My Claims"
      title="My Ownership Claims"
      subtitle="Track the verification status of items you have claimed across campus help desks."
      headerAction={
        <Link
          to="/browse"
          className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-medium hover:bg-indigo-800 transition-colors whitespace-nowrap"
        >
          Browse Found Items
        </Link>
      }
    >
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-slate-200/70 gap-0.5">
          {(['All', 'Pending', 'Approved', 'Rejected', 'Completed'] as ClaimFilter[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                filter === tab
                  ? 'bg-white text-indigo-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {visibleClaims.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <ClipboardList className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">No claims found</h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            {filter === 'All'
              ? 'When you spot your lost item in Browse Items and submit an ownership claim, it will appear right here.'
              : `You don't have any claims with status "${filter}".`}
          </p>
          <Link
            to="/browse"
            className="mt-6 inline-flex px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800"
          >
            Browse Campus Listings
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                  <th className="py-3.5 px-5">Claim ID</th>
                  <th className="py-3.5 px-5">Item Name</th>
                  <th className="py-3.5 px-5">Campus</th>
                  <th className="py-3.5 px-5">Submitted</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {visibleClaims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-5 font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap">
                      {claim.id}
                    </td>
                    <td className="py-4 px-5">
                      <Link
                        to={`/item/${claim.itemId}`}
                        className="font-semibold text-slate-900 hover:text-indigo-700 transition-colors"
                      >
                        {claim.itemTitle}
                      </Link>
                      <p className="text-xs text-slate-500 mt-0.5">{claim.itemLocation}</p>
                    </td>
                    <td className="py-4 px-5 text-slate-600 text-xs max-w-[200px] truncate">
                      {claim.itemCollege.split(',')[0]}
                    </td>
                    <td className="py-4 px-5 font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap">
                      {formatDisplayDate(claim.submittedAt)}
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">{renderStatus(claim.status)}</td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedClaim(claim)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        isOpen={Boolean(selectedClaim)}
        onClose={() => setSelectedClaim(null)}
        title={selectedClaim?.itemTitle ?? 'Claim Details'}
        subtitle={selectedClaim ? `Claim ${selectedClaim.id} · Submitted ${formatDisplayDate(selectedClaim.submittedAt)}` : undefined}
      >
        {selectedClaim && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
              <span className="text-slate-500">Current Status</span>
              {renderStatus(selectedClaim.status)}
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">Campus &amp; Location</p>
              <p className="mt-0.5 font-medium text-slate-900">
                {selectedClaim.itemCollege} · {selectedClaim.itemLocation}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">Your Verification Proof</p>
              <p className="mt-1 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 text-slate-700 leading-relaxed">
                {selectedClaim.proofDescription}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">Preferred Handoff</p>
              <p className="mt-0.5 text-slate-800">{selectedClaim.pickupPreference}</p>
            </div>

            {selectedClaim.adminNote && (
              <div className="rounded-xl bg-indigo-50/70 border border-indigo-100 p-3.5">
                <p className="text-xs font-semibold text-indigo-900">Coordinator Review Note</p>
                <p className="mt-1 text-slate-700 leading-relaxed">{selectedClaim.adminNote}</p>
              </div>
            )}

            <div className="pt-3 flex items-center justify-between gap-3">
              <Link
                to={`/item/${selectedClaim.itemId}`}
                onClick={() => setSelectedClaim(null)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
              >
                View Listing
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedClaim(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </WorkspaceShell>
  );
}
