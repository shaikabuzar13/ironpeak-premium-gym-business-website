import React from 'react';

export const Marquee = () => {
  const words = [
    'IRONPEAK FITNESS',
    'BE STRONGER THAN YESTERDAY',
    'ELITE ATHLETIC CLUB',
    'WORLD-CLASS EQUIPMENT',
    'EXPERT NUTRITION COACHING',
    'LUXURY WELLNESS AMBIENCE',
    '24/7 CONCIERGE ACCESS',
  ];

  return (
    <div className="relative z-20 w-full overflow-hidden bg-brand-red py-3 md:py-4 select-none shadow-[0_0_20px_rgba(200,10,18,0.25)] border-t border-b border-brand-red-bright/35 flex">
      <div className="flex gap-16 md:gap-24 items-center shrink-0 animate-marquee whitespace-nowrap pr-16 md:pr-24">
        {words.map((word, idx) => (
          <div key={idx} className="flex items-center gap-4 md:gap-6">
            <span className="font-display text-[0.8rem] sm:text-sm md:text-base font-black tracking-[0.25em] text-white uppercase">
              {word}
            </span>
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white opacity-40 shrink-0" />
          </div>
        ))}
      </div>
      <div className="flex gap-16 md:gap-24 items-center shrink-0 animate-marquee whitespace-nowrap pr-16 md:pr-24" aria-hidden="true">
        {words.map((word, idx) => (
          <div key={`dup-${idx}`} className="flex items-center gap-4 md:gap-6">
            <span className="font-display text-[0.8rem] sm:text-sm md:text-base font-black tracking-[0.25em] text-white uppercase">
              {word}
            </span>
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white opacity-40 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
