import React from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiInstagram, FiFacebook, FiYoutube, FiPhone, FiCheck, FiAward } from 'react-icons/fi';

const allTrainersData = [
  {
    name: 'Arjun Reddy',
    role: 'HEAD STRENGTH COACH',
    experience: '8+ Years',
    certifications: 'ACSM Certified, ISSA Master Trainer, CSCS (Strength & Conditioning)',
    specialty: 'Powerlifting, Functional Strength, Muscle Hypertrophy',
    achievements: 'Coached 500+ Transformations, 3 National Powerlifting Athletes',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop',
    socials: { instagram: '#', facebook: '#', youtube: '#' },
  },
  {
    name: 'Priya Sharma',
    role: 'ELITE NUTRITION SPECIALIST',
    experience: '6 Years',
    certifications: 'B.Sc. Nutrition & Dietetics, Precision Nutrition Level 2, ISSN Sports Nutritionist',
    specialty: 'Fat Loss Diet Design, Bio-chemical Calorie Balancing, Muscle Recomp',
    achievements: 'Engineered nutrition blocks for 400+ active transformations',
    img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop',
    socials: { instagram: '#', facebook: '#', youtube: '#' },
  },
  {
    name: 'Vikram Singh',
    role: 'TRANSFORMATION COACH',
    experience: '10+ Years',
    certifications: 'NASM Performance Enhancement Specialist (PES), ISSA Sports Nutrition',
    specialty: 'Severe Obesity Reversals, Bodybuilding Preps, Body Recomposition',
    achievements: 'Created 300+ dramatic body transformations in AP',
    img: 'https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?q=80&w=600&auto=format&fit=crop',
    socials: { instagram: '#', facebook: '#', youtube: '#' },
  },
  {
    name: 'Yash Rathore',
    role: 'YOGA & LONGEVITY COACH',
    experience: '7 Years',
    certifications: 'RYT-500 Yoga Alliance Certified, functional mobility coach',
    specialty: 'Joint Stability, Stress Reduction Flows, Spinal Longevity, Vinyasa',
    achievements: 'Instructed over 1,000+ classes, wellness consultant',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop',
    socials: { instagram: '#', facebook: '#', youtube: '#' },
  },
];

export const TrainersPage = () => {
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
            subtitle="ELITE COACHING"
            title="MEET THE"
            titleAccent="CHAMPION TRAINERS"
          />
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-semibold">
            Our certified master coaches are here to craft your bespoke transformation path. Elite knowledge, absolute results.
          </p>
        </Container>
      </section>

      {/* Trainers Profiles grid */}
      <section className="relative py-8 md:py-10 bg-obsidian select-none">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {allTrainersData.map((trainer, idx) => (
              <GlassCard 
                key={idx} 
                hoverEffect={true} 
                className="flex flex-col justify-between p-0 border border-white/[0.03] text-left items-stretch overflow-hidden group/card hover:border-brand-red/30 hover:shadow-[0_0_20px_rgba(200,10,18,0.1)] transition-all duration-300 transform hover:-translate-y-1 rounded-sm bg-[#060606] h-full"
              >
                {/* Visual Rectangular Top Frame */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-obsidian border-b border-white/5 shrink-0">
                  
                  {/* Floating role badge */}
                  <div className="absolute top-3.5 left-3.5 bg-brand-red text-white font-display text-[0.52rem] font-black uppercase tracking-[0.2em] py-1 px-2.5 rounded-sm shadow-red-glow z-10 select-none">
                    {trainer.role}
                  </div>

                  {/* High fidelity image cover with hover scale */}
                  <img 
                    src={trainer.img} 
                    alt={trainer.name} 
                    className="w-full h-full object-cover object-top pointer-events-none transition-transform duration-700 group-hover/card:scale-103 filter grayscale contrast-[1.05] brightness-[0.85] group-hover/card:grayscale-0 group-hover/card:brightness-100"
                  />
                  {/* Cinematic vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Trainer details segment - middle */}
                <div className="flex flex-col gap-1 p-5 pb-0 text-left">
                  <span className="text-[0.55rem] font-bold text-brand-red uppercase tracking-[0.25em] leading-none">
                    {trainer.role}
                  </span>
                  <h3 className="font-display text-base font-black uppercase text-white mt-1.5 leading-none tracking-tight group-hover/card:text-brand-red transition-colors duration-300">
                    {trainer.name}
                  </h3>
                  <span className="text-[0.58rem] font-bold text-white/35 uppercase tracking-wider block mt-1 leading-none">
                    {trainer.experience} Experience
                  </span>
                </div>

                {/* Trainer details segment - bottom */}
                <div className="flex flex-col justify-between flex-grow p-5 pt-1 text-left mt-3">
                  
                  {/* Certifications visual metrics bullets */}
                  <div className="flex flex-col gap-2 border-t border-white/[0.04] pt-4 text-[0.68rem] font-semibold text-white/70 leading-relaxed">
                    <div className="flex gap-2 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                      <span><strong>Certifications:</strong> <span className="text-white/60">{trainer.certifications}</span></span>
                    </div>
                    <div className="flex gap-2 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                      <span><strong>Specialties:</strong> <span className="text-white/60">{trainer.specialty}</span></span>
                    </div>
                    <div className="flex gap-2 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                      <span><strong>Track:</strong> <span className="text-white/60">{trainer.achievements}</span></span>
                    </div>
                  </div>

                  {/* Aligned bottom segment */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.04] w-full">
                    {/* Compact Socials list */}
                    <div className="flex items-center gap-1.5">
                      <a href={trainer.socials.instagram} className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 hover:border-brand-red text-white/50 hover:text-brand-red transition-all duration-300 cursor-pointer">
                        <FiInstagram size={11} />
                      </a>
                      <a href={trainer.socials.facebook} className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 hover:border-brand-red text-white/50 hover:text-brand-red transition-all duration-300 cursor-pointer">
                        <FiFacebook size={11} />
                      </a>
                      <a href={trainer.socials.youtube} className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 hover:border-brand-red text-white/50 hover:text-brand-red transition-all duration-300 cursor-pointer">
                        <FiYoutube size={11} />
                      </a>
                    </div>

                    {/* Book Action Button */}
                    <a 
                      href="/join" 
                      onClick={(e) => handleNavigatePage(`/join?trainer=${encodeURIComponent(trainer.name)}`, e)}
                      className="py-2 px-3.5 bg-brand-red hover:bg-brand-red-bright text-[0.625rem] font-black tracking-widest text-white uppercase transition-all duration-300 rounded-sm leading-none hover:shadow-red-glow"
                    >
                      BOOK COACH
                    </a>
                  </div>

                </div>
              </GlassCard>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default TrainersPage;
