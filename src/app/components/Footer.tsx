'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Footer() {
  const router = useRouter();
  return (
    <>
      <footer className="bg-[#0B132A] text-white font-bold py-6 px-6 md:px-12 flex flex-col items-center">
        <div className="max-w-7xl w-full flex flex-col items-center gap-6">
          
          {/* Redesigned Brand Social Media Icons */}
          <div className="flex flex-col items-center justify-center gap-2 w-full">
            <span className="text-xs font-bold text-slate-400">Follow Us</span>
            <div className="flex gap-4 justify-center items-center">
              {/* Twitter/X */}
              <a 
                href="https://x.com/SanjivaniNGO"
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-transform hover:scale-110 block"
                aria-label="X (Twitter)"
              >
                <Image src="/assets/icons/social/twitter.png" alt="X Logo" width={36} height={36} className="rounded-full" />
              </a>

              {/* Instagram */}
              <a 
                href="https://instagram.com/SanjivaniNGO"
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-transform hover:scale-110 block"
                aria-label="Instagram"
              >
                <Image src="/assets/icons/social/instagram.png" alt="Instagram Logo" width={36} height={36} className="rounded-full" />
              </a>

              {/* Facebook */}
              <a 
                href="https://facebook.com/SanjivaniNGO"
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-transform hover:scale-110 block"
                aria-label="Facebook"
              >
                <Image src="/assets/icons/social/facebook.jpg" alt="Facebook Logo" width={36} height={36} className="rounded-full" />
              </a>

              {/* LinkedIn */}
              <a 
                href="https://linkedin.com/company/SanjivaniNGO"
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-transform hover:scale-110 block"
                aria-label="LinkedIn"
              >
                <Image src="/assets/icons/social/linkedin.jpg" alt="LinkedIn Logo" width={36} height={36} className="rounded-full" />
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/918956253672"
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-transform hover:scale-110 block"
                aria-label="WhatsApp"
              >
                <Image src="/assets/icons/social/whatsapp.png" alt="WhatsApp Logo" width={36} height={36} className="rounded-full" />
              </a>

              {/* YouTube */}
              <a 
                href="https://youtube.com/@SanjivaniNGO"
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-transform hover:scale-110 block"
                aria-label="YouTube"
              >
                <Image src="/assets/icons/social/youtube.png" alt="YouTube Logo" width={36} height={36} className="rounded-full" />
              </a>
            </div>
          </div>

          {/* Redesigned Links Columns — Mobile horizontal scroll, Desktop grid */}
          <div className="w-full overflow-x-auto md:overflow-visible scrollbar-hidden flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-8 py-3 px-4 md:px-0 whitespace-nowrap md:whitespace-normal justify-start border-t border-b border-white/10 my-1">
            
            {/* Column 1: The Party */}
            <div className="flex flex-col gap-3 text-left shrink-0 min-w-[140px] md:min-w-0">
              <h3 className="font-extrabold text-[#E87B35] text-base uppercase tracking-wider">The Party</h3>
              
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">About Sanjivani</h4>
                <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                  <li><a href="#" className="hover:text-[#E87B35]">Our Vision</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Our Mission</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Our Values</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Party Philosophy</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">History of the Party</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Constitution</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Documents</h4>
                <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                  <li><a href="#" className="hover:text-[#E87B35]">Party Manifesto</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Policies &amp; Resolutions</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Annual Reports</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Election Information</a></li>
                </ul>
              </div>

              <ul className="flex flex-col gap-2 text-sm font-bold text-white mt-1 pt-2 border-t border-white/10">
                <li><a href="#" className="hover:text-[#E87B35]">PRESIDENT&apos;S OFFICE</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">SOCIAL INITIATIVES</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">JOIN THE MOVEMENT</a></li>
              </ul>
            </div>

            {/* Column 2: Leadership */}
            <div className="flex flex-col gap-3 text-left shrink-0 min-w-[140px] md:min-w-0">
              <h3 className="font-extrabold text-[#E87B35] text-base uppercase tracking-wider">Leadership</h3>
              
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Our Leadership</h4>
                <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                  <li><a href="#" className="hover:text-[#E87B35]">Party President</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">National Leadership</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Executive Committee</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Senior Leaders</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Former Presidents</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">State Leadership</h4>
                <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                  <li><a href="#" className="hover:text-[#E87B35]">State Presidents</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">State Office Bearers</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">District Leadership</a></li>
                  <li><a href="#" className="hover:text-[#E87B35]">Local Representatives</a></li>
                </ul>
              </div>
            </div>

            {/* Column 3: Wings & Communities */}
            <div className="flex flex-col gap-3 text-left shrink-0 min-w-[140px] md:min-w-0">
              <h3 className="font-extrabold text-[#E87B35] text-base uppercase tracking-wider">Wings &amp; Communities</h3>
              <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                <li><a href="#" className="hover:text-[#E87B35]">Farmers&apos; Wing</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Women&apos;s Wing</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Youth Wing</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Student Wing</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Workers&apos; Wing</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Social Justice Wing</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Community Outreach</a></li>
              </ul>
            </div>

            {/* Column 4: Media Resources */}
            <div className="flex flex-col gap-3 text-left shrink-0 min-w-[140px] md:min-w-0">
              <h3 className="font-extrabold text-[#E87B35] text-base uppercase tracking-wider">Media Resources</h3>
              <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                <li><a href="#" className="hover:text-[#E87B35]">Latest News</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Press Releases</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Speeches</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Articles &amp; Interviews</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Photo Gallery</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Video Gallery</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Media Downloads</a></li>
              </ul>
            </div>

            {/* Column 5: Publications */}
            <div className="flex flex-col gap-3 text-left shrink-0 min-w-[140px] md:min-w-0">
              <h3 className="font-extrabold text-[#E87B35] text-base uppercase tracking-wider">Publications</h3>
              <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                <li><a href="#" className="hover:text-[#E87B35]">Party Publications</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Reports &amp; Documents</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Books &amp; Articles</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Digital Library</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Newsletter</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Research &amp; Policy Papers</a></li>
              </ul>
            </div>

            {/* Column 6: Organisation */}
            <div className="flex flex-col gap-3 text-left shrink-0 min-w-[140px] md:min-w-0">
              <h3 className="font-extrabold text-[#E87B35] text-base uppercase tracking-wider">Organisation</h3>
              <ul className="flex flex-col gap-2 text-sm text-slate-300 font-semibold">
                <li><a href="#" className="hover:text-[#E87B35]">National Executive Committee</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Parliamentary Committee</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Election Committee</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">National Office Bearers</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">State Units</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">District Units</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Local Committees</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Party Departments</a></li>
                <li><a href="#" className="hover:text-[#E87B35]">Volunteer Network</a></li>
              </ul>
            </div>

          </div>

          {/* Copyright Info */}
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider text-center mt-1">
            &copy; {new Date().getFullYear()} Sanjivani National Party. All rights reserved.
          </p>

        </div>
      </footer>

      {/* Floating Donate Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:bottom-6 md:right-28 md:left-auto md:translate-x-0 z-50">
        <button
          onClick={() => router.push('/donation/urgent-medical-emergency')}
          className="relative overflow-hidden rounded-full bg-gradient-to-r from-[#FF7A00] via-[#E87B35] to-[#FF9E46] px-16 md:px-6 py-3 text-center text-sm font-black tracking-wider text-white shadow-[0_4px_20px_rgba(232,123,53,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_25px_rgba(232,123,53,0.7)] active:scale-95 opacity-100"
        >
          <span className="absolute inset-0 block w-full h-full bg-gradient-to-r from-transparent via-white/45 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
          DONATE
        </button>
      </div>
    </>
  );
}