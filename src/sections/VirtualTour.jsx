import React, { useState } from 'react';
import { FiCompass, FiEye, FiGrid, FiTrendingUp } from 'react-icons/fi';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';

export const VirtualTour = () => {
  const [activeZone, setActiveZone] = useState('strength');

  const zones = {
    cardio: {
      title: 'CARDIO ZONE',
      desc: 'Equipped with 14 high-performance international treadmills, 6 custom elliptical runners, and dynamic heart-rate synced dashboards.',
      x: '25%',
      y: '55%',
    },
    strength: {
      title: 'STRENGTH ZONE',
      desc: 'Features custom dumbbells up to 60kg, 6 massive power racks, and international Hammer Strength selectorized plate load stacks.',
      x: '50%',
      y: '30%',
    },
    functional: {
      title: 'FUNCTIONAL ZONE',
      desc: 'Houses synthetic turf sled tracks, combat boxing rings, professional competition kettlebells, and heavy battling ropes.',
      x: '75%',
      y: '60%',
    },
  };

  const galleryItems = [
    {
      title: 'PREMIUM EQUIPMENT',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=500&auto=format&fit=crop',
    },
    {
      title: 'STRENGTH AREA',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=500&auto=format&fit=crop',
    },
    {
      title: 'CARDIO SECTION',
      img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=500&auto=format&fit=crop',
    },
    {
      title: 'LOCKER ROOMS',
      img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=500&auto=format&fit=crop',
    },
    {
      title: 'SHOWER AREA',
      img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=500&auto=format&fit=crop',
    },
  ];

  return (
    <section id="virtual-tour" className="relative z-20 py-10 md:py-14 bg-obsidian border-b border-white/[0.03] select-none">
      
      <Container>
        {/* TOP ROW: Title & Hotspot Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Headings, description, CTAs, and active zone info */}
          <div className="lg:col-span-5 flex flex-col items-start gap-5 text-left">
            <SectionHeading
              subtitle="INSIDE OUR WORLD"
              title="EXPLORE OUR GYM LIKE NEVER BEFORE."
            />
            
            <p className="text-white/50 text-xs sm:text-sm leading-relaxed max-w-[380px] -mt-2">
              State-of-the-art visual architecture. World-class luxury design. Step inside to explore.
            </p>

            <div className="flex flex-row gap-3.5 w-full sm:w-auto mt-2">
              <a 
                href="/tour"
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState(null, '', '/tour');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                }}
                className="bg-brand-red hover:bg-brand-red-bright text-[0.75rem] font-black tracking-[0.2em] text-white uppercase px-6 py-3.5 transition-all duration-300 rounded-sm hover:shadow-[0_0_20px_rgba(200,10,18,0.4)] flex items-center justify-center gap-2.5 group"
              >
                <span>START 360° TOUR</span>
                <span className="w-5 h-5 rounded-full bg-black/35 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform duration-300">
                  <FiCompass size={9} className="animate-spin-slow text-white" />
                </span>
              </a>
            </div>

            {/* Area Stats under description */}
            <div className="grid grid-cols-3 gap-3 w-full border-t border-b border-white/[0.04] py-4.5 mt-4">
              <div className="flex flex-row items-center gap-2">
                <div className="flex items-center justify-center w-7 h-7 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5 flex-shrink-0">
                  <FiGrid size={12} />
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-xs sm:text-sm font-black text-white leading-none">20,000+</span>
                  <span className="text-[0.45rem] font-bold text-white/40 tracking-wider uppercase mt-1 leading-none">SQ FT AREA</span>
                </div>
              </div>

              <div className="flex flex-row items-center gap-2">
                <div className="flex items-center justify-center w-7 h-7 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5 flex-shrink-0">
                  <FiTrendingUp size={12} />
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-xs sm:text-sm font-black text-white leading-none">100+</span>
                  <span className="text-[0.45rem] font-bold text-white/40 tracking-wider uppercase mt-1 leading-none">MACHINES</span>
                </div>
              </div>

              <div className="flex flex-row items-center gap-2">
                <div className="flex items-center justify-center w-7 h-7 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5 flex-shrink-0">
                  <FiEye size={12} />
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-xs sm:text-sm font-black text-white leading-none">5</span>
                  <span className="text-[0.45rem] font-bold text-white/40 tracking-wider uppercase mt-1 leading-none">ZONES</span>
                </div>
              </div>
            </div>

            {/* Active zone description banner */}
            <div className="w-full p-4.5 rounded-sm glass-premium border border-white/[0.03] mt-2">
              <div className="flex items-center gap-2 text-brand-red text-left">
                <FiCompass size={14} className="animate-spin-slow" />
                <span className="font-display text-[0.65rem] sm:text-[0.7rem] font-black uppercase tracking-widest text-white">
                  Active Area: {zones[activeZone].title}
                </span>
              </div>
              <p className="text-[0.65rem] sm:text-xs text-white/50 leading-relaxed font-semibold mt-2.5 text-left">
                {zones[activeZone].desc}
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive hotspot layout backdrop */}
          <div className="lg:col-span-7 relative w-full h-[290px] sm:h-[360px] lg:h-[420px] rounded-sm overflow-hidden border border-white/[0.04] bg-[#070707] shadow-2xl group">
            
            {/* Gym panorama layout */}
            <img 
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop"
              alt="Gym Panorama Interior"
              className="w-full h-full object-cover opacity-35 filter grayscale contrast-125 select-none pointer-events-none transition-transform duration-1000 group-hover:scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent pointer-events-none" />

            {/* Dynamic hotspot pins */}
            {Object.keys(zones).map((key) => {
              const zone = zones[key];
              const isActive = activeZone === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveZone(key)}
                  className="absolute group/pin focus:outline-none cursor-pointer"
                  style={{ left: zone.x, top: zone.y }}
                >
                  {/* Ping ripple effect */}
                  <span className={`absolute -inset-3.5 rounded-full bg-brand-red opacity-50 ${
                    isActive ? 'animate-ping' : 'group-hover/pin:animate-ping'
                  }`} />
                  
                  {/* Solid pin core */}
                  <span className={`w-3.5 h-3.5 rounded-full border border-white block transition-transform duration-300 relative ${
                    isActive ? 'bg-brand-red scale-110 shadow-red-glow-strong' : 'bg-brand-red/50 hover:bg-brand-red scale-100'
                  }`} />

                  {/* Hotspot indicator tag label */}
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 bg-[#09090a]/90 backdrop-blur-md border border-white/10 text-white font-display text-[0.5rem] font-extrabold uppercase tracking-wider py-1 px-2 rounded-sm whitespace-nowrap opacity-100 transition-opacity duration-300 shadow-md">
                    {zone.title}
                  </span>
                </button>
              );
            })}
          </div>

        </div>

        {/* BOTTOM ROW: Horizontal Gallery Cards Slider */}
        <div className="w-full border-t border-white/[0.04] pt-8 mt-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {galleryItems.map((item, idx) => (
              <GlassCard 
                key={idx}
                hoverEffect={true}
                className="flex flex-col gap-2.5 p-2.5 rounded-sm border border-white/[0.03]"
              >
                {/* Visual Thumbnail */}
                <div className="relative h-24 w-full overflow-hidden rounded-sm bg-obsidian border border-white/5">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent pointer-events-none" />
                </div>
                {/* Title */}
                <span className="font-display text-[0.62rem] sm:text-[0.65rem] font-black uppercase tracking-wider text-white text-center leading-none mt-1 group-hover:text-brand-red transition-colors duration-300">
                  {item.title}
                </span>
              </GlassCard>
            ))}
          </div>
        </div>

      </Container>
    </section>
  );
};

export default VirtualTour;
