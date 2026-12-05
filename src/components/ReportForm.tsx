import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, ShieldAlert, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  CAMPUS_LOCATIONS,
  CONTACT_PREFERENCES,
  ITEM_CATEGORIES,
  KCET_COLLEGES,
} from '../data/sampleItems';
import { ContactPreference, ItemCategory, ItemType } from '../types';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import { useToast } from '../context/ToastContext';
import { compressImageToDataUrl } from '../utils/storage';
import {
  ReportFormValues,
  validateImageFile,
  validateReportForm,
  ValidationErrors,
} from '../utils/validation';
import { FormInput, FormSelect, FormTextarea } from './FormInput';

interface ReportFormProps {
  mode: ItemType;
}

const todayIso = () => new Date().toISOString().split('T')[0];

export function ReportForm({ mode }: ReportFormProps) {
  const { user } = useAuth();
  const { addItem } = useItems();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialValues: ReportFormValues = {
    title: '',
    category: '',
    description: '',
    college: user?.college ?? '',
    location: '',
    date: todayIso(),
    contactPreference: 'Campus Help Desk Handoff',
    additionalDetails: '',
  };

  const [values, setValues] = useState<ReportFormValues>(initialValues);
  const [errors, setErrors] = useState<ValidationErrors<ReportFormValues>>({});
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const [imageName, setImageName] = useState<string>('');
  const [imageError, setImageError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const isLost = mode === 'lost';

  const handleFieldChange = (field: keyof ReportFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileSelected = async (file?: File) => {
    setImageError('');
    if (!file) return;
    const validationErr = validateImageFile(file);
    if (validationErr) {
      setImageError(validationErr);
      return;
    }
    try {
      const compressed = await compressImageToDataUrl(file);
      setImagePreview(compressed);
      setImageName(file.name);
    } catch (err) {
      setImageError(err instanceof Error ? err.message : 'Unable to process this image.');
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setImagePreview(undefined);
    setImageName('');
    setImageError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateReportForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({
        title: 'Please check required fields',
        description: 'Some required report fields need your attention before submitting.',
        variant: 'warning',
      });
      return;
    }

    setSubmitting(true);
    const created = addItem({
      title: values.title,
      type: mode,
      category: values.category as ItemCategory,
      description: values.description,
      college: values.college,
      location: values.location,
      date: values.date,
      imageUrl: imagePreview,
      contactPreference: values.contactPreference as ContactPreference,
      additionalDetails: values.additionalDetails,
    });

    showToast({
      title: `${isLost ? 'Lost' : 'Found'} report saved (${created.id})`,
      description: 'Your listing is now live in Browse Items and saved in local browser storage.',
      variant: 'success',
    });

    setSubmitting(false);
    navigate(`/item/${created.id}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-6"
    >
      {/* Prototype storage notice */}
      <div className="rounded-xl bg-indigo-50/70 border border-indigo-100 p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          <span className="font-semibold text-indigo-950">Local Prototype Storage:</span> Reports submitted here are saved directly in your browser&apos;s <span className="font-mono text-xs">localStorage</span> with an auto-generated demo ID, appear immediately in Browse Items &amp; My Reports, and persist across page refreshes.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          id="report-title"
          label="Item Name"
          required
          placeholder={
            isLost
              ? 'e.g., Black Pebbled Wallet, Casio Scientific Calculator'
              : 'e.g., Samsung Galaxy Phone, Student ID Card with Lanyard'
          }
          value={values.title}
          onChange={(e) => handleFieldChange('title', e.target.value)}
          error={errors.title}
        />

        <FormSelect
          id="report-category"
          label="Category"
          required
          placeholder="Select a category"
          options={ITEM_CATEGORIES.map((c) => ({ label: c, value: c }))}
          value={values.category}
          onChange={(e) => handleFieldChange('category', e.target.value)}
          error={errors.category}
        />
      </div>

      <FormTextarea
        id="report-description"
        label="Item Description"
        required
        rows={4}
        placeholder={
          isLost
            ? 'Describe color, brand, stickers, cover, or contents that help someone recognize your item...'
            : 'Describe where you spotted it and general appearance (avoid revealing private numbers on IDs or cards)...'
        }
        value={values.description}
        onChange={(e) => handleFieldChange('description', e.target.value)}
        error={errors.description}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <FormSelect
          id="report-college"
          label="College Name (KCET)"
          required
          placeholder="Choose college campus"
          options={KCET_COLLEGES.map((c) => ({ label: c, value: c }))}
          value={values.college}
          onChange={(e) => handleFieldChange('college', e.target.value)}
          error={errors.college}
        />

        <FormSelect
          id="report-location"
          label="Campus Location"
          required
          placeholder="Where on campus?"
          options={CAMPUS_LOCATIONS.map((loc) => ({ label: loc, value: loc }))}
          value={values.location}
          onChange={(e) => handleFieldChange('location', e.target.value)}
          error={errors.location}
        />

        <FormInput
          id="report-date"
          label={isLost ? 'Date Lost' : 'Date Found'}
          type="date"
          required
          max={todayIso()}
          value={values.date}
          onChange={(e) => handleFieldChange('date', e.target.value)}
          error={errors.date}
        />
      </div>

      {/* Image Upload & Preview */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-800">
          Upload Item Photograph <span className="text-slate-400 font-normal">(Optional · JPG, PNG, WebP up to 3 MB)</span>
        </label>

        {imagePreview ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <img
              src={imagePreview}
              alt="Uploaded item preview"
              className="w-full sm:w-44 aspect-[4/3] object-cover rounded-xl border border-slate-200"
            />
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Photo ready for local storage
              </div>
              <p className="text-xs text-slate-500 truncate">{imageName}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Change Photo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(undefined);
                    setImageName('');
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFileSelected(e.dataTransfer.files?.[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className="rounded-2xl border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50/70 hover:bg-indigo-50/30 p-7 text-center transition-colors cursor-pointer"
          >
            <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-3 text-indigo-700">
              <Upload className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-slate-800">
              Click to upload or drag and drop a photo
            </p>
            <p className="mt-1 text-xs text-slate-500">
              JPG, PNG, or WebP · Compressed automatically for reliable browser storage
            </p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFileSelected(e.target.files?.[0])}
        />

        {imageError && <p className="text-xs font-medium text-rose-600">{imageError}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          id="report-contact"
          label="Contact & Handoff Preference"
          required
          options={CONTACT_PREFERENCES.map((p) => ({ label: p, value: p }))}
          value={values.contactPreference}
          onChange={(e) => handleFieldChange('contactPreference', e.target.value)}
          error={errors.contactPreference}
          hint="Personal phone numbers and private emails are never publicly displayed."
        />

        <FormInput
          id="report-extra"
          label="Additional Details"
          placeholder="Optional verification clue, desk number, or time window"
          value={values.additionalDetails}
          onChange={(e) => handleFieldChange('additionalDetails', e.target.value)}
        />
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`px-6 py-3 rounded-xl text-white text-sm font-semibold transition-colors whitespace-nowrap ${
            isLost
              ? 'bg-indigo-700 hover:bg-indigo-800'
              : 'bg-emerald-700 hover:bg-emerald-800'
          }`}
        >
          {submitting
            ? 'Saving Report...'
            : isLost
              ? 'Submit Lost Item Report'
              : 'Submit Found Item Report'}
        </button>
      </div>
    </form>
  );
}
