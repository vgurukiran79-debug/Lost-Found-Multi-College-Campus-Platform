import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Backpack,
  BookOpen,
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  KeyRound,
  Package,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
  Watch,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SearchBar } from '../components/SearchBar';
import { ItemCard } from '../components/ItemCard';
import { useItems } from '../context/ItemContext';
import { HERO_IMAGE_PATH, ITEM_CATEGORIES } from '../data/sampleItems';
import { ItemCategory } from '../types';

const CATEGORY_ICONS: Record<ItemCategory, React.ComponentType<{ className?: string }>> = {
  Electronics: Smartphone,
  'ID Cards': CreditCard,
  'Wallets & Money': Wallet,
  'Books & Notes': BookOpen,
  Bags: Backpack,
  Keys: KeyRound,
  Accessories: Watch,
  Documents: FileText,
  Other: Package,
};

const DEMO_STATS = [
  { value: '1,250+', label: 'Items Reported', note: 'Across campus desks' },
  { value: '850+', label: 'Items Recovered', note: 'Returned to owners' },
  { value: '45+', label: 'Colleges', note: 'Karnataka engineering network' },
  { value: '92%', label: 'Recovery Rate', note: 'Verified campus handoffs' },
];

export default function Home() {
  const [heroQuery, setHeroQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const { items } = useItems();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#about') {
      const el = document.getElementById('about');
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash]);

  const handleHeroSearch = (query: string) => {
    const trimmed = query.trim();
    navigate(trimmed ? `/browse?q=${encodeURIComponent(trimmed)}` : '/browse');
  };

  const recentListings = items.slice(0, 6);

  const categoryCounts = ITEM_CATEGORIES.reduce<Record<string, number>>((acc, cat) => {
    acc[cat] = items.filter((item) => item.category === cat).length;
    return acc;
  }, {});

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-sm font-semibold text-indigo-700 tracking-tight mb-3">
                  Karnataka KCET Multi-College Campus Portal
                </p>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12] max-w-2xl">
                  Lost Something on Campus? Let&apos;s Bring It Back.
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  A smarter way to report lost belongings, discover found items and reconnect people with their possessions across colleges.
                </p>

                <div className="mt-7 max-w-xl">
                  <SearchBar
                    value={heroQuery}
                    onChange={setHeroQuery}
                    onSubmit={handleHeroSearch}
                    placeholder="Search for your lost item..."
                    buttonLabel="Search"
                    size="lg"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/browse"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors whitespace-nowrap"
                  >
                    Browse Items
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/report-lost"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    Report a Lost Item
                  </Link>
                  <Link
                    to="/report-found"
                    className="inline-flex items-center justify-center px-3 py-3 text-sm font-semibold text-indigo-700 hover:text-indigo-900 transition-colors whitespace-nowrap"
                  >
                    Found something? Report it &rarr;
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-indigo-50/40 shadow-sm min-h-[260px] lg:min-h-[380px] relative">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE_PATH}
                      alt="Students returning a found notebook at a sunny engineering college campus help desk"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-indigo-50 via-white to-amber-50/50">
                      <Building2 className="w-12 h-12 text-indigo-700 mb-3" />
                      <p className="text-base font-semibold text-slate-900">Campus Help Desk Network</p>
                      <p className="text-sm text-slate-600 mt-1 max-w-xs">
                        Connecting RVCE, BMSCE, MSRIT, PESU, UVCE, SJCE, and 40+ Karnataka campuses.
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent p-5 text-white">
                    <p className="text-sm font-semibold">Safe Campus Handoff Desks</p>
                    <p className="text-xs text-slate-200 mt-0.5">
                      Verify ownership before pickup — no personal contact details exposed publicly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Demo Statistics Strip */}
            <div className="mt-12 pt-8 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <h2 className="text-sm font-semibold text-slate-900">Campus Network Snapshot</h2>
                <p className="text-xs text-slate-500">
                  Illustrative demo statistics for Phase 1 academic prototype
                </p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {DEMO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5"
                  >
                    <p className="text-2xl sm:text-3xl font-bold text-indigo-800 font-mono tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-slate-900">{stat.label}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{stat.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Listings */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Recent Campus Listings
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                Latest lost and found belongings reported across Karnataka KCET engineering colleges.
              </p>
            </div>
            <Link
              to="/browse"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap"
            >
              Browse all {items.length} listings
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentListings.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white border-y border-slate-200/70 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                How Campus Recovery Works
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Three clear steps designed for busy students, lab staff, and hostel residents.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01. Report',
                  title: 'Share item details in under a minute',
                  body: 'Submit a lost or found report with the college campus, exact location (library, canteen, lab), date, and an optional photo preview.',
                  actionLabel: 'Report Lost Item',
                  actionTo: '/report-lost',
                },
                {
                  step: '02. Discover',
                  title: 'Filter listings across colleges',
                  body: 'Search by item name, narrow down by KCET campus, category, or location, and switch effortlessly between grid and list views.',
                  actionLabel: 'Explore Marketplace',
                  actionTo: '/browse',
                },
                {
                  step: '03. Reconnect',
                  title: 'Verify ownership and collect safely',
                  body: 'Submit a claim describing unique identifying marks and coordinate pickup through your campus help desk without exposing private numbers.',
                  actionLabel: 'View My Claims',
                  actionTo: '/my-claims',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-mono font-semibold text-indigo-700 mb-2">{item.step}</p>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.body}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/60">
                    <Link
                      to={item.actionTo}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
                    >
                      {item.actionLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Browse by Category */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Browse by Category
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Jump straight to commonly misplaced college essentials.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {ITEM_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category];
              const count = categoryCounts[category] ?? 0;
              return (
                <Link
                  key={category}
                  to={`/browse?category=${encodeURIComponent(category)}`}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-5 flex flex-col gap-3 transition-all hover:shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{category}</p>
                    <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                      {count} {count === 1 ? 'listing' : 'listings'}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* About / Why Choose Lost & Found */}
        <section id="about" className="bg-white border-t border-slate-200/70 py-16 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-violet-700 mb-2">Why Lost &amp; Found</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Built for inter-college fests, exam centers, and everyday campus life
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Students move between libraries, labs, canteens, and inter-college hackathons across Karnataka. Instead of scattered WhatsApp forwards or dusty noticeboards, Lost &amp; Found brings every campus onto one organized portal.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    icon: Building2,
                    title: 'Multi-College Support',
                    desc: 'Filter seamlessly across RVCE, BMSCE, MSRIT, PESU, UVCE, DSCE, SJCE, NIE, SIT, KLE Tech, and NMIT.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Privacy-Safe Claims',
                    desc: 'Personal phone numbers and email addresses stay hidden. Owners verify unique details before campus pickup.',
                  },
                  {
                    icon: Users,
                    title: 'Student, Faculty & Admin Views',
                    desc: 'Dedicated dashboards let reporters track listings while campus coordinators approve or reject claims.',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'Instant Browser Persistence',
                    desc: 'Try submitting reports, filing claims, or moderating items — every change persists locally in this prototype.',
                  },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-indigo-700 flex items-center justify-center mb-3">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Campus Community CTA */}
            <div className="mt-14 rounded-2xl bg-indigo-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-cyan-300 flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Karnataka Engineering Campus Community
                </p>
                <h3 className="text-2xl font-bold tracking-tight">
                  Found someone&apos;s ID card, calculator, or backpack today?
                </h3>
                <p className="mt-2 text-sm sm:text-base text-indigo-100/90 leading-relaxed">
                  Posting a found item takes less than 60 seconds and could save a fellow student right before internals or lab viva.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/report-found"
                  className="px-5 py-3 rounded-xl bg-white text-indigo-900 text-sm font-semibold hover:bg-indigo-50 transition-colors whitespace-nowrap"
                >
                  Report Found Item
                </Link>
                <Link
                  to="/login"
                  className="px-5 py-3 rounded-xl border border-indigo-400/50 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors whitespace-nowrap"
                >
                  Explore Demo Dashboard
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
