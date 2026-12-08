'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Share2, CheckCircle2 } from 'lucide-react';
import Appbar from '../components/screens/Appbar';
import Footer from '../components/Footer';
import DonationPopup from '../urgent/DonationPopup';
import { setActiveSection } from '@/store/sectionSlice';
import {
  sectorProjects,
  SectorProject,
} from '../data/sectorProjectsData';

function formatK(amount: number): string {
  if (amount >= 10000000) return `${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 1000) return `${Math.round(amount / 1000)}K`;
  return `${amount}`;
}

function ProjectsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();

  const rawSection = searchParams ? searchParams.get('section') : null;
  const currentSection = (rawSection || 'air').toLowerCase();

  const [selectedPopupCampaign, setSelectedPopupCampaign] = useState<SectorProject | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const rawState = searchParams ? searchParams.get('state') : null;
  const [activeState, setActiveState] = useState<string>('Maharashtra');

  // Sync Redux active section with the URL parameter
  useEffect(() => {
    if (currentSection) {
      dispatch(setActiveSection(currentSection));
    }
  }, [currentSection, dispatch]);

  // Sync state context
  useEffect(() => {
    if (rawState) {
      setActiveState(rawState);
    } else if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('selectedState');
      if (stored) setActiveState(stored);
    }
  }, [rawState]);

  // Smooth scroll down effect to Our Projects grid
  useEffect(() => {
    const timer = setTimeout(() => {
      const el = document.getElementById('our-projects-grid');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [currentSection]);

  const filteredProjects: SectorProject[] = sectorProjects.filter(
    (p) => p.section === currentSection
  );

  // Fallback to all projects if none match
  const displayProjects = filteredProjects.length > 0 ? filteredProjects : sectorProjects;

  const handleShare = async (e: React.MouseEvent, item: SectorProject) => {
    e.stopPropagation();
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareData = {
      title: item.title,
      text: `Support this initiative: ${item.title} (${activeState})`,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard if share was cancelled or unsupported
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Campaign link copied to clipboard!');
    }
  };

  const handleDonateClick = (e: React.MouseEvent | null, item: SectorProject) => {
    if (e) e.stopPropagation();
    setSelectedPopupCampaign(item);
    setShowPopup(true);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  return (
    <div className="min-h-screen bg-[#f2f1f9] pt-[72px] sm:pt-[76px] flex flex-col text-slate-800">
      {/* Top Navbar */}
      <Appbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Title strictly: "Our Projects" */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-center text-indigo-900 tracking-tight">
            Our Projects
          </h1>
          <div className="w-20 h-1 bg-[#E87B35] mx-auto mt-2 rounded-full" />
          {currentSection === 'legal' && (
            <div className="mt-3 flex flex-col items-center justify-center gap-1.5">
              <span className="text-sm sm:text-base font-semibold text-slate-600">
                Legal Practice Areas & Citizen Aid Initiatives — <span className="text-indigo-800 font-extrabold">{activeState}</span>
              </span>
              <span className="text-xs font-bold text-[#E87B35] bg-orange-100/80 px-3 py-1 rounded-full border border-orange-200">
                20 Practice Areas Available for Citizen Consultation
              </span>
            </div>
          )}
        </div>

        {/* Legal Section: Render cards strictly matching user screenshots */}
        {currentSection === 'legal' ? (
          <div id="our-projects-grid" className="scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full justify-items-stretch">
              {displayProjects.map((item) => (
                <div
                  key={item.id}
                  className="relative h-[175px] sm:h-[185px] lg:h-[195px] w-full overflow-hidden rounded-2xl shadow-md cursor-pointer group bg-slate-900 border border-slate-200/50 hover:shadow-2xl hover:-translate-y-1.5 hover:border-[#E87B35]/70 transition-all duration-300 select-none flex items-center justify-center"
                  onClick={() => router.push(`/donation/${item.id}`)}
                >
                  {/* Background Image from user screenshot */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  {/* Dark Translucent Overlay matching user screenshot */}
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/60 transition-colors duration-300" />

                  {/* Centered Title as shown in user screenshots */}
                  <div className="relative z-10 p-4 text-center flex flex-col items-center justify-center w-full">
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug drop-shadow-md group-hover:text-amber-200 transition-colors">
                      {item.title}
                    </h3>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-orange-300 bg-black/70 px-3.5 py-1 rounded-full border border-orange-400/40 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1.5 group-hover:translate-y-0 shadow-lg">
                      Legal Aid & Advisory &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Non-legal sections: Standard campaign cards */
          <div id="our-projects-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center scroll-mt-24">
            {displayProjects.map((item) => {
              const progressPercent = Math.min(
                100,
                Math.round((item.raisedAmount / item.goalAmount) * 100)
              );

              return (
                <div
                  key={item.id}
                  className="relative h-[410px] w-full max-w-[310px] flex-shrink-0 overflow-hidden rounded-2xl shadow-lg cursor-pointer group bg-slate-900 border border-slate-200/40 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 select-none"
                  onClick={() => router.push(`/donation/${item.id}`)}
                >
                  {/* Background Image */}
                  <div className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Gradient Overlay as per the screenshot */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10" />

                    {/* Badges on Top Corners */}
                    <div className="absolute top-0 left-0 right-0 flex justify-between items-start z-10 pointer-events-none">
                      {item.isVerified && (
                        <span className="bg-[#16836A] text-white font-extrabold text-[11px] px-3.5 py-1.5 rounded-br-xl shadow uppercase tracking-wider">
                          VERIFIED
                        </span>
                      )}
                      {item.isUrgent && (
                        <span className="bg-[#DC2626] text-white font-extrabold text-[11px] px-3.5 py-1.5 rounded-bl-xl shadow uppercase tracking-wider ml-auto">
                          URGENT
                        </span>
                      )}
                    </div>

                    {/* Share Button as per screenshot */}
                    <button
                      onClick={(e) => handleShare(e, item)}
                      aria-label="Share campaign"
                      title="Share campaign"
                      className="absolute right-3.5 top-[52px] z-10 rounded-full bg-white/75 backdrop-blur-md shadow-md p-2 hover:bg-white text-slate-700 hover:text-black transition-all"
                    >
                      <Share2 size={18} />
                    </button>

                    {/* Bottom Content Overlay matching Screenshot */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/95 via-black/85 to-transparent flex flex-col justify-end">
                      {/* Campaign Title (2 lines clamp) */}
                      <h3 className="text-base font-bold text-white mb-3 leading-snug line-clamp-2 drop-shadow-md group-hover:text-amber-200 transition-colors">
                        {item.title}
                      </h3>

                      {/* Progress Bar & Amounts */}
                      <div className="mb-2.5">
                        <div className="flex justify-between text-xs mb-1.5 font-bold">
                          <span className="text-white">
                            ₹{formatK(item.raisedAmount)} Raised
                          </span>
                          <span className="text-slate-200">
                            Goal: ₹{formatK(item.goalAmount)}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-700/80">
                          <div
                            className="h-full bg-[#E87B35] rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>

                      {/* Supporters and Days Left */}
                      <div className="flex items-center justify-between text-xs text-slate-200 mb-3.5 font-semibold">
                        <span>{item.supporters} Supporters</span>
                        <span>{item.daysLeft} days left</span>
                      </div>

                      {/* DONATE NOW Button as per screenshot */}
                      <button
                        onClick={(e) => handleDonateClick(e, item)}
                        className="w-full bg-[#E87B35] hover:bg-[#FB923C] active:scale-[0.98] text-white font-extrabold text-sm py-3 rounded-full uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-orange-500/25"
                      >
                        DONATE NOW
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom duration-300">
          <CheckCircle2 size={18} className="text-emerald-400" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Donation Popup Modal */}
      {selectedPopupCampaign && (
        <DonationPopup
          isOpen={showPopup}
          campaignId={selectedPopupCampaign.id}
          onClose={() => {
            setShowPopup(false);
            setSelectedPopupCampaign(null);
          }}
          onDonate={(amount) => {
            setShowPopup(false);
            setSelectedPopupCampaign(null);
            showToast(`Thank you for your pledge of ₹${amount.toLocaleString('en-IN')}!`);
          }}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f2f1f9]">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent" />
        </div>
      }
    >
      <ProjectsContent />
    </Suspense>
  );
}
