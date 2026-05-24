import React, { useRef } from 'react';
import { FiArrowRight, FiArrowLeft, FiActivity, FiTarget, FiHeart, FiAnchor, FiTrendingUp, FiSmile, FiCompass, FiAward, FiUsers, FiUserCheck } from 'react-icons/fi';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';

export const Programs = () => {
  const scrollContainerRef = useRef(null);

  const programs = [
    {
      title: 'Strength Training',
      desc: 'Build functional muscle, increase bone density and optimize lifting mechanics.',
      img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop',
      icon: FiActivity,
      id: 'strength',
    },
    {
      title: 'Fat Loss',
      desc: 'High metabolic rate exercises combined with sustainable fat burning guidance.',
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
      icon: FiTarget,
      id: 'fat-loss',
    },
    {
      title: 'HIIT & Conditioning',
      desc: 'Boost rapid cardiovascular recovery and high anaerobic stamina.',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
      icon: FiHeart,
      id: 'hiit',
    },
    {
      title: 'Yoga & Mobility',
      desc: 'Extend joint flexibility, structural balance and reduce deep stress.',
      img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
      icon: FiAnchor,
      id: 'yoga',
    },
    {
      title: 'Muscle Building',
      desc: 'Optimize clean muscle hypertrophy through specialized hypertrophy blocks.',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
      icon: FiTrendingUp,
      id: 'muscle',
    },
    {
      title: 'Functional Fitness',
      desc: 'Re-engineer core athletic stability to make daily moves effortless.',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
      icon: FiCompass,
      id: 'functional',
    },
    {
      title: 'Athletic Performance',
      desc: 'Elite plyometrics, speed agility, and explosive power training systems.',
      img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=600&auto=format&fit=crop',
      icon: FiAward,
      id: 'athletic',
    },
    {
      title: 'Personal Training',
      desc: 'Bespoke one-on-one sessions engineered specifically to your exact biological state.',
      img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop',
      icon: FiUserCheck,
      id: 'personal',
    },
    {
      title: 'Senior Fitness',
      desc: 'Low-impact muscle maintenance, balance recovery and skeletal health preservation.',
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop',
      icon: FiSmile,
      id: 'senior',
    },
    {
      title: "Women's Fitness",
      desc: 'Specialized hormone balancing strength programs, core and glute engineering.',
      img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop',
      icon: FiUsers,
      id: 'womens',
    },
  ];

  const handleScroll = (dir) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = 350;
      el.scrollBy({
        left: dir === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section id="programs" className="relative z-20 py-10 md:py-14 bg-obsidian border-b border-white/[0.03] select-none">
      
      {/* Background soft red lighting flare */}
      <div className="absolute top-[20%] right-0 w-[40vw] h-[40vw] rounded-full bg-brand-red opacity-[0.012] blur-[160px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading and copy */}
          <div className="lg:col-span-4 flex flex-col items-start gap-5 text-left">
            <SectionHeading
              subtitle="OUR PROGRAMS"
              title="TRAIN FOR"
              titleAccent="YOUR GOALS"
            />
            <p className="text-white/50 text-xs sm:text-sm leading-relaxed max-w-[340px] -mt-2">
              Science-backed elite training systems designed to engineer absolute physical transformations.
            </p>
            
            <div className="hidden lg:block mt-2">
              <a 
                href="/programs"
                onClick={(e) => handleNavigatePage('/programs', e)}
                className="border border-white/10 hover:border-brand-red hover:bg-brand-red/[0.02] px-6 py-3 text-[0.68rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm flex items-center gap-2 group"
              >
                <span>VIEW ALL PROGRAMS</span>
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={12} />
              </a>
            </div>

            {/* Slide Navigation Buttons */}
            <div className="hidden lg:flex items-center gap-3.5 mt-2">
              <button 
                onClick={() => handleScroll('left')}
                className="flex items-center justify-center w-9.5 h-9.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 bg-white/[0.01] hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Previous Program"
              >
                <FiArrowLeft size={14} />
              </button>
              <button 
                onClick={() => handleScroll('right')}
                className="flex items-center justify-center w-9.5 h-9.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 bg-white/[0.01] hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Next Program"
              >
                <FiArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: Custom Sliding Cards wrapper */}
          <div className="lg:col-span-8 w-full overflow-hidden">
            <div 
              ref={scrollContainerRef}
              data-lenis-prevent
              className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory touch-auto"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {programs.map((prog, idx) => {
                const Icon = prog.icon;
                return (
                  <div
                    key={idx}
                    className="min-w-[270px] sm:min-w-[310px] max-w-[320px] snap-start"
                  >
                    <GlassCard 
                      className="group/card flex flex-col gap-4.5 p-4.5 h-full cursor-pointer border border-white/[0.03]"
                      onClick={(e) => handleNavigatePage(`/join?program=${encodeURIComponent(prog.title)}`, e)}
                    >
                      {/* Image Frame with Zoom Overlay */}
                      <div className="relative h-44 w-full overflow-hidden rounded-sm bg-obsidian border border-white/5">
                        <img 
                          src={prog.img} 
                          alt={prog.title}
                          className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover/card:scale-105 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        
                        {/* Floating Icon Overlay */}
                        <div className="absolute bottom-3.5 left-3.5 flex items-center justify-center w-8.5 h-8.5 rounded-sm border border-brand-red/30 text-white bg-brand-red shadow-red-glow">
                          <Icon size={14} />
                        </div>
                      </div>

                      {/* Info Details */}
                      <div className="flex flex-col gap-2 px-1 text-left">
                        <h3 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-wider text-white group-hover/card:text-brand-red transition-colors duration-300 leading-tight">
                          {prog.title}
                        </h3>
                        <p className="text-[0.65rem] sm:text-xs text-white/45 leading-relaxed font-semibold">
                          {prog.desc}
                        </p>
                      </div>
                    </GlassCard>
                  </div>
                );
              })}
            </div>

            {/* Mobile View All Button */}
            <div className="block lg:hidden text-center mt-2 px-1">
              <a 
                href="/programs"
                onClick={(e) => handleNavigatePage('/programs', e)}
                className="w-full border border-white/10 hover:border-brand-red hover:bg-brand-red/[0.01] py-3.5 text-[0.7rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm flex items-center justify-center gap-2"
              >
                <span>VIEW ALL PROGRAMS</span>
                <FiArrowRight size={12} />
              </a>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default Programs;
