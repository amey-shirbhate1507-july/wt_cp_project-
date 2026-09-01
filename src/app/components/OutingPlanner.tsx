'use client';

import React from 'react';

export default function OutingPlanner() {
  const notices = [
    { id: 1, date: '15 Oct', title: 'Annual General Meeting scheduled at the Headquarters' },
    { id: 2, date: '12 Oct', title: 'Blood Donation Camp organized in District A this weekend' },
    { id: 3, date: '10 Oct', title: 'New Youth Wing recruitment drive starts next week' },
    { id: 4, date: '08 Oct', title: 'Press conference by the Party President at 4 PM today' },
    { id: 5, date: '05 Oct', title: 'Volunteer training program dates announced for all state units' },
    { id: 6, date: '02 Oct', title: 'Policy draft on agriculture released for public feedback' },
    { id: 7, date: '28 Sep', title: 'Women\'s Wing march for equality on Sunday' },
    { id: 8, date: '25 Sep', title: 'Local committee elections results declared across 5 districts' },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-slate-900">
      {/* Background image container matching the reference style */}
      <div 
        className="absolute inset-0 bg-[url('/images/food1.jpg')] bg-cover bg-center opacity-80 pointer-events-none"
        style={{ filter: 'brightness(0.75) contrast(1.05)' }}
      />
      
      {/* Dark overlay to ensure contrast and accessibility */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Main Grid Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-4 md:py-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
        
        {/* Left Side: Copywriting Content */}
        <div className="lg:col-span-6 text-white flex flex-col items-center lg:items-start justify-center">
          <div className="inline-block bg-white px-5 py-2.5 rounded-xl shadow-lg border border-purple-100">
            <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-purple-700 uppercase tracking-wide">
              NOTICE BOARD
            </span>
          </div>
        </div>

        {/* Right Side: Scrolling Notices */}
        <div className="lg:col-span-6 bg-black/40 border border-white/20 rounded-2xl p-4 sm:p-6 backdrop-blur-md shadow-2xl h-[350px] overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-white/10 space-y-4">
            {notices.map((notice) => (
              <div key={notice.id} className="bg-white/10 p-4 rounded-lg border border-white/10 hover:bg-white/20 transition-colors">
                <div className="text-[#E87B35] font-bold text-xs mb-1 uppercase tracking-wider">{notice.date}</div>
                <div className="text-white font-semibold text-sm sm:text-base">{notice.title}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
