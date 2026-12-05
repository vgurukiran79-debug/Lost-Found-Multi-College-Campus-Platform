import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  MapPin,
  MessageSquare,
  Shield,
  Tag,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ItemMedia } from '../components/ItemMedia';
import { Modal } from '../components/Modal';
import { FormInput, FormTextarea } from '../components/FormInput';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatDisplayDate, formatRelativeTime } from '../utils/storage';
import { validateClaimForm } from '../utils/validation';

export default function ItemDetails() {
  const { id } = useParams<{ id: string }>();
  const { getItemById, submitClaim, items } = useItems();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const item = id ? getItemById(id) : undefined;

  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const [proofText, setProofText] = useState('');
  const [pickupSpot, setPickupSpot] = useState(
    item ? `${item.location} / Campus Help Desk` : 'Campus Help Desk'
  );
  const [claimantName, setClaimantName] = useState(user?.name ?? '');
  const [claimErrors, setClaimErrors] = useState<{ proof?: string; pickup?: string }>({});

  const [contactNote, setContactNote] = useState('');
  const [contactSent, setContactSent] = useState(false);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
        <Navbar />
        <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-20 text-center">
          <div className="rounded-2xl bg-white border border-slate-200 p-10">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Listing Not Found</h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              We couldn&apos;t locate item <span className="font-mono text-slate-900">{id}</span> in local prototype storage. It may have been removed or the demo dataset was reset.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/browse"
                className="px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors"
              >
                Back to Browse Items
              </Link>
              <Link
                to="/"
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                Go Home
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const isLost = item.type === 'lost';
  const isRecovered = item.status === 'recovered';

  const relatedItems = items
    .filter((candidate) => candidate.id !== item.id && candidate.category === item.category)
    .slice(0, 3);

  const handleSubmitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateClaimForm(proofText, pickupSpot);
    if (Object.keys(errs).length > 0) {
      setClaimErrors(errs);
      return;
    }

    const created = submitClaim({
      item,
      proofDescription: proofText,
      pickupPreference: pickupSpot,
      claimantName: claimantName || user?.name,
    });

    setClaimModalOpen(false);
    setProofText('');
    setClaimErrors({});

    showToast({
      title: `Claim ${created.id} submitted`,
      description: 'Your ownership claim is now pending review under My Claims.',
      variant: 'success',
    });
  };

  const handleSendContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactNote.trim().length < 8) return;
    setContactSent(true);
    showToast({
      title: 'Simulated campus message queued',
      description: 'In Phase 1, reporter messaging is simulated safely without exposing personal phone numbers.',
      variant: 'info',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-9">
        <div className="mb-6">
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Browse Items
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Item Photograph & Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/90">
              <ItemMedia
                title={item.title}
                category={item.category}
                imageUrl={item.imageUrl}
                visualVariant={item.visualVariant}
                className="w-full aspect-[4/3]"
              />
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 space-y-5">
              <div>
                <h2 className="text-base font-bold text-slate-900">Item Description</h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.additionalDetails && (
                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-900">Additional Notes &amp; Verification</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {item.additionalDetails}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3 text-xs text-slate-500">
                <Shield className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>
                  Handoff preference: <strong className="text-slate-800">{item.contactPreference}</strong>. Never share sensitive personal numbers publicly; confirm details at the official campus help desk.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Metadata, Reporter & Actions */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                {isRecovered ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-700">
                    <CheckCircle2 className="w-4 h-4" />
                    Recovered &amp; Closed
                  </span>
                ) : isLost ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
                    <HelpCircle className="w-4 h-4" />
                    Lost Item Report
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    Found Item Report
                  </span>
                )}
                <span className="font-mono tabular-nums text-slate-400">{item.id}</span>
              </div>

              <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                {item.title}
              </h1>

              <dl className="space-y-3.5 pt-2 text-sm">
                <div className="flex items-start gap-3">
                  <Tag className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-slate-500">Category</dt>
                    <dd className="font-medium text-slate-900">{item.category}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-slate-500">College Campus</dt>
                    <dd className="font-medium text-slate-900">{item.college}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-slate-500">Campus Location</dt>
                    <dd className="font-medium text-slate-900">{item.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-slate-500">
                      {isLost ? 'Date Lost' : 'Date Found'}
                    </dt>
                    <dd className="font-medium text-slate-900 font-mono tabular-nums">
                      {formatDisplayDate(item.date)}{' '}
                      <span className="font-sans text-xs font-normal text-slate-500">
                        · Posted {formatRelativeTime(item.createdAt)}
                      </span>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <button
                  type="button"
                  disabled={isRecovered}
                  onClick={() => setClaimModalOpen(true)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isRecovered
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-indigo-700 text-white hover:bg-indigo-800'
                  }`}
                >
                  <ClipboardCheck className="w-4 h-4" />
                  {isRecovered
                    ? 'Already Recovered'
                    : isLost
                      ? 'I Found This Item — Submit Claim'
                      : 'Claim This Item'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setContactSent(false);
                    setContactNote('');
                    setContactModalOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Contact Reporter
                </button>
              </div>
            </div>

            {/* Anonymized Demo Reporter Card */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-800 font-bold text-sm flex items-center justify-center shrink-0">
                  {item.reporterName
                    .split(' ')
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                    <span className="truncate">{item.reporterName}</span>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {item.reporterRole} · {item.reporterCollege.split(',')[0]}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                Demo reporter profile. Private contact information is masked to protect campus students and faculty.
              </p>
            </div>
          </div>
        </div>

        {/* Related Listings */}
        {relatedItems.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-200/80">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Similar {item.category} Listings</h2>
              <Link
                to={`/browse?category=${encodeURIComponent(item.category)}`}
                className="text-sm font-semibold text-indigo-700 hover:text-indigo-800"
              >
                View all &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/item/${rel.id}`}
                  className="rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-200 p-4 flex items-center gap-4 transition-all"
                >
                  <ItemMedia
                    title={rel.title}
                    category={rel.category}
                    imageUrl={rel.imageUrl}
                    visualVariant={rel.visualVariant}
                    className="w-20 h-20 rounded-xl shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-indigo-700">
                      {rel.type === 'lost' ? 'Lost' : 'Found'} · {rel.location}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">{rel.title}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {rel.college.split(',')[0]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Claim Submission Modal */}
      <Modal
        isOpen={claimModalOpen}
        onClose={() => setClaimModalOpen(false)}
        title={isLost ? 'Report Match / Return Item' : 'Submit Ownership Claim'}
        subtitle={`Listing ${item.id} · ${item.title}`}
      >
        <form onSubmit={handleSubmitClaim} className="space-y-4">
          {!user && (
            <FormInput
              id="claim-name"
              label="Your Name (Demo)"
              placeholder="e.g., Aarav Kulkarni"
              value={claimantName}
              onChange={(e) => setClaimantName(e.target.value)}
              hint="Or sign in from Login to link claims to your demo profile."
            />
          )}

          <FormTextarea
            id="claim-proof"
            label="Ownership Verification Details"
            required
            rows={4}
            placeholder="Describe distinguishing marks, wallpaper, contents, serial number suffix, or stickers only the rightful owner would know..."
            value={proofText}
            onChange={(e) => {
              setProofText(e.target.value);
              if (claimErrors.proof) setClaimErrors((p) => ({ ...p, proof: undefined }));
            }}
            error={claimErrors.proof}
          />

          <FormInput
            id="claim-pickup"
            label="Preferred Campus Handoff Spot & Time"
            required
            placeholder="e.g., Central Library Help Desk · Tomorrow 1:30 PM"
            value={pickupSpot}
            onChange={(e) => {
              setPickupSpot(e.target.value);
              if (claimErrors.pickup) setClaimErrors((p) => ({ ...p, pickup: undefined }));
            }}
            error={claimErrors.pickup}
          />

          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setClaimModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 transition-colors"
            >
              Submit Claim
            </button>
          </div>
        </form>
      </Modal>

      {/* Privacy-Safe Simulated Contact Modal */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title="Contact Reporter (Simulated Relay)"
        subtitle={`Safe campus message to ${item.reporterName}`}
      >
        {contactSent ? (
          <div className="py-4 text-center space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Message Sent via Campus Relay</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              This is a simulated frontend prototype dialog. In a full campus launch, the reporter would receive an encrypted relay alert without revealing personal phone numbers.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setContactModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => {
                  setContactModalOpen(false);
                  navigate('/my-claims');
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50"
              >
                Go to My Claims
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSendContact} className="space-y-4">
            <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl p-3 leading-relaxed">
              Preferred handoff: <strong>{item.contactPreference}</strong>. Personal emails and mobile numbers are never exposed in this portal.
            </p>
            <FormTextarea
              id="contact-message"
              label="Your Message"
              required
              rows={4}
              placeholder="Hi! I saw your listing on Lost & Found and would like to coordinate verification at the campus help desk..."
              value={contactNote}
              onChange={(e) => setContactNote(e.target.value)}
            />
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setContactModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={contactNote.trim().length < 8}
                className="px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Send Relay Message
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
