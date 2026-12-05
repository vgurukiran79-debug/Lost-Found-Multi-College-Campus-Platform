import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Edit3,
  Trash2,
  ArrowUpRight,
  FolderOpen,
  CheckCircle2,
  HelpCircle,
  Clock,
} from 'lucide-react';
import { WorkspaceShell } from '../components/Sidebar';
import { ItemMedia } from '../components/ItemMedia';
import { Modal } from '../components/Modal';
import { FormInput, FormSelect, FormTextarea } from '../components/FormInput';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import { useToast } from '../context/ToastContext';
import { CAMPUS_LOCATIONS, ITEM_CATEGORIES, KCET_COLLEGES } from '../data/sampleItems';
import { ItemCategory, ItemReport, ItemStatus } from '../types';
import { formatDisplayDate } from '../utils/storage';

type StatusTab = 'all' | ItemStatus;

export default function MyReports() {
  const { user } = useAuth();
  const { items, updateItem, deleteItem } = useItems();
  const { showToast } = useToast();

  const [statusTab, setStatusTab] = useState<StatusTab>('all');
  const [editingItem, setEditingItem] = useState<ItemReport | null>(null);
  const [deletingItem, setDeletingItem] = useState<ItemReport | null>(null);

  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState<ItemCategory>('Electronics');
  const [editCollege, setEditCollege] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editStatus, setEditStatus] = useState<ItemStatus>('active');
  const [editDesc, setEditDesc] = useState('');

  const activeUserId = user?.id ?? 'USR-101';

  const myItems = useMemo(
    () => items.filter((item) => item.reporterId === activeUserId),
    [items, activeUserId]
  );

  const visibleItems = useMemo(() => {
    if (statusTab === 'all') return myItems;
    return myItems.filter((item) => item.status === statusTab);
  }, [myItems, statusTab]);

  const openEditModal = (item: ItemReport) => {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditCategory(item.category);
    setEditCollege(item.college);
    setEditLocation(item.location);
    setEditStatus(item.status);
    setEditDesc(item.description);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || editTitle.trim().length < 3 || editDesc.trim().length < 10) return;

    updateItem(editingItem.id, {
      title: editTitle.trim(),
      category: editCategory,
      college: editCollege,
      location: editLocation,
      status: editStatus,
      description: editDesc.trim(),
    });

    showToast({
      title: 'Report updated',
      description: `${editingItem.id} changes saved to localStorage.`,
      variant: 'success',
    });
    setEditingItem(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingItem) return;
    const removedTitle = deletingItem.title;
    deleteItem(deletingItem.id);
    setDeletingItem(null);
    showToast({
      title: 'Report deleted',
      description: `"${removedTitle}" has been removed from local listings.`,
      variant: 'info',
    });
  };

  return (
    <WorkspaceShell
      breadcrumb="My Reports"
      title="My Submitted Reports"
      subtitle="Edit, update recovery status, or remove lost and found items filed under your demo profile."
      headerAction={
        <Link
          to="/report-lost"
          className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-medium hover:bg-indigo-800 transition-colors whitespace-nowrap"
        >
          New Report
        </Link>
      }
    >
      {/* Filter Tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-200/70">
          {(
            [
              { value: 'all', label: `All (${myItems.length})` },
              { value: 'active', label: `Active (${myItems.filter((i) => i.status === 'active').length})` },
              { value: 'claimed', label: `Claimed (${myItems.filter((i) => i.status === 'claimed').length})` },
              { value: 'recovered', label: `Recovered (${myItems.filter((i) => i.status === 'recovered').length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setStatusTab(tab.value)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                statusTab === tab.value
                  ? 'bg-white text-indigo-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <FolderOpen className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">No reports in this status</h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            {statusTab === 'all'
              ? 'You have not filed any lost or found reports under this demo persona yet.'
              : `No reports currently marked as "${statusTab}".`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/report-lost"
              className="px-4 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800"
            >
              Report Lost Item
            </Link>
            <Link
              to="/report-found"
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50"
            >
              Report Found Item
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200/90 p-5 flex flex-col md:flex-row md:items-center gap-5"
            >
              <Link to={`/item/${item.id}`} className="w-full md:w-36 aspect-[4/3] rounded-xl overflow-hidden shrink-0 block">
                <ItemMedia
                  title={item.title}
                  category={item.category}
                  imageUrl={item.imageUrl}
                  visualVariant={item.visualVariant}
                  className="w-full h-full"
                />
              </Link>

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {item.status === 'recovered' ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-indigo-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Recovered
                    </span>
                  ) : item.status === 'claimed' ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-violet-700">
                      <Clock className="w-3.5 h-3.5" />
                      Claim Pending Pickup
                    </span>
                  ) : item.type === 'lost' ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
                      <HelpCircle className="w-3.5 h-3.5" />
                      Active · Lost
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Active · Found
                    </span>
                  )}
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-slate-500">{item.category}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="font-mono tabular-nums text-slate-400">{item.id}</span>
                </div>

                <Link
                  to={`/item/${item.id}`}
                  className="text-base font-semibold text-slate-900 hover:text-indigo-700 transition-colors block truncate"
                >
                  {item.title}
                </Link>

                <p className="text-xs text-slate-500">
                  {item.college.split(',')[0]} · {item.location} ·{' '}
                  <span className="font-mono tabular-nums">{formatDisplayDate(item.date)}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                <Link
                  to={`/item/${item.id}`}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  View
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50/50 text-xs font-semibold text-indigo-800 hover:bg-indigo-100/70 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeletingItem(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Report Modal */}
      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title="Edit Report Details"
        subtitle={editingItem ? `Updating ${editingItem.id}` : undefined}
        size="lg"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              id="edit-title"
              label="Item Name"
              required
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <FormSelect
              id="edit-category"
              label="Category"
              required
              options={ITEM_CATEGORIES.map((c) => ({ label: c, value: c }))}
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value as ItemCategory)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormSelect
              id="edit-college"
              label="College"
              required
              options={KCET_COLLEGES.map((c) => ({ label: c, value: c }))}
              value={editCollege}
              onChange={(e) => setEditCollege(e.target.value)}
            />
            <FormSelect
              id="edit-location"
              label="Location"
              required
              options={CAMPUS_LOCATIONS.map((l) => ({ label: l, value: l }))}
              value={editLocation}
              onChange={(e) => setEditLocation(e.target.value)}
            />
            <FormSelect
              id="edit-status"
              label="Report Status"
              required
              options={[
                { label: 'Active', value: 'active' },
                { label: 'Claimed', value: 'claimed' },
                { label: 'Recovered', value: 'recovered' },
              ]}
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value as ItemStatus)}
            />
          </div>

          <FormTextarea
            id="edit-desc"
            label="Description"
            required
            rows={4}
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
          />

          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deletingItem)}
        onClose={() => setDeletingItem(null)}
        title="Delete This Report?"
        subtitle={deletingItem ? deletingItem.title : undefined}
        size="sm"
      >
        <p className="text-sm text-slate-600 leading-relaxed">
          Removing this report permanently deletes it from Browse Items and local browser storage.
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeletingItem(null)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            className="px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700"
          >
            Delete Report
          </button>
        </div>
      </Modal>
    </WorkspaceShell>
  );
}
