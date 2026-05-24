import React from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiTrendingUp, FiActivity, FiUser, FiPlay } from 'react-icons/fi';

const allStoriesData = [
  {
    name: 'Rahul K.',
    metric: '-18KG',
    duration: '16 Weeks',
    label: 'WEIGHT LOSS',
    quote: "IRONPEAK transformed not just my body, but my entire lifestyle. The elite equipment and trainers pushed me past limits I thought were solid.",
    imgBefore: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    imgAfter: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=300&auto=format&fit=crop',
    icon: FiActivity,
  },
  {
    name: 'Arjun S.',
    metric: '+12KG',
    duration: '24 Weeks',
    label: 'MUSCLE GAIN',
    quote: "The personalized coaching and advanced calorimetry gauges allowed me to build 12kg of pure skeletal muscle hypertrophy cleanly.",
    imgBefore: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop',
    imgAfter: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=300&auto=format&fit=crop',
    icon: FiTrendingUp,
  },
  {
    name: 'Sneha R.',
    metric: '-22KG',
    duration: '32 Weeks',
    label: 'WEIGHT LOSS',
    quote: "Consistency, custom macros, and metabolic tracking. Losing 22kg completely re-engineered my cardiovascular endurance and confidence.",
    imgBefore: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    imgAfter: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=300&auto=format&fit=crop',
    icon: FiActivity,
  },
  {
    name: 'Karthik M.',
    metric: '+8KG',
    duration: '12 Weeks',
    label: 'BODY RECOMP',
    quote: "Highly structured strength cycles. My fat percentage dropped from 22% to 12% while packing 8kg of high-density functional power.",
    imgBefore: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    imgAfter: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    icon: FiTrendingUp,
  },
];

export const TransformationsPage = () => {
  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen bg-obsidian flex flex-col justify-between pt-20">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 bg-obsidian overflow-hidden select-none border-b border-white/[0.03]">
        <div className="absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-red/10 blur-[130px] z-0 pointer-events-none" />
        <Container className="relative z-10 text-left flex flex-col gap-6">
          <SectionHeading
            subtitle="TRANSFORMATION GALLERY"
            title="REAL PEOPLE."
            titleAccent="EXTRAORDINARY RESULTS."
          />
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-semibold">
            No shortcuts. No visual filters. Authentic weight changes and body composition milestones from dedicated members.
          </p>
        </Container>
      </section>

      {/* Stats Counter Row */}
      <section className="border-b border-white/[0.04] bg-[#050505] py-5.5 select-none">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center">
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-black text-white">1,200+</span>
              <span className="text-[0.5rem] font-bold text-white/40 tracking-widest uppercase mt-1">TRANSFORMATIONS</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-black text-brand-red">98%</span>
              <span className="text-[0.5rem] font-bold text-white/40 tracking-widest uppercase mt-1">SUCCESS RATE</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-black text-white">14 Tons</span>
              <span className="text-[0.5rem] font-bold text-white/40 tracking-widest uppercase mt-1">TOTAL FAT LOST</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-black text-white">8,500 KG</span>
              <span className="text-[0.5rem] font-bold text-white/40 tracking-widest uppercase mt-1">MUSCLE MASS GAINED</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Transformations Grid Showcase */}
      <section className="relative py-8 md:py-10 bg-obsidian select-none">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Map each story card */}
            {allStoriesData.map((story, idx) => {
              const Icon = story.icon;
              return (
                <GlassCard 
                  key={idx} 
                  hoverEffect={true} 
                  className="flex flex-col md:flex-row gap-0 p-0 border border-white/[0.03] text-left items-stretch overflow-hidden group/card hover:shadow-[0_0_35px_rgba(200,10,18,0.08)] transition-all duration-500 rounded-sm bg-[#060606] h-full"
                >
                  {/* Before / After Dual Image Frame */}
                  <div className="grid grid-cols-2 gap-0.5 h-48 md:h-full w-full md:w-[46%] overflow-hidden bg-obsidian relative border-b md:border-b-0 md:border-r border-white/5 shrink-0 min-h-[220px] md:min-h-full">
                    {/* Before Side */}
                    <div className="relative h-full w-full overflow-hidden">
                      <img 
                        src={story.imgBefore} 
                        alt="Before"
                        className="w-full h-full object-cover filter grayscale contrast-[1.1] brightness-[0.75]"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[0.45rem] font-black text-white/55 tracking-widest bg-black/60 py-0.5 px-2 rounded-sm uppercase">BEFORE</span>
                    </div>
                    {/* After Side */}
                    <div className="relative h-full w-full overflow-hidden">
                      <img 
                        src={story.imgAfter} 
                        alt="After"
                        className="w-full h-full object-cover contrast-[1.1] group-hover/card:scale-102 transition-transform duration-700 pointer-events-none"
                      />
                      <span className="absolute top-2.5 right-2.5 text-[0.45rem] font-black text-brand-red tracking-widest bg-brand-red/10 border border-brand-red/20 py-0.5 px-2 rounded-sm uppercase">AFTER</span>
                    </div>
                  </div>

                  {/* Story descriptions */}
                  <div className="flex flex-col justify-between flex-grow p-5 text-left w-full md:w-[54%]">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-center border-b border-white/[0.04] pb-2">
                        <div className="flex items-center gap-2">
                          <FiUser className="text-brand-red" size={13} />
                          <h4 className="font-display text-sm sm:text-base font-black text-white uppercase tracking-tight">{story.name}</h4>
                        </div>
                        <span className="text-[0.55rem] font-bold text-white/40 tracking-wider uppercase bg-white/5 py-0.5 px-2 rounded-sm">{story.duration}</span>
                      </div>

                      {/* Quote bubble */}
                      <p className="text-[0.68rem] text-white/50 leading-relaxed font-semibold italic mt-2.5 pl-3 border-l border-brand-red/30">
                        "{story.quote}"
                      </p>
                    </div>

                    {/* Stats details & CTA */}
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.04] w-full">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5">
                          <Icon size={12} className="animate-pulse" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-display text-sm sm:text-base font-black text-white leading-none tracking-tight">{story.metric}</span>
                          <span className="text-[0.5rem] font-extrabold text-white/45 tracking-widest mt-1 uppercase leading-none">{story.label}</span>
                        </div>
                      </div>

                      <a 
                        href="/join"
                        onClick={(e) => handleNavigatePage(`/join?goal=${encodeURIComponent(story.label)}`, e)}
                        className="py-2 px-3 bg-brand-red hover:bg-brand-red-bright text-[0.625rem] font-black tracking-widest text-white uppercase transition-all duration-300 rounded-sm leading-none hover:shadow-red-glow"
                      >
                        JOIN STORY
                      </a>
                    </div>
                  </div>
                </GlassCard>
              );
            })}

          </div>

          {/* Cinematic Video Testimonials Placeholder */}
          <div className="w-full mt-10 text-left">
            <h3 className="font-display text-xs sm:text-sm font-black uppercase tracking-widest text-white border-b border-white/[0.04] pb-2 mb-5">
              VIDEO TESTIMONIAL STORIES
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Video card 1 */}
              <GlassCard className="relative p-0 border border-white/5 overflow-hidden group h-44 sm:h-48 flex items-center justify-center rounded-sm bg-obsidian cursor-default" hoverEffect={true}>
                {/* Visual Backdrop */}
                <img 
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover opacity-25 filter grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105" 
                  alt="Deadlift transformation documentary video preview" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none z-10" />
                
                {/* Glowing pulsating red play circle */}
                <button 
                  onClick={() => alert("Launching Rahul's 16-Week Muscle Recomp Video Documentary...")}
                  className="relative z-20 flex items-center justify-center w-11 h-11 rounded-full bg-brand-red text-white transition-transform duration-300 group-hover:scale-110 shadow-red-glow hover:bg-brand-red-bright cursor-pointer focus:outline-none"
                >
                  <div className="absolute -inset-1.5 rounded-full border border-brand-red/35 animate-ping opacity-75" />
                  <FiPlay size={14} className="ml-0.5 fill-current text-white" />
                </button>
                
                {/* Content Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20 text-left flex justify-between items-end">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[0.5rem] font-black uppercase tracking-widest text-brand-red">VIDEO STUDY // 16 WEEKS</span>
                    <h4 className="font-display text-xs sm:text-sm font-black uppercase text-white mt-1 leading-tight max-w-[220px] sm:max-w-[280px]">
                      Rahul's Muscle Recomp Path
                    </h4>
                  </div>
                  <span className="text-[0.5rem] font-bold text-white/40 tracking-wider uppercase border border-white/10 px-2 py-0.5 rounded-sm bg-black/40 shrink-0">4:25 MIN</span>
                </div>
              </GlassCard>

              {/* Video card 2 */}
              <GlassCard className="relative p-0 border border-white/5 overflow-hidden group h-44 sm:h-48 flex items-center justify-center rounded-sm bg-obsidian cursor-default" hoverEffect={true}>
                {/* Visual Backdrop */}
                <img 
                  src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover opacity-25 filter grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105" 
                  alt="Cardiovascular training battle ropes documentary video preview" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none z-10" />
                
                {/* Glowing pulsating red play circle */}
                <button 
                  onClick={() => alert("Launching Sneha's 32-Week Obesity Reversal Video Documentary...")}
                  className="relative z-20 flex items-center justify-center w-11 h-11 rounded-full bg-brand-red text-white transition-transform duration-300 group-hover:scale-110 shadow-red-glow hover:bg-brand-red-bright cursor-pointer focus:outline-none"
                >
                  <div className="absolute -inset-1.5 rounded-full border border-brand-red/35 animate-ping opacity-75" />
                  <FiPlay size={14} className="ml-0.5 fill-current text-white" />
                </button>
                
                {/* Content Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20 text-left flex justify-between items-end">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[0.5rem] font-black uppercase tracking-widest text-brand-red">VIDEO STUDY // 32 WEEKS</span>
                    <h4 className="font-display text-xs sm:text-sm font-black uppercase text-white mt-1 leading-tight max-w-[220px] sm:max-w-[280px]">
                      Sneha's Obesity Reversal Path
                    </h4>
                  </div>
                  <span className="text-[0.5rem] font-bold text-white/40 tracking-wider uppercase border border-white/10 px-2 py-0.5 rounded-sm bg-black/40 shrink-0">6:12 MIN</span>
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

export default TransformationsPage;
