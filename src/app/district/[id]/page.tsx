'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Hammer,
  Layers,
  MapPin,
  Search,
  Users,
  Wallet,
  FolderOpen,
} from 'lucide-react';
import Navbar from '@/app/components/sections/Navbar';
import Footer from '@/app/components/Footer';
import type {
  DistrictProject,
  DistrictProjectStatus,
} from '@/app/data/districtProjectsData';
import {
  DistrictDetailData,
  FALLBACK_DISTRICT_IMAGE,
  loadDistrictDetailData,
} from '@/app/data/states';

type FilterTab = 'all' | DistrictProjectStatus;

const STATUS_META: Record<
  DistrictProjectStatus,
  {
    label: string;
    badgeClass: string;
    barClass: string;
    icon: React.ReactNode;
  }
> = {
  done: {
    label: 'Done / Completed',
    badgeClass: 'bg-emerald-600 text-white',
    barClass: 'bg-emerald-500',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
  'in-progress': {
    label: 'In Progress',
    badgeClass: 'bg-blue-600 text-white',
    barClass: 'bg-blue-500',
    icon: <Clock className="w-3.5 h-3.5" />,
  },
  working: {
    label: 'Working',
    badgeClass: 'bg-amber-500 text-white',
    barClass: 'bg-amber-500',
    icon: <Hammer className="w-3.5 h-3.5" />,
  },
};

function DistrictProjectsContent() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id || '';
  const districtId = decodeURIComponent(rawId).toLowerCase();
  const stateParam = searchParams ? searchParams.get('state') : null;

  const [resolvedState, setResolvedState] = useState<string>(stateParam || 'maharashtra');
  const [detail, setDetail] = useState<DistrictDetailData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (stateParam) {
      setResolvedState(stateParam);
    } else if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('selectedState');
      if (stored) {
        setResolvedState(stored);
      } else {
        setResolvedState('maharashtra');
      }
    }
  }, [stateParam]);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setActiveTab('all');
    setSearchQuery('');

    loadDistrictDetailData(resolvedState, districtId).then((loaded) => {
      if (cancelled) return;
      setDetail(loaded);
      setIsLoading(false);
      if (loaded && typeof window !== 'undefined') {
        sessionStorage.setItem('selectedState', loaded.meta.name);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [resolvedState, districtId]);

  const allProjects = useMemo(() => detail?.projects ?? [], [detail]);

  const counts = useMemo(() => {
    const done = allProjects.filter((p) => p.status === 'done').length;
    const inProgress = allProjects.filter((p) => p.status === 'in-progress').length;
    const working = allProjects.filter((p) => p.status === 'working').length;
    return {
      all: allProjects.length,
      done,
      'in-progress': inProgress,
      working,
    };
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    let list: DistrictProject[] = allProjects;
    if (activeTab !== 'all') {
      list = list.filter((p) => p.status === activeTab);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.sector.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allProjects, activeTab, searchQuery]);

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-[#f8fafc] text-slate-800 flex flex-col">
        <Navbar />
        <main className="flex-1 pt-24 pb-16 px-4 flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent" />
          <p className="text-xs font-semibold text-slate-500 mt-3 uppercase tracking-wider">
            Loading District Projects...
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="min-h-screen w-full bg-[#f8fafc] text-slate-800 flex flex-col">
        <Navbar />
        <main className="flex-1 pt-24 pb-16 px-4 flex items-center justify-center">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
            <MapPin className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h1 className="text-xl font-extrabold text-slate-900">District Not Found</h1>
            <p className="text-sm text-slate-500 mt-2">
              We could not find a district matching &ldquo;{rawId}&rdquo;.
            </p>
            <Link
              href={`/district?state=${encodeURIComponent(resolvedState)}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to District Map
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { meta, district } = detail;
  const regionalName = district.localName || district.marathiName;

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: 'all', label: 'All Projects', count: counts.all },
    { key: 'in-progress', label: 'In Progress', count: counts['in-progress'] },
    { key: 'working', label: 'Working', count: counts.working },
    { key: 'done', label: 'Done / Completed', count: counts.done },
  ];

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-800 flex flex-col font-sans overflow-x-hidden">
      <Navbar />

      <main className="flex-1 pt-20 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full">
        {/* Back Breadcrumb */}
        <div className="mb-4">
          <Link
            href={`/district?state=${encodeURIComponent(meta.name)}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {meta.name} District Map</span>
          </Link>
        </div>

        {/* ── 1. District Header Banner ── */}
        <section className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden mb-6">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-4 relative h-52 md:h-auto min-h-[210px] bg-slate-100">
              <Image
                src={district.image || FALLBACK_DISTRICT_IMAGE}
                alt={district.name}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-slate-900/10" />
            </div>

            <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{meta.name} • HQ: {district.headquarters}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
                  {district.name} District Projects
                </h1>
                <p className="text-base font-bold text-blue-600 mt-0.5">
                  {regionalName ? `${regionalName} — ` : ''}
                  {meta.localTitle}
                </p>
              </div>

              {/* Status Summary Counters */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Total Projects
                  </p>
                  <p className="text-xl font-black text-slate-900 mt-0.5">{counts.all}</p>
                </div>
                <div className="rounded-2xl bg-blue-50/70 border border-blue-200/70 px-3.5 py-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                    In Progress
                  </p>
                  <p className="text-xl font-black text-blue-700 mt-0.5">
                    {counts['in-progress']}
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50/80 border border-amber-200/80 px-3.5 py-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    Working
                  </p>
                  <p className="text-xl font-black text-amber-700 mt-0.5">{counts.working}</p>
                </div>
                <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 px-3.5 py-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Done / Completed
                  </p>
                  <p className="text-xl font-black text-emerald-700 mt-0.5">{counts.done}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Top Filter Bar (All / In Progress / Working / Done) + Search ── */}
        {allProjects.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 mb-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {tab.key === 'all' && <Layers className="w-3.5 h-3.5" />}
                    {tab.key === 'in-progress' && <Clock className="w-3.5 h-3.5" />}
                    {tab.key === 'working' && <Hammer className="w-3.5 h-3.5" />}
                    {tab.key === 'done' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    <span>{tab.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-[230px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={`Search ${district.name} projects...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
              />
            </div>
          </section>
        )}

        {/* ── 3. Empty State (No Projects in District OR No Filter Match) ── */}
        {allProjects.length === 0 ? (
          <section className="bg-white border border-slate-200 rounded-3xl p-10 sm:p-14 text-center shadow-sm max-w-2xl mx-auto my-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="w-8 h-8" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              No Projects Active in {district.name} Yet
            </h2>
            <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
              There are currently no listed community projects for {district.name} district in{' '}
              {meta.name}. Explore neighboring districts or submit a local need through our Party Help Desk.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => router.push(`/district?state=${encodeURIComponent(meta.name)}`)}
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Explore Other Districts
              </button>
              <Link
                href={`/?state=${encodeURIComponent(meta.name)}`}
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors"
              >
                Go to {meta.name} Home
              </Link>
            </div>
          </section>
        ) : filteredProjects.length === 0 ? (
          <section className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
            <p className="text-base font-bold text-slate-800">
              No projects found matching your selected filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex items-center rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2 transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </section>
        ) : (
          /* ── 4. Projects Grid ── */
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const statusMeta = STATUS_META[project.status];
              return (
                <article
                  key={project.id}
                  className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col"
                >
                  {/* Project Image */}
                  <div className="relative w-full h-48 overflow-hidden bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />

                    {/* Top-left Sector Badge */}
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-800 shadow-sm">
                      {project.sector}
                    </span>

                    {/* Top-right Status Badge */}
                    <span
                      className={`absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-sm ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.icon}
                      <span>{statusMeta.label}</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {project.timeline}
                      </p>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1 leading-snug group-hover:text-blue-700 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                      {/* Progress Bar */}
                      <div>
                        <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                          <span className="text-slate-500">Completion Progress</span>
                          <span className="text-slate-900">{project.progress}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${statusMeta.barClass}`}
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Budget & Beneficiaries */}
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700 pt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Wallet className="w-3.5 h-3.5 text-slate-400" />
                          {project.budget}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-blue-700">
                          <Users className="w-3.5 h-3.5 text-blue-500" />
                          {project.beneficiaries}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function DistrictProjectsPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[#f8fafc]" />}>
      <DistrictProjectsContent />
    </React.Suspense>
  );
}
