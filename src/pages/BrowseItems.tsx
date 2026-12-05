import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchX, PlusCircle } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel, SortOption, TypeFilter } from '../components/FilterPanel';
import { ItemCard } from '../components/ItemCard';
import { useItems } from '../context/ItemContext';

export default function BrowseItems() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { items } = useItems();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>(() => {
    const param = searchParams.get('type');
    return param === 'lost' || param === 'found' ? param : 'all';
  });
  const [category, setCategory] = useState(searchParams.get('category') ?? '');
  const [college, setCollege] = useState(searchParams.get('college') ?? '');
  const [location, setLocation] = useState(searchParams.get('location') ?? '');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const syncUrlParams = (updates: Record<string, string>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v && v !== 'all') next.set(k, v);
      else next.delete(k);
    });
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (val: string) => {
    setSearchQuery(val);
    syncUrlParams({ q: val });
  };

  const handleTypeChange = (val: TypeFilter) => {
    setTypeFilter(val);
    syncUrlParams({ type: val });
  };

  const handleCategoryChange = (val: string) => {
    setCategory(val);
    syncUrlParams({ category: val });
  };

  const handleCollegeChange = (val: string) => {
    setCollege(val);
    syncUrlParams({ college: val });
  };

  const handleLocationChange = (val: string) => {
    setLocation(val);
    syncUrlParams({ location: val });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategory('');
    setCollege('');
    setLocation('');
    setSortBy('newest');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters = Boolean(
    searchQuery.trim() || typeFilter !== 'all' || category || college || location
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = items.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (category && item.category !== category) return false;
      if (college && item.college !== college) return false;
      if (location && item.location !== location) return false;
      if (q) {
        const haystack =
          `${item.title} ${item.description} ${item.category} ${item.college} ${item.location} ${item.id}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [items, searchQuery, typeFilter, category, college, location, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-9">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Browse Campus Listings
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Search and filter lost or found belongings across Karnataka KCET engineering colleges.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/report-lost"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              Report Lost
            </Link>
            <Link
              to="/report-found"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Report Found
            </Link>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <SearchBar
            value={searchQuery}
            onChange={handleQueryChange}
            placeholder="Search by item name, ID (e.g., LF-2026-101), brand, or campus..."
            size="lg"
          />

          <FilterPanel
            typeFilter={typeFilter}
            onTypeChange={handleTypeChange}
            category={category}
            onCategoryChange={handleCategoryChange}
            college={college}
            onCollegeChange={handleCollegeChange}
            location={location}
            onLocationChange={handleLocationChange}
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            resultsCount={filteredItems.length}
            totalCount={items.length}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center max-w-xl mx-auto my-8">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
              <SearchX className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">No matching listings found</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              We couldn&apos;t find any campus reports matching your current search or filter criteria. Try clearing filters or submit a new report so other students can help.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-4 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors"
              >
                Clear All Filters
              </button>
              <Link
                to="/report-lost"
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                Report Lost Item
              </Link>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} view="grid" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} view="list" />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
