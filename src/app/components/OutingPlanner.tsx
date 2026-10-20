'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, BellRing } from 'lucide-react';

export default function OutingPlanner() {
  const [notices, setNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await fetch('/api/notices');
      if (res.ok) {
        const data = await res.json();
        setNotices(data);
      }
    } catch (error) {
      console.error("Failed to fetch notices", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#0B132A] py-12 md:py-16 mb-10 sm:mb-14 md:mb-16 shadow-sm">
      {/* Background Banner with Navy Gradient Overlay matching whole website */}
      <div 
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(11, 19, 42, 0.94) 0%, rgba(11, 19, 42, 0.85) 50%, rgba(11, 19, 42, 0.92) 100%), url('/images/party-notice-banner.jpg')`,
        }}
      />
      
      {/* Subtle brand glow effects */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Notice Board Typography & Branding */}
        <div className="lg:col-span-6 text-white flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E87B35]/20 border border-[#E87B35]/40 text-[#FF9E46] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <BellRing size={13} className="text-[#FF9E46]" />
            Official Bulletins
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            Party <span className="text-[#FF7A00]">Notice Board</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-lg leading-relaxed mb-6 font-medium">
            Stay updated with official party notices, upcoming welfare drives, volunteer schedules, and community initiatives across Maharashtra.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-2 text-xs font-semibold text-slate-300">
            <span className="px-3 py-1 bg-white/10 rounded-lg border border-white/15">📅 Updated Regularly</span>
            <span className="px-3 py-1 bg-white/10 rounded-lg border border-white/15">📍 Maharashtra Statewide</span>
            <span className="px-3 py-1 bg-white/10 rounded-lg border border-white/15">🤝 Public Welfare</span>
          </div>
        </div>

        {/* Right Side: Glassmorphism Notice List */}
        <div className="lg:col-span-6 bg-slate-950/80 border border-white/15 rounded-2xl p-4 sm:p-6 backdrop-blur-md shadow-2xl h-[370px] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF7A00]" />
              Recent Announcements
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              {notices.length} {notices.length === 1 ? 'Notice' : 'Notices'}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-orange-500/50 scrollbar-track-white/5 space-y-3">
            {loading ? (
              <div className="text-slate-400 text-center py-12 flex flex-col items-center justify-center gap-2">
                <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-sm font-medium">Loading notices...</span>
              </div>
            ) : notices.length === 0 ? (
              <div className="text-slate-400 text-center py-12 font-medium">
                No active notices at this time.
              </div>
            ) : (
              notices.map((notice) => (
                <div
                  key={notice.id}
                  className="bg-white/5 hover:bg-white/10 p-3.5 rounded-xl border border-white/10 hover:border-[#FF7A00]/40 transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[#FF7A00] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Calendar size={13} className="text-[#FF7A00]" />
                      {notice.date_label || notice.date}
                    </span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Active
                    </span>
                  </div>
                  <div className="text-white font-semibold text-sm sm:text-base group-hover:text-orange-100 transition-colors">
                    {notice.title}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
