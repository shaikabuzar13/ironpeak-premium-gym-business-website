import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiMail, FiMapPin, FiPhone, FiClock, FiInstagram, FiFacebook, FiYoutube } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [activeMobileSection, setActiveMobileSection] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Subscription Calibrated // Welcome to Ironpeak News', {
        icon: '✉️',
      });
      setEmail('');
    } else {
      toast.error('Please enter a valid email address');
    }
  };

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const toggleMobileSection = (section) => {
    if (activeMobileSection === section) {
      setActiveMobileSection(null);
    } else {
      setActiveMobileSection(section);
    }
  };

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Programs', path: '/programs' },
    { label: 'Trainers', path: '/trainers' },
    { label: 'Schedule', path: '/schedule' },
    { label: 'Pricing', path: '/join' },
    { label: 'Gallery', path: '/tour' },
    { label: 'Blog', path: '/blogs' },
    { label: 'Contact', path: '/join' },
  ];

  const programLinks = [
    { label: 'Strength Training', path: '/programs' },
    { label: 'Weight Loss', path: '/programs' },
    { label: 'HIIT & Conditioning', path: '/programs' },
    { label: 'Yoga & Flexibility', path: '/programs' },
    { label: 'Personal Training', path: '/trainers' },
    { label: 'Nutrition Guidance', path: '/programs' },
  ];

  const contactDetails = [
    { icon: FiMapPin, text: '8-4-152/2, Park Road, Kurnool, Andhra Pradesh - 518002' },
    { icon: FiPhone, text: '+91 85000 90000', href: 'tel:+918500090000' },
    { icon: FiMail, text: 'info@ironpeakfitness.com', href: 'mailto:info@ironpeakfitness.com' },
    { icon: FiClock, text: 'Mon - Sun: 5:00 AM - 11:00 PM' },
  ];

  const socials = [
    { icon: FiInstagram, href: 'https://instagram.com/ironpeak' },
    { icon: FiFacebook, href: 'https://facebook.com/ironpeak' },
    { icon: FiYoutube, href: 'https://youtube.com/ironpeak' },
    { icon: FaWhatsapp, href: 'https://wa.me/918500090000' },
  ];

  return (
    <footer id="contact" className="relative z-20 bg-obsidian pt-10 md:pt-14 pb-8 select-none">
      
      {/* Subtle visual gradient divider line with glowing drop shadow */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent shadow-[0_0_15px_rgba(200,10,18,0.4)] z-30" />

      {/* Red ambient backlight flare */}
      <div className="absolute bottom-0 right-[15%] w-[35vw] h-[35vw] rounded-full bg-brand-red opacity-[0.015] blur-[140px] pointer-events-none" />

      <Container>
        
        {/* Desktop Footer Grid (Hidden on Mobile) */}
        <div className="hidden md:grid grid-cols-12 gap-8 items-start mb-16 text-left">
          
          {/* Column 1: Brand description & socials */}
          <div className="col-span-4 flex flex-col items-start gap-4">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
              className="flex items-center gap-2.5 select-none group"
            >
              <svg viewBox="0 0 100 80" className="w-7 h-7 text-brand-red fill-current transition-transform duration-500 group-hover:scale-105">
                <path d="M10 70 L35 20 L50 48 L65 18 L90 70 H74 L55 38 L42 60 L28 38 L16 70 Z" />
              </svg>
              <div className="flex flex-col">
                <span className="font-display font-black text-lg tracking-[0.15em] text-white leading-none uppercase">
                  Ironpeak
                </span>
                <span className="font-display font-extrabold text-[0.55rem] tracking-[0.35em] text-brand-red uppercase leading-none mt-0.5">
                  Fitness
                </span>
              </div>
            </a>

            <p className="text-[0.72rem] text-white/50 leading-relaxed font-semibold max-w-[280px]">
              Kurnool's #1 Premium Gym. Elite training. World-class equipment. Expert guidance. Transform your body, elevate your life.
            </p>

            <div className="flex items-center gap-2.5 mt-2">
              {socials.map((soc, idx) => {
                const Icon = soc.icon;
                return (
                  <a 
                    key={idx} 
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center w-8.5 h-8.5 rounded-full border border-white/10 hover:border-brand-red text-white/70 hover:text-brand-red bg-transparent hover:shadow-[0_0_15px_rgba(200,10,18,0.15)] hover:scale-105 transition-all duration-300 cursor-pointer"
                  >
                    <Icon size={13} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-2 flex flex-col items-start gap-3">
            <h4 className="font-display text-[0.68rem] font-black uppercase tracking-[0.2em] text-white/90">
              QUICK LINKS
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.path} 
                    onClick={(e) => handleNavigatePage(link.path, e)}
                    className="text-[0.72rem] text-white/45 hover:text-brand-red font-semibold transition-colors duration-200 uppercase tracking-wider"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs Links */}
          <div className="col-span-2 flex flex-col items-start gap-3">
            <h4 className="font-display text-[0.68rem] font-black uppercase tracking-[0.2em] text-white/90">
              PROGRAMS
            </h4>
            <ul className="flex flex-col gap-2">
              {programLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.path} 
                    onClick={(e) => handleNavigatePage(link.path, e)}
                    className="text-[0.72rem] text-white/45 hover:text-brand-red font-semibold transition-colors duration-200 uppercase tracking-wider"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-span-2 flex flex-col items-start gap-3">
            <h4 className="font-display text-[0.68rem] font-black uppercase tracking-[0.2em] text-white/90">
              CONTACT INFO
            </h4>
            <ul className="flex flex-col gap-3">
              {contactDetails.map((det, idx) => {
                const Icon = det.icon;
                return (
                  <li key={idx} className="flex gap-2">
                    <Icon size={13} className="text-brand-red mt-0.5 shrink-0" />
                    {det.href ? (
                      <a href={det.href} className="text-[0.68rem] text-white/45 hover:text-white font-semibold transition-colors leading-tight">
                        {det.text}
                      </a>
                    ) : (
                      <span className="text-[0.68rem] text-white/45 font-semibold leading-tight">
                        {det.text}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="col-span-2 flex flex-col items-start gap-3 w-full">
            <h4 className="font-display text-[0.68rem] font-black uppercase tracking-[0.2em] text-white/90">
              NEWSLETTER
            </h4>
            <p className="text-[0.68rem] text-white/50 leading-relaxed font-semibold">
              Subscribe to get updates on new programs, offers and fitness tips.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2 w-full mt-1">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-[#0d0d0f] border border-white/10 rounded-sm py-2.5 px-3 text-[0.68rem] text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors"
              />
              <button 
                type="submit"
                className="py-2.5 px-4 bg-brand-red hover:bg-brand-red-bright text-[0.68rem] font-black uppercase tracking-wider text-white transition-all duration-300 rounded-sm shadow-red-glow hover:shadow-red-glow-strong"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>

        </div>

        {/* Mobile Accordion Footer Layout (Displayed on Mobile) */}
        <div className="flex flex-col md:hidden text-left gap-1 mb-8">
          
          {/* Brand & description */}
          <div className="flex flex-col items-start gap-3.5 mb-6 px-1">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
              className="flex items-center gap-2 select-none group"
            >
              <svg viewBox="0 0 100 80" className="w-6.5 h-6.5 text-brand-red fill-current">
                <path d="M10 70 L35 20 L50 48 L65 18 L90 70 H74 L55 38 L42 60 L28 38 L16 70 Z" />
              </svg>
              <div className="flex flex-col">
                <span className="font-display font-black text-base tracking-[0.15em] text-white leading-none uppercase">
                  Ironpeak
                </span>
                <span className="font-display font-extrabold text-[0.5rem] tracking-[0.35em] text-brand-red uppercase leading-none mt-0.5">
                  Fitness
                </span>
              </div>
            </a>
            <p className="text-[0.68rem] text-white/50 leading-relaxed font-semibold max-w-[280px]">
              Kurnool's #1 Premium Gym. Elite training. World-class equipment. Expert guidance. Transform your body, elevate your life.
            </p>
          </div>

          {/* Accordion 1: Quick Links */}
          <div className="border-b border-white/[0.04] py-3.5">
            <button 
              onClick={() => toggleMobileSection('quick')}
              className="w-full flex items-center justify-between font-display text-[0.7rem] font-black uppercase tracking-[0.2em] text-white cursor-pointer"
            >
              <span>QUICK LINKS</span>
              <span className="text-white/40 text-sm font-semibold">{activeMobileSection === 'quick' ? '-' : '+'}</span>
            </button>
            <div className={`transition-all duration-300 overflow-hidden ${activeMobileSection === 'quick' ? 'max-h-[300px] mt-3' : 'max-h-0'}`}>
              <ul className="flex flex-col gap-2.5 pl-1 pb-2">
                {quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <a 
                      href={link.path} 
                      onClick={(e) => handleNavigatePage(link.path, e)}
                      className="text-[0.68rem] text-white/45 font-semibold hover:text-white uppercase tracking-wider block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Accordion 2: Programs */}
          <div className="border-b border-white/[0.04] py-3.5">
            <button 
              onClick={() => toggleMobileSection('programs')}
              className="w-full flex items-center justify-between font-display text-[0.7rem] font-black uppercase tracking-[0.2em] text-white cursor-pointer"
            >
              <span>PROGRAMS</span>
              <span className="text-white/40 text-sm font-semibold">{activeMobileSection === 'programs' ? '-' : '+'}</span>
            </button>
            <div className={`transition-all duration-300 overflow-hidden ${activeMobileSection === 'programs' ? 'max-h-[250px] mt-3' : 'max-h-0'}`}>
              <ul className="flex flex-col gap-2.5 pl-1 pb-2">
                {programLinks.map((link, idx) => (
                  <li key={idx}>
                    <a 
                      href={link.path} 
                      onClick={(e) => handleNavigatePage(link.path, e)}
                      className="text-[0.68rem] text-white/45 font-semibold hover:text-white uppercase tracking-wider block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Accordion 3: Contact Info */}
          <div className="border-b border-white/[0.04] py-3.5">
            <button 
              onClick={() => toggleMobileSection('contact')}
              className="w-full flex items-center justify-between font-display text-[0.7rem] font-black uppercase tracking-[0.2em] text-white cursor-pointer"
            >
              <span>CONTACT INFO</span>
              <span className="text-white/40 text-sm font-semibold">{activeMobileSection === 'contact' ? '-' : '+'}</span>
            </button>
            <div className={`transition-all duration-300 overflow-hidden ${activeMobileSection === 'contact' ? 'max-h-[250px] mt-3' : 'max-h-0'}`}>
              <ul className="flex flex-col gap-3 pl-1 pb-2">
                {contactDetails.map((det, idx) => {
                  const Icon = det.icon;
                  return (
                    <li key={idx} className="flex gap-2">
                      <Icon size={12} className="text-brand-red mt-0.5 shrink-0" />
                      {det.href ? (
                        <a href={det.href} className="text-[0.65rem] text-white/45 font-semibold leading-tight block">
                          {det.text}
                        </a>
                      ) : (
                        <span className="text-[0.65rem] text-white/45 font-semibold leading-tight block">
                          {det.text}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Accordion 4: Newsletter */}
          <div className="border-b border-white/[0.04] py-3.5">
            <button 
              onClick={() => toggleMobileSection('newsletter')}
              className="w-full flex items-center justify-between font-display text-[0.7rem] font-black uppercase tracking-[0.2em] text-white cursor-pointer"
            >
              <span>NEWSLETTER</span>
              <span className="text-white/40 text-sm font-semibold">{activeMobileSection === 'newsletter' ? '-' : '+'}</span>
            </button>
            <div className={`transition-all duration-300 overflow-hidden ${activeMobileSection === 'newsletter' ? 'max-h-[250px] mt-3' : 'max-h-0'}`}>
              <div className="flex flex-col gap-3 pl-1 pb-2 w-full">
                <p className="text-[0.65rem] text-white/50 leading-relaxed font-semibold">
                  Subscribe to get updates on new programs, offers and fitness tips.
                </p>
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2 w-full">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-[#060606] border border-white/10 rounded-sm py-2 px-3 text-[0.65rem] text-white placeholder-white/30 focus:border-brand-red/35 focus:outline-none transition-colors"
                  />
                  <button 
                    type="submit"
                    className="py-2.5 px-4 bg-brand-red hover:bg-brand-red-bright text-[0.65rem] font-black uppercase tracking-wider text-white transition-colors duration-300 rounded-sm cursor-pointer"
                  >
                    SUBSCRIBE
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright details bar */}
        <div className="border-t border-white/[0.04] pt-8 mt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left select-none text-[0.625rem] sm:text-[0.65rem] font-extrabold tracking-widest text-white/35 uppercase">
          
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
            <span>
              © 2024 IRONPEAK FITNESS. All Rights Reserved.
            </span>
          </div>

          <div className="hidden sm:block text-white/30 text-[0.625rem]">
            Made with ❤️ for a stronger you.
          </div>

          <div className="flex items-center gap-4.5">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>

          {/* Social media icons on bottom right on mobile */}
          <div className="flex md:hidden items-center gap-3 mt-1 pb-2">
            {socials.map((soc, idx) => {
              const Icon = soc.icon;
              return (
                <a 
                  key={idx} 
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-white/60 hover:text-brand-red hover:border-brand-red transition-all duration-300 cursor-pointer"
                >
                  <Icon size={13} />
                </a>
              );
            })}
          </div>

        </div>

      </Container>
    </footer>
  );
};

export default Footer;
