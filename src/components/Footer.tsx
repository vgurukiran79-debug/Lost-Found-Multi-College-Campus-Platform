import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, MapPin, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3.5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-slate-900 font-bold text-lg">
              <span className="w-8 h-8 rounded-xl bg-indigo-700 text-white flex items-center justify-center">
                <Compass className="w-4.5 h-4.5 stroke-[2.2]" />
              </span>
              <span className="font-display">Lost &amp; Found</span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
              Lost something? Let&apos;s bring it back. A centralized multi-college campus recovery portal built for Karnataka engineering campuses.
            </p>
            <p className="text-xs text-slate-500 flex items-center gap-1.5 pt-1">
              <Shield className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              Phase 1 Frontend Prototype · Local Browser Storage
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3.5">Platform</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/browse" className="hover:text-indigo-700 transition-colors">
                  Browse All Items
                </Link>
              </li>
              <li>
                <Link to="/report-lost" className="hover:text-indigo-700 transition-colors">
                  Report a Lost Item
                </Link>
              </li>
              <li>
                <Link to="/report-found" className="hover:text-indigo-700 transition-colors">
                  Report a Found Item
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-indigo-700 transition-colors">
                  Student &amp; Staff Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-indigo-700 transition-colors">
                  Campus Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3.5">KCET Campus Network</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link
                  to="/browse?college=RV%20College%20of%20Engineering%20(RVCE)%2C%20Bengaluru"
                  className="hover:text-indigo-700 transition-colors"
                >
                  RVCE, Bengaluru
                </Link>
              </li>
              <li>
                <Link
                  to="/browse?college=BMS%20College%20of%20Engineering%20(BMSCE)%2C%20Bengaluru"
                  className="hover:text-indigo-700 transition-colors"
                >
                  BMSCE, Bengaluru
                </Link>
              </li>
              <li>
                <Link
                  to="/browse?college=MS%20Ramaiah%20Institute%20of%20Technology%20(MSRIT)%2C%20Bengaluru"
                  className="hover:text-indigo-700 transition-colors"
                >
                  MSRIT, Bengaluru
                </Link>
              </li>
              <li>
                <Link
                  to="/browse?college=PES%20University%20(Ring%20Road)%2C%20Bengaluru"
                  className="hover:text-indigo-700 transition-colors"
                >
                  PES University, Bengaluru
                </Link>
              </li>
              <li>
                <Link
                  to="/browse?college=SJCE%20%2F%20JSS%20Science%20%26%20Technology%20University%2C%20Mysuru"
                  className="hover:text-indigo-700 transition-colors"
                >
                  SJCE (JSS STU), Mysuru
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3.5">Campus Help Desk</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>helpdesk@campuslostfound.demo.edu</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>Bengaluru, Mysuru, Tumakuru &amp; Hubballi Student Welfare Desks</span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <Link
                to="/login"
                className="text-sm font-medium text-indigo-700 hover:text-indigo-800 transition-colors"
              >
                Try Demo Student or Admin Access &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Lost &amp; Found · Academic Engineering PBL Prototype.</p>
          <p>All campus listings, user sessions, and recovery metrics shown are simulated demo data stored locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
