import React, { useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';

export const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' | 'yearly'

  const plans = [
    {
      name: 'Basic',
      price: billingPeriod === 'monthly' ? '1,499' : '1,199',
      features: [
        'Full Gym Access',
        'Standard Fitness Equipment',
        'Locker Room Access',
        'Community Forum Support',
      ],
      popular: false,
      featured: false,
    },
    {
      name: 'Standard',
      price: billingPeriod === 'monthly' ? '2,299' : '1,839',
      features: [
        'All Basic Features Included',
        'Access to Group Classes',
        'Bespoke Nutrition Guidance',
        'Progress Track Reports',
      ],
      popular: true,
      featured: false,
    },
    {
      name: 'Premium',
      price: billingPeriod === 'monthly' ? '2,999' : '2,399',
      features: [
        'All Standard Features Included',
        'Personal Training (2 pass/mo)',
        'Advanced Metabolism Analytics',
        'Priority Concierge Support',
      ],
      popular: false,
      featured: true, // glowing red card + solid red button
    },
    {
      name: 'Elite',
      price: billingPeriod === 'monthly' ? '4,499' : '3,599',
      features: [
        'All Premium Features Included',
        'Personal Training (8 pass/mo)',
        'Custom Tailored Meal Plans',
        'Unlimited Group Workouts',
      ],
      popular: false,
      featured: false,
    },
  ];

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section id="pricing" className="relative z-20 py-10 md:py-14 bg-obsidian border-b border-white/[0.03] select-none">
      
      {/* Subtle red ambient pulse node */}
      <div className="absolute top-[40%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-brand-red opacity-[0.015] blur-[120px] pointer-events-none" />

      <Container>
        
        {/* Section Heading & Interactive Period Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            subtitle="CHOOSE YOUR PLAN"
            title="FLEXIBLE PLANS FOR EVERYONE"
          />

          {/* Luxury billing capsule */}
          <div className="flex items-center gap-3 bg-[#0d0d0f] border border-white/5 p-1 rounded-full shrink-0">
            <button 
              onClick={() => setBillingPeriod('monthly')}
              className={`px-5 py-1.5 rounded-full font-display text-[0.625rem] sm:text-[0.68rem] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                billingPeriod === 'monthly' 
                  ? 'bg-brand-red text-white' 
                  : 'text-white/40 hover:text-white'
              }`}
            >
              MONTHLY
            </button>
            <button 
              onClick={() => setBillingPeriod('yearly')}
              className={`px-5 py-1.5 rounded-full font-display text-[0.625rem] sm:text-[0.68rem] font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-1 cursor-pointer ${
                billingPeriod === 'yearly' 
                  ? 'bg-brand-red text-white' 
                  : 'text-white/40 hover:text-white'
              }`}
            >
              YEARLY
            </button>
            <span className="text-[0.55rem] font-bold text-brand-red/90 px-2 uppercase tracking-wide">Save 20%</span>
          </div>
        </div>

        {/* Pricing Cards 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4.5 items-stretch">
          {plans.map((plan, idx) => {
            return (
              <GlassCard 
                key={idx}
                glowEffect={plan.featured}
                hoverEffect={true}
                className="flex flex-col justify-between p-5.5 h-full cursor-default border border-white/[0.03]"
              >
                {/* Popular Tag */}
                {plan.popular && (
                  <span className="absolute top-4 right-4 bg-brand-red text-white text-[0.55rem] font-black tracking-widest uppercase py-0.5 px-2 rounded-sm shadow-red-glow">
                    POPULAR
                  </span>
                )}
                {/* Popular red triangle banner style tag for featured */}
                {plan.featured && (
                  <span className="absolute top-4 right-4 bg-brand-red text-white text-[0.55rem] font-black tracking-widest uppercase py-0.5 px-2 rounded-sm shadow-red-glow animate-pulse">
                    BEST VALUE
                  </span>
                )}

                {/* Plan Header */}
                <div className="flex flex-col gap-1 text-left">
                  <span className="font-display text-[0.65rem] font-black tracking-[0.25em] text-white/40 uppercase">
                    {plan.name}
                  </span>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-3xl font-display font-black text-white leading-none">
                      ₹{plan.price}
                    </span>
                    <span className="text-[0.6rem] font-black text-white/40 tracking-wider uppercase">
                      /month
                    </span>
                  </div>
                </div>

                {/* Plan Features */}
                <ul className="flex flex-col gap-3.5 py-5 my-5 border-t border-b border-white/[0.04] text-left">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2.5 text-[0.7rem] sm:text-xs font-semibold text-white/85">
                      <FiCheck size={13} className="text-brand-red flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Plan Call to Action Button - Directs to join page with plan context */}
                <div className="mt-auto">
                  <a 
                    href="/join"
                    onClick={(e) => handleNavigatePage(`/join?plan=${encodeURIComponent(plan.name)}`, e)}
                    className={`w-full text-center py-3 text-[0.68rem] font-black tracking-[0.2em] uppercase transition-all duration-300 rounded-sm block ${
                      plan.featured 
                        ? 'bg-brand-red hover:bg-brand-red-bright text-white hover:shadow-[0_0_15px_rgba(200,10,18,0.25)]' 
                        : 'bg-transparent border border-white/10 hover:border-brand-red hover:bg-brand-red/5 text-white'
                    }`}
                  >
                    CHOOSE PLAN
                  </a>
                </div>

              </GlassCard>
            );
          })}
        </div>

      </Container>
    </section>
  );
};

export default Pricing;
