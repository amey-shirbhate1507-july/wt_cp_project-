'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Mail,
  MapPin,
  Pause,
  Play,
  Share2,
  ShieldCheck,
  Users,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
} from 'lucide-react';
import { campaigns as campaignsData } from '../../data/campaigns';
import type { Campaign } from '../../data/campaigns';
import { sectorProjects } from '../../data/sectorProjectsData';
import ShareButtons from '../../components/ShareButtons';
import { FaWhatsapp, FaFacebook, FaTwitter } from 'react-icons/fa';

/* Helper: get YouTube ID */
const getYouTubeId = (url?: string) => {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : '';
};

/* Helper: format INR */
const fmt = (v: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);

/* Helper: success chime sound */
const playSuccessSound = () => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const chime = (freq: number, time: number, dur: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.start(time);
      osc.stop(time + dur);
    };
    const now = ctx.currentTime;
    chime(523.25, now, 0.4);
    chime(783.99, now + 0.15, 0.6);
  } catch { /* ignore audio errors */ }
};

/* ==============================================
   TRANSACTION POPUP — Amount selection
   ============================================== */
function TransactionPopup({
  isOpen,
  campaignTitle,
  onClose,
  onDonate,
}: {
  isOpen: boolean;
  campaignTitle: string;
  onClose: () => void;
  onDonate: (amount: number, isMonthly: boolean) => void;
}) {
  const [tab, setTab] = useState<'once' | 'monthly'>('monthly');
  const [selectedAmount, setSelectedAmount] = useState(9999);
  const [customAmount, setCustomAmount] = useState('9999');

  if (!isOpen) return null;

  const handleDonate = () => {
    const amount = parseInt(customAmount) || selectedAmount;
    if (amount < 10) return;
    onDonate(amount, tab === 'monthly');
  };

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" />
      <div className="fixed bottom-0 left-0 right-0 z-[60] flex max-h-[90vh] w-full flex-col overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:max-w-md sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-4">
          <h3 className="text-lg font-bold text-slate-900">Transaction Details</h3>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="p-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Donating to: <span className="text-slate-700">{campaignTitle}</span>
          </p>
          <div className="mb-5 flex items-center justify-center">
            <div
              onClick={() => setTab(tab === 'monthly' ? 'once' : 'monthly')}
              className="relative flex h-10 w-[140px] cursor-pointer items-center rounded-full bg-[#E87B35] p-1 shadow-inner select-none transition-colors"
            >
              {/* Sliding knob */}
              <div
                className={`absolute z-10 h-8 w-8 rounded-full bg-white shadow-md transition-all duration-200 ${tab === 'once' ? 'translate-x-[100px]' : 'translate-x-0'}`}
              />
              {/* Text */}
              <span className={`w-full text-center text-[15px] font-bold text-white relative z-0 uppercase tracking-wider ${tab === 'monthly' ? 'pl-5' : ''}`}>
                {tab === 'monthly' ? 'Monthly' : 'Once'}
              </span>
            </div>
          </div>
          <div className="h-px bg-slate-100" />
          <p className="mt-4 mb-3 text-sm font-bold text-slate-900">CHOOSE AMOUNT</p>
          <div className="mb-4 flex flex-wrap gap-2">
            {[1800, 4000, 7500, 9999].map((amt) => (
              <button
                key={amt}
                onClick={() => { setSelectedAmount(amt); setCustomAmount(amt.toString()); }}
                className={`cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                  selectedAmount === amt
                    ? 'border-2 border-[#E87B35] bg-[#E87B35] text-white shadow-md'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#E87B35]/40'
                }`}
              >
                &#8377;{amt.toLocaleString('en-IN')}
              </button>
            ))}
          </div>
          <div className="mb-6 flex gap-2">
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-500">&#8377; INR</div>
            <input
              type="number"
              aria-label="Custom donation amount"
              placeholder="Enter amount"
              value={customAmount}
              onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(parseInt(e.target.value) || 0); }}
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E87B35]"
            />
          </div>
          <button onClick={handleDonate} className="w-full rounded-full bg-[#E87B35] py-4 text-base font-extrabold text-white shadow-lg transition-all hover:bg-[#D96B26] active:scale-[0.98]">
            DONATE &#8377;{(parseInt(customAmount) || selectedAmount).toLocaleString('en-IN')}
          </button>
          <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-400">
            By proceeding, you agree to Sanjivani&apos;s{' '}
            <span className="font-semibold text-[#E87B35]">Terms of Use</span>,{' '}
            <span className="font-semibold text-[#E87B35]">Privacy Policy</span>, and{' '}
            <span className="font-semibold text-[#E87B35]">Cookie Policy</span>
          </p>
        </div>
      </div>
    </>
  );
}

/* ==============================================
   PAYMENT SIMULATOR — Processing → Success
   ============================================== */
function PaymentSimulatorModal({ amount, onComplete }: { amount: number; onComplete: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1200);
    const t2 = setTimeout(() => setStep(2), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (step === 2) {
      playSuccessSound();
      const t3 = setTimeout(onComplete, 2000);
      return () => clearTimeout(t3);
    }
  }, [step, onComplete]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-md">
      <div className="mx-4 w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
        {step < 2 ? (
          <div className="flex flex-col items-center py-6">
            <div className="relative mb-6 h-16 w-16">
              <div className="absolute inset-0 rounded-full border-4 border-[#E87B35]/20" />
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#E87B35] border-t-transparent" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-slate-900">Processing Donation</h3>
            <p className="px-4 text-sm text-slate-500">
              {step === 0 ? 'Connecting to secure Sanjivani gateway...' : `Authorizing donation of ₹${amount.toLocaleString('en-IN')}...`}
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-6">
            <div className="mb-6 flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-[#16836A] text-white shadow-md">
              <Check size={32} strokeWidth={3} />
            </div>
            <h3 className="mb-2 text-2xl font-bold text-slate-900">Thank You!</h3>
            <p className="mb-4 text-sm text-slate-600">
              Donation of <strong className="text-[#16836A]">&#8377;{amount.toLocaleString('en-IN')}</strong> was successful.
            </p>
            <p className="text-xs text-slate-400">Updating campaign data...</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==============================================
   FLOATING DONATE BUTTON
   ============================================== */
function FloatingDonateBar({ onDonateClick }: { title: string; onDonateClick: () => void }) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:bottom-6 md:right-28 md:left-auto md:translate-x-0 z-50">
      <button
        onClick={onDonateClick}
        className="relative overflow-hidden rounded-full bg-gradient-to-r from-[#FF7A00] via-[#E87B35] to-[#FF9E46] px-16 md:px-6 py-3 text-center text-sm font-black tracking-wider text-white shadow-[0_4px_20px_rgba(232,123,53,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_25px_rgba(232,123,53,0.7)] active:scale-95 opacity-100"
      >
        <span className="absolute inset-0 block w-full h-full bg-gradient-to-r from-transparent via-white/45 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
        DONATE
      </button>
    </div>
  );
}



/* ==============================================
   DOCUMENTS SECTION
   ============================================== */
function DocumentsSection({ documents }: { documents: string[] }) {
  const [activeDoc, setActiveDoc] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasRealDocs = documents && documents.length > 0;

  // Show placeholder section when no real documents
  if (!hasRealDocs) {
    return (
      <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {/* Header */}
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
            <FileText size={22} className="text-emerald-600" />
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Documents &amp; Reports
          </h3>
          <span className="ml-auto rounded-full bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-600 border border-amber-200">
            PENDING
          </span>
        </div>

        {/* Pending notice */}
        <div className="mb-5 flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-100 px-3 py-2.5">
          <ShieldCheck size={32} className="text-[#E87B35] shrink-0 mt-0.5" />
          <p className="text-xs font-medium text-[#E87B35]">
            Medical documents are being collected and will be verified by the Sanjivani team shortly.
          </p>
        </div>

        {/* Single placeholder doc card */}
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6" style={{ minHeight: 200 }}>
          {/* Paper icon */}
          <svg viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-20 opacity-40">
            <rect x="4" y="4" width="72" height="88" rx="6" fill="white" stroke="#CBD5E1" strokeWidth="2" />
            <path d="M52 4v20h20" stroke="#CBD5E1" strokeWidth="2" fill="none" />
            <line x1="16" y1="42" x2="64" y2="42" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="54" x2="64" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="66" x2="48" y2="66" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="78" x2="56" y2="78" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div className="mt-4 text-center">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Medical Documents &amp; Reports</p>
            <p className="mt-1.5 text-xs text-slate-300 font-medium">Will be uploaded soon</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
          <FileText size={22} className="text-emerald-600" />
        </div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
          Documents &amp; Reports
        </h3>
        <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
          {documents.length} FILE{documents.length > 1 ? 'S' : ''}
        </span>
      </div>

      {/* Verified badge */}
      <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2">
        <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
        <p className="text-xs font-semibold text-emerald-700">
          All documents have been verified by the Sanjivani team
        </p>
      </div>

      {/* Main document preview */}
      <div
        className="group relative overflow-hidden rounded-2xl bg-slate-100 shadow-inner cursor-zoom-in"
        onClick={() => setLightboxOpen(true)}
      >
        <div className="relative w-full" style={{ paddingBottom: '60%' }}>
          <Image
            src={documents[activeDoc]}
            alt={`Document ${activeDoc + 1}`}
            fill
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 600px"
          />
        </div>
        {/* Zoom hint */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <ZoomIn size={12} /> View full
        </div>
      </div>

      {/* Thumbnail strip */}
      {documents.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {documents.map((src, i) => (
            <button
              key={i}
              onClick={() => setActiveDoc(i)}
              className={`relative shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                activeDoc === i
                  ? 'border-[#16836A] shadow-md scale-105'
                  : 'border-slate-200 hover:border-slate-400'
              }`}
              style={{ width: 72, height: 56 }}
              aria-label={`Document ${i + 1}`}
            >
              <Image src={src} alt={`Thumb ${i + 1}`} fill className="object-cover" sizes="72px" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <>
          <div
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md"
            onClick={() => setLightboxOpen(false)}
          />
          <div className="fixed inset-0 z-[81] flex items-center justify-center p-4">
            <div className="relative w-full max-w-3xl">
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute -top-10 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <div className="relative w-full rounded-2xl overflow-hidden bg-slate-900" style={{ paddingBottom: '70%' }}>
                <Image
                  src={documents[activeDoc]}
                  alt={`Document ${activeDoc + 1} full view`}
                  fill
                  className="object-contain p-4"
                  sizes="90vw"
                />
              </div>
              {/* Lightbox navigation */}
              {documents.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveDoc((p) => (p - 1 + documents.length) % documents.length); }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span className="text-xs font-semibold text-white">{activeDoc + 1} / {documents.length}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveDoc((p) => (p + 1) % documents.length); }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition"
                    aria-label="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ==============================================
   MAIN PAGE
   ============================================== */
export default function CampaignPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === 'string' ? params.id : Array.isArray(params?.id) ? params.id[0] : '';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(id !== 'urgent-medical-emergency');
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [showTransaction, setShowTransaction] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [donationAmount, setDonationAmount] = useState(0);
  const [donationIsMonthly, setDonationIsMonthly] = useState(false);
  const [campaignState, setCampaignState] = useState<Campaign | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const baseCampaign = useMemo<Campaign | undefined>(() => {
    const fromShared = campaignsData.find((c) => c.id === id);
    if (fromShared) return fromShared;

    const sectorFallback = sectorProjects.find((s) => s.id === id);
    if (sectorFallback) {
      return {
        id: sectorFallback.id,
        title: sectorFallback.title,
        image: sectorFallback.image,
        gallery: [sectorFallback.image],
        category: sectorFallback.category,
        badge: 'Tax Benefit',
        urgency: sectorFallback.isUrgent ? 'Urgent' : undefined,
        shortDescription: sectorFallback.shortDescription,
        story: sectorFallback.story || sectorFallback.shortDescription,
        fund: `₹${sectorFallback.goalAmount.toLocaleString('en-IN')}`,
        goalAmount: sectorFallback.goalAmount,
        raised: `₹${sectorFallback.raisedAmount.toLocaleString('en-IN')}`,
        raisedAmount: sectorFallback.raisedAmount,
        percent: `${Math.round((sectorFallback.raisedAmount / sectorFallback.goalAmount) * 100)}%`,
        daysLeft: sectorFallback.daysLeft,
        supporters: sectorFallback.supporters,
        verified: sectorFallback.isVerified,
        featured: true,
        impactPoints: ['Verified grassroot intervention', 'Direct community support', 'Transparent tracking'],
        updates: [],
        campaignerName: 'Sanjivani National Party',
        campaignerLocation: sectorFallback.location,
        beneficiaryName: `${sectorFallback.category} Community Initiative`,
        beneficiaryRelation: 'Direct Field Project',
        beneficiaryStatus: 'Active Operation in Maharashtra',
        donations: [
          { initials: 'SK', name: 'Sanjivani Supporter', amount: 5000 },
          { initials: 'AN', name: 'Anonymous Donor', amount: 2500 },
        ],
        sharesCount: 45,
        documents: [],
      };
    }

    return campaignsData[0];
  }, [id]);

  // Reset local donation state when navigating to a different campaign
  useEffect(() => {
    setCampaignState(null);
  }, [id]);

  const campaign = campaignState || baseCampaign;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) videoRef.current.pause(); else videoRef.current.play();
    setIsPlaying(!isPlaying);
  };
  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const openDonation = () => setShowTransaction(true);

  const handleDonate = (amount: number, isMonthly: boolean) => {
    setDonationAmount(amount);
    setDonationIsMonthly(isMonthly);
    setShowTransaction(false);
    setShowPayment(true);
  };

  // Load persisted campaign totals & donations from MySQL
  useEffect(() => {
    if (!baseCampaign?.id) return;
    let cancelled = false;
    Promise.all([
      fetch('/api/campaigns').then((r) => (r.ok ? r.json() : null)),
      fetch(`/api/donations?campaignId=${encodeURIComponent(baseCampaign.id)}`).then((r) =>
        r.ok ? r.json() : null
      ),
    ])
      .then(([campRes, donRes]) => {
        if (cancelled) return;
        const dbCamp = Array.isArray(campRes?.campaigns)
          ? campRes.campaigns.find((c: { id: string }) => c.id === baseCampaign.id)
          : null;
        const dbDonations = Array.isArray(donRes?.donations)
          ? donRes.donations.map((d: { donor_name: string; amount: number }) => {
              const nm = String(d.donor_name || 'Supporter');
              const parts = nm.trim().split(/\s+/);
              const initials =
                parts.length >= 2
                  ? (parts[0][0] + parts[1][0]).toUpperCase()
                  : nm.slice(0, 2).toUpperCase();
              return { initials, name: nm, amount: Number(d.amount) || 0 };
            })
          : [];

        setCampaignState((prev) => {
          const cur = prev || baseCampaign;
          return {
            ...cur,
            raisedAmount: dbCamp?.raised_amount != null ? Number(dbCamp.raised_amount) : cur.raisedAmount,
            supporters: dbCamp?.supporters_count != null ? Number(dbCamp.supporters_count) : cur.supporters,
            donations: dbDonations.length > 0 ? [...dbDonations, ...cur.donations] : cur.donations,
          };
        });
      })
      .catch(() => null);

    return () => {
      cancelled = true;
    };
  }, [baseCampaign]);

  const handlePaymentSuccess = useCallback(() => {
    setShowPayment(false);
    const activeCamp = campaignState || baseCampaign;
    const donorName =
      typeof window !== 'undefined'
        ? localStorage.getItem('userName') || 'You'
        : 'You';
    const donorPhone =
      typeof window !== 'undefined' ? localStorage.getItem('userPhone') || undefined : undefined;

    if (activeCamp && donationAmount > 0) {
      fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          campaignId: activeCamp.id,
          donorName,
          donorPhone,
          amount: donationAmount,
          frequency: donationIsMonthly ? 'monthly' : 'once',
        }),
      }).catch(() => null);
    }

    const parts = donorName.trim().split(/\s+/);
    const initials =
      parts.length >= 2
        ? (parts[0][0] + parts[1][0]).toUpperCase()
        : donorName.slice(0, 2).toUpperCase();

    setCampaignState((prev) => {
      const current = prev || baseCampaign;
      if (!current) return null;
      return {
        ...current,
        raisedAmount: current.raisedAmount + donationAmount,
        supporters: current.supporters + 1,
        donations: [{ initials, name: donorName, amount: donationAmount }, ...current.donations],
      };
    });
    setDonationAmount(0);
  }, [donationAmount, donationIsMonthly, campaignState, baseCampaign]);

  if (!campaign) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FB] px-4">
        <div className="rounded-2xl border border-slate-200 bg-white px-8 py-12 text-center shadow-lg">
          <p className="text-2xl font-black text-slate-900">Campaign not found</p>
          <p className="mt-2 text-sm text-slate-500">This fundraiser does not exist or has been removed.</p>
          <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white">
            <ArrowLeft size={16} /> Back to home
          </Link>
        </div>
      </div>
    );
  }

  const hasVideo = !!campaign.videoUrl;
  const gallery = campaign.gallery ?? [campaign.image];
  const progress = Math.min(100, Math.round((campaign.raisedAmount / campaign.goalAmount) * 100));

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20 text-slate-900">

      {/* Top Navigation */}
      <div className="border-b border-slate-200 bg-white">
        <div className={`mx-auto flex items-center justify-between gap-4 py-3 ${campaign.id === 'urgent-medical-emergency' ? 'max-w-[1400px] px-2 sm:px-4' : 'max-w-7xl px-4 sm:px-6'}`}>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              <ShieldCheck size={12} /> {campaign.category}
            </span>
          </div>
        </div>
      </div>

      {/* Title ABOVE the Reel */}
      <div className={`mx-auto ${campaign.id === 'urgent-medical-emergency' ? 'max-w-[1400px] px-2 pt-4 sm:px-4 pb-0' : 'max-w-7xl px-4 pt-6 sm:px-6'}`}>
        <h1 className="text-2xl font-black leading-tight text-slate-900 sm:text-3xl lg:text-4xl text-center">
          {campaign.title}
        </h1>
      </div>

      {/* Main Two-Column Layout */}
      <div className={`mx-auto ${campaign.id === 'urgent-medical-emergency' ? 'mt-2 max-w-[1400px] px-2 sm:px-4' : 'mt-6 max-w-7xl px-4 sm:px-6'}`}>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">

          {/* LEFT COLUMN */}
          <div className="space-y-5">

            {/* 1. Video Reel / Image Gallery */}
            <div className="px-1 sm:px-2">
              {hasVideo ? (
                <div className="relative mx-auto w-full max-w-[450px] aspect-[3/4] bg-black rounded-[28px] overflow-hidden shadow-2xl border-4 border-slate-900">
                  {/* Badges */}
                  <div className="absolute top-0 left-0 right-0 flex justify-between items-start z-30">
                    {campaign.verified && (
                      <span className="bg-[#16836A] text-white font-extrabold text-[11px] px-4 py-2 rounded-br-xl shadow uppercase tracking-wider">
                        VERIFIED
                      </span>
                    )}
                    {campaign.urgency === 'Urgent' && (
                      <span className="bg-[#DC2626] text-white font-extrabold text-[11px] px-4 py-2 rounded-bl-xl shadow uppercase tracking-wider">
                        URGENT
                      </span>
                    )}
                  </div>
                  {campaign.videoUrl && (campaign.videoUrl.includes('youtube.com') || campaign.videoUrl.includes('youtu.be')) ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${getYouTubeId(campaign.videoUrl)}?autoplay=1&mute=0&loop=1&playlist=${getYouTubeId(campaign.videoUrl)}`}
                      className="w-full h-full object-cover"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      ref={videoRef}
                      src={campaign.videoUrl}
                      autoPlay
                      muted={isMuted}
                      loop
                      playsInline
                      onClick={togglePlay}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                  {/* Bottom Left controls */}
                  <div className="absolute bottom-4 left-4 z-20 flex gap-2 items-center">
                    {campaign.id !== 'urgent-medical-emergency' && (
                      <>
                        <button onClick={togglePlay} className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md hover:bg-black/75 transition" aria-label={isPlaying ? 'Pause' : 'Play'}>
                          {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-0.5" />}
                        </button>
                        <button onClick={toggleMute} className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md hover:bg-black/75 transition" aria-label={isMuted ? 'Unmute' : 'Mute'}>
                          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </button>
                      </>
                    )}
                  </div>
                  {/* Bottom Right Share button option */}
                  <div className="absolute bottom-4 right-4 z-30 flex items-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShareOpen(!shareOpen);
                      }}
                      aria-label="Share campaign"
                      title="Share campaign"
                      className="rounded-full bg-white/90 shadow-lg p-2.5 transition hover:bg-white text-slate-700 active:scale-95"
                    >
                      <Share2 size={18} />
                    </button>
                    {shareOpen && (
                      <div className="absolute right-0 bottom-14 z-40 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl p-2.5 flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 pb-1 border-b border-slate-100">
                          Share to support
                        </p>
                        <button
                          onClick={() => {
                            const url = window.location.href;
                            const title = campaign.title;
                            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
                            setShareOpen(false);
                          }}
                          className="flex items-center gap-2 p-2 rounded-lg text-xs font-bold text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
                        >
                          <FaWhatsapp size={14} />
                          <span>WhatsApp</span>
                        </button>
                        <button
                          onClick={() => {
                            const url = window.location.href;
                            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
                            setShareOpen(false);
                          }}
                          className="flex items-center gap-2 p-2 rounded-lg text-xs font-bold text-white bg-[#1877F2] hover:bg-[#1565d8] transition-colors"
                        >
                          <FaFacebook size={14} />
                          <span>Facebook</span>
                        </button>
                        <button
                          onClick={() => {
                            const url = window.location.href;
                            const title = campaign.title;
                            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
                            setShareOpen(false);
                          }}
                          className="flex items-center gap-2 p-2 rounded-lg text-xs font-bold text-white bg-black hover:bg-slate-800 transition-colors"
                        >
                          <FaTwitter size={14} />
                          <span>Twitter / X</span>
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              ) : (
                <div className="relative w-full max-w-full h-[324px] sm:h-[380px] overflow-hidden rounded-2xl bg-slate-900 shadow-lg">
                  {/* Badges */}
                  <div className="absolute top-0 left-0 right-0 flex justify-between items-start z-30">
                    {campaign.verified && (
                      <span className="bg-[#16836A] text-white font-extrabold text-[11px] px-4 py-2 rounded-br-xl shadow uppercase tracking-wider">
                        VERIFIED
                      </span>
                    )}
                    {campaign.urgency === 'Urgent' && (
                      <span className="bg-[#DC2626] text-white font-extrabold text-[11px] px-4 py-2 rounded-bl-xl shadow uppercase tracking-wider">
                        URGENT
                      </span>
                    )}
                  </div>
                  <Image src={gallery[galleryIdx]} alt={campaign.title} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 600px" />
                  {gallery.length > 1 && (
                    <>
                      <button onClick={() => setGalleryIdx((p) => (p - 1 + gallery.length) % gallery.length)} className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md" aria-label="Previous image">
                        <ChevronLeft size={22} className="text-black" />
                      </button>
                      <button onClick={() => setGalleryIdx((p) => (p + 1) % gallery.length)} className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md" aria-label="Next image">
                        <ChevronRight size={22} className="text-black" />
                      </button>
                    </>
                  )}
                  {/* Bottom Right Share button option */}
                  <div className="absolute bottom-4 right-4 z-30 flex items-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShareOpen(!shareOpen);
                      }}
                      aria-label="Share campaign"
                      title="Share campaign"
                      className="rounded-full bg-white/90 shadow-lg p-2.5 transition hover:bg-white text-slate-700 active:scale-95"
                    >
                      <Share2 size={18} />
                    </button>
                    {shareOpen && (
                      <div className="absolute right-0 bottom-14 z-40 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl p-2.5 flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 pb-1 border-b border-slate-100">
                          Share to support
                        </p>
                        <button
                          onClick={() => {
                            const url = window.location.href;
                            const title = campaign.title;
                            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
                            setShareOpen(false);
                          }}
                          className="flex items-center gap-2 p-2 rounded-lg text-xs font-bold text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
                        >
                          <FaWhatsapp size={14} />
                          <span>WhatsApp</span>
                        </button>
                        <button
                          onClick={() => {
                            const url = window.location.href;
                            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
                            setShareOpen(false);
                          }}
                          className="flex items-center gap-2 p-2 rounded-lg text-xs font-bold text-white bg-[#1877F2] hover:bg-[#1565d8] transition-colors"
                        >
                          <FaFacebook size={14} />
                          <span>Facebook</span>
                        </button>
                        <button
                          onClick={() => {
                            const url = window.location.href;
                            const title = campaign.title;
                            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
                            setShareOpen(false);
                          }}
                          className="flex items-center gap-2 p-2 rounded-lg text-xs font-bold text-white bg-black hover:bg-slate-800 transition-colors"
                        >
                          <FaTwitter size={14} />
                          <span>Twitter / X</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* 2. Mobile progress + donate (hidden on desktop) */}
            <div className="w-[92%] max-w-md mx-auto rounded-[24px] border border-slate-200 bg-white p-5 shadow-xl sm:p-6 lg:hidden">
              <div className="flex items-end justify-between mb-2">
                <div>
                  <span className="text-xl font-black text-[#E87B35]">{fmt(campaign.raisedAmount)}</span>
                  <span className="block text-xs font-bold text-slate-500 mt-0.5">raised of {fmt(campaign.goalAmount)}</span>
                </div>
                <span className="text-sm font-bold text-slate-700">{progress}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-[#E87B35] transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-3 flex justify-between text-xs font-bold text-slate-500">
                <span className="flex items-center gap-1"><Users size={14} /> {campaign.supporters} Supporters</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {campaign.daysLeft} Days Left</span>
              </div>
              <button onClick={openDonation} className="mt-4 w-fit px-12 mx-auto flex flex-col items-center justify-center relative overflow-hidden rounded-full bg-gradient-to-r from-[#FF7A00] via-[#E87B35] to-[#FF9E46] py-3 text-center text-sm font-black tracking-wider text-white shadow-[0_4px_20px_rgba(232,123,53,0.5)] transition-all duration-300 hover:scale-105 hover:brightness-95 hover:shadow-[0_6px_25px_rgba(232,123,53,0.7)] active:scale-95 opacity-100">
                <span className="absolute inset-0 block w-full h-full bg-gradient-to-r from-transparent via-white/45 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                DONATE NOW
                <span className="block text-[10px] font-bold tracking-wider opacity-80">(INDIAN TAX BENEFITS AVAILABLE)</span>
              </button>
            </div>

            {/* 3. Campaign Story */}
            <div className="rounded-[24px] border border-slate-200/50 bg-[#F1F5F9]/80 p-5 shadow-inner backdrop-blur-md sm:p-6">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-800">Campaign Story</h3>
              <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-[15px]">
                {campaign.story.split('\n\n').map((p, i) => (
                  <p key={i} className={i === 0 ? 'italic' : ''}>{p}</p>
                ))}
              </div>
            </div>

            {/* 4. Latest Updates */}
            {campaign.updates.length > 0 && (
              <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">Latest Updates</h3>
                </div>
                <div className="space-y-3">
                  {campaign.updates.map((u, i) => (
                    <div key={i} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-slate-500">{u.date}</span>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200 uppercase tracking-wider">
                          {u.author.toUpperCase()}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-700">{u.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Documents Section */}
            <DocumentsSection documents={campaign.documents} />

            {/* 6. Campaigner & Beneficiary Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  {campaign.campaignerName.startsWith('Sanjivani') ? (
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-slate-50 border border-slate-100 p-0.5">
                      <Image src="/images/sanjivani-logo.png" alt="Sanjivani Logo" fill className="object-contain" />
                    </div>
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                      {campaign.campaignerName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Campaigner Details</span>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        <BadgeCheck size={10} /> VERIFIED
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-slate-900">{campaign.campaignerName}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500"><MapPin size={11} /> {campaign.campaignerLocation}</p>
                    <button className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#E87B35] hover:underline">
                      <Mail size={11} /> Contact
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  {campaign.beneficiaryName.startsWith('Sanjivani') ? (
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-slate-50 border border-slate-100 p-0.5">
                      <Image src="/images/sanjivani-logo.png" alt="Sanjivani Logo" fill className="object-contain" />
                    </div>
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-50 text-sm font-bold text-orange-600">
                      {campaign.beneficiaryName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Beneficiary Details</span>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        <BadgeCheck size={10} /> VERIFIED
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-slate-900">{campaign.beneficiaryName}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500"><MapPin size={11} /> {campaign.campaignerLocation}</p>
                    <button className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#E87B35] hover:underline">
                      <Mail size={11} /> Contact
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 7. Declaration Section */}
            <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6 mt-5">
              <div className={`relative overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-max' : 'max-h-[220px]'}`}>
                <div className="space-y-4 text-xs sm:text-[13px] text-slate-500 italic leading-relaxed">
                  <div>
                    <h4 className="font-bold text-slate-700 uppercase not-italic mb-1">NO INFLUENCE DECLARATION</h4>
                    <p>
                      Sanjivani does not influence / control the decision of the campaigner / patient with respect to choice of hospital / doctor / healthcare treatment or the cost / estimate of any such treatment. Such decision is in entirety of campaigner / patient / beneficiary and / or their family members without any interference and / or say of Sanjivani. Sanjivani is absolved of any liability in respect thereof.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-700 uppercase not-italic mb-1">LANGUAGE OF STORY/STATEMENT DECLARATION</h4>
                    <p>
                      The language, story, facts mentioned on this fundraising page is in entirety statements / opinions / thoughts shared by the campaigner / beneficiary or persons authorised on their behalf and shall not be construed as statement / thoughts / opinions of or on behalf of Sanjivani.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-700 uppercase not-italic mb-1">TREATMENT COST ESTIMATES</h4>
                    <p>
                      Sanjivani has no control over the cost estimates provided by hospitals / clinics / pharmaceutical companies etc. The cost estimates vary depending on the city and / or hospital where the patient is under treatment, professional fees of the treating doctors, drugs / medicines / therapies chosen for treatment by patient or patient’s family at their own discretion including but not limited to unique medical conditions / circumstances pertaining to each patient.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-700 uppercase not-italic mb-1">UTILIZATION OF FUNDS</h4>
                    <p>
                      In the rare scenario of surplus funds remaining within the fundraising campaign due to any of the following circumstances: i) Completion of the Patient&apos;s treatment; ii) Receipt of requisite funding for the Patient from alternative sources; iii) Eligibility of the Patient for free treatment under any scheme or the receipt of free treatment by other means; iv) Demise of the Patient; v) Fulfilment of the fundraising campaign&apos;s objectives; vi) Termination of the fundraising campaign for any reason; vii) Reduction in the cost of the treatment,
                    </p>
                    <p className="mt-2">
                      Sanjivani shall have the discretion to use such surplus funds to allocate to i) other patients on Sanjivani for their life-saving treatment and/or donors to provide health benefits with object to maximize social impact; and/or ii) donors of the fundraising campaign at the sole discretion of Sanjivani may be offered the option to claim a pro-rata refund of surplus funds.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-700 uppercase not-italic mb-1">PATIENT DEATH UPDATE</h4>
                    <p>
                      Upon the death of the patient, the Campaigner / close relative / POC on behalf of the patient shall be duty bound to inform Sanjivani immediately within two (2) hours of such occurrence and turn off the donations tab (through the internal access granted) on the campaign on Sanjivani Platform in order to stop fundraising on the campaign. In the event Campaigner or authorised/designated POC on behalf of the patient fails to do so and campaign continues raising funds due to such non-information/non action, the Campaigner or authorised/designated POC on behalf of the patient shall be personally liable any consequences thereof; further, Sanjivani shall be disclaimed of all the liabilities occurring with respect to such post death fundraising and the such liability in entirety shall accrue on Campaigner or authorised/designated POC on behalf of the patient. In the event of death of the patient, Sanjivani&apos;s Patient Death Policy at Terms Of Use shall apply.
                    </p>
                  </div>
                </div>
                {!isExpanded && (
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                )}
              </div>
              <div className="mt-4 flex justify-center border-t border-slate-100 pt-3">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-sm font-bold text-[#16836A] hover:text-[#0f5f4d] transition-colors focus:outline-none"
                >
                  {isExpanded ? 'Read Less' : 'Read More'}
                </button>
              </div>
            </div>

          </div>
          {/* END LEFT COLUMN */}

          {/* RIGHT COLUMN - desktop sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-4 space-y-5">

              <div id="donate-section" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E87B35]" />
                  <span className="text-2xl font-black text-[#E87B35]">{progress}%</span>
                </div>
                <p className="text-xs text-slate-500">funded in {campaign.daysLeft} days</p>

                <p className="mt-4 text-xl">
                  <span className="font-black text-slate-900">{fmt(campaign.raisedAmount)} Raised</span>{' '}
                  <span className="text-sm font-medium text-slate-500">of {fmt(campaign.goalAmount)}</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-[#E87B35]">{campaign.supporters} Donors</p>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-[#E87B35] transition-all duration-700" style={{ width: `${progress}%` }} />
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                  Funds will be transferred for patient&apos;s treatment
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 text-[10px] text-slate-400">i</span>
                </p>

                <button onClick={openDonation} className="mt-4 w-fit px-10 mx-auto flex flex-col items-center justify-center relative overflow-hidden rounded-full bg-gradient-to-r from-[#FF7A00] via-[#E87B35] to-[#FF9E46] py-3 text-center text-sm font-black tracking-wider text-white shadow-[0_4px_20px_rgba(232,123,53,0.5)] transition-all duration-300 hover:scale-105 hover:brightness-95 hover:shadow-[0_6px_25px_rgba(232,123,53,0.7)] active:scale-95 opacity-100">
                  <span className="absolute inset-0 block w-full h-full bg-gradient-to-r from-transparent via-white/45 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                  DONATE NOW
                  <span className="block text-[10px] font-bold tracking-wider opacity-80">(INDIAN TAX BENEFITS AVAILABLE)</span>
                </button>

                <p className="mt-4 text-center text-xs text-slate-500">Every social media share can bring &#8377;5,000</p>

                <div className="mt-3">
                  <ShareButtons title={campaign.title} />
                </div>
              </div>

              {/* Shares count */}
              <div className="flex items-center justify-end gap-2">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-full bg-[#16836A] text-white shadow-md">
                  <Share2 size={16} />
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-slate-900">{campaign.sharesCount}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">SHARES</p>
                </div>
              </div>

            </div>
          </div>
          {/* END RIGHT COLUMN */}

        </div>
      </div>

      {/* Sticky floating donate button */}
      <FloatingDonateBar title={campaign.title} onDonateClick={() => {
        if (campaign.id === 'urgent-medical-emergency') {
          openDonation();
        } else {
          router.push('/donation/urgent-medical-emergency');
        }
      }} />

      {/* Transaction Popup */}
      <TransactionPopup
        isOpen={showTransaction}
        campaignTitle={campaign.title}
        onClose={() => setShowTransaction(false)}
        onDonate={handleDonate}
      />

      {/* Payment Processing Modal */}
      {showPayment && (
        <PaymentSimulatorModal
          amount={donationAmount}
          onComplete={handlePaymentSuccess}
        />
      )}
    </div>
  );
}