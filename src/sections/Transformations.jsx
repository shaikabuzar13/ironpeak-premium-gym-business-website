import React, { useRef } from 'react';
import { FiArrowRight, FiArrowLeft, FiActivity, FiTrendingUp } from 'react-icons/fi';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';

export const Transformations = () => {
  const scrollContainerRef = useRef(null);
  
  const stories = [
    {
      metric: '-18KG',
      label: 'WEIGHT LOSS',
      imgBefore: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
      imgAfter: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=300&auto=format&fit=crop',
      icon: FiActivity,
    },
    {
      metric: '+12KG',
      label: 'MUSCLE GAIN',
      imgBefore: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop',
      imgAfter: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=300&auto=format&fit=crop',
      icon: FiTrendingUp,
    },
    {
      metric: '-22KG',
      label: 'WEIGHT LOSS',
      imgBefore: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
      imgAfter: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=300&auto=format&fit=crop',
      icon: FiActivity,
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
    <section id="transformations" className="relative z-20 py-10 md:py-14 bg-[#020202] border-b border-white/[0.03] select-none">
      
      {/* Red ambient backing lights */}
      <div className="absolute top-[20%] left-0 w-[45vw] h-[45vw] rounded-full bg-brand-red opacity-[0.012] blur-[170px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Metrics & Slideshow control */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6 text-left">
            <SectionHeading
              subtitle="TRANSFORMATION STORIES"
              title="REAL PEOPLE."
              titleAccent="REAL RESULTS."
            />
            
            <p className="text-white/50 text-xs sm:text-sm leading-relaxed max-w-[340px] -mt-2">
              No filters. No shortcuts. Just dedication, consistent nutrition, and progressive overload.
            </p>

            <div className="hidden lg:block mt-2">
              <a 
                href="/transformations"
                onClick={(e) => handleNavigatePage('/transformations', e)}
                className="border border-white/10 hover:border-brand-red hover:bg-brand-red/[0.02] px-6 py-3 text-[0.68rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm flex items-center gap-2 group"
              >
                <span>VIEW MORE STORIES</span>
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={12} />
              </a>
            </div>

            {/* Carousel navigation buttons */}
            <div className="hidden lg:flex items-center gap-3.5 mt-2">
              <button 
                onClick={() => handleScroll('left')}
                className="flex items-center justify-center w-9.5 h-9.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 bg-white/[0.01] hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Previous Story"
              >
                <FiArrowLeft size={14} />
              </button>
              <button 
                onClick={() => handleScroll('right')}
                className="flex items-center justify-center w-9.5 h-9.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 bg-white/[0.01] hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Next Story"
              >
                <FiArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: Sliding before-after metrics cards */}
          <div className="lg:col-span-8 w-full overflow-hidden">
            <div 
              ref={scrollContainerRef}
              data-lenis-prevent
              className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory touch-auto"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {stories.map((story, idx) => {
                const Icon = story.icon;
                return (
                  <div
                    key={idx}
                    className="min-w-[280px] sm:min-w-[325px] max-w-[340px] snap-start"
                  >
                    <GlassCard 
                      className="group/card flex flex-col gap-4.5 p-4.5 h-full cursor-pointer border border-white/[0.03]"
                      onClick={(e) => handleNavigatePage('/transformations', e)}
                    >
                      {/* Before / After Dual Image Frame */}
                      <div className="grid grid-cols-2 gap-1 h-56 w-full overflow-hidden rounded-sm bg-obsidian relative border border-white/5">
                        {/* Before Side */}
                        <div className="relative h-full w-full overflow-hidden border-r border-black/25">
                          <img 
                            src={story.imgBefore} 
                            alt="Before"
                            className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover/card:scale-105 pointer-events-none filter grayscale opacity-75"
                          />
                          <div className="absolute inset-0 bg-black/10" />
                          <span className="absolute top-2.5 left-3.5 text-[0.5rem] font-black text-white/55 tracking-wider uppercase leading-none">
                            BEFORE
                          </span>
                        </div>
                        {/* After Side */}
                        <div className="relative h-full w-full overflow-hidden">
                          <img 
                            src={story.imgAfter} 
                            alt="After"
                            className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover/card:scale-105 pointer-events-none"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute top-2.5 right-3.5 text-[0.5rem] font-black text-brand-red tracking-wider uppercase leading-none">
                            AFTER
                          </span>
                        </div>
                      </div>

                      {/* Header details */}
                      <div className="flex items-center justify-between mt-1 px-1">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5">
                            <Icon size={13} className="animate-pulse" />
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="font-display text-base font-black text-white leading-none tracking-tight">
                              {story.metric}
                            </span>
                            <span className="font-display text-[0.55rem] font-extrabold tracking-wider text-white/40 leading-none mt-1.5 uppercase">
                              {story.label}
                            </span>
                          </div>
                        </div>

                        {/* Explore action text links */}
                        <a 
                          href="/transformations"
                          onClick={(e) => handleNavigatePage('/transformations', e)}
                          className="text-[0.625rem] font-black tracking-widest text-white/40 hover:text-brand-red uppercase transition-all duration-300 flex items-center gap-1 leading-none group/link"
                        >
                          <span>EXPLORE</span> 
                          <FiArrowRight size={10} className="transition-transform duration-300 group-hover/link:translate-x-0.5" />
                        </a>
                      </div>

                    </GlassCard>
                  </div>
                );
              })}
            </div>

            {/* Mobile View More Button */}
            <div className="block lg:hidden text-center mt-2 px-1">
              <a 
                href="/transformations"
                onClick={(e) => handleNavigatePage('/transformations', e)}
                className="w-full border border-white/10 hover:border-brand-red hover:bg-brand-red/[0.01] py-3.5 text-[0.7rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm flex items-center justify-center gap-2"
              >
                <span>VIEW MORE STORIES</span>
                <FiArrowRight size={12} />
              </a>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default Transformations;
