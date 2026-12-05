import React from 'react';
import { LayoutGrid, List, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { CAMPUS_LOCATIONS, ITEM_CATEGORIES, KCET_COLLEGES } from '../data/sampleItems';

export type TypeFilter = 'all' | 'lost' | 'found';
export type SortOption = 'newest' | 'oldest' | 'title';

interface FilterPanelProps {
  typeFilter: TypeFilter;
  onTypeChange: (val: TypeFilter) => void;
  category: string;
  onCategoryChange: (val: string) => void;
  college: string;
  onCollegeChange: (val: string) => void;
  location: string;
  onLocationChange: (val: string) => void;
  sortBy: SortOption;
  onSortChange: (val: SortOption) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (val: 'grid' | 'list') => void;
  resultsCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function FilterPanel({
  typeFilter,
  onTypeChange,
  category,
  onCategoryChange,
  college,
  onCollegeChange,
  location,
  onLocationChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  resultsCount,
  totalCount,
  hasActiveFilters,
  onClearFilters,
}: FilterPanelProps) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 w-full md:w-auto">
          {(
            [
              { value: 'all', label: 'All Listings' },
              { value: 'lost', label: 'Lost Items' },
              { value: 'found', label: 'Found Items' },
            ] as const
          ).map((tab) => {
            const active = typeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => onTypeChange(tab.value)}
                className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                  active
                    ? 'bg-white text-indigo-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
          <p className="text-sm text-slate-600 font-mono tabular-nums">
            Showing <span className="font-semibold text-slate-900">{resultsCount}</span> of {totalCount}
          </p>

          <div className="flex items-center gap-2">
            <select
              aria-label="Sort listings"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-600"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Name A–Z</option>
            </select>

            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100" role="group" aria-label="View layout">
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
        <div>
          <label htmlFor="filter-category" className="block text-xs font-medium text-slate-500 mb-1.5">
            Category
          </label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-600"
          >
            <option value="">All Categories</option>
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-college" className="block text-xs font-medium text-slate-500 mb-1.5">
            Karnataka KCET College
          </label>
          <select
            id="filter-college"
            value={college}
            onChange={(e) => onCollegeChange(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-600"
          >
            <option value="">All Colleges</option>
            {KCET_COLLEGES.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-location" className="block text-xs font-medium text-slate-500 mb-1.5">
            Campus Location
          </label>
          <select
            id="filter-location"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-600"
          >
            <option value="">All Locations</option>
            {CAMPUS_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
            className={`w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
              hasActiveFilters
                ? 'border-slate-300 text-slate-800 hover:bg-slate-50'
                : 'border-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {hasActiveFilters ? <RotateCcw className="w-4 h-4" /> : <SlidersHorizontal className="w-4 h-4" />}
            Clear All Filters
          </button>
        </div>
      </div>
    </div>
  );
}
