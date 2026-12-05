import React, { useState } from 'react';
import {
  Backpack,
  BatteryCharging,
  BookOpen,
  CreditCard,
  FileText,
  Glasses,
  Headphones,
  KeyRound,
  Laptop,
  Package,
  PenTool,
  PlugZap,
  Smartphone,
  Usb,
  Wallet,
  Watch,
} from 'lucide-react';
import { ItemCategory } from '../types';

interface ItemMediaProps {
  title: string;
  category: ItemCategory;
  imageUrl?: string;
  visualVariant?: string;
  className?: string;
}

const STUDIO_STYLES: Record<
  string,
  { bg: string; plate: string; accent: string; label: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  phone: {
    bg: 'from-slate-100 via-indigo-50/60 to-slate-100',
    plate: 'bg-white border-indigo-100 text-indigo-700',
    accent: 'text-indigo-500/20',
    label: 'Electronics',
    Icon: Smartphone,
  },
  wallet: {
    bg: 'from-stone-100 via-amber-50/50 to-stone-100',
    plate: 'bg-white border-amber-100 text-amber-800',
    accent: 'text-amber-500/20',
    label: 'Wallets & Cards',
    Icon: Wallet,
  },
  'id-card': {
    bg: 'from-indigo-50/80 via-sky-50/60 to-slate-100',
    plate: 'bg-white border-indigo-100 text-indigo-700',
    accent: 'text-sky-500/20',
    label: 'Campus ID Card',
    Icon: CreditCard,
  },
  backpack: {
    bg: 'from-blue-50/80 via-indigo-50/50 to-slate-100',
    plate: 'bg-white border-blue-100 text-indigo-800',
    accent: 'text-indigo-500/20',
    label: 'Campus Bag',
    Icon: Backpack,
  },
  bottle: {
    bg: 'from-cyan-50/80 via-sky-50/50 to-slate-100',
    plate: 'bg-white border-cyan-200/80 text-cyan-800',
    accent: 'text-cyan-500/20',
    label: 'Insulated Bottle',
    Icon: Package,
  },
  charger: {
    bg: 'from-slate-100 via-violet-50/60 to-slate-100',
    plate: 'bg-white border-violet-100 text-violet-700',
    accent: 'text-violet-500/20',
    label: 'Power Adapter',
    Icon: PlugZap,
  },
  watch: {
    bg: 'from-stone-100 via-slate-100 to-zinc-100',
    plate: 'bg-white border-slate-200 text-slate-700',
    accent: 'text-slate-400/20',
    label: 'Wristwatch',
    Icon: Watch,
  },
  earbuds: {
    bg: 'from-violet-50/80 via-indigo-50/40 to-slate-100',
    plate: 'bg-white border-violet-100 text-violet-700',
    accent: 'text-violet-400/20',
    label: 'Audio Accessory',
    Icon: Headphones,
  },
  keys: {
    bg: 'from-amber-50/70 via-stone-100 to-amber-50/40',
    plate: 'bg-white border-amber-200/70 text-amber-800',
    accent: 'text-amber-500/20',
    label: 'Campus Keys',
    Icon: KeyRound,
  },
  documents: {
    bg: 'from-sky-50/70 via-slate-100 to-indigo-50/50',
    plate: 'bg-white border-sky-200/70 text-sky-800',
    accent: 'text-sky-500/20',
    label: 'Academic Folder',
    Icon: FileText,
  },
  sleeve: {
    bg: 'from-slate-100 via-indigo-50/40 to-stone-100',
    plate: 'bg-white border-slate-200 text-slate-800',
    accent: 'text-indigo-500/20',
    label: 'Laptop Sleeve',
    Icon: Laptop,
  },
  glasses: {
    bg: 'from-teal-50/60 via-slate-100 to-cyan-50/40',
    plate: 'bg-white border-teal-200/70 text-teal-800',
    accent: 'text-teal-500/20',
    label: 'Eyewear',
    Icon: Glasses,
  },
  usb: {
    bg: 'from-indigo-50/70 via-slate-100 to-violet-50/50',
    plate: 'bg-white border-indigo-200/70 text-indigo-800',
    accent: 'text-indigo-500/20',
    label: 'USB Storage',
    Icon: Usb,
  },
  notebook: {
    bg: 'from-amber-50/60 via-indigo-50/40 to-stone-100',
    plate: 'bg-white border-indigo-100 text-indigo-800',
    accent: 'text-indigo-400/20',
    label: 'Lab Record & Notes',
    Icon: BookOpen,
  },
  drafter: {
    bg: 'from-stone-100 via-sky-50/50 to-slate-100',
    plate: 'bg-white border-slate-200 text-slate-800',
    accent: 'text-sky-500/20',
    label: 'Engineering Drafter',
    Icon: PenTool,
  },
  powerbank: {
    bg: 'from-cyan-50/70 via-indigo-50/50 to-slate-100',
    plate: 'bg-white border-cyan-200/70 text-indigo-800',
    accent: 'text-cyan-500/20',
    label: 'Power Bank',
    Icon: BatteryCharging,
  },
};

function resolveStyle(category: ItemCategory, variant?: string) {
  if (variant && STUDIO_STYLES[variant]) {
    return STUDIO_STYLES[variant];
  }
  switch (category) {
    case 'Electronics':
      return STUDIO_STYLES.phone;
    case 'ID Cards':
      return STUDIO_STYLES['id-card'];
    case 'Wallets & Money':
      return STUDIO_STYLES.wallet;
    case 'Books & Notes':
      return STUDIO_STYLES.notebook;
    case 'Bags':
      return STUDIO_STYLES.backpack;
    case 'Keys':
      return STUDIO_STYLES.keys;
    case 'Accessories':
      return STUDIO_STYLES.watch;
    case 'Documents':
      return STUDIO_STYLES.documents;
    default:
      return STUDIO_STYLES.bottle;
  }
}

export function ItemMedia({ title, category, imageUrl, visualVariant, className = '' }: ItemMediaProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const style = resolveStyle(category, visualVariant);
  const Icon = style.Icon;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${style.bg} flex items-center justify-center ${className}`}
      aria-label={`${title} illustration`}
    >
      {/* Subtle geometric studio desk grid */}
      <svg
        className={`absolute inset-0 w-full h-full ${style.accent}`}
        viewBox="0 0 320 240"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="272" cy="40" r="64" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="44" cy="208" r="52" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 184 H320" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-2.5 px-4 text-center">
        <div
          className={`w-16 h-16 rounded-2xl border shadow-sm flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 ${style.plate}`}
        >
          <Icon className="w-8 h-8 stroke-[1.75]" />
        </div>
        <span className="text-xs font-medium text-slate-500 tracking-tight">{style.label}</span>
      </div>
    </div>
  );
}
