import React, { useState, useEffect } from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiUser, FiPhone, FiMail, FiTarget, FiLayers, FiClock, FiMessageSquare } from 'react-icons/fi';

export const JoinPage = () => {
  // Capture URL parameters for auto-selection
  const getUrlParam = (param) => {
    const params = new URLSearchParams(window.location.search);
    return params.get(param) || '';
  };

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    goal: 'Muscle Building',
    plan: 'Premium',
    timing: 'Morning (05:00 AM - 11:00 AM)',
    experience: 'Intermediate',
    message: '',
  });

  useEffect(() => {
    const planParam = getUrlParam('plan');
    const goalParam = getUrlParam('goal');
    const programParam = getUrlParam('program');
    const timingParam = getUrlParam('timing');

    let updatedGoal = formData.goal;
    if (goalParam) {
      if (goalParam.toUpperCase().includes('GAIN') || goalParam.toUpperCase().includes('MUSCLE')) updatedGoal = 'Muscle Building';
      else if (goalParam.toUpperCase().includes('LOSS') || goalParam.toUpperCase().includes('FAT')) updatedGoal = 'Fat Loss';
    } else if (programParam) {
      updatedGoal = programParam;
    }

    setFormData(prev => ({
      ...prev,
      plan: planParam ? (planParam.charAt(0).toUpperCase() + planParam.slice(1)) : prev.plan,
      goal: updatedGoal,
      timing: timingParam ? timingParam : prev.timing,
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email) {
      alert('Please fill out Name, Phone Number, and Email address.');
      return;
    }

    // Construct highly premium prefilled WhatsApp message
    const waText = `Hello IronPeak Fitness,
I want to join your gym.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Selected Plan: ${formData.plan}
Goal: ${formData.goal}
Preferred Timing: ${formData.timing}
Experience Level: ${formData.experience}
${formData.message ? `Message: ${formData.message}` : ''}

Please contact me.`;

    const encodedText = encodeURIComponent(waText);
    const waUrl = `https://wa.me/918500090000?text=${encodedText}`;

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank');
  };

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen bg-obsidian flex flex-col justify-between pt-20">
      <Header />

      {/* Hero Intro */}
      <section className="relative py-10 md:py-16 bg-obsidian overflow-hidden select-none border-b border-white/[0.03]">
        <div className="absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-red/10 blur-[130px] z-0 pointer-events-none" />
        <Container className="relative z-10 text-left flex flex-col gap-5">
          <SectionHeading
            subtitle="MEMBERSHIP JOIN"
            title="START YOUR"
            titleAccent="TRANSFORMATION JOURNEY"
          />
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-semibold">
            Fill out the elite client onboarding form below. Submitting will redirect you to our concierge desk via WhatsApp to complete registration.
          </p>
        </Container>
      </section>

      {/* Onboarding Form Layout */}
      <section className="relative py-10 md:py-14 bg-obsidian select-none">
        <Container>
          <div className="max-w-[700px] mx-auto">
            <GlassCard className="p-6 sm:p-8 border border-white/[0.03]" hoverEffect={false}>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-5.5 text-left">
                
                {/* Visual section divider */}
                <h3 className="font-display text-[0.72rem] sm:text-[0.75rem] font-black uppercase tracking-[0.2em] text-brand-red border-b border-white/[0.04] pb-2 leading-none">
                  BIOMETRIC & MEMBERSHIP ONBOARDING
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">FULL NAME</label>
                  <div className="relative w-full">
                    <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={14} />
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Grid phone & email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">PHONE NUMBER</label>
                    <div className="relative w-full">
                      <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={14} />
                      <input 
                        type="tel" 
                        name="phone" 
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">EMAIL ADDRESS</label>
                    <div className="relative w-full">
                      <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={14} />
                      <input 
                        type="email" 
                        name="email" 
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                </div>

                {/* Grid Goal & Plan */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Goal selection */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">FITNESS GOAL</label>
                    <div className="relative w-full">
                      <FiTarget className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 animate-pulse" size={14} />
                      <select 
                        name="goal" 
                        value={formData.goal}
                        onChange={handleChange}
                        className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white focus:border-brand-red/35 focus:outline-none cursor-pointer"
                      >
                        <option value="Muscle Building">Muscle Building / Hypertrophy</option>
                        <option value="Fat Loss">Fat Loss / Body Recomp</option>
                        <option value="HIIT & Conditioning">HIIT & Cardiovascular Conditioning</option>
                        <option value="Yoga & Mobility">Yoga & Mobility Flow</option>
                        <option value="Functional Fitness">Functional Athletics</option>
                        <option value="Athletic Performance">Athletic Power Performance</option>
                        <option value="Personal Training">Bespoke 1-on-1 Training</option>
                      </select>
                    </div>
                  </div>

                  {/* Plan selection */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">SELECTED MEMBERSHIP PLAN</label>
                    <div className="relative w-full">
                      <FiLayers className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={14} />
                      <select 
                        name="plan" 
                        value={formData.plan}
                        onChange={handleChange}
                        className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white focus:border-brand-red/35 focus:outline-none cursor-pointer"
                      >
                        <option value="Basic">Basic Plan (₹1,499/mo)</option>
                        <option value="Standard">Standard Plan (₹2,299/mo)</option>
                        <option value="Premium">Premium Plan (₹2,999/mo)</option>
                        <option value="Elite">Elite Plan (₹4,499/mo)</option>
                      </select>
                    </div>
                  </div>

                </div>

                {/* Grid Timing & Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Preferred timing */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">PREFERRED TIMING SLOT</label>
                    <div className="relative w-full">
                      <FiClock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={14} />
                      <select 
                        name="timing" 
                        value={formData.timing}
                        onChange={handleChange}
                        className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white focus:border-brand-red/35 focus:outline-none cursor-pointer"
                      >
                        <option value="Morning (05:00 AM - 11:00 AM)">Morning (05:00 AM - 11:00 AM)</option>
                        <option value="Evening (04:00 PM - 09:00 PM)">Evening (04:00 PM - 09:00 PM)</option>
                        <option value="Flexible Schedule">Flexible Timing Pass</option>
                      </select>
                    </div>
                  </div>

                  {/* Experience Level */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">FITNESS EXPERIENCE LEVEL</label>
                    <div className="relative w-full">
                      <FiTarget className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={14} />
                      <select 
                        name="experience" 
                        value={formData.experience}
                        onChange={handleChange}
                        className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white focus:border-brand-red/35 focus:outline-none cursor-pointer"
                      >
                        <option value="Beginner">Beginner (First Time)</option>
                        <option value="Intermediate">Intermediate (1-2 Years training)</option>
                        <option value="Advanced">Advanced (3+ Years lifting)</option>
                      </select>
                    </div>
                  </div>

                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.55rem] font-black uppercase tracking-widest text-white/40 leading-none">MESSAGE FIELD</label>
                  <div className="relative w-full">
                    <FiMessageSquare className="absolute left-3.5 top-5 text-white/30" size={14} />
                    <textarea 
                      name="message" 
                      placeholder="Add any medical alerts, training details, or trainer requests..."
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-3.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button 
                  type="submit"
                  className="w-full text-center py-4 bg-brand-red hover:bg-brand-red-bright text-[0.72rem] font-black tracking-[0.22em] text-white uppercase transition-all duration-300 rounded-sm shadow-red-glow hover:shadow-red-glow-strong cursor-pointer mt-2"
                >
                  SECURE SECURE & JOIN NOW
                </button>

              </form>

            </GlassCard>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default JoinPage;
