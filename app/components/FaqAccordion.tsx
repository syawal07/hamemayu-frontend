"use client";

import { useState } from 'react';
import { Faq } from '../types/api';

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (!faqs || faqs.length === 0) {
    return <p className="font-mono text-slate-500 dark:text-slate-400">Belum ada data tanya jawab.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      {faqs.map((faq, index) => (
        <div key={faq.id} className="brutal-border bg-white dark:bg-[#0B1426] brutal-shadow transition-all duration-300">
          <button
            onClick={() => toggleFaq(index)}
            className="w-full flex justify-between items-center p-6 text-left group"
          >
            <span className={`text-lg font-bold font-serif transition-colors duration-300 ${activeIndex === index ? 'text-golden-heritage' : 'text-slate-900 dark:text-white group-hover:text-golden-heritage'}`}>
              {faq.question}
            </span>
            <div className={`w-10 h-10 brutal-border flex items-center justify-center transition-colors duration-300 ${activeIndex === index ? 'bg-golden-heritage text-slate-900 border-slate-900 dark:border-golden-heritage' : 'bg-slate-50 dark:bg-[#0F1C35] text-slate-900 dark:text-white group-hover:bg-golden-heritage group-hover:text-slate-900'}`}>
              {activeIndex === index ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
              )}
            </div>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ease-in-out bg-slate-50 dark:bg-[#0F1C35] ${activeIndex === index ? 'max-h-96 opacity-100 border-t-2 border-slate-900 dark:border-golden-heritage' : 'max-h-0 opacity-0'}`}>
            <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed p-6">
              {faq.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}