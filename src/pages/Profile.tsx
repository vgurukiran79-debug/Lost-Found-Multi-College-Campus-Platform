import React, { useEffect, useState } from 'react';
import { Save, RotateCcw, ShieldCheck, Users } from 'lucide-react';
import { WorkspaceShell } from '../components/Sidebar';
import { FormInput, FormSelect } from '../components/FormInput';
import { Modal } from '../components/Modal';
import { KCET_COLLEGES } from '../data/sampleItems';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import { useToast } from '../context/ToastContext';
import { UserRole } from '../types';

export default function Profile() {
  const { user, updateProfile, switchDemoRole } = useAuth();
  const { resetAllDemoData } = useItems();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name ?? 'Aarav Kulkarni');
  const [college, setCollege] = useState(user?.college ?? KCET_COLLEGES[0]);
  const [department, setDepartment] = useState(user?.department ?? 'Computer Science & Engineering');
  const [campusIdCode, setCampusIdCode] = useState(user?.campusIdCode ?? '1RV23CS018');
  const [emailAlerts, setEmailAlerts] = useState(user?.preferences.emailAlerts ?? true);
  const [campusDigest, setCampusDigest] = useState(user?.preferences.campusDigest ?? true);
  const [hideEmailOnPosts, setHideEmailOnPosts] = useState(
    user?.preferences.hideEmailOnPosts ?? true
  );
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setCollege(user.college);
      setDepartment(user.department);
      setCampusIdCode(user.campusIdCode);
      setEmailAlerts(user.preferences.emailAlerts);
      setCampusDigest(user.preferences.campusDigest);
      setHideEmailOnPosts(user.preferences.hideEmailOnPosts);
    }
  }, [user]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      switchDemoRole('Student');
    }
    updateProfile({
      name: name.trim() || 'Campus Member',
      college,
      department: department.trim(),
      campusIdCode: campusIdCode.trim(),
      preferences: {
        emailAlerts,
        campusDigest,
        hideEmailOnPosts,
      },
    });
    showToast({
      title: 'Profile preferences saved',
      description: 'Updated details are persisted in local browser storage.',
      variant: 'success',
    });
  };

  return (
    <WorkspaceShell
      breadcrumb="Profile & Preferences"
      title="Campus Profile & Settings"
      subtitle="Manage your demo campus identity, notification preferences, and prototype controls."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-8 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 space-y-6"
        >
          <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-800 font-bold text-lg flex items-center justify-center shrink-0">
              {name
                .split(' ')
                .map((p) => p[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900 truncate">{name}</h2>
              <p className="text-xs text-slate-500 truncate">
                {user?.email ?? 'aarav.kulkarni@rvce.demo.edu'} · {user?.role ?? 'Demo Student'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              id="prof-name"
              label="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <FormInput
              id="prof-id"
              label="USN / Staff Demo ID"
              value={campusIdCode}
              onChange={(e) => setCampusIdCode(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormSelect
              id="prof-college"
              label="Primary KCET College"
              required
              options={KCET_COLLEGES.map((c) => ({ label: c, value: c }))}
              value={college}
              onChange={(e) => setCollege(e.target.value)}
            />
            <FormInput
              id="prof-dept"
              label="Department / Semester"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Privacy &amp; Alert Preferences</h3>

            {[
              {
                label: 'Notify me when a claim status changes (simulated)',
                checked: emailAlerts,
                onChange: setEmailAlerts,
              },
              {
                label: 'Weekly Karnataka campus recovery digest',
                checked: campusDigest,
                onChange: setCampusDigest,
              },
              {
                label: 'Mask personal email on public item listings',
                checked: hideEmailOnPosts,
                onChange: setHideEmailOnPosts,
              },
            ].map((pref) => (
              <label key={pref.label} className="flex items-center justify-between gap-4 py-1.5 cursor-pointer">
                <span className="text-sm text-slate-700">{pref.label}</span>
                <input
                  type="checkbox"
                  checked={pref.checked}
                  onChange={(e) => pref.onChange(e.target.checked)}
                  className="w-4.5 h-4.5 rounded border-slate-300 text-indigo-700 focus:ring-indigo-600"
                />
              </label>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Profile Changes
            </button>
          </div>
        </form>

        {/* Prototype Controls Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Users className="w-4 h-4 text-indigo-700" />
              Demo Role Switcher
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Instantly switch personas to evaluate Student, Faculty, and Admin workflows.
            </p>
            <div className="space-y-2">
              {(['Student', 'Faculty', 'Admin'] as UserRole[]).map((role) => {
                const isCurrent = user?.role === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => {
                      const next = switchDemoRole(role);
                      showToast({
                        title: `Switched to ${role}`,
                        description: `Active persona: ${next.name}`,
                        variant: 'info',
                      });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium flex items-center justify-between transition-colors ${
                      isCurrent
                        ? 'border-indigo-300 bg-indigo-50/70 text-indigo-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>Demo {role}</span>
                    {isCurrent && <ShieldCheck className="w-4 h-4 text-indigo-700" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Local Prototype Storage</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Restore all 22 seeded Karnataka KCET items, sample claims, and demo profiles back to their initial state.
            </p>
            <button
              type="button"
              onClick={() => setResetOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50/70 text-amber-900 text-sm font-semibold hover:bg-amber-100/70 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Demo Data
            </button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset Demo Data?"
        subtitle="Clears custom changes and restores default Karnataka KCET listings."
        size="sm"
      >
        <p className="text-sm text-slate-600 leading-relaxed">
          All reports, edits, claims, and account updates saved in localStorage will be reset to the initial prototype seed.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setResetOpen(false)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              resetAllDemoData();
              setResetOpen(false);
              showToast({
                title: 'Prototype data reset',
                description: 'Restored 22 sample campus listings and demo accounts.',
                variant: 'success',
              });
            }}
            className="px-4 py-2 rounded-xl bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700"
          >
            Confirm Reset
          </button>
        </div>
      </Modal>
    </WorkspaceShell>
  );
}
