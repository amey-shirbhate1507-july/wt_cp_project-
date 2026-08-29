'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Footer() {
  const router = useRouter();

  return (
    <>
      <footer className="bg-[#0B132A] text-white py-8 px-0 md:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-7xl w-full mx-auto flex flex-col items-center gap-6">

          {/* ================= SOCIAL MEDIA ================= */}
          <div className="flex flex-col items-center justify-center gap-3 w-full px-6 pt-2">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Follow Us
            </span>

            <div className="flex gap-4 justify-center items-center flex-wrap">
              <a
                href="https://x.com/SanjivaniNGO"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 block"
                aria-label="X (Twitter)"
              >
                <Image
                  src="/assets/icons/social/twitter.png"
                  alt="X Logo"
                  width={34}
                  height={34}
                  className="rounded-full shadow-md"
                />
              </a>

              <a
                href="https://instagram.com/SanjivaniNGO"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 block"
                aria-label="Instagram"
              >
                <Image
                  src="/assets/icons/social/instagram.png"
                  alt="Instagram Logo"
                  width={34}
                  height={34}
                  className="rounded-full shadow-md"
                />
              </a>

              <a
                href="https://facebook.com/SanjivaniNGO"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 block"
                aria-label="Facebook"
              >
                <Image
                  src="/assets/icons/social/facebook.jpg"
                  alt="Facebook Logo"
                  width={34}
                  height={34}
                  className="rounded-full shadow-md"
                />
              </a>

              <a
                href="https://linkedin.com/company/SanjivaniNGO"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 block"
                aria-label="LinkedIn"
              >
                <Image
                  src="/assets/icons/social/linkedin.jpg"
                  alt="LinkedIn Logo"
                  width={34}
                  height={34}
                  className="rounded-full shadow-md"
                />
              </a>

              <a
                href="https://wa.me/918956253672"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 block"
                aria-label="WhatsApp"
              >
                <Image
                  src="/assets/icons/social/whatsapp.png"
                  alt="WhatsApp Logo"
                  width={34}
                  height={34}
                  className="rounded-full shadow-md"
                />
              </a>

              <a
                href="https://youtube.com/@SanjivaniNGO"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 block"
                aria-label="YouTube"
              >
                <Image
                  src="/assets/icons/social/youtube.png"
                  alt="YouTube Logo"
                  width={34}
                  height={34}
                  className="rounded-full shadow-md"
                />
              </a>
            </div>
          </div>

          {/* ================= FOOTER LINKS ================= */}
          <div className="w-full border-t border-b border-white/10 my-2">
            <div
              className="
                w-full
                overflow-x-auto
                overscroll-x-contain
                touch-pan-x
                md:overflow-visible
                scrollbar-hidden
                flex
                md:grid
                md:grid-cols-3
                lg:grid-cols-6
                gap-6
                py-8
                px-5
                md:px-0
                items-start
                snap-x
                snap-mandatory
                scroll-smooth
              "
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              {/* ================= COLUMN 1: THE PARTY ================= */}
              <div className="flex flex-col gap-4 text-left shrink-0 w-[78vw] sm:w-[48vw] snap-start md:w-auto md:min-w-0">
                <h3 className="font-extrabold text-[#E87B35] text-sm lg:text-base uppercase tracking-wider">
                  The Party
                </h3>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    About Sanjivani
                  </h4>

                  <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Our Vision</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Our Mission</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Our Values</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Party Philosophy</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">History of the Party</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Constitution</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Documents
                  </h4>

                  <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Party Manifesto</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Policies & Resolutions</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Annual Reports</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Election Information</a></li>
                  </ul>
                </div>

                <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-bold text-white mt-1 pt-2 border-t border-white/10">
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors">PRESIDENT&apos;S OFFICE</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors">SOCIAL INITIATIVES</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors">JOIN THE MOVEMENT</a></li>
                </ul>
              </div>

              {/* ================= COLUMN 2: LEADERSHIP ================= */}
              <div className="flex flex-col gap-4 text-left shrink-0 w-[78vw] sm:w-[48vw] snap-start md:w-auto md:min-w-0">
                <h3 className="font-extrabold text-[#E87B35] text-sm lg:text-base uppercase tracking-wider">
                  Leadership
                </h3>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Our Leadership
                  </h4>

                  <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Party President</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">National Leadership</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Executive Committee</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Senior Leaders</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Former Presidents</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    State Leadership
                  </h4>

                  <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">State Presidents</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">State Office Bearers</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">District Leadership</a></li>
                    <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Local Representatives</a></li>
                  </ul>
                </div>
              </div>

              {/* ================= COLUMN 3: WINGS & COMMUNITIES ================= */}
              <div className="flex flex-col gap-4 text-left shrink-0 w-[78vw] sm:w-[48vw] snap-start md:w-auto md:min-w-0">
                <h3 className="font-extrabold text-[#E87B35] text-sm lg:text-base uppercase tracking-wider">
                  Wings &amp; Communities
                </h3>

                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Farmers&apos; Wing</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Women&apos;s Wing</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Youth Wing</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Student Wing</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Workers&apos; Wing</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Social Justice Wing</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Community Outreach</a></li>
                </ul>
              </div>

              {/* ================= COLUMN 4: MEDIA RESOURCES ================= */}
              <div className="flex flex-col gap-4 text-left shrink-0 w-[78vw] sm:w-[48vw] snap-start md:w-auto md:min-w-0">
                <h3 className="font-extrabold text-[#E87B35] text-sm lg:text-base uppercase tracking-wider">
                  Media Resources
                </h3>

                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Latest News</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Press Releases</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Speeches</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Articles &amp; Interviews</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Photo Gallery</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Video Gallery</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Media Downloads</a></li>
                </ul>
              </div>

              {/* ================= COLUMN 5: PUBLICATIONS ================= */}
              <div className="flex flex-col gap-4 text-left shrink-0 w-[78vw] sm:w-[48vw] snap-start md:w-auto md:min-w-0">
                <h3 className="font-extrabold text-[#E87B35] text-sm lg:text-base uppercase tracking-wider">
                  Publications
                </h3>

                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Party Publications</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Reports &amp; Documents</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Books &amp; Articles</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Digital Library</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Newsletter</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Research &amp; Policy Papers</a></li>
                </ul>
              </div>

              {/* ================= COLUMN 6: ORGANISATION ================= */}
              <div className="flex flex-col gap-4 text-left shrink-0 w-[78vw] sm:w-[48vw] snap-start md:w-auto md:min-w-0">
                <h3 className="font-extrabold text-[#E87B35] text-sm lg:text-base uppercase tracking-wider">
                  Organisation
                </h3>

                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">National Executive Committee</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Parliamentary Committee</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Election Committee</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">National Office Bearers</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">State Units</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">District Units</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Local Committees</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Party Departments</a></li>
                  <li><a href="#" className="hover:text-[#E87B35] transition-colors leading-relaxed">Volunteer Network</a></li>
                </ul>
              </div>

            </div>
          </div>

          {/* ================= COPYRIGHT ================= */}
          <div className="w-full text-center py-2 px-6">
            <p className="text-xs text-slate-400 font-medium tracking-wide">
              &copy; {new Date().getFullYear()} <span className="text-slate-300 font-semibold">Sanjivani National Party</span>. All rights reserved.
            </p>
          </div>

        </div>
      </footer>

      {/* ================= FLOATING DONATE BUTTON ================= */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:bottom-6 md:right-28 md:left-auto md:translate-x-0 z-50">
        <button
          onClick={() => router.push('/donation/urgent-medical-emergency')}
          className="relative overflow-hidden rounded-full bg-gradient-to-r from-[#FF7A00] via-[#E87B35] to-[#FF9E46] px-14 md:px-7 py-3 text-center text-sm font-black tracking-wider text-white shadow-[0_4px_20px_rgba(232,123,53,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_25px_rgba(232,123,53,0.7)] active:scale-95"
        >
          <span className="absolute inset-0 block w-full h-full bg-gradient-to-r from-transparent via-white/45 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
          DONATE
        </button>
      </div>
    </>
  );
}