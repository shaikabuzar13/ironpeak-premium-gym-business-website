import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiUsers, FiTrendingUp, FiCalendar, FiBriefcase, FiAward } from 'react-icons/fi';
import Container from '../components/Container';

// Custom Count-Up Animation Component for high-performance visual states
const AnimatedCounter = ({ value, duration = 1800 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = parseInt(value.replace(/[^0-9]/g, ''), 10);
    if (isNaN(target)) {
      setCount(0);
      return;
    }
    
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentCount = Math.floor(progress * target);
      setCount(currentCount);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration]);

  const hasPlus = value.includes('+');
  const hasPercent = value.includes('%');
  
  let displayStr = count;
  if (count >= 1000) {
    displayStr = count.toLocaleString('en-US');
  }

  return (
    <span>
      {displayStr}
      {hasPercent && '%'}
      {hasPlus && '+'}
    </span>
  );
};

export const Hero = () => {
  const stats = [
    { value: '3,200+', label: 'HAPPY MEMBERS', icon: FiUsers },
    { value: '18', label: 'EXPERT TRAINERS', icon: FiAward },
    { value: '7', label: 'YEARS STRONG', icon: FiCalendar },
    { value: '98%', label: 'SUCCESS RATE', icon: FiTrendingUp },
    { value: '50+', label: 'GROUP CLASSES', icon: FiBriefcase },
  ];

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col justify-start pt-20 md:pt-24 pb-12 overflow-hidden select-none bg-obsidian"
    >
      {/* Subtle red atmospheric light flares */}
      <div className="absolute top-[20%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-red/10 blur-[130px] z-0 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-red/15 blur-[150px] z-0 pointer-events-none" />

      {/* Main Container */}
      <Container className="relative z-10 flex-grow flex flex-col justify-center pt-6 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          
          {/* LEFT COLUMN: Hero content */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4 md:gap-6 z-10">
            
            {/* Top red dot subtle title marker */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red shadow-[0_0_8px_#c80a12] animate-pulse" />
              <span className="font-display text-[0.7rem] md:text-[0.75rem] font-black uppercase tracking-[0.25em] text-white/90">
                Kurnool's #1 Premium Gym
              </span>
            </div>

            {/* Core Cinematic Heading - Massive & Non-wrapping */}
            <div className="flex flex-col text-left font-display">
              <h1 className="text-[2.1rem] min-[375px]:text-[2.5rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[5.5rem] xl:text-[6.8rem] font-black leading-[0.9] tracking-tight uppercase">
                <span className="block text-white whitespace-normal sm:whitespace-nowrap">
                  Be Stronger
                </span>
                <span className="block text-brand-red whitespace-normal sm:whitespace-nowrap bg-clip-text bg-gradient-to-r from-brand-red to-brand-red-bright">
                  Than Yesterday
                </span>
              </h1>
            </div>

            {/* Subtitle Description */}
            <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-medium mt-1">
              Elite training. World-class equipment. Expert guidance.<br className="hidden sm:inline"/>
              Transform your body, elevate your life.
            </p>

            {/* Premium CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mt-2">
              <a 
                href="/join"
                onClick={(e) => handleNavigatePage('/join', e)}
                className="bg-brand-red hover:bg-brand-red-bright text-[0.75rem] font-black tracking-[0.2em] text-white uppercase px-6 py-3.5 transition-all duration-300 rounded-sm hover:shadow-[0_0_20px_rgba(200,10,18,0.4)] flex items-center justify-center gap-2 group"
              >
                Start Your Journey
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </a>
              
              <a 
                href="/tour"
                onClick={(e) => handleNavigatePage('/tour', e)}
                className="border border-white/20 hover:border-brand-red hover:bg-brand-red/5 text-[0.75rem] font-black tracking-[0.2em] text-white uppercase px-6 py-3.5 transition-all duration-300 rounded-sm flex items-center justify-center gap-2 group"
              >
                Watch Our Story
                <span className="w-5 h-5 rounded-full bg-brand-red flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform duration-300">
                  <FiPlay size={9} className="ml-[1.5px] fill-current text-white" />
                </span>
              </a>
            </div>

            {/* Stats Row Integrated Directly Below */}
            <div className="w-full border-t border-b border-white/[0.05] bg-white/[0.01] backdrop-blur-md py-4 mt-6">
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 divide-x divide-white/[0.06]">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-row items-center gap-2 px-2 ${idx >= 3 ? 'col-span-1.5 sm:col-span-1' : ''}`}
                    >
                      <div className="flex items-center justify-center w-7 h-7 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5 flex-shrink-0">
                        <Icon size={12} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-display text-sm sm:text-base md:text-lg font-black text-white leading-none">
                          <AnimatedCounter value={stat.value} />
                        </span>
                        <span className="font-display text-[0.5rem] font-bold tracking-wider text-white/45 leading-none mt-1">
                          {stat.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Large athlete image with layered depth */}
          <div className="lg:col-span-5 relative w-full h-[350px] sm:h-[450px] lg:h-[550px] flex items-center justify-center lg:justify-end z-0">
            
            {/* Red atmospheric light directly behind athlete */}
            <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full bg-brand-red/20 blur-[80px] z-0 animate-pulse pointer-events-none" />

            {/* The Athlete Portrait */}
            <div className="relative w-[300px] sm:w-[400px] lg:w-[420px] h-[340px] sm:h-[440px] lg:h-[530px] rounded-sm overflow-hidden border border-white/[0.05] shadow-[0_0_50px_rgba(0,0,0,0.8)] z-10 group">
              <img 
                src="/hero-athlete.png"
                alt="Shredded Athlete dumbbell training"
                className="w-full h-full object-cover object-center scale-[1.02] transition-transform duration-[6000ms] group-hover:scale-108"
              />
              {/* Premium dark overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian/40 via-transparent to-transparent opacity-60" />
            </div>

            {/* Circular trust badge "EST. 2018" floating on lower-left of the athlete box */}
            <div className="absolute bottom-6 left-0 lg:-left-12 z-20 flex items-center justify-center">
              <motion.div 
                className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-white/10 bg-obsidian/90 backdrop-blur-md flex flex-col items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.8),_0_0_20px_rgba(200,10,18,0.1)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              >
                <div className="absolute inset-1.5 rounded-full border border-dashed border-brand-red/30" />
                <span className="font-display font-black text-white text-[0.55rem] tracking-[0.2em] uppercase leading-none">EST.</span>
                <span className="font-display font-black text-brand-red text-base sm:text-lg tracking-[0.05em] uppercase leading-none mt-1">2018</span>
                <span className="font-display font-extrabold text-[0.45rem] tracking-[0.1em] text-white/50 uppercase leading-none mt-1">YEARS OF</span>
                <span className="font-display font-extrabold text-[0.45rem] tracking-[0.1em] text-white/50 uppercase leading-none">EXCELLENCE</span>
              </motion.div>
            </div>

          </div>

        </div>
      </Container>

      {/* Downward Scroll indicator */}
      <div className="hidden lg:flex flex-col items-center justify-center gap-1.5 text-center w-full relative z-20 mt-4 select-none">
        <span className="font-display text-[0.55rem] tracking-[0.3em] font-extrabold text-white/30 uppercase">
          Scroll To Explore
        </span>
        <motion.div 
          className="w-[1px] h-9 bg-gradient-to-b from-brand-red to-transparent"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

    </section>
  );
};

export default Hero;
