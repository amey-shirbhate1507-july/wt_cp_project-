'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Footer() {
  const router = useRouter();

  return (
    <>
      <footer className="bg-[#0B132A] text-white">

        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">

          {/* ================= FOOTER COLUMNS ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* ================= COLUMN 1 ================= */}
            <div>
              <h3 className="text-[#E87B35] font-extrabold text-lg uppercase mb-5">
                Sanjivani
              </h3>

              <p className="text-slate-400 text-sm mb-4">
                About the Party
              </p>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    About Us
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Contact Us
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Privacy Policy
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Terms & Conditions
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Refund Policy
                  </a>
                </li>
              </ul>

              <hr className="border-white/10 my-5" />

              <p className="text-slate-400 text-sm mb-3">
                Documents
              </p>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    IPR Compliance
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    GDPR Compliance
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>


            {/* ================= COLUMN 2 ================= */}
            <div>

              <h3 className="text-[#E87B35] font-extrabold text-lg uppercase mb-5">
                Leadership
              </h3>

              <p className="text-slate-400 text-sm mb-3">
                Party Leadership
              </p>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Party President
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    National Leaders
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    State Leadership
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Executive Members
                  </a>
                </li>
              </ul>

              <hr className="border-white/10 my-5" />

              <h3 className="text-[#E87B35] font-extrabold text-lg uppercase mb-4">
                Support
              </h3>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Donate in Honour of
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Donate in Memory of
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    FAQ's
                  </a>
                </li>
              </ul>

            </div>


            {/* ================= COLUMN 3 ================= */}
            <div>

              <h3 className="text-[#E87B35] font-extrabold text-lg uppercase mb-5">
                Media Resources
              </h3>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    News
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Press Releases
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Photo Gallery
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Video Gallery
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Events
                  </a>
                </li>
              </ul>

              <hr className="border-white/10 my-5" />

              <h3 className="text-[#E87B35] font-extrabold text-lg uppercase mb-4">
                Literature
              </h3>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Publications
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Articles
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Party Documents
                  </a>
                </li>
              </ul>

            </div>


            {/* ================= COLUMN 4 ================= */}
            <div>

              <h3 className="text-[#E87B35] font-extrabold text-lg uppercase mb-5">
                Organisation
              </h3>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    National Organisation
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    State Organisation
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    District Organisation
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Committees
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Voter
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#E87B35]">
                    Contact Us
                  </a>
                </li>
              </ul>

              {/* ================= ACTION BUTTONS ================= */}
              <div className="mt-6 space-y-2">

                <button
                  onClick={() => router.push('/login')}
                  className="w-full bg-[#2e3192] hover:opacity-90 px-4 py-2 text-sm font-bold"
                >
                  Login / Register
                </button>

                <button
                  onClick={() => router.push('/vendor-registration')}
                  className="w-full bg-[#38b39a] hover:opacity-90 px-4 py-2 text-sm font-bold"
                >
                  Vendor Registration
                </button>

                <button
                  onClick={() => router.push('/donation/urgent-medical-emergency')}
                  className="w-full bg-[#f26522] hover:opacity-90 px-4 py-2 text-sm font-bold"
                >
                  Donate
                </button>

              </div>

            </div>

          </div>


          {/* ================= SOCIAL SECTION ================= */}
          <div className="border-t border-white/10 mt-10 pt-6">

            <div className="flex flex-col md:flex-row items-center justify-between gap-5">

              <span className="text-sm text-slate-400 font-bold">
                Connect with us:
              </span>

              <div className="flex gap-4">

                {/* X */}
                <a
                  href="https://x.com/SanjivaniNGO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-110"
                >
                  <Image
                    src="/assets/icons/social/twitter.png"
                    alt="X"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/SanjivaniNGO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-110"
                >
                  <Image
                    src="/assets/icons/social/instagram.png"
                    alt="Instagram"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com/SanjivaniNGO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-110"
                >
                  <Image
                    src="/assets/icons/social/facebook.jpg"
                    alt="Facebook"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/company/SanjivaniNGO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-110"
                >
                  <Image
                    src="/assets/icons/social/linkedin.jpg"
                    alt="LinkedIn"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/918956253672"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-110"
                >
                  <Image
                    src="/assets/icons/social/whatsapp.png"
                    alt="WhatsApp"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com/@SanjivaniNGO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-110"
                >
                  <Image
                    src="/assets/icons/social/youtube.png"
                    alt="YouTube"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </a>

              </div>

            </div>

          </div>


          {/* ================= BOTTOM BUTTONS ================= */}
          <div className="flex flex-wrap justify-center gap-3 mt-7">

            <button className="bg-[#38b39a] px-5 py-2 text-xs font-bold uppercase hover:opacity-90">
              Photo Gallery
            </button>

            <button className="bg-[#560d7f] px-5 py-2 text-xs font-bold uppercase hover:opacity-90">
              Video Gallery
            </button>

            <button className="bg-[#2e3192] px-5 py-2 text-xs font-bold uppercase hover:opacity-90">
              News
            </button>

            <button
              onClick={() => router.push('/donation/urgent-medical-emergency')}
              className="bg-[#f26522] px-5 py-2 text-xs font-bold uppercase hover:opacity-90"
            >
              Donate
            </button>

          </div>


          {/* ================= COPYRIGHT ================= */}
          <div className="border-t border-white/10 mt-7 pt-5 text-center">

            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
              © {new Date().getFullYear()} Sanjivani National Party.
              All rights reserved.
            </p>

          </div>

        </div>

      </footer>


      {/* ================= FLOATING DONATE BUTTON ================= */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:bottom-6 md:right-8 md:left-auto md:translate-x-0 z-50">

        <button
          onClick={() => router.push('/donation/urgent-medical-emergency')}
          className="
            rounded-full
            bg-gradient-to-r
            from-[#FF7A00]
            via-[#E87B35]
            to-[#FF9E46]
            px-12
            md:px-6
            py-3
            text-sm
            font-black
            tracking-wider
            text-white
            shadow-[0_4px_20px_rgba(232,123,53,0.5)]
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_6px_25px_rgba(232,123,53,0.7)]
            active:scale-95
          "
        >
          DONATE
        </button>

      </div>
    </>
  );
}