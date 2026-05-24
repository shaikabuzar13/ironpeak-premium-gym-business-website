import React, { useRef } from 'react';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';

export const Trainers = () => {
  const scrollContainerRef = useRef(null);

  const trainers = [
    {
      name: 'ARJUN REDDY',
      role: 'STRENGTH COACH',
      img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'PRIYA SHARMA',
      role: 'NUTRITION SPECIALIST',
      img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'VIKRAM SINGH',
      role: 'TRANSFORMATION COACH',
      img: 'https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'YASH RATHORE',
      role: 'YOGA & WELLNESS COACH',
      img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop',
    },
  ];

  const handleScroll = (dir) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = 300;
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
    <section id="trainers" className="relative z-20 py-10 md:py-14 bg-obsidian border-b border-white/[0.03] select-none">
      
      {/* Background ambient red light node */}
      <div className="absolute top-[10%] left-0 w-[45vw] h-[45vw] rounded-full bg-brand-red opacity-[0.012] blur-[180px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Title and text */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6 text-left">
            <SectionHeading
              subtitle="OUR EXPERTS"
              title="ELITE TRAINERS"
              titleAccent="DEDICATED TO YOU"
            />
            <p className="text-white/50 text-xs sm:text-sm leading-relaxed max-w-[340px] -mt-2">
              Learn from world-class certified elite coaches dedicated to engineering your bespoke transformation paths.
            </p>
            
            <div className="hidden lg:block mt-2">
              <a 
                href="/trainers"
                onClick={(e) => handleNavigatePage('/trainers', e)}
                className="border border-white/10 hover:border-brand-red hover:bg-brand-red/[0.02] px-6 py-3 text-[0.68rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm flex items-center gap-2 group"
              >
                <span>VIEW ALL TRAINERS</span>
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={12} />
              </a>
            </div>

            {/* Carousel controllers */}
            <div className="hidden lg:flex items-center gap-3.5 mt-2">
              <button 
                onClick={() => handleScroll('left')}
                className="flex items-center justify-center w-9.5 h-9.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 bg-white/[0.01] hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Previous Trainer"
              >
                <FiArrowLeft size={14} />
              </button>
              <button 
                onClick={() => handleScroll('right')}
                className="flex items-center justify-center w-9.5 h-9.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 bg-white/[0.01] hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Next Trainer"
              >
                <FiArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: Sliding Grid circular cards */}
          <div className="lg:col-span-8 w-full overflow-hidden">
            <div 
              ref={scrollContainerRef}
              data-lenis-prevent
              className="flex gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory touch-auto"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {trainers.map((trainer, idx) => (
                <div
                  key={idx}
                  className="min-w-[190px] sm:min-w-[220px] snap-start flex flex-col items-center text-center group"
                >
                  
                  {/* Concentric Double Circular Glowing Ring */}
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center cursor-pointer">
                    
                    {/* Outer dashed ring that rotates/pulses on hover */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-brand-red/35 scale-102 group-hover:scale-105 group-hover:border-brand-red/60 transition-all duration-700" />
                    
                    {/* Inner glowing border */}
                    <div className="absolute inset-1 rounded-full border border-brand-red/20 group-hover:border-brand-red group-hover:shadow-[0_0_25px_rgba(200,10,18,0.3)] transition-all duration-500 z-10" />

                    {/* Image Circle Frame */}
                    <div className="absolute inset-2 sm:inset-2.5 rounded-full overflow-hidden z-0 bg-obsidian border border-white/5">
                      <img 
                        src={trainer.img} 
                        alt={trainer.name}
                        className="w-full h-full object-cover object-top scale-[1.02] transition-transform duration-700 group-hover:scale-108 pointer-events-none"
                      />
                      {/* Subtle vignette inside circle */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Text details directly underneath circle */}
                  <div className="flex flex-col items-center mt-4">
                    <h4 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-wider text-white group-hover:text-brand-red transition-colors duration-300 leading-none">
                      {trainer.name}
                    </h4>
                    <span className="text-[0.55rem] sm:text-[0.6rem] font-black tracking-[0.1em] text-white/45 mt-2 leading-none uppercase">
                      {trainer.role}
                    </span>
                  </div>

                </div>
              ))}
            </div>

            {/* Mobile View All Button */}
            <div className="block lg:hidden text-center mt-2 px-1">
              <a 
                href="/trainers"
                onClick={(e) => handleNavigatePage('/trainers', e)}
                className="w-full border border-white/10 hover:border-brand-red hover:bg-brand-red/[0.01] py-3.5 text-[0.7rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm flex items-center justify-center gap-2"
              >
                <span>VIEW ALL TRAINERS</span>
                <FiArrowRight size={12} />
              </a>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default Trainers;
