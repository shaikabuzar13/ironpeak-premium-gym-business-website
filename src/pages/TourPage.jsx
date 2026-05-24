import React, { useState } from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiCompass, FiEye, FiGrid, FiChevronRight } from 'react-icons/fi';

const blueprintZones = [
  {
    id: 'cardio',
    name: 'Cardio Elite Deck',
    machines: '14 Treadmills, 6 Ellipticals, 4 Assault Bikes',
    area: '4,000 Sq Ft',
    desc: 'Widescreen front windows overlooking the city. Fully equipped with dynamic heart-rate telemetry monitors.',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'strength',
    name: 'Heavy Plate Loading Strength Arena',
    machines: 'Hammer Strength Plate Loaded Stacks, Dumbbells up to 60KG, 6 Power Racks',
    area: '8,000 Sq Ft',
    desc: 'Built with elite performance rubber flooring and high-end sound isolation barriers.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'functional',
    name: 'Functional Turf & Combat Boxing Ring',
    machines: 'Synthetic Sled Turf Tracks, Boxing Rings, Competition Kettlebells',
    area: '5,000 Sq Ft',
    desc: 'High-energy cross training zone equipped with customized weight sleds and pull-up cages.',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'recovery',
    name: 'Locker Rooms & Steam Sauna Recovery',
    machines: 'Dry Finnish Steam Saunas, Cryotherapy Cold Plunges',
    area: '3,000 Sq Ft',
    desc: 'Fully lockable digital drawers, luxury rainfall showers, and customized protein shake bars.',
    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
  },
];

export const TourPage = () => {
  const [selectedZone, setSelectedZone] = useState('strength');

  const activeZoneData = blueprintZones.find(z => z.id === selectedZone);

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen bg-obsidian flex flex-col justify-between pt-20">
      <Header />

      {/* Fullscreen Hero Cover */}
      <section className="relative h-[65vh] w-full flex items-center justify-start overflow-hidden select-none border-b border-white/[0.04]">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 md:via-black/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian z-10" />
        
        {/* Glowing aura */}
        <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[50%] h-[80%] rounded-full bg-brand-red opacity-20 blur-[120px] z-0 animate-pulse-slow" />
        
        <img 
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover opacity-45 filter grayscale"
          alt="Virtual Cover"
        />

        <Container className="relative z-20 text-left flex flex-col items-start gap-4">
          <SectionHeading
            subtitle="IMMERSIVE EXPLORATION"
            title="360° CINEMATIC"
            titleAccent="VIRTUAL TOUR"
          />
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-semibold">
            Interact with our facility design blueprint. Explore strength zones, premium machines, and elite recovery suites.
          </p>
        </Container>
      </section>

      {/* Interactive Blueprint Section */}
      <section className="relative py-10 md:py-14 bg-obsidian select-none">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Interactive Map Selection (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-3.5 text-left justify-center">
              <h3 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-widest text-white border-b border-white/[0.04] pb-2 mb-2">
                GYM MAP BLUEPRINT
              </h3>
              
              {blueprintZones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone.id)}
                  className={`p-4 rounded-sm border text-left flex items-center justify-between transition-all duration-300 cursor-pointer ${
                    selectedZone === zone.id 
                      ? 'bg-brand-red/10 border-brand-red text-white shadow-red-glow' 
                      : 'bg-[#060606] border-white/5 text-white/50 hover:text-white hover:border-white/10'
                  }`}
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[0.55rem] font-extrabold tracking-widest uppercase leading-none opacity-55">ZONE {zone.id.toUpperCase()}</span>
                    <span className="font-display text-xs sm:text-sm font-black uppercase tracking-wide mt-1 leading-none">{zone.name}</span>
                  </div>
                  <FiChevronRight size={14} className={selectedZone === zone.id ? 'text-brand-red translate-x-1 transition-transform' : 'opacity-30'} />
                </button>
              ))}
            </div>

            {/* Right Column: Dynamic Zone Visualizer Card (lg:col-span-7) */}
            <div className="lg:col-span-7 flex-grow">
              <GlassCard className="flex flex-col justify-between p-5.5 h-full border border-white/[0.03] text-left" hoverEffect={false}>
                
                {/* Visual Viewport window */}
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-sm bg-obsidian border border-white/5 mb-4 group">
                  <img 
                    src={activeZoneData.img} 
                    alt={activeZoneData.name}
                    className="w-full h-full object-cover filter grayscale contrast-125 opacity-40 transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none z-10" />
                  
                  {/* Glowing Compass */}
                  <div className="absolute top-4 left-4 flex items-center justify-center w-9 h-9 rounded-full bg-brand-red border border-white/10 text-white shadow-red-glow">
                    <FiCompass size={15} className="animate-spin-slow" />
                  </div>
                  
                  {/* Floating badge details */}
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-[0.55rem] font-black uppercase tracking-widest text-brand-red">IMMERSIVE PERSPECTIVE</span>
                    <h4 className="font-display text-sm sm:text-base font-black uppercase text-white mt-1 leading-none">
                      {activeZoneData.name}
                    </h4>
                  </div>
                </div>

                {/* Details layout description */}
                <div className="flex flex-col gap-3 flex-grow">
                  <div className="grid grid-cols-2 gap-4 border-b border-white/[0.04] pb-3 text-left">
                    <div className="flex flex-col gap-1">
                      <span className="text-[0.5rem] font-black uppercase tracking-widest text-white/35">NET COVERAGE</span>
                      <span className="text-xs text-white font-bold leading-none">{activeZoneData.area}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[0.5rem] font-black uppercase tracking-widest text-white/35">TARGET EQUIPMENT</span>
                      <span className="text-xs text-white font-bold leading-none">{activeZoneData.area.includes('Cardio') ? 'International Deck' : 'Master Selectorized'}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col text-left mt-1.5">
                    <span className="text-[0.5rem] font-black uppercase tracking-widest text-white/35">EQUIPMENT SPECS</span>
                    <span className="text-xs text-white/70 font-semibold mt-1 leading-relaxed">{activeZoneData.machines}</span>
                  </div>

                  <p className="text-xs text-white/50 leading-relaxed font-semibold mt-2.5">
                    {activeZoneData.desc}
                  </p>
                </div>

                {/* Simulated Panoramic controls */}
                <div className="flex justify-between items-center mt-5 pt-3.5 border-t border-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <FiEye className="text-brand-red animate-pulse" size={13} />
                    <span className="text-[0.625rem] font-black tracking-widest text-brand-red uppercase">BIOMETRIC PANORAMA READY</span>
                  </div>
                  <button 
                    onClick={() => alert(`Launching live immersive panorama lens for: ${activeZoneData.name}...`)}
                    className="py-2.5 px-4 bg-brand-red hover:bg-brand-red-bright text-[0.65rem] font-black tracking-widest text-white uppercase transition-all rounded-sm cursor-pointer"
                  >
                    LAUNCH LENS
                  </button>
                </div>

              </GlassCard>
            </div>

          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default TourPage;
