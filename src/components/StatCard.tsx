import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon?: React.ReactNode;
  tone?: 'indigo' | 'amber' | 'emerald' | 'cyan' | 'violet';
}

export function StatCard({ label, value, helper, icon, tone = 'indigo' }: StatCardProps) {
  const iconTone = {
    indigo: 'bg-indigo-50 text-indigo-700',
    amber: 'bg-amber-50 text-amber-700',
    emerald: 'bg-emerald-50 text-emerald-700',
    cyan: 'bg-cyan-50 text-cyan-700',
    violet: 'bg-violet-50 text-violet-700',
  }[tone];

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-5 flex items-start justify-between gap-4 transition-colors hover:border-slate-300">
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
          {value}
        </p>
        {helper && <p className="mt-1.5 text-xs text-slate-500">{helper}</p>}
      </div>
      {icon && (
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconTone}`}>
          {icon}
        </div>
      )}
    </div>
  );
}
