import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';

export const Blog = () => {
  const articles = [
    {
      title: '10 Strength Training Tips for Beginners',
      date: 'MAY 18, 2024',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'The Ultimate Guide to Protein Intake',
      date: 'MAY 14, 2024',
      img: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'How to Stay Motivated on Your Fitness Journey',
      date: 'MAY 11, 2024',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Benefits of HIIT Workouts',
      date: 'MAY 7, 2024',
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
    },
  ];

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const slugify = (text) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  return (
    <section id="blog" className="relative z-20 py-10 md:py-14 bg-obsidian border-b border-white/[0.03] select-none">
      <Container>
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10 sm:mb-12">
          <div className="flex flex-col text-left">
            <span className="text-[0.6rem] sm:text-xs font-black uppercase tracking-[0.25em] text-brand-red block mb-1.5 sm:mb-2">
              FROM OUR BLOG
            </span>
            <h2 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl font-black uppercase tracking-tight text-white leading-none">
              FITNESS TIPS & INSIGHTS
            </h2>
          </div>
          
          <a 
            href="/blogs" 
            onClick={(e) => handleNavigatePage('/blogs', e)}
            className="group flex items-center gap-1.5 text-[0.6rem] sm:text-xs font-black uppercase tracking-widest text-brand-red hover:text-white transition-colors duration-300 shrink-0"
          >
            <span>VIEW ALL ARTICLES</span>
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={12} />
          </a>
        </div>

        {/* Desktop grid (displayed on medium/larger screens) */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5">
          {articles.map((art, idx) => (
            <GlassCard 
              key={idx}
              hoverEffect={true}
              className="flex flex-col gap-4.5 p-4.5 h-full cursor-pointer border border-white/[0.03] text-left"
              onClick={(e) => handleNavigatePage(`/blog/${slugify(art.title)}`, e)}
            >
              {/* Photo Box */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#060606] border border-white/5">
                <img 
                  src={art.img} 
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-750 group-hover/card:scale-105 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Date & Title Info */}
              <div className="flex flex-col mt-1">
                <span className="text-[0.625rem] font-bold text-brand-red uppercase tracking-wider leading-none">
                  {art.date}
                </span>
                <h3 className="font-display text-[0.85rem] lg:text-[0.9rem] font-extrabold text-white leading-tight uppercase mt-2 group-hover/card:text-brand-red transition-colors duration-300">
                  {art.title}
                </h3>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Mobile list view (displayed on screens smaller than md) */}
        <div className="flex flex-col md:hidden gap-5">
          {articles.map((art, idx) => (
            <GlassCard 
              key={idx}
              hoverEffect={true}
              className="flex items-center gap-4 p-3 border border-white/[0.03]"
              onClick={(e) => handleNavigatePage(`/blog/${slugify(art.title)}`, e)}
            >
              {/* Left Photo */}
              <div className="relative w-28 h-18 sm:w-32 sm:h-20 overflow-hidden rounded-sm bg-[#060606] border border-white/5 shrink-0">
                <img 
                  src={art.img} 
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-700 pointer-events-none"
                />
              </div>

              {/* Right content */}
              <div className="flex flex-col text-left justify-center flex-grow">
                <span className="text-[0.55rem] sm:text-[0.6rem] font-bold text-brand-red uppercase tracking-wider leading-none">
                  {art.date}
                </span>
                <h3 className="font-display text-[0.72rem] sm:text-[0.75rem] font-extrabold text-white leading-tight uppercase mt-1.5 group-hover/card:text-brand-red transition-colors duration-300 line-clamp-2">
                  {art.title}
                </h3>
              </div>
            </GlassCard>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default Blog;
