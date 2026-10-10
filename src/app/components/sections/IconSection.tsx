"use client"

import React, { ReactElement, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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

export default function IconSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const reduxSection = useSelector((state: RootState) => state.section?.activeSection);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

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

  // Sync selected index based on active section param or Redux state
  useEffect(() => {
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
  }, [searchParams, reduxSection]);

  const handleIconClick = (data: IconData, index: number) => {
    setSelectedIndex(index);
    if (typeof window === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const stateParam = urlParams.get('state') || sessionStorage.getItem('selectedState') || 'Maharashtra';
    const titleLower = data.title.toLowerCase();

    if (titleLower === 'shelter') {
      dispatch(setActiveSection('shelter'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=shelter`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'clothes') {
      dispatch(setActiveSection('clothes'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=clothes`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'food') {
      dispatch(setActiveSection('food'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=food`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'water') {
      dispatch(setActiveSection('water'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=water`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'solar') {
      dispatch(setActiveSection('solar'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=solar`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'air') {
      dispatch(setActiveSection('air'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=air`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'education') {
      dispatch(setActiveSection('education'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=education`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'medical') {
      dispatch(setActiveSection('medical'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=medical`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'legal') {
      dispatch(setActiveSection('legal'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=legal`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (titleLower === 'work') {
      dispatch(setActiveSection('work'));
      router.push(`/?state=${encodeURIComponent(stateParam)}&section=work`);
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
    } else if (titleLower === 'district' && stateParam?.toLowerCase() === 'maharashtra') {
      if (window.location.pathname === '/district') {
        window.location.reload();
      } else {
        router.push('/district');
      }
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap sm:flex-nowrap justify-center items-center">
        {IconsData.map((data, index) => {
          const isSelected = selectedIndex === index;
          const labelClass = isSelected
            ? 'text-xs font-bold text-blue-600'
            : 'text-xs font-bold text-black';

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
