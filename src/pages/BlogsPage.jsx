import React, { useState } from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiSearch, FiArrowRight, FiClock, FiGrid } from 'react-icons/fi';

const allBlogsData = [
  {
    title: '10 Strength Training Tips for Beginners',
    slug: 'strength-training-beginners',
    category: 'Workout',
    date: 'MAY 18, 2024',
    desc: 'Unlock core foundational routines, correct lifting biomechanics, breathing patterns, and safety rules to bypass injury.',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    readTime: '5 Min Read',
  },
  {
    title: 'The Ultimate Guide to Protein Intake',
    slug: 'ultimate-guide-protein',
    category: 'Nutrition',
    date: 'MAY 14, 2024',
    desc: 'Understand complete macronutrient calculations, high bio-availability protein sources, and optimal consumption timing thresholds.',
    img: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop',
    readTime: '7 Min Read',
  },
  {
    title: 'How to Stay Motivated on Your Fitness Journey',
    slug: 'stay-motivated-fitness',
    category: 'Mindset',
    date: 'MAY 11, 2024',
    desc: 'Master psychological consistency hacks, habit triggers, progressive small targets, and managing mental plateaus.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
    readTime: '4 Min Read',
  },
  {
    title: 'Benefits of HIIT Workouts',
    slug: 'benefits-hiit-workouts',
    category: 'Workout',
    date: 'MAY 7, 2024',
    desc: 'Discover high metabolic afterburn triggers, anaerobic intervals, and cardiac efficiency benefits of high intensity training.',
    img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
    readTime: '6 Min Read',
  },
];

export const BlogsPage = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Workout', 'Nutrition', 'Mindset'];

  const filteredBlogs = allBlogsData.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(search.toLowerCase()) || 
                          blog.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || blog.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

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
        <div className="absolute top-[20%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-red/10 blur-[130px] z-0 pointer-events-none" />
        <Container className="relative z-10 text-left flex flex-col gap-6">
          <SectionHeading
            subtitle="FITNESS INSIGHTS"
            title="THE IRONPEAK"
            titleAccent="KNOWLEDGE HUB"
          />
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-semibold">
            Bespoke training guides, metabolic nutrition blocks, and biological mental alignment advice from certified elite coaches.
          </p>

          {/* Search Box */}
          <div className="relative w-full max-w-[400px] mt-2">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={15} />
            <input 
              type="text" 
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3 pl-11 pr-4 text-xs text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors"
            />
          </div>
        </Container>
      </section>

      {/* Blog category filter and grid list */}
      <section className="relative py-10 md:py-14 bg-obsidian select-none">
        <Container>
          
          {/* Category Capsules */}
          <div className="flex items-center gap-2.5 pb-6 mb-8 border-b border-white/[0.04] overflow-x-auto scrollbar-none text-left shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4.5 py-1.5 rounded-full font-display text-[0.625rem] sm:text-[0.68rem] font-black uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeCategory === cat 
                    ? 'bg-brand-red border-brand-red text-white shadow-red-glow' 
                    : 'bg-[#0d0d0f] border-white/5 text-white/40 hover:text-white hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Article grid */}
          {filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredBlogs.map((blog, idx) => (
                <GlassCard 
                  key={idx} 
                  hoverEffect={true} 
                  className="flex flex-col sm:flex-row gap-6 p-5 border border-white/[0.03] text-left items-start sm:items-stretch"
                >
                  {/* Photo Frame */}
                  <div className="relative h-48 w-full sm:w-48 overflow-hidden rounded-sm bg-obsidian border border-white/5 shrink-0 mx-auto sm:mx-0">
                    <img 
                      src={blog.img} 
                      alt={blog.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-105 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    
                    {/* Floating category Tag */}
                    <span className="absolute top-3 left-3 text-[0.5rem] font-black bg-brand-red text-white py-0.5 px-2 rounded-sm tracking-widest leading-none">
                      {blog.category}
                    </span>
                  </div>

                  {/* Descriptions details */}
                  <div className="flex flex-col justify-between flex-grow text-left">
                    <div className="flex flex-col gap-2">
                      {/* Meta Date info */}
                      <div className="flex items-center gap-3 text-[0.6rem] font-black tracking-widest text-white/35 uppercase">
                        <span>{blog.date}</span>
                        <span>|</span>
                        <div className="flex items-center gap-1">
                          <FiClock size={11} />
                          <span>{blog.readTime}</span>
                        </div>
                      </div>

                      {/* Header Title */}
                      <h3 className="font-display text-[0.95rem] sm:text-base font-black uppercase text-white group-hover/card:text-brand-red transition-colors duration-300 leading-tight mt-1">
                        {blog.title}
                      </h3>

                      <p className="text-[0.68rem] sm:text-xs text-white/50 leading-relaxed font-semibold mt-1">
                        {blog.desc}
                      </p>
                    </div>

                    {/* Bottom CTA trigger */}
                    <a 
                      href={`/blog/${blog.slug}`} 
                      onClick={(e) => handleNavigatePage(`/blog/${blog.slug}`, e)}
                      className="group flex items-center gap-1.5 text-[0.625rem] font-black tracking-widest text-brand-red hover:text-white transition-colors duration-300 mt-5 leading-none"
                    >
                      <span>READ FULL ARTICLE</span>
                      <FiArrowRight className="transition-transform duration-300 group-hover/card:translate-x-0.5" size={11} />
                    </a>
                  </div>
                </GlassCard>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-white/40 text-xs uppercase tracking-widest">No articles matching your filters.</p>
            </div>
          )}

        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default BlogsPage;
