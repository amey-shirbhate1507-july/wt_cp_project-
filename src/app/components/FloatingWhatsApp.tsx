'use client';

import Image from 'next/image';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/918956253672"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center group transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none"
    >
      <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.45)] hover:shadow-[0_6px_28px_rgba(37,211,102,0.65)] flex items-center justify-center bg-[#25D366] transition-all duration-300 overflow-hidden border-2 border-white">
        <Image
          src="/assets/icons/social/whatsapp.png"
          alt="WhatsApp"
          width={64}
          height={64}
          className="w-full h-full object-cover rounded-full"
          priority
        />
      </div>

      {/* Tooltip on hover for desktop */}
      <span className="hidden md:inline-flex absolute right-full mr-3 items-center px-3 py-1.5 bg-slate-900/95 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-slate-700">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
