import React, { useState } from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiActivity, FiTarget, FiHeart, FiAnchor, FiTrendingUp, FiSmile, FiCompass, FiAward, FiUsers, FiUserCheck, FiClock, FiSearch } from 'react-icons/fi';

const allProgramsData = [
  {
    title: 'Strength Training',
    desc: 'Build functional muscle, increase bone density and optimize lifting mechanics with progressive overload blocks.',
    duration: '12 Weeks',
    difficulty: 'Intermediate',
    benefits: 'Muscle Hypertrophy, Bone Density, Joint Stability',
    img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop',
    icon: FiActivity,
  },
  {
    title: 'Fat Loss',
    desc: 'High metabolic rate exercises combined with sustainable fat burning and personalized caloric guidance.',
    duration: '8 Weeks',
    difficulty: 'Beginner to Advanced',
    benefits: 'Caloric Deficit, Cardiovascular Endurance, Lean Mass Preservation',
    img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
    icon: FiTarget,
  },
  {
    title: 'HIIT & Conditioning',
    desc: 'Boost rapid cardiovascular recovery, full anaerobic stamina, and maximize metabolic afterburn effects.',
    duration: '6 Weeks',
    difficulty: 'Advanced',
    benefits: 'VO2 Max Improvement, Metabolic Rate Boost, Stamina Enhancement',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    icon: FiHeart,
  },
  {
    title: 'Yoga & Mobility',
    desc: 'Extend joint flexibility, structural balance, deep core strength, and reduce daily muscle stress.',
    duration: 'Ongoing',
    difficulty: 'All Levels',
    benefits: 'Flexibility, Core Strength, Stress Reduction, Joint Health',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
    icon: FiAnchor,
  },
  {
    title: 'Muscle Building',
    desc: 'Optimize clean muscle hypertrophy through highly specialized, structured progressive load blocks.',
    duration: '16 Weeks',
    difficulty: 'Intermediate to Advanced',
    benefits: 'Sarcoplasmic Hypertrophy, Max Force Output, Structural Density',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
    icon: FiTrendingUp,
  },
  {
    title: 'Functional Fitness',
    desc: 'Re-engineer core athletic stability and multi-joint kinetic movements to make daily motions effortless.',
    duration: '10 Weeks',
    difficulty: 'Beginner to Intermediate',
    benefits: 'Kinetic Coordination, Core Power, Postural Correctness',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    icon: FiCompass,
  },
  {
    title: 'Athletic Performance',
    desc: 'Elite plyometrics, speed agility drills, and explosive power training systems for competitive athletes.',
    duration: '12 Weeks',
    difficulty: 'Elite',
    benefits: 'Explosiveness, Agility Speed, Reactive Strength Index',
    img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=600&auto=format&fit=crop',
    icon: FiAward,
  },
  {
    title: 'Personal Training',
    desc: 'Bespoke one-on-one sessions engineered specifically to your exact biological metrics and targets.',
    duration: 'Tailored',
    difficulty: 'Customized',
    benefits: 'Direct Expert Monitoring, Bespoke Planning, Rapid Adaptations',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop',
    icon: FiUserCheck,
  },
  {
    title: 'Senior Fitness',
    desc: 'Low-impact muscle maintenance, balance recovery, and skeletal health preservation for longevity.',
    duration: 'Ongoing',
    difficulty: 'Gentle',
    benefits: 'Balance Preservation, Joint Fluidity, Cardiac Fitness',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop',
    icon: FiSmile,
  },
  {
    title: "Women's Fitness",
    desc: 'Specialized hormone balancing strength programs, deep core coordination, and lower body design.',
    duration: '8 Weeks',
    difficulty: 'All Levels',
    benefits: 'Hormonal Alignment, Glute & Core Toning, Functional Power',
    img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop',
    icon: FiUsers,
  },
];

export const ProgramsPage = () => {
  const [search, setSearch] = useState('');

  const filteredPrograms = allProgramsData.filter(prog => 
    prog.title.toLowerCase().includes(search.toLowerCase()) || 
    prog.desc.toLowerCase().includes(search.toLowerCase())
  );

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen bg-obsidian flex flex-col justify-between pt-20">
      <Header />

      {/* Cinematic Hero */}
      <section className="relative py-12 md:py-20 bg-obsidian overflow-hidden select-none border-b border-white/[0.03]">
        <div className="absolute top-[20%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-red/10 blur-[130px] z-0 pointer-events-none" />
        <Container className="relative z-10 text-left flex flex-col gap-6">
          <SectionHeading
            subtitle="ELITE CATALOG"
            title="OUR PREMIUM"
            titleAccent="FITNESS PROGRAMS"
          />
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-semibold">
            Explore our curated catalog of elite science-backed fitness systems. Built for results.
          </p>

          {/* Search Box */}
          <div className="relative w-full max-w-[400px] mt-2">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={15} />
            <input 
              type="text" 
              placeholder="Search fitness programs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3 pl-11 pr-4 text-xs text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors"
            />
          </div>
        </Container>
      </section>

      {/* Programs Grid Catalog */}
      <section className="relative py-10 md:py-14 bg-obsidian select-none">
        <Container>
          {filteredPrograms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((prog, idx) => {
                const Icon = prog.icon;
                return (
                  <GlassCard 
                    key={idx} 
                    hoverEffect={true} 
                    className="flex flex-col justify-between p-5 h-full border border-white/[0.03] text-left"
                  >
                    {/* Visual Cover image */}
                    <div className="relative h-48 w-full overflow-hidden rounded-sm bg-obsidian border border-white/5 mb-4">
                      <img 
                        src={prog.img} 
                        alt={prog.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-105 pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                      
                      {/* Floating Icon Overlay */}
                      <div className="absolute bottom-3.5 left-3.5 flex items-center justify-center w-8.5 h-8.5 rounded-sm border border-brand-red/30 text-white bg-brand-red shadow-red-glow">
                        <Icon size={14} />
                      </div>
                    </div>

                    {/* Metadata Detail Row */}
                    <div className="flex items-center gap-3.5 text-[0.6rem] font-black tracking-widest text-brand-red uppercase mb-2">
                      <div className="flex items-center gap-1.5">
                        <FiClock size={11} />
                        <span>{prog.duration}</span>
                      </div>
                      <span>|</span>
                      <span>{prog.difficulty}</span>
                    </div>

                    {/* Description Details */}
                    <div className="flex flex-col gap-2.5 mb-5 flex-grow">
                      <h3 className="font-display text-[0.95rem] sm:text-base font-black uppercase text-white group-hover/card:text-brand-red transition-colors duration-300">
                        {prog.title}
                      </h3>
                      <p className="text-[0.68rem] sm:text-xs text-white/50 leading-relaxed font-semibold">
                        {prog.desc}
                      </p>
                      
                      {/* Highlighted core benefits */}
                      <div className="mt-2.5 p-2.5 rounded-sm bg-brand-red/5 border border-brand-red/10">
                        <span className="text-[0.5rem] font-black uppercase tracking-widest text-brand-red block mb-0.5">TARGET BENEFITS</span>
                        <span className="text-[0.6rem] font-bold text-white/70 block leading-tight">{prog.benefits}</span>
                      </div>
                    </div>

                    {/* CTA Join Redirect */}
                    <a 
                      href="/join" 
                      onClick={(e) => handleNavigatePage(`/join?program=${encodeURIComponent(prog.title)}`, e)}
                      className="w-full text-center py-3 bg-brand-red hover:bg-brand-red-bright text-[0.68rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm hover:shadow-[0_0_15px_rgba(200,10,18,0.2)] block"
                    >
                      JOIN PROGRAM NOW
                    </a>
                  </GlassCard>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-white/40 text-xs uppercase tracking-widest">No programs matching your search criteria.</p>
            </div>
          )}
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default ProgramsPage;
