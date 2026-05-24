import React from 'react';
import { FiTrendingUp, FiActivity, FiSmile, FiCompass, FiClock } from 'react-icons/fi';
import Container from '../components/Container';

export const Features = () => {
  const items = [
    {
      title: 'Premium Equipment',
      desc: 'Latest International Machines',
      icon: FiActivity,
    },
    {
      title: 'Expert Trainers',
      desc: 'Certified & Experienced',
      icon: FiTrendingUp,
    },
    {
      title: 'Nutrition Guidance',
      desc: 'Personalized Diet Plans',
      icon: FiSmile,
    },
    {
      title: 'Luxury Ambience',
      desc: 'Spacious & Modern',
      icon: FiCompass,
    },
    {
      title: 'Flexible Timings',
      desc: 'Open 5 AM to 11 PM',
      icon: FiClock,
    },
  ];

  return (
    <section className="relative z-20 py-8 bg-obsidian border-b border-white/[0.03] select-none">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="flex items-center gap-4 p-4 rounded-sm bg-[#060606] border border-white/[0.03] transition-all duration-500 hover:border-brand-red/35 hover:bg-brand-red/[0.01]"
              >
                <div className="flex items-center justify-center w-9 h-9 rounded-sm border border-brand-red/20 text-brand-red bg-brand-red/5 flex-shrink-0">
                  <Icon size={15} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h4 className="font-display text-[0.72rem] sm:text-[0.75rem] font-black uppercase tracking-wider text-white">
                    {item.title}
                  </h4>
                  <p className="text-[0.625rem] sm:text-[0.65rem] text-white/45 font-medium leading-none">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Features;
