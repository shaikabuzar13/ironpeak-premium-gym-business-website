import React from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiClock, FiChevronLeft, FiFacebook, FiTwitter, FiLink, FiUser } from 'react-icons/fi';

const allBlogsData = [
  {
    title: '10 Strength Training Tips for Beginners',
    slug: 'strength-training-beginners',
    category: 'Workout',
    date: 'MAY 18, 2024',
    readTime: '5 Min Read',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
    content: `Strength training is the core foundation of body engineering. Whether your goal is to lose fat, build muscle, or increase flexibility, progressive resistance is key. Here are the top 10 rules for beginners:

1. Prioritize Biomechanical Form: Never sacrifice posture to load heavier weights.
2. Master Compounding Movements: Focus on squats, deadlifts, and overhead presses.
3. Understand Muscle Recovery: Target muscle groups 48 hours apart.
4. Fuel Your Adaptations: Consume sufficient protein to rebuild micro-tears.
5. Record Your Logs: Write down weights, reps, and sets of every session.
6. Warm Up Correctly: Spend 10 minutes performing dynamic mobility stretches.
7. Breathe Under Pressure: Exhale during execution load, inhale during recovery release.
8. Set Sustainable Milestones: Target progressive micro-load adjustments.
9. Get High Quality Sleep: Skeletal repair takes place during deep REM sleep.
10. Stay Consistent: 3 focused sessions a week beat 6 erratic days.`,
    author: 'Coach Arjun Reddy',
    authorRole: 'Head Strength Master',
    authorBio: 'Arjun holds CSCS and CSCC master coach titles, training national powerlifters for 8+ years.',
  },
  {
    title: 'The Ultimate Guide to Protein Intake',
    slug: 'ultimate-guide-protein',
    category: 'Nutrition',
    date: 'MAY 14, 2024',
    readTime: '7 Min Read',
    img: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1200&auto=format&fit=crop',
    content: `Proteins are the biological bricks of your muscular architecture. If you are training aggressively without checking your protein intake, you are spinning your wheels. Let's break down the optimal protocol:

1. Know Your Target Metrics: For active athletes, aim for 1.6 to 2.2 grams of protein per kilogram of body weight.
2. Check Bio-Availability Indexes: Eggs, chicken breast, whey isolate, and beef contain highly efficient essential amino acid profiles.
3. Distribute Intake Evenly: Spread protein feedings every 3-4 hours to trigger muscle protein synthesis (MPS).
4. Utilize Casein at Night: Slow-digesting proteins before sleep prevent muscle catabolism.
5. Hydrate Adequately: Processing higher protein loads requires ample cellular hydration.`,
    author: 'Priya Sharma',
    authorRole: 'Master Nutritionist',
    authorBio: 'Priya holds Precision Nutrition Level 2 and ISSN degrees, designing biochemical diet plans for 6+ years.',
  },
  {
    title: 'How to Stay Motivated on Your Fitness Journey',
    slug: 'stay-motivated-fitness',
    category: 'Mindset',
    date: 'MAY 11, 2024',
    readTime: '4 Min Read',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
    content: `Motivation is a passing emotional state. What builds legendary physiques is pure, uninterrupted discipline. Here is how to program your mindset:

1. Establish Your Core Rationale: Define why you are training. Write it down.
2. Lock In Habits, Not Just Targets: Focus on showing up rather than scale weight.
3. Manage Mental Gaps: Expect flat days and schedule them in as lighter load blocks.
4. Record Small Gains: Celebrate personal records in sets or reps to maintain dopamine flow.`,
    author: 'Coach Vikram Singh',
    authorRole: 'Master Transformation Coach',
    authorBio: 'Vikram specializes in sports psychology and body recomposition, with 10+ years coaching experience.',
  },
  {
    title: 'Benefits of HIIT Workouts',
    slug: 'benefits-hiit-workouts',
    category: 'Workout',
    date: 'MAY 7, 2024',
    readTime: '6 Min Read',
    img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop',
    content: `High Intensity Interval Training (HIIT) is the most efficient cardiac fat burner in existence. By working at 85-95% max heart rate, you trigger full anaerobic adaptations:

1. Maximize Afterburn: HIIT raises excess post-exercise oxygen consumption (EPOC), burning calories up to 24 hours post-workout.
2. Fast Time Efficiency: Complete elite cardio sessions in just 20-30 minutes.
3. Build Cardio Stamina: Rapidly increase VO2 Max indexes.`,
    author: 'Coach Vikram Singh',
    authorRole: 'Master Transformation Coach',
    authorBio: 'Vikram specializes in sports psychology and body recomposition, with 10+ years coaching experience.',
  },
];

export const BlogPostPage = ({ slug }) => {
  // Find current blog post based on path slug
  const blog = allBlogsData.find((b) => b.slug === slug) || allBlogsData[0];

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const handleShareClick = (platform) => {
    alert(`Sharing article on: ${platform}`);
  };

  const relatedArticles = allBlogsData.filter((b) => b.slug !== blog.slug).slice(0, 2);

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen bg-obsidian flex flex-col justify-between pt-20">
      <Header />

      {/* Top Breadcrumb Back button */}
      <section className="relative pt-6 pb-2 select-none text-left">
        <Container>
          <a 
            href="/blogs" 
            onClick={(e) => handleNavigatePage('/blogs', e)}
            className="inline-flex items-center gap-1.5 text-[0.65rem] sm:text-xs font-black uppercase tracking-widest text-brand-red hover:text-white transition-colors duration-300"
          >
            <FiChevronLeft size={14} />
            <span>BACK TO ARTICLES</span>
          </a>
        </Container>
      </section>

      {/* Cinematic Article Hero banner */}
      <section className="relative h-[55vh] w-full flex items-center justify-start overflow-hidden select-none border-b border-white/[0.04]">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 md:via-black/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian z-10" />
        
        <img 
          src={blog.img} 
          className="absolute inset-0 w-full h-full object-cover opacity-45 filter grayscale"
          alt={blog.title}
        />

        <Container className="relative z-20 text-left flex flex-col items-start gap-4">
          <span className="text-[0.55rem] font-black tracking-widest bg-brand-red text-white py-0.5 px-2 rounded-sm uppercase leading-none">
            {blog.category}
          </span>
          <h1 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3.5xl font-black uppercase text-white leading-tight mt-2 max-w-[800px]">
            {blog.title}
          </h1>

          <div className="flex items-center gap-4 text-[0.65rem] font-black tracking-widest text-white/40 uppercase mt-2">
            <span>{blog.date}</span>
            <span>|</span>
            <div className="flex items-center gap-1">
              <FiClock size={11} />
              <span>{blog.readTime}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Article Content Layout */}
      <section className="relative py-10 md:py-14 bg-obsidian select-none">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Main Content (lg:col-span-8) */}
            <div className="lg:col-span-8 flex flex-col gap-6 text-left">
              <div className="text-white/80 text-xs sm:text-sm md:text-[0.95rem] leading-relaxed font-semibold whitespace-pre-line prose prose-invert max-w-none">
                {blog.content}
              </div>

              {/* Share buttons row */}
              <div className="flex items-center gap-3.5 border-t border-white/[0.04] pt-6 mt-6">
                <span className="text-[0.625rem] font-black tracking-widest text-white/35 uppercase leading-none">SHARE ARTICLE</span>
                <button onClick={() => handleShareClick('Facebook')} className="flex items-center justify-center w-8.5 h-8.5 rounded-full border border-white/10 hover:border-brand-red text-white hover:text-brand-red transition-all cursor-pointer">
                  <FiFacebook size={13} />
                </button>
                <button onClick={() => handleShareClick('Twitter')} className="flex items-center justify-center w-8.5 h-8.5 rounded-full border border-white/10 hover:border-brand-red text-white hover:text-brand-red transition-all cursor-pointer">
                  <FiTwitter size={13} />
                </button>
                <button onClick={() => handleShareClick('Copy Link')} className="flex items-center justify-center w-8.5 h-8.5 rounded-full border border-white/10 hover:border-brand-red text-white hover:text-brand-red transition-all cursor-pointer" title="Copy link">
                  <FiLink size={13} />
                </button>
              </div>
            </div>

            {/* Right: Author Profile Card (lg:col-span-4) */}
            <div className="lg:col-span-4 flex flex-col gap-6 text-left">
              <GlassCard className="flex flex-col gap-4.5 p-5 border border-white/[0.03]" hoverEffect={false}>
                <h4 className="font-display text-[0.68rem] font-black uppercase tracking-widest text-brand-red border-b border-white/[0.04] pb-2 leading-none">
                  ARTICLE AUTHOR
                </h4>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red">
                    <FiUser size={15} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-xs font-black uppercase text-white leading-none">{blog.author}</span>
                    <span className="text-[0.55rem] font-bold text-white/40 tracking-wider uppercase mt-1 leading-none">{blog.authorRole}</span>
                  </div>
                </div>

                <p className="text-[0.68rem] text-white/50 leading-relaxed font-semibold">
                  {blog.authorBio}
                </p>
              </GlassCard>
            </div>

          </div>

          {/* Related Articles Section */}
          <div className="w-full mt-12 border-t border-white/[0.04] pt-8 text-left">
            <h3 className="font-display text-xs sm:text-sm font-black uppercase tracking-widest text-white mb-6">
              RELATED ARTICLES
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel, idx) => (
                <GlassCard 
                  key={idx} 
                  hoverEffect={true} 
                  className="flex flex-col sm:flex-row gap-4.5 p-4 border border-white/[0.03]"
                  onClick={(e) => handleNavigatePage(`/blog/${rel.slug}`, e)}
                >
                  <div className="relative w-28 h-18 sm:w-32 sm:h-20 overflow-hidden rounded-sm bg-obsidian border border-white/5 shrink-0">
                    <img src={rel.img} className="w-full h-full object-cover" alt={rel.title} />
                  </div>
                  <div className="flex flex-col text-left justify-center flex-grow">
                    <span className="text-[0.55rem] font-bold text-brand-red uppercase tracking-wider leading-none">{rel.date}</span>
                    <h4 className="font-display text-[0.75rem] sm:text-xs font-extrabold text-white uppercase leading-tight mt-1.5 group-hover/card:text-brand-red transition-colors">
                      {rel.title}
                    </h4>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPostPage;
