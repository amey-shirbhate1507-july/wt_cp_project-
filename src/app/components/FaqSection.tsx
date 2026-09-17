'use client';

import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqData = [
  {
    question: 'What is Sanjivani National Party?',
    answer:
      'Sanjivani National Party is a political organization working to serve citizens and contribute towards the development and welfare of the nation.',
  },
  {
    question: 'How can I become a member?',
    answer:
      'You can become a member by registering through the official membership section of the Sanjivani National Party website.',
  },
  {
    question: 'How can I volunteer?',
    answer:
      'You can volunteer by registering through our volunteer section and joining our activities and initiatives.',
  },
  {
    question: 'How can I donate to the party?',
    answer:
      'You can make a donation through the official donation section of the Sanjivani National Party website.',
  },
  {
    question: 'How can I contact the party?',
    answer:
      'You can contact Sanjivani National Party through the Party Help Desk section available on our website.',
  },
  {
    question: 'Where can I find party news and events?',
    answer:
      'You can find the latest party news, announcements, and upcoming events in the News and Events sections of our website.',
  },
  {
    question: 'How can I join the organization?',
    answer:
      'You can join the organization by registering through the appropriate membership or organization section on our website.',
  },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);

    checkMobile();

    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

type FaqItemProps = {
  item: {
    question: string;
    answer: string;
  };
  index: number;
  isOpen: boolean;
  toggle: () => void;
};

const FaqItem = memo(
  ({ item, index, isOpen, toggle }: FaqItemProps) => {
    return (
      <motion.div
        layout
        initial={false}
        className="mb-6 bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg transition duration-300"
      >
        <button suppressHydrationWarning
          onClick={toggle}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${index}`}
          id={`faq-question-${index}`}
          className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-indigo-50 rounded-2xl transition"
        >
          <span className="text-gray-900 font-medium text-lg">
            {item.question}
          </span>

          {isOpen ? (
            <Minus className="text-indigo-600" />
          ) : (
            <Plus className="text-indigo-600" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden px-6 pb-5 text-gray-600 text-sm"
            >
              <div>{item.answer}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }
);

FaqItem.displayName = 'FaqItem';

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isMobile = useIsMobile();

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Show only 3 FAQs on mobile, all FAQs on desktop
  const faqsToShow = isMobile ? faqData.slice(0, 3) : faqData;

  return (
    <section className="bg-[#f2f1f9] pt-0 pb-2 px-5 md:px-10">

      <h2 className="text-2xl sm:text-3xl font-bold text-center text-indigo-800 mb-6">
        Frequently Asked Questions
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
        {faqsToShow.map((item, index) => (
          <FaqItem
            key={index}
            item={item}
            index={index}
            isOpen={openIndex === index}
            toggle={() => toggleFAQ(index)}
          />
        ))}
      </div>

    </section>
  );
};

export default FaqSection;