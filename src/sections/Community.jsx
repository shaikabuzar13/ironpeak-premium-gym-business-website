import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiHeart, FiCamera, FiUsers, FiCompass, FiAward, FiStar } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';

export const Community = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonials = [
    {
      quote: "IRONPEAK transformed not just my body, but my entire lifestyle. The elite equipment, dark cinematic atmosphere, and structured metrics pushed me past limits I thought were solid.",
      author: "Rahul K.",
      time: "Elite Athlete // Member Since 2021",
      avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=150&auto=format&fit=crop",
      rating: 5,
    },
    {
      quote: "The finest premium equipment in the state. Spacious, surgically clean, and features an atmospheric dark lighting that immediately puts you in deep focus. Absolute luxury feeling!",
      author: "Sneha R.",
      time: "Powerlifter // Member Since 2022",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
      rating: 5,
    },
    {
      quote: "The personalized macro balancing and high-performance calorimeter gauges are state-of-the-art. I packed 12kg of pure lean hypertrophy safely in under 16 weeks.",
      author: "Arjun S.",
      time: "Strength Specialist // Member Since 2023",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
      rating: 5,
    },
  ];

  const lifestylePhotos = [
    {
      title: 'ANNUAL BATTLE OF IRONPEAK',
      tag: 'CULTURE // EVENTS',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'STRENGTH BEYOND BOUNDARIES',
      tag: 'COMMUNITY // FOCUS',
      img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=500&auto=format&fit=crop',
    },
    {
      title: 'KETTLEBELL FLOW CLINICS',
      tag: 'CLASSWORK // AGILITY',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=500&auto=format&fit=crop',
    },
    {
      title: 'POST-WORKOUT TRANSFORMATION',
      tag: 'MEMBERS // HYPERTROPHY',
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=500&auto=format&fit=crop',
    },
  ];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section id="community" className="relative z-20 py-12 md:py-16 bg-[#020202] border-b border-white/[0.03] select-none">
      
      {/* Soft crimson aura backdrop */}
      <div className="absolute top-[20%] right-0 w-[40vw] h-[40vw] rounded-full bg-brand-red opacity-[0.015] blur-[160px] pointer-events-none" />

      <Container>
        
        {/* Section Heading with high-contrast visual detail */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 text-left">
          <SectionHeading
            subtitle="THE INNER CIRCLE"
            title="BUILT TO INSPIRE."
            titleAccent="WE ARE A FAMILY."
          />
          <p className="text-white/45 text-xs sm:text-sm leading-relaxed max-w-[340px] md:text-right font-medium">
            Exclusive premium spaces, raw mutual motivation, and elite athletic camaraderie. Explore Kurnool's most dedicated fitness community.
          </p>
        </div>

        {/* Dynamic 12-Column Grid combining Testimonials & Masonry Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Testimonial reviews (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-center text-left">
            
            {/* Header label for reviews */}
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red shadow-[0_0_8px_#c80a12] animate-pulse" />
              <span className="text-[0.625rem] sm:text-xs font-black uppercase tracking-[0.25em] text-brand-red block">
                MEMBER TESTIMONIALS
              </span>
            </div>

            {/* Testimonials Card */}
            <div className="relative group/card h-full">
              {/* Luxury crimson shadow backdrop glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-red/10 to-brand-red/5 rounded-sm blur-md opacity-70 group-hover/card:opacity-100 transition duration-500 -z-10" />

              <div className="relative flex flex-col justify-between p-6 sm:p-8 rounded-sm bg-[#060606] border border-white/[0.04] hover:border-brand-red/35 transition-all duration-500 shadow-[0_0_30px_rgba(200,10,18,0.12)] h-full min-h-[300px] hover-shine-sweep">
                
                {/* 5-Star Trust Rating Stamps */}
                <div className="flex items-center gap-1.5 relative z-10">
                  {[...Array(testimonials[activeIdx].rating)].map((_, i) => (
                    <FiStar key={i} className="text-brand-red fill-current" size={12} />
                  ))}
                  <span className="text-[0.55rem] font-black text-brand-red uppercase tracking-widest ml-2">VERIFIED PASS</span>
                </div>

                {/* Giant quote icon */}
                <div className="text-brand-red/10 font-serif text-[7.5rem] leading-none font-bold absolute -top-2 left-2 pointer-events-none select-none">
                  “
                </div>

                {/* Testimonial Quote inside slide-fade Framer Motion wrap */}
                <div className="relative z-10 flex-grow flex items-center mt-6 pl-2 pr-2">
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={activeIdx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="text-white/90 text-xs sm:text-sm md:text-[0.92rem] font-semibold italic leading-relaxed text-left"
                    >
                      "{testimonials[activeIdx].quote}"
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Author Info & Navigation Controls */}
                <div className="flex items-center justify-between border-t border-white/[0.04] pt-5 mt-6 relative z-10 select-none">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeIdx}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center gap-3 text-left"
                    >
                      <img 
                      src={testimonials[activeIdx].avatar} 
                      alt={testimonials[activeIdx].author}
                      className="w-10 h-10 rounded-full border border-brand-red/30 object-cover object-center shrink-0"
                    />
                    <div className="flex flex-col">
                      <span className="font-display text-[0.72rem] sm:text-xs font-black text-white uppercase tracking-wider">
                        {testimonials[activeIdx].author}
                      </span>
                      <span className="text-[0.55rem] sm:text-[0.6rem] text-white/40 tracking-wider font-extrabold uppercase mt-0.5 leading-none">
                        {testimonials[activeIdx].time}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Slider controllers */}
                <div className="flex items-center gap-2 shrink-0">
                  <button 
                    onClick={handlePrev}
                    className="w-8.5 h-8.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 flex items-center justify-center bg-[#0c0c0d] cursor-pointer hover:scale-105 active:scale-95"
                    aria-label="Previous Review"
                  >
                    <FiChevronLeft size={14} />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="w-8.5 h-8.5 rounded-full border border-white/10 hover:border-brand-red hover:text-brand-red text-white transition-all duration-300 flex items-center justify-center bg-[#0c0c0d] cursor-pointer hover:scale-105 active:scale-95"
                    aria-label="Next Review"
                  >
                    <FiChevronRight size={14} />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Premium Masonry Lifestyle Showcase (lg:col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          
          {/* Main large horizontal event banner */}
          <div className="relative w-full h-44 rounded-sm border border-white/5 overflow-hidden bg-obsidian group/pic cursor-pointer" onClick={(e) => handleNavigatePage('/tour', e)}>
            <img 
              src={lifestylePhotos[0].img} 
              alt={lifestylePhotos[0].title}
              className="w-full h-full object-cover filter grayscale opacity-35 group-hover/pic:opacity-55 group-hover/pic:scale-103 group-hover/pic:grayscale-0 transition-all duration-[1200ms] pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-10" />

            {/* Tag indicator */}
            <span className="absolute top-3 left-3 text-[0.5rem] font-black bg-brand-red text-white py-1 px-2.5 rounded-sm tracking-widest leading-none z-20 shadow-red-glow">
              {lifestylePhotos[0].tag}
            </span>

            {/* Caption overlays visible on hover */}
            <div className="absolute bottom-3 left-3 text-left z-20 transition-all duration-500 transform group-hover/pic:translate-y-[-2px]">
              <h4 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-wider text-white">
                {lifestylePhotos[0].title}
              </h4>
              <p className="text-[0.55rem] sm:text-[0.6rem] text-white/40 tracking-wider font-extrabold uppercase mt-0.5 leading-none">
                CLICK TO IMMERSE // INSIDE OUR WORLD
              </p>
            </div>
          </div>

          {/* Sub-item Grid Collage (Normal aspect squares) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
            {lifestylePhotos.slice(1).map((photo, pidx) => (
              <div 
                key={pidx} 
                className="relative aspect-video sm:aspect-square w-full rounded-sm border border-white/5 overflow-hidden bg-obsidian group/subpic cursor-pointer"
                onClick={(e) => handleNavigatePage('/tour', e)}
              >
                <img 
                  src={photo.img} 
                  alt={photo.title}
                  className="w-full h-full object-cover filter grayscale opacity-30 group-hover/subpic:opacity-50 group-hover/subpic:scale-103 group-hover/subpic:grayscale-0 transition-all duration-[1200ms] pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none z-10" />

                {/* Tag indicator */}
                <span className="absolute top-2.5 left-2.5 text-[0.45rem] font-black bg-brand-red/10 border border-brand-red/20 text-brand-red py-0.5 px-2 rounded-sm tracking-widest leading-none z-20">
                  {photo.tag}
                </span>

                {/* Text details */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left z-20 transition-all duration-500 transform group-hover/subpic:translate-y-[-2px]">
                  <h5 className="font-display text-[0.65rem] sm:text-[0.7rem] font-black uppercase tracking-wide text-white leading-tight">
                    {photo.title}
                  </h5>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </Container>
  </section>
  );
};

export default Community;
