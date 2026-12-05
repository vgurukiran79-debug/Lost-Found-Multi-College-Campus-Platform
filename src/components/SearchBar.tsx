import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  buttonLabel?: string;
  size?: 'md' | 'lg';
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search for your lost item...',
  buttonLabel,
  size = 'md',
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  const isLarge = size === 'lg';

  return (
    <form onSubmit={handleSubmit} className="w-full" role="search">
      <div
        className={`flex items-center gap-2 rounded-2xl bg-white border border-slate-200 focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all ${
          isLarge ? 'p-1.5 pl-4 shadow-sm' : 'px-3.5 py-1.5'
        }`}
      >
        <Search className={`${isLarge ? 'w-5 h-5' : 'w-4 h-4'} text-slate-400 shrink-0`} />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className={`w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none ${
            isLarge ? 'py-2.5 text-base' : 'py-1.5 text-sm'
          }`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search query"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        {buttonLabel && (
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0"
          >
            {buttonLabel}
          </button>
        )}
      </div>
    </form>
  );
}
