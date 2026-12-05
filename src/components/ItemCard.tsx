import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, HelpCircle, MapPin, Building2, Calendar } from 'lucide-react';
import { ItemReport } from '../types';
import { formatDisplayDate } from '../utils/storage';
import { ItemMedia } from './ItemMedia';

interface ItemCardProps {
  item: ItemReport;
  view?: 'grid' | 'list';
}

export function ItemCard({ item, view = 'grid' }: ItemCardProps) {
  const isLost = item.type === 'lost';
  const isRecovered = item.status === 'recovered';

  const shortCollege = item.college.split(',')[0];

  const statusIndicator = isRecovered ? (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
      Recovered
    </span>
  ) : isLost ? (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
      <HelpCircle className="w-3.5 h-3.5 shrink-0" />
      Lost Item
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
      Found Item
    </span>
  );

  if (view === 'list') {
    return (
      <article className="group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-200 transition-all duration-200 overflow-hidden flex flex-col sm:flex-row">
        <Link
          to={`/item/${item.id}`}
          className="sm:w-52 lg:w-60 shrink-0 aspect-[4/3] sm:aspect-auto block"
        >
          <ItemMedia
            title={item.title}
            category={item.category}
            imageUrl={item.imageUrl}
            visualVariant={item.visualVariant}
            className="w-full h-full min-h-[168px]"
          />
        </Link>

        <div className="flex-1 p-5 flex flex-col justify-between gap-4 min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2">
              <div className="flex items-center gap-2">
                {statusIndicator}
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-medium text-slate-600">{item.category}</span>
              </div>
              <span className="font-mono tabular-nums text-slate-400">{item.id}</span>
            </div>

            <Link to={`/item/${item.id}`} className="block group-hover:text-indigo-700 transition-colors">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug line-clamp-1">
                {item.title}
              </h3>
            </Link>

            <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate max-w-[220px]">{shortCollege}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {item.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {formatDisplayDate(item.date)}
              </span>
            </div>

            <Link
              to={`/item/${item.id}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap shrink-0 transition-colors"
            >
              View Details
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-950/[0.04] transition-all duration-200 overflow-hidden flex flex-col">
      <Link to={`/item/${item.id}`} className="block aspect-[4/3] w-full overflow-hidden">
        <ItemMedia
          title={item.title}
          category={item.category}
          imageUrl={item.imageUrl}
          visualVariant={item.visualVariant}
          className="w-full h-full"
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
          {statusIndicator}
          <span className="truncate text-slate-500">{item.category}</span>
        </div>

        <Link to={`/item/${item.id}`} className="block">
          <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug line-clamp-2">
            {item.title}
          </h3>
        </Link>

        <div className="mt-3 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-center gap-1.5 truncate">
            <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{shortCollege}</span>
          </p>
          <p className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{item.location}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono tabular-nums shrink-0">{formatDisplayDate(item.date)}</span>
          </p>
        </div>

        <div className="mt-auto pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="text-xs font-mono tabular-nums text-slate-400">{item.id}</span>
          <Link
            to={`/item/${item.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap transition-colors"
          >
            View Details
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
