'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const cardData = [
  { title: 'Clean Water Support', image: '/images/water-banner.jpg', buttonText: 'PROJECTS' },
  { title: 'Food Distribution', image: '/images/food-banner.jpg', buttonText: 'PROJECTS' },
  { title: 'Clothes Support', image: '/images/clothes.jpg', buttonText: 'PROJECTS' },
  { title: 'Shelter Support', image: '/images/shelter.jpg', buttonText: 'PROJECTS' },
  { title: 'Education', image: '/images/banner/b2.jpg', buttonText: 'PROJECTS' },
  { title: 'Healthcare Support', image: '/images/banner/b3.jpg', buttonText: 'PROJECTS' },
  { title: 'Elderly Care', image: '/images/oldage1.jpg', buttonText: 'PROJECTS' },
  { title: 'Solar Energy', image: '/images/banner/b5.jpg', buttonText: 'PROJECTS' },
  { title: 'Rural Infrastructure', image: '/images/Infrastr.jpeg', buttonText: 'PROJECTS' },
];

export default function Portfo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const firstChild = container.firstElementChild as HTMLElement;
      if (firstChild) {
        const cardWidth = firstChild.getBoundingClientRect().width;
        const style = window.getComputedStyle(container);
        const gap = parseFloat(style.columnGap || style.gap || '0') || 16;
        const scrollAmount = cardWidth + gap;
        container.scrollBy({
          left: direction === 'left' ? -scrollAmount : scrollAmount,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section className="relative w-full bg-[#f2f1f9] pt-0 pb-4 md:pt-0 md:pb-4">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-indigo-800 mb-4">
        Our Portfolios
      </h2>

      <div className="relative">
        <button suppressHydrationWarning
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100"
        >
          <ChevronLeft size={24} className="text-black" />
        </button>

        <button suppressHydrationWarning
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100"
        >
          <ChevronRight size={24} className="text-black" />
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto scroll-smooth no-scrollbar gap-4 px-4 snap-x snap-mandatory scroll-pl-4 scroll-pr-4"
        >
          {cardData.map((card, index) => (
            <div
              key={index}
              className="relative w-[calc(100vw-32px)] sm:w-[280px] md:w-[300px] flex-shrink-0 group rounded-lg overflow-hidden snap-center"
            >
              <div className="relative w-full aspect-[4/5]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  quality={100}
                  className="object-cover block group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-black/45 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition duration-300 flex flex-col justify-end items-start p-6 text-white">
                  <p className="text-lg font-medium mb-4">{card.title}</p>
                  <button suppressHydrationWarning className="bg-white text-black font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
                    {card.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



// 'use client';

// import React, { useRef } from 'react';
// import Image from 'next/image';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const cardData = [
//   { title: 'Education', image: '/images/banner/b2.jpg', buttonText: 'PROJECTS' },
//   { title: 'Children', image: '/images/banner/b4.jpg', buttonText: 'PROJECTS' },
//   { title: 'Old Age', image: '/images/banner/b3.jpg', buttonText: 'PROJECTS' },
//   { title: 'Electricity & Power', image: '/images/banner/b5.jpg', buttonText: 'PROJECTS' },
//   { title: 'Food & Hunger', image: '/images/rahul1.png', buttonText: 'PROJECTS' },
//   { title: 'Sports', image: '/images/rahul1.png', buttonText: 'PROJECTS' },
//   { title: 'Women Empowerment', image: '/images/rahul1.png', buttonText: 'PROJECTS' },
//   { title: 'Farmers', image: '/images/rahul1.png', buttonText: 'PROJECTS' },
//   { title: 'Medical Help', image: '/images/rahul1.png', buttonText: 'PROJECTS' },
//   { title: 'Memorials', image: '/images/rahul1.png', buttonText: 'PROJECTS' },
//   { title: 'Water', image: '/images/rahul1.png', buttonText: 'PROJECTS' },
//   { title: 'Infrastructure', image: '/images/rahul1.png', buttonText: 'READ MORE' },
//   { title: 'Transportation', image: '/images/rahul1.png', buttonText: 'READ MORE' },
//   { title: 'HUMAN RIGHTS', image: '/images/rahul1.png', buttonText: 'READ MORE' },
//   { title: 'Art & Cultural', image: '/images/rahul1.png', buttonText: 'READ MORE' },
//   { title: 'Wildlife', image: '/images/rahul1.png', buttonText: 'READ MORE' },
//   { title: 'Technology', image: '/images/rahul1.png', buttonText: 'READ MORE' },
//   { title: 'Entrepreneurship', image: '/images/rahul1.png', buttonText: 'READ MORE' },
//   { title: 'Disaster Relief', image: '/images/rahul1.png', buttonText: 'READ MORE' },
// ];

// export default function Portfo() {
//   const scrollRef = useRef<HTMLDivElement>(null);

//   const scroll = (direction: 'left' | 'right') => {
//     if (scrollRef.current) {
//       const { scrollLeft, clientWidth } = scrollRef.current;
//       const scrollAmount = clientWidth;
//       scrollRef.current.scrollTo({
//         left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
//         behavior: 'smooth',
//       });
//     }
//   };

//   return (
//     <section className="relative h-[400px] w-full bg-[#f2f1f9] pb-0">
//       <h2 className="text-3xl sm:text-4xl font-bold text-center text-indigo-800 mb-8">
//         Our Portfolios
//       </h2>

//       <div className="relative">
//         <button suppressHydrationWarning
//           onClick={() => scroll('left')}
//           className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100"
//         >
//           <ChevronLeft size={24} />
//         </button>

//         <button suppressHydrationWarning
//           onClick={() => scroll('right')}
//           className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100"
//         >
//           <ChevronRight size={24} />
//         </button>

//         <div
//           ref={scrollRef}
//           className="flex h-[400px] overflow-x-auto scroll-smooth no-scrollbar"
//         >
//           {cardData.map((card, index) => (
//             <div
//               key={index}
//               className="relative w-[24.7vw] h-full flex-shrink-0 group overflow-hidden transition-all duration-500"
//             >
//               <Image
//                 src={card.image}
//                 alt={card.title}
//                 quality={100}
//                 fill
//                 className="object-cover group-hover:scale-105 transition-transform duration-500 "
//               />
//               <div className="absolute inset-0 bg-black/50 flex flex-col justify-end items-start p-6 text-white">
//                 <p className="text-lg font-medium mb-4">{card.title}</p>
//                 <button suppressHydrationWarning className="bg-white text-black font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
//                   {card.buttonText}
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
