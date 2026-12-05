import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft, Search } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1 max-w-xl w-full mx-auto px-4 py-20 text-center flex flex-col items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-5">
          <Compass className="w-7 h-7" />
        </div>
        <p className="text-sm font-mono font-semibold text-indigo-700">404</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Looks like this page is lost too
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          The campus portal URL you visited doesn&apos;t exist or may have moved. Head back to the homepage or browse active lost and found listings.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
          >
            <Search className="w-4 h-4" />
            Browse Items
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
