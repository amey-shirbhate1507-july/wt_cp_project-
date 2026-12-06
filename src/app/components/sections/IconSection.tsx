"use client"

import React, { ReactElement, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setActiveSection } from '@/store/sectionSlice';
import { FaPlaneUp } from "react-icons/fa6";
import { FaBriefcaseMedical } from "react-icons/fa";
import { GoLaw } from "react-icons/go";
import { FiPower } from "react-icons/fi";
import { GiTeacher } from "react-icons/gi";
import { PiStudentBold } from "react-icons/pi";
import { PiPlantLight } from "react-icons/pi";
import { GiBroom } from "react-icons/gi";
import { MdBabyChangingStation } from "react-icons/md";
import { MdOutlineSolarPower } from "react-icons/md";
import { FaLaptopCode } from "react-icons/fa";
import { FaPersonMilitaryRifle } from "react-icons/fa6";
import { GiShipBow } from "react-icons/gi";

interface IconData {
  title: string;
  iconPath: ReactElement;
}

const IconsData: IconData[] = [
  { title: 'Home', iconPath: <FaPersonMilitaryRifle fontSize={25}/> },
  { title: 'District', iconPath: <MdBabyChangingStation fontSize={25}/>},
  { title: 'Air', iconPath: <FaPlaneUp fontSize={25}/>},
  { title: 'Water', iconPath: <GiShipBow fontSize={25}/> },
  { title: 'Food', iconPath:<PiPlantLight fontSize={25}/> },
  { title: 'Clothes', iconPath: <GiBroom fontSize={25}/>},
  { title: 'Shelter', iconPath: <PiStudentBold fontSize={25}/>},
  { title: 'Solar', iconPath: <MdOutlineSolarPower fontSize={25}/> },
  { title: 'Education', iconPath: <GiTeacher fontSize={25}/> },
  { title: 'Work', iconPath: <FaLaptopCode fontSize={25}/> },
  { title: 'Medical', iconPath: <FaBriefcaseMedical fontSize={25} /> },
  { title: 'Legal', iconPath: <GoLaw fontSize={25}/> },
  { title: 'Login', iconPath: <FiPower fontSize={25}/>},
];

export default function IconSection() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const reduxSection = useSelector((state: RootState) => state.section?.activeSection);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [loggedUser, setLoggedUser] = useState<{ name: string; phone?: string; loginTime?: string } | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Sync logged-in user from localStorage (client-side only to prevent hydration mismatch)
  useEffect(() => {
    const syncUser = () => {
      if (typeof window === 'undefined') return;
      const token = localStorage.getItem('token');
      const userName = localStorage.getItem('userName');
      const userPhone = localStorage.getItem('userPhone');
      const loginTime = localStorage.getItem('loginTime');
      if (token && (userName || userPhone)) {
        setLoggedUser({
          name: userName || `User ${userPhone?.slice(-4) || ''}`,
          phone: userPhone || undefined,
          loginTime: loginTime || undefined,
        });
      } else {
        setLoggedUser(null);
      }
    };
    syncUser();
    window.addEventListener('sanjivani-auth-change', syncUser);
    window.addEventListener('storage', syncUser);
    return () => {
      window.removeEventListener('sanjivani-auth-change', syncUser);
      window.removeEventListener('storage', syncUser);
    };
  }, [pathname]);

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('userName');
      localStorage.removeItem('userPhone');
      localStorage.removeItem('loginTime');
      window.dispatchEvent(new Event('sanjivani-auth-change'));
    }
    setUserMenuOpen(false);
    setLoggedUser(null);
  };

  // Sync selected index based on active route, section param, or Redux state
  useEffect(() => {
    if (pathname === '/district') {
      const districtIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'district');
      if (districtIdx !== -1) setSelectedIndex(districtIdx);
      return;
    }
    const urlSection = searchParams ? searchParams.get('section') : null;
    const current = (urlSection || reduxSection)?.toLowerCase();
    if (current === 'shelter') {
      const shelterIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'shelter');
      if (shelterIdx !== -1) setSelectedIndex(shelterIdx);
    } else if (current === 'clothes') {
      const clothesIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'clothes');
      if (clothesIdx !== -1) setSelectedIndex(clothesIdx);
    } else if (current === 'food') {
      const foodIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'food');
      if (foodIdx !== -1) setSelectedIndex(foodIdx);
    } else if (current === 'water') {
      const waterIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'water');
      if (waterIdx !== -1) setSelectedIndex(waterIdx);
    } else if (current === 'solar') {
      const solarIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'solar');
      if (solarIdx !== -1) setSelectedIndex(solarIdx);
    } else if (current === 'air') {
      const airIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'air');
      if (airIdx !== -1) setSelectedIndex(airIdx);
    } else if (current === 'education') {
      const eduIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'education');
      if (eduIdx !== -1) setSelectedIndex(eduIdx);
    } else if (current === 'medical') {
      const medIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'medical');
      if (medIdx !== -1) setSelectedIndex(medIdx);
    } else if (current === 'legal') {
      const legalIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'legal');
      if (legalIdx !== -1) setSelectedIndex(legalIdx);
    } else if (current === 'work') {
      const workIdx = IconsData.findIndex(item => item.title.toLowerCase() === 'work');
      if (workIdx !== -1) setSelectedIndex(workIdx);
    } else if (!urlSection || current === 'home') {
      setSelectedIndex(0);
    }
  }, [pathname, searchParams, reduxSection]);

  const handleIconClick = (data: IconData, index: number) => {
    setSelectedIndex(index);
    if (typeof window === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const stateParam = urlParams.get('state') || sessionStorage.getItem('selectedState') || 'Maharashtra';
    const titleLower = data.title.toLowerCase();
    const sectorList = ['air', 'water', 'food', 'clothes', 'shelter', 'solar', 'education', 'work', 'medical', 'legal'];

    if (sectorList.includes(titleLower)) {
      dispatch(setActiveSection(titleLower));
      router.push(`/projects?state=${encodeURIComponent(stateParam)}&section=${titleLower}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'home') {
      dispatch(setActiveSection('home'));
      if (stateParam) {
        router.push(`/?state=${encodeURIComponent(stateParam)}`);
      } else {
        router.push('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'login') {
      router.push('/login');
    } else if (titleLower === 'district') {
      router.push(`/district?state=${encodeURIComponent(stateParam)}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap sm:flex-nowrap justify-center items-center">
        {IconsData.map((data, index) => {
          const isSelected = selectedIndex === index;
          const isLoginItem = data.title.toLowerCase() === 'login';
          const labelClass = isSelected
            ? 'text-xs font-bold text-blue-600'
            : 'text-xs font-bold text-black';

          if (isLoginItem && loggedUser) {
            const firstLetter = loggedUser.name.trim().charAt(0).toUpperCase() || 'U';
            const firstName = loggedUser.name.trim().split(/\s+/)[0] || loggedUser.name;
            return (
              <div key={index} className="relative flex-grow sm:flex-grow-0">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="cursor-pointer flex flex-col items-center justify-center px-2 py-1 rounded-lg min-h-[64px] sm:min-w-[56px] transition-all duration-300 hover:bg-emerald-50"
                  title={`${loggedUser.name} — Click for account options`}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1b6b3e] text-white text-xs font-extrabold shadow-sm">
                    {firstLetter}
                  </span>
                  <span className="text-xs font-bold text-[#14532d] mt-1 text-center truncate max-w-[68px]">
                    {firstName}
                  </span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-white border border-slate-200 shadow-xl p-3 z-50 text-left">
                    <div className="flex items-center gap-2.5 pb-2.5 border-b border-slate-100">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1b6b3e] text-white text-sm font-extrabold">
                        {firstLetter}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{loggedUser.name}</p>
                        {loggedUser.phone && (
                          <p className="text-[11px] text-slate-500">+91 {loggedUser.phone}</p>
                        )}
                      </div>
                    </div>
                    {loggedUser.loginTime && (
                      <p className="text-[10px] text-slate-500 mt-2">
                        Logged in: {loggedUser.loginTime}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-2.5 w-full py-1.5 px-3 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            );
          }

          return (
            <div
              key={index}
              suppressHydrationWarning
              className={`
               cursor-pointer relative group
               flex flex-col items-center justify-center
               px-2 py-1
               rounded-lg
               min-h-[64px]
               basis-1/4 max-w-[25%]
               sm:basis-auto sm:min-w-[56px] sm:max-w-none sm:flex-grow-0
               transition-all duration-300 ease-in-out
               hover:bg-blue-50
               ${isSelected ? 'bg-blue-50 shadow-sm text-blue-600' : 'text-black'}
     
               flex-grow   
               sm:flex-grow-0 
               max-w-[100%]   
              `}
              onClick={() => handleIconClick(data, index)}
              role="button"
              tabIndex={0}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleIconClick(data, index);
                }
              }}
            >
              <div className={`
                flex items-center justify-center
                p-0 rounded-full
                ${isSelected ? 'bg-black-100' : 'bg-black-50'}
                group-hover:bg-blue-50
                transition-colors duration-300
              `}>
                {data.iconPath}
              </div>
              <span className={`
                ${labelClass}
                mt-1 text-center
                transition-colors duration-300
                truncate max-w-[48px] sm:max-w-[80px]
              `}>
                {data.title}
              </span>
              <span className="
                absolute left-1/2 top-full mt-1 -translate-x-1/2
                px-3 py-1.5 rounded-md bg-[rgba(0,0,0,0.5)] text-white text-xs font-medium
                opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto
                z-50 whitespace-nowrap transition-all duration-200 shadow-lg
                hidden sm:block
              ">
                {data.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
