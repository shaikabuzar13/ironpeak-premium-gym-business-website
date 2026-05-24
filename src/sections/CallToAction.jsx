import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Container from '../components/Container';

export const CallToAction = () => {
  return (
    <section className="relative z-20 py-8 md:py-12 bg-obsidian select-none">
      <Container>
        {/* Cinematic Widescreen Banner Container */}
        <div className="relative w-full overflow-hidden rounded-sm border border-white/[0.04] bg-[#060606] py-14 px-6 sm:px-10 md:py-18 md:px-16 lg:px-20 min-h-[230px] md:min-h-[270px] flex items-center shadow-[0_0_40px_rgba(200,10,18,0.12)] hover-shine-sweep group">
          
          {/* Battle ropes background athlete */}
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
            {/* Rich gradient masking overlay (fiery crimson mist to black) */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 md:via-black/70 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-10" />
            
            {/* Glowing crimson aura glow in the middle/right */}
            <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[55%] h-[85%] rounded-full bg-brand-red opacity-30 blur-[105px] z-0 animate-pulse-slow" />

            <img 
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
              alt="Battle Ropes Training"
              className="w-full h-full object-cover object-center md:object-right opacity-45 grayscale scale-102 transition-transform duration-[4000ms] group-hover:scale-105 pointer-events-none select-none"
            />
          </div>

          {/* Banner Content Layout */}
          <div className="relative z-20 w-full max-w-[650px] text-left flex flex-col items-start gap-4.5 md:gap-5.5">
            
            <div className="flex flex-col gap-1.5">
              {/* Ready to transform label */}
              <span className="text-[0.6rem] sm:text-xs font-black uppercase tracking-[0.25em] text-brand-red block">
                READY TO TRANSFORM?
              </span>
              
              {/* Widescreen title */}
              <h2 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl font-black uppercase tracking-tight text-white leading-tight mt-1.5 sm:mt-2.5">
                YOUR BEST SELF STARTS HERE
              </h2>
            </div>

            {/* Premium CTA Join Button */}
            <a 
              href="/join"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', '/join');
                window.dispatchEvent(new PopStateEvent('popstate'));
              }}
              className="group flex items-center gap-2 py-3 px-5 sm:py-3.5 sm:px-6 bg-brand-red hover:bg-brand-red-bright text-[0.625rem] sm:text-xs font-black uppercase tracking-[0.18em] text-white transition-all duration-300 rounded-sm shadow-red-glow hover:shadow-red-glow-strong"
            >
              <span>JOIN IRONPEAK TODAY</span>
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={13} />
            </a>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default CallToAction;
