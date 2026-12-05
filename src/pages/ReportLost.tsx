import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ReportForm } from '../components/ReportForm';

export default function ReportLost() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 mb-2">
              <HelpCircle className="w-4 h-4" />
              Lost Item Submission
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Report a Lost Belonging
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Share clear details about what you misplaced so students and campus desks can spot a match.
            </p>
          </div>
          <Link
            to="/report-found"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap shrink-0"
          >
            Found an item instead?
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ReportForm mode="lost" />
      </main>

      <Footer />
    </div>
  );
}
