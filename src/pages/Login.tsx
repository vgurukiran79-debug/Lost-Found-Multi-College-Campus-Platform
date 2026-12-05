import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, User, GraduationCap, ShieldAlert, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FormInput } from '../components/FormInput';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLoginForm } from '../utils/validation';
import { UserRole } from '../types';

export default function Login() {
  const { login, switchDemoRole } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('aarav.kulkarni@rvce.demo.edu');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateLoginForm(email, password);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const result = login(email, password);
    if (!result.ok || !result.user) {
      setErrors({ form: result.error || 'Unable to sign in.' });
      return;
    }

    showToast({
      title: `Welcome back, ${result.user.name.split(' ')[0]}`,
      description: `Signed into local demo session as ${result.user.role}.`,
      variant: 'success',
    });

    navigate(result.user.role === 'Admin' ? '/admin' : '/dashboard');
  };

  const handleQuickDemo = (role: UserRole) => {
    const account = switchDemoRole(role);
    showToast({
      title: `Exploring as Demo ${role}`,
      description: `Signed in as ${account.name} (${account.college.split('(')[0].trim()}).`,
      variant: 'success',
    });
    navigate(role === 'Admin' ? '/admin' : '/dashboard');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotOpen(false);
    setResetEmail('');
    showToast({
      title: 'Simulated password helper',
      description: 'All pre-seeded demo accounts use password "password123", or use one-click Demo Sign-In.',
      variant: 'info',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Login Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Sign in to Lost &amp; Found
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Manage your campus lost/found reports, review ownership claims, and update your profile.
            </p>

            <div className="mt-5 rounded-xl bg-amber-50/70 border border-amber-200/80 p-3.5 flex items-start gap-2.5 text-xs text-amber-950">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Frontend Prototype Auth:</strong> Sessions are simulated using browser <span className="font-mono">localStorage</span>. No real authentication server or college identity verification is connected in Phase 1.
              </span>
            </div>

            {errors.form && (
              <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-sm text-rose-800">
                {errors.form}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <FormInput
                id="login-email"
                label="College Email"
                type="email"
                required
                placeholder="name@college.demo.edu"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors({});
                }}
                error={errors.email}
              />

              <FormInput
                id="login-password"
                label="Password"
                type="password"
                required
                placeholder="Enter password (demo: password123)"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({});
                }}
                error={errors.password}
              />

              <div className="flex items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-700 focus:ring-indigo-600"
                  />
                  Remember me locally
                </label>

                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-sm font-medium text-indigo-700 hover:text-indigo-800"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors"
              >
                Login to Dashboard
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              New to the campus portal?{' '}
              <Link to="/register" className="font-semibold text-indigo-700 hover:text-indigo-800">
                Create a demo account
              </Link>
            </p>
          </div>

          {/* Instant Demo Access Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/90 p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Instant Demo Access</h2>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Jump straight into any campus persona with one click to explore dashboards, claims, and admin moderation.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => handleQuickDemo('Student')}
                className="w-full text-left rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 p-4 flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">Demo Student</p>
                    <p className="text-xs text-slate-500 truncate">Aarav Kulkarni · RVCE Bengaluru</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('Faculty')}
                className="w-full text-left rounded-xl border border-slate-200 hover:border-cyan-300 hover:bg-cyan-50/40 p-4 flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center shrink-0">
                    <User className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">Demo Faculty</p>
                    <p className="text-xs text-slate-500 truncate">Dr. Kavitha Deshpande · BMSCE</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('Admin')}
                className="w-full text-left rounded-xl border border-violet-200 bg-violet-50/30 hover:border-violet-300 hover:bg-violet-50/70 p-4 flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-violet-100 text-violet-800 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">Demo Administrator</p>
                    <p className="text-xs text-slate-500 truncate">Rohan Shetty · Campus Security Desk</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-violet-500 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Demo Password Help"
        subtitle="Simulated recovery helper for local prototype accounts."
        size="sm"
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            No real emails are dispatched in this frontend prototype. Pre-seeded demo accounts use password{' '}
            <span className="font-mono font-semibold text-slate-900">password123</span>.
          </p>
          <FormInput
            id="forgot-email"
            label="Account Email"
            type="email"
            placeholder="aarav.kulkarni@rvce.demo.edu"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
          />
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800"
            >
              Simulate Reset
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
