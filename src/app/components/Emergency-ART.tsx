'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

const ContactSection = () => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [problem, setProblem] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  // Restore any draft saved before redirecting to login
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = sessionStorage.getItem('pendingHelpDesk');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) setName(parsed.name);
        if (parsed.mobile) setMobile(parsed.mobile);
        if (parsed.problem) setProblem(parsed.problem);
      } catch {
        // Ignore malformed draft
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window === 'undefined') return;

    const token = localStorage.getItem('token');
    if (!token) {
      sessionStorage.setItem(
        'pendingHelpDesk',
        JSON.stringify({ name, mobile, problem })
      );
      router.push('/login?reason=helpdesk');
      return;
    }

    try {
      await fetch('/api/helpdesk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          mobileNumber: mobile,
          problem,
          stateName: sessionStorage.getItem('selectedState') || null,
        }),
      });
    } catch {
      // Non-blocking if backend/DB is offline
    }

    sessionStorage.removeItem('pendingHelpDesk');
    setSubmittedMsg(
      `Thank you${name.trim() ? `, ${name.trim()}` : ''}! Your Party Help Desk request has been received.`
    );
    setName('');
    setMobile('');
    setProblem('');
  };

  return (
    <section
      className="bg-cover bg-center text-white flex items-center justify-center px-4 sm:px-6 md:px-10 py-10 md:py-14 my-8 sm:my-12 md:my-16 shadow-sm"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url('/images/party-helpdesk-bg.jpg')",
      }}
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-0 items-center">

        <div className="lg:col-span-3 flex flex-col items-center justify-center text-center">
          <div className="inline-block bg-white px-4 sm:px-5 py-2.5 rounded-xl shadow-md">
            <span className="text-xl sm:text-2xl lg:text-[32px] font-extrabold text-purple-800 tracking-wide">
              Party Help Desk
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-transparent rounded-lg pt-2 pb-4 px-4 sm:pt-3 sm:pb-6 sm:px-6 space-y-3 text-white font-semibold shadow-lg w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submittedMsg) setSubmittedMsg(null);
                }}
                className="w-full placeholder-white border-2 border-white px-4 py-2 rounded outline-none focus:ring-2 focus:ring-purple-600 bg-transparent"
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Mobile Number"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  if (submittedMsg) setSubmittedMsg(null);
                }}
                className="w-full placeholder-white border-2 border-white px-4 py-2 rounded outline-none focus:ring-2 focus:ring-purple-600 bg-transparent"
                required
              />
            </div>
          </div>

          <div>
            <textarea
              rows={4}
              placeholder="Tell us about your problem"
              value={problem}
              onChange={(e) => {
                setProblem(e.target.value);
                if (submittedMsg) setSubmittedMsg(null);
              }}
              className="w-full placeholder-white border-2 border-white px-4 py-2 rounded outline-none focus:ring-2 focus:ring-purple-600 bg-transparent"
              required
            ></textarea>
          </div>

          {submittedMsg && (
            <div className="flex items-center gap-2 rounded-md bg-emerald-600/90 px-3 py-2 text-xs sm:text-sm font-bold text-white shadow">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{submittedMsg}</span>
            </div>
          )}

          <div className="flex justify-center">
            <button
              suppressHydrationWarning
              type="submit"
              className="w-1/2 text-white font-bold py-2.5 rounded-md transition-transform hover:scale-105 cursor-pointer"
              style={{
                background: 'linear-gradient(to right, #f97316, #ec4899)',
              }}
            >
              CALL ME
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
