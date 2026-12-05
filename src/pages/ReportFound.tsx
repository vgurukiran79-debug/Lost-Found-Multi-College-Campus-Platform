import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ReportForm } from '../components/ReportForm';

export default function ReportFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 mb-2">
              <CheckCircle2 className="w-4 h-4" />
              Found Item Submission
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Report a Found Belonging
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Help return a misplaced item to its owner by logging where you found it and how to claim it safely.
            </p>
          </div>
          <Link
            to="/report-lost"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap shrink-0"
          >
            Lost an item instead?
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ReportForm mode="found" />
      </main>

      <Footer />
    </div>
  );
}
