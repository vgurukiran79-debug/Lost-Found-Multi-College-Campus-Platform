import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FormInput, FormSelect } from '../components/FormInput';
import { KCET_COLLEGES } from '../data/sampleItems';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { RegisterValues, validateRegisterForm, ValidationErrors } from '../utils/validation';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [values, setValues] = useState<RegisterValues>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    role: 'Student',
    agreeTerms: false,
  });
  const [errors, setErrors] = useState<ValidationErrors<RegisterValues> & { form?: string }>({});

  const updateField = <K extends keyof RegisterValues>(field: K, value: RegisterValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateRegisterForm(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const result = register({
      name: values.name,
      email: values.email,
      password: values.password,
      college: values.college,
      role: values.role as 'Student' | 'Faculty',
    });

    if (!result.ok || !result.user) {
      setErrors({ form: result.error || 'Could not create demo account.' });
      return;
    }

    showToast({
      title: `Welcome to Lost & Found, ${result.user.name.split(' ')[0]}!`,
      description: 'Your demo campus profile has been saved in local browser storage.',
      variant: 'success',
    });

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Create Campus Demo Account
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Join the Karnataka KCET multi-college network to report belongings and track recovery claims.
          </p>

          <div className="mt-5 rounded-xl bg-indigo-50/70 border border-indigo-100 p-3.5 flex items-start gap-2.5 text-xs text-slate-700">
            <ShieldAlert className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
            <span>
              <strong>Prototype Registration:</strong> Accounts created here are stored locally in your browser for exploring dashboard features. Do not enter sensitive real passwords.
            </span>
          </div>

          {errors.form && (
            <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-sm text-rose-800">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                id="reg-name"
                label="Full Name"
                required
                placeholder="e.g., Shreya Deshmukh"
                value={values.name}
                onChange={(e) => updateField('name', e.target.value)}
                error={errors.name}
              />

              <FormInput
                id="reg-email"
                label="Email Address"
                type="email"
                required
                placeholder="shreya@rvce.demo.edu"
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                error={errors.email}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormSelect
                id="reg-college"
                label="College Name (KCET)"
                required
                placeholder="Select your college"
                options={KCET_COLLEGES.map((c) => ({ label: c, value: c }))}
                value={values.college}
                onChange={(e) => updateField('college', e.target.value)}
                error={errors.college}
              />

              <FormSelect
                id="reg-role"
                label="Campus Role"
                required
                options={[
                  { label: 'Student', value: 'Student' },
                  { label: 'Faculty / Staff', value: 'Faculty' },
                ]}
                value={values.role}
                onChange={(e) => updateField('role', e.target.value)}
                error={errors.role}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                id="reg-password"
                label="Password"
                type="password"
                required
                placeholder="At least 6 characters"
                value={values.password}
                onChange={(e) => updateField('password', e.target.value)}
                error={errors.password}
              />

              <FormInput
                id="reg-confirm"
                label="Confirm Password"
                type="password"
                required
                placeholder="Re-enter password"
                value={values.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
              />
            </div>

            <div className="pt-1">
              <label className="flex items-start gap-2.5 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={values.agreeTerms}
                  onChange={(e) => updateField('agreeTerms', e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-indigo-700 focus:ring-indigo-600"
                />
                <span>
                  I understand this is a Phase 1 frontend prototype storing demo account details in browser localStorage.
                </span>
              </label>
              {errors.agreeTerms && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.agreeTerms}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have a demo account?{' '}
            <Link to="/login" className="font-semibold text-indigo-700 hover:text-indigo-800">
              Sign in here
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
