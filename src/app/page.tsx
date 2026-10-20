'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import Download from '@/app/components/Download';
import FaqSection from '@/app/components/FaqSection';
import Footer from '@/app/components/Footer';
// import Popular from '@/app/components/Popular';
// import Vehicle from '@/app/components/vehicle';
import VideoTravelBlogs from '@/app/components/VideoTravelBlogs';
import EmergencyART from '@/app/components/Emergency-ART';
import Explore from '@/app/components/Explore';
//import Businesspartner from '@/app/components/Businesspartner';
import Appbar from "./components/screens/Appbar";
import Donation from '@/app/components/Donation';
import Reviews from '@/app/components/Reviews';
import Testimonial from '@/app/components/Testimonial';
import SDGGrid from '@/app/components/SDGGrid';
import OutingPlanner from '@/app/components/OutingPlanner';
import Rank from '@/app/components/Rank';
// import SocialMenu from '@/app/components/SocialMenu';
import MapLandingPage from '@/app/components/MapLandingPage';

function MainHomePage() {
  const searchParams = useSearchParams();
  const urlSection = searchParams ? searchParams.get('section') : null;
  const reduxSection = useSelector((state: RootState) => state.section?.activeSection);
  const activeSection = urlSection || reduxSection || 'home';

  // Scroll to top by default on home, but if legal is active, smooth scroll down to Our Projects
  useEffect(() => {
    if (activeSection === 'legal') {
      const timer = setTimeout(() => {
        const el = document.getElementById('our-projects');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 350);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeSection]);

  return (
    <div className="relative z-10 pt-[72px] sm:pt-[76px] overflow-x-hidden bg-[#f2f1f9]">
      <Appbar />
      <div className="w-full aspect-[1280/719] bg-[#f2f1f9] relative overflow-hidden">
        {activeSection === 'shelter' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/shelter.jpg"
              alt="Safe Space. Better Lives. - Shelter"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'clothes' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/clothes.jpg"
              alt="Repair. Reuse. Restore. - Clothes"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'food' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/food-banner.jpg"
              alt="From Farm to Family. - Food"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'water' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/water-banner.jpg"
              alt="Clean Water. Dignified Lives. - Water"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'solar' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/solar.jpg"
              alt="Solar Energy - Empowering Rural Farmers"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'air' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/air.jpg"
              alt="Clean Air. Green Future. - Air"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'education' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/education.jpg"
              alt="Books Today. Leaders Tomorrow. - Education"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'medical' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/medical.png"
              alt="Healthy Mothers. Healthy Futures. - Medical"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'legal' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/legal.jpg"
              alt="Legal Awareness. Empowered Citizens. - Legal"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : activeSection === 'work' ? (
          <div className="relative w-full h-full">
            <Image
              src="/images/work.png"
              alt="Learn Today. Work Tomorrow. - Work"
              fill
              priority
              quality={100}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : (
          <iframe
            src="/ngo-banner-next/assets/menu-below-slider.html"
            title="NGO Banner Next"
            className="absolute inset-0 w-full h-full border-0"
          />
        )}
        {/* Mask any white bleed at iframe bottom */}
        <div className="absolute bottom-0 left-0 w-full h-4 bg-[#f2f1f9]" />
      </div>
      <Rank />
      <OutingPlanner />
      <EmergencyART />
      <Donation />
      {/* <Businesspartner /> */}
      {/* <Vehicle />     */}
      {/* <Popular /> */}
      <SDGGrid />
      <Explore />
      <VideoTravelBlogs />
      <Testimonial />
      <Reviews />
      <FaqSection />
      <Download />
      {/* <SocialMenu /> */}
      <Footer />
    </div>
  );
}

function HomeContent() {
  const searchParams = useSearchParams();
  const state = searchParams ? searchParams.get('state') : null;

  if (state) {
    return <MainHomePage />;
  }

  return <MapLandingPage />;
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-[#F1F5F9]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent" />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
