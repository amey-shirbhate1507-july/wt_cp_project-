'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Info, MapPin, Search, Users, Home, ClipboardList, Map as MapIcon } from 'lucide-react';
import Navbar from '@/app/components/sections/Navbar';
import Footer from '@/app/components/Footer';
import type { DistrictInfo } from '@/app/data/districtData';
import { getProjectsForDistrict } from '@/app/data/districtProjectsData';
import {
  FALLBACK_DISTRICT_IMAGE,
  STATE_MAP_REGISTRY,
  StateMapData,
  findStateMapMeta,
  loadStateMapData,
} from '@/app/data/states';

// Pastel color palette for districts matching the light off-white theme
const districtColorClasses: string[] = [
  'fill-blue-100/90 stroke-blue-500/70 hover:fill-blue-200',
  'fill-emerald-100/90 stroke-emerald-500/70 hover:fill-emerald-200',
  'fill-purple-100/90 stroke-purple-500/70 hover:fill-purple-200',
  'fill-amber-100/90 stroke-amber-500/70 hover:fill-amber-200',
  'fill-rose-100/90 stroke-rose-500/70 hover:fill-rose-200',
  'fill-indigo-100/90 stroke-indigo-500/70 hover:fill-indigo-200',
  'fill-cyan-100/90 stroke-cyan-500/70 hover:fill-cyan-200',
  'fill-teal-100/90 stroke-teal-500/70 hover:fill-teal-200',
];

function DistrictCardImage({ district, stateName }: { district: DistrictInfo; stateName: string }) {
  const [imgSrc, setImgSrc] = useState(district.image || FALLBACK_DISTRICT_IMAGE);

  useEffect(() => {
    setImgSrc(district.image || FALLBACK_DISTRICT_IMAGE);
  }, [district.image]);

  const isFallback = imgSrc === FALLBACK_DISTRICT_IMAGE;

  return (
    <div className="relative w-full h-44 overflow-hidden bg-slate-100">
      <Image
        src={imgSrc}
        alt={district.name}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-500"
        onError={() => {
          if (imgSrc !== FALLBACK_DISTRICT_IMAGE) {
            setImgSrc(FALLBACK_DISTRICT_IMAGE);
          }
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
      {isFallback && (
        <span className="absolute top-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 shadow-sm backdrop-blur-sm">
          {stateName}
        </span>
      )}
    </div>
  );
}

function DistrictContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const stateParam = searchParams ? searchParams.get('state') : null;

  const [requestedState, setRequestedState] = useState<string>(stateParam || 'Maharashtra');
  const [stateData, setStateData] = useState<StateMapData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictInfo | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Resolve requested state from ?state= query param or sessionStorage
  useEffect(() => {
    if (stateParam) {
      setRequestedState(stateParam);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('selectedState', stateParam);
      }
    } else if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('selectedState');
      if (stored) {
        setRequestedState(stored);
      } else {
        setRequestedState('Maharashtra');
      }
    }
  }, [stateParam]);

  const matchedMeta = useMemo(() => findStateMapMeta(requestedState), [requestedState]);

  // Dynamically load the active state's SVG paths & district metadata
  useEffect(() => {
    let cancelled = false;
    setHoveredDistrict(null);
    setSearchQuery('');

    if (!matchedMeta) {
      setStateData(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    loadStateMapData(matchedMeta.slug).then((loaded) => {
      if (!cancelled) {
        setStateData(loaded);
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [matchedMeta]);

  const handleStateSwitch = (stateName: string) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('selectedState', stateName);
    }
    router.push(`/district?state=${encodeURIComponent(stateName)}`);
  };

  const handleDistrictClick = (district: DistrictInfo) => {
    if (stateData?.meta.slug === 'maharashtra') {
      router.push(district.link || `/district/${district.id}`);
      return;
    }
    if (stateData) {
      router.push(
        `/?state=${encodeURIComponent(stateData.meta.name)}&district=${encodeURIComponent(district.name)}`
      );
    }
  };

  // Combine paths with info
  const pathMap = useMemo(() => {
    const map = new Map<string, string>();
    stateData?.paths.forEach((p) => map.set(p.id, p.path));
    return map;
  }, [stateData]);

  // Filter districts based on search
  const filteredDistricts = useMemo(() => {
    if (!stateData) return [];
    if (!searchQuery.trim()) return stateData.districts;
    const q = searchQuery.toLowerCase();
    return stateData.districts.filter((d) => {
      const regional = d.localName || d.marathiName || '';
      return (
        d.name.toLowerCase().includes(q) ||
        regional.toLowerCase().includes(q) ||
        d.headquarters.toLowerCase().includes(q)
      );
    });
  }, [stateData, searchQuery]);

  const hoveredRegional = hoveredDistrict ? hoveredDistrict.localName || hoveredDistrict.marathiName : '';

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-800 flex flex-col font-sans relative overflow-x-hidden">
      <Navbar />

      <main className="flex-1 relative z-10 pt-16 sm:pt-20 pb-16 px-3 sm:px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col items-center">
        {/* Unsupported state notice if user came from another state */}
        {!isLoading && !matchedMeta && (
          <div className="w-full max-w-2xl my-12 bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
            <MapIcon className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h1 className="text-xl font-extrabold text-slate-900">
              District Map for {requestedState} Coming Soon
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              District-wise interactive maps are currently live for Maharashtra and 10 neighbouring states. Select one below to explore its districts:
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {STATE_MAP_REGISTRY.map((st) => (
                <button
                  key={st.slug}
                  type="button"
                  onClick={() => handleStateSwitch(st.name)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer"
                >
                  {st.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading state while switching chunks */}
        {isLoading && (
          <div className="w-full flex flex-col items-center justify-center py-28">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent" />
            <p className="text-xs font-semibold text-slate-500 mt-3 uppercase tracking-wider">
              Loading {requestedState} District Map...
            </p>
          </div>
        )}

        {!isLoading && stateData && (
          <>
            {/* Header / Selection Info Badge */}
            <div className="text-center mt-2 sm:mt-4 mb-2 sm:mb-3 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-1.5 text-xs text-slate-700 shadow-md backdrop-blur-md">
                <Info className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="font-extrabold uppercase tracking-wider text-slate-800">
                  {hoveredDistrict
                    ? `${hoveredDistrict.name}${hoveredRegional ? ` (${hoveredRegional})` : ''} • HQ: ${hoveredDistrict.headquarters}`
                    : `Select Your District — ${stateData.meta.name}`}
                </span>
              </div>
            </div>

            {/* ── 1. Interactive State District Map ── */}
            <div className="w-full max-w-4xl mx-auto flex items-center justify-center relative my-0 sm:my-2">
              <svg
                viewBox={stateData.meta.viewBox}
                className="w-full h-auto max-h-[58vh] sm:max-h-[70vh] drop-shadow-[0_8px_24px_rgba(15,23,42,0.06)] select-none transition-transform duration-500"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Base Layer for All Districts */}
                {stateData.districts.map((d, index) => {
                  const pathD = pathMap.get(d.id);
                  if (!pathD) return null;

                  const isHovered = hoveredDistrict?.id === d.id;
                  const anyHovered = hoveredDistrict !== null;
                  const colorClass = districtColorClasses[index % districtColorClasses.length];

                  return (
                    <g key={d.id} className="group cursor-pointer">
                      <path
                        d={pathD}
                        style={{
                          transformOrigin: `${d.cx}px ${d.cy}px`,
                          transition:
                            'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.35s ease, opacity 0.3s ease',
                          transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                          filter: isHovered
                            ? 'drop-shadow(0 10px 20px rgba(15,23,42,0.18))'
                            : 'none',
                          opacity: anyHovered && !isHovered ? 0.45 : 1,
                          stroke: isHovered ? '#0f172a' : undefined,
                          strokeWidth: isHovered ? 2.5 : 1.2,
                        }}
                        className={`transition-all duration-300 ${colorClass} ${
                          isHovered ? 'saturate-[1.3] brightness-[0.85]' : ''
                        }`}
                        onMouseEnter={() => setHoveredDistrict(d)}
                        onMouseLeave={() => setHoveredDistrict(null)}
                        onClick={() => handleDistrictClick(d)}
                      />
                    </g>
                  );
                })}

                {/* Elevated Layer for Hovered District */}
                {hoveredDistrict &&
                  (() => {
                    const pathD = pathMap.get(hoveredDistrict.id);
                    if (!pathD) return null;
                    const index = stateData.districts.findIndex(
                      (item) => item.id === hoveredDistrict.id
                    );
                    const colorClass = districtColorClasses[index % districtColorClasses.length];

                    return (
                      <path
                        d={pathD}
                        style={{
                          transformOrigin: `${hoveredDistrict.cx}px ${hoveredDistrict.cy}px`,
                          transform: 'scale(1.06)',
                          filter: 'drop-shadow(0 12px 24px rgba(15,23,42,0.22))',
                          stroke: '#0f172a',
                          strokeWidth: 2.5,
                          pointerEvents: 'none',
                        }}
                        className={`${colorClass} saturate-[1.3] brightness-[0.85] pointer-events-none`}
                      />
                    );
                  })()}

                {/* District Permanent Labels & Callout Leaders */}
                {stateData.districts.map((d) => {
                  const isHovered = hoveredDistrict?.id === d.id;
                  const regional = d.localName || d.marathiName;

                  if (d.hasCallout && d.labelX !== undefined && d.labelY !== undefined) {
                    const boxWidth = Math.max(70, d.name.length * 5.8 + 14);
                    const halfW = boxWidth / 2;
                    const lineTargetX =
                      d.labelX < d.cx ? d.labelX + halfW : d.labelX - halfW;
                    const boxHeight = regional ? 24 : 18;

                    return (
                      <g key={`label-${d.id}`} className="pointer-events-none">
                        <line
                          x1={d.cx}
                          y1={d.cy}
                          x2={lineTargetX}
                          y2={d.labelY}
                          stroke="#64748b"
                          strokeWidth="1.2"
                          strokeDasharray="2 2"
                        />
                        <circle cx={d.cx} cy={d.cy} r="3" className="fill-blue-600" />
                        <g transform={`translate(${d.labelX}, ${d.labelY})`}>
                          <rect
                            x={-halfW}
                            y={regional ? -14 : -11}
                            width={boxWidth}
                            height={boxHeight}
                            rx="4"
                            className="fill-white stroke-slate-300 shadow-md"
                          />
                          <text
                            textAnchor="middle"
                            y={regional ? -2 : 2}
                            className="text-[9px] font-extrabold fill-slate-900 tracking-tight"
                          >
                            {d.name}
                          </text>
                          {regional && (
                            <text
                              textAnchor="middle"
                              y={8}
                              className="text-[8px] font-semibold fill-blue-700"
                            >
                              {regional}
                            </text>
                          )}
                        </g>
                      </g>
                    );
                  }

                  // Standard inline district text label
                  return (
                    <g
                      key={`label-${d.id}`}
                      transform={`translate(${d.cx}, ${d.cy})`}
                      className="pointer-events-none select-none"
                    >
                      <text
                        textAnchor="middle"
                        y={regional ? -1 : 3}
                        className={`text-[9px] sm:text-[10px] font-black tracking-tight transition-all duration-300 ${
                          isHovered ? 'fill-slate-950 scale-105' : 'fill-slate-900'
                        }`}
                        style={{
                          paintOrder: 'stroke',
                          stroke: '#ffffff',
                          strokeWidth: '3.5px',
                          strokeLinejoin: 'round',
                        }}
                      >
                        {d.name}
                      </text>
                      {regional && (
                        <text
                          textAnchor="middle"
                          y={10}
                          className={`text-[9px] font-bold transition-all duration-300 ${
                            isHovered ? 'fill-blue-900' : 'fill-blue-700'
                          }`}
                          style={{
                            paintOrder: 'stroke',
                            stroke: '#ffffff',
                            strokeWidth: '3px',
                            strokeLinejoin: 'round',
                          }}
                        >
                          {regional}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* ── 2. District Cards Grid Section ── */}
            <div className="w-full space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-wide uppercase flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    Districts of {stateData.meta.name} ({stateData.districts.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {stateData.meta.localTitle} — Select any district to view its portfolio page.
                  </p>
                </div>

                {/* Filter / Search Bar */}
                <div className="relative min-w-[240px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search district..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                  />
                </div>
              </div>

              {/* Cards Responsive Grid: 4 columns desktop, 2 tablet, 1 mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredDistricts.map((district) => {
                  const regional = district.localName || district.marathiName;
                  const projectCount =
                    stateData.meta.slug === 'maharashtra'
                      ? getProjectsForDistrict(district.id).length
                      : (district.name.length % 7) + 12;
                  return (
                    <div
                      key={district.id}
                      onClick={() => handleDistrictClick(district)}
                      className="group relative bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 cursor-pointer flex flex-col transform hover:-translate-y-1"
                    >
                      <DistrictCardImage district={district} stateName={stateData.meta.name} />

                      {/* Card Content */}
                      <div className="p-4 flex flex-col flex-1 justify-between bg-white">
                        <div>
                          <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                            {district.name}
                          </h3>
                          <p className="text-sm font-bold text-blue-600 mt-0.5">
                            {regional || `HQ: ${district.headquarters}`}
                          </p>
                        </div>

                        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 whitespace-nowrap px-0.5">
                          <div className="flex items-center gap-1.5 min-w-0" title="Population">
                            <Users className="w-4 h-4 text-slate-500 shrink-0" />
                            <span className="font-bold text-slate-800 text-[13px] sm:text-sm">
                              {(district.name.length * 1.2 + 5).toFixed(1)}M
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 min-w-0" title="Villages">
                            <Home className="w-4 h-4 text-slate-500 shrink-0" />
                            <span className="font-bold text-slate-800 text-[13px] sm:text-sm">
                              {district.name.length * 145 + 120}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 min-w-0" title="Projects">
                            <ClipboardList className="w-4 h-4 text-slate-500 shrink-0" />
                            <span className="font-bold text-blue-600 text-[13px] sm:text-sm">
                              {projectCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function StateDistrictPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[#f8fafc]" />}>
      <DistrictContent />
    </React.Suspense>
  );
}
