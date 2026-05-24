import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';
import Container from '../components/Container';
import { useScroll } from '../components/SmoothScroll';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const lenis = useScroll();

  // Track window scroll state to add premium background transition
  useEffect(() => {
    const handleScrollState = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScrollState);
    return () => window.removeEventListener('scroll', handleScrollState);
  }, []);

  // IntersectionObserver to highlight active scrolling sections on navbar
  useEffect(() => {
    if (window.location.pathname !== '/') return;

    const sections = ['home', 'programs', 'trainers', 'calculators', 'pricing', 'transformations', 'blog', 'contact', 'virtual-tour'];
    const observers = [];

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Map section IDs to header active states
          if (entry.target.id === 'virtual-tour') {
            setActiveSection('virtual-tour');
          } else {
            setActiveSection(entry.target.id);
          }
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // trigger when section occupies center of viewport
      threshold: 0,
    };

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        const obs = new IntersectionObserver(observerCallback, observerOptions);
        obs.observe(element);
        observers.push(obs);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [lenis]);

  const menuItems = [
    { label: 'Home', id: 'home', hash: true },
    { label: 'Programs', id: 'programs', hash: true },
    { label: 'Trainers', id: 'trainers', hash: true },
    { label: 'Schedule', id: 'calculators', hash: true },
    { label: 'Pricing', id: 'pricing', hash: true },
    { label: 'Gallery', id: 'virtual-tour', hash: true }, // Mapped Gallery to virtual-tour
    { label: 'Blog', id: 'blog', hash: true },
    { label: 'Contact', id: 'contact', hash: true },
  ];

  const handleScrollTo = (id, e) => {
    e.preventDefault();
    setIsOpen(false);

    if (window.location.pathname !== '/') {
      // Navigate to home page first, then scroll
      window.history.pushState(null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
      
      // Delay scrolling slightly until home page mounts
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 250);
    } else {
      if (lenis) {
        lenis.scrollTo(`#${id}`, { offset: -70 });
      } else {
        const element = document.getElementById(id);
        if (element) {
          const yOffset = -70;
          const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    }
  };

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    setIsOpen(false);
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled || window.location.pathname !== '/'
          ? 'bg-obsidian/95 backdrop-blur-xl border-white/[0.04] py-3' 
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <Container className="flex items-center justify-between">
        
        {/* Brand Logo with Red Double-Peak Icon */}
        <a 
          href="/" 
          onClick={(e) => handleNavigatePage('/', e)} 
          className="flex items-center gap-2 select-none group"
        >
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 100 80" className="w-7 h-7 text-brand-red fill-current transition-transform duration-500 group-hover:scale-110">
              <path d="M10 70 L35 20 L50 48 L65 18 L90 70 H74 L55 38 L42 60 L28 38 L16 70 Z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-base md:text-lg tracking-[0.15em] text-white leading-none uppercase">
              Ironpeak
            </span>
            <span className="font-display font-extrabold text-[0.55rem] md:text-[0.6rem] tracking-[0.35em] text-brand-red uppercase leading-none mt-0.5">
              Fitness
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {menuItems.map((item) => {
            const isActive = window.location.pathname === '/' && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleScrollTo(item.id, e)}
                className={`font-display text-[0.7rem] font-bold tracking-[0.18em] uppercase transition-all duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-brand-red after:transition-transform after:duration-500 ${
                  isActive 
                    ? 'text-brand-red after:scale-x-100 after:origin-left' 
                    : 'text-white/60 hover:text-white after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* CTA Actions on Right */}
        <div className="hidden lg:flex items-center gap-3.5">
          <a 
            href="/join" 
            onClick={(e) => handleNavigatePage('/join', e)} 
            className="border border-white/20 hover:border-brand-red hover:bg-brand-red/5 px-4 py-2 text-[0.68rem] font-black tracking-[0.18em] text-white uppercase transition-all duration-300 rounded-sm"
          >
            Free Trial
          </a>
          <a 
            href="/join" 
            onClick={(e) => handleNavigatePage('/join', e)} 
            className="bg-brand-red hover:bg-brand-red-bright px-4 py-2 text-[0.68rem] font-black tracking-[0.18em] text-white uppercase transition-all duration-300 rounded-sm hover:shadow-[0_0_15px_rgba(200,10,18,0.3)]"
          >
            Join Now
          </a>
          
          {/* Quick Contact Circle Icon Button */}
          <a 
            href="tel:+918500090000" 
            className="flex items-center justify-center w-8.5 h-8.5 rounded-full border border-white/10 hover:border-brand-red hover:shadow-[0_0_15px_rgba(200,10,18,0.1)] text-white hover:text-brand-red transition-all duration-300 bg-white/[0.01]"
            title="Call Our Concierge"
          >
            <FiPhone size={13} />
          </a>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="flex lg:hidden items-center justify-center w-9.5 h-9.5 border border-white/10 rounded-sm text-white hover:text-brand-red hover:border-brand-red/40 bg-white/[0.01] transition-all duration-300 z-50 focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>

      </Container>

      {/* High-End Fullscreen Mobile Navigation Drawer */}
      <div 
        className={`fixed inset-0 w-full h-screen bg-obsidian/98 backdrop-blur-2xl z-40 flex flex-col justify-center items-center transition-all duration-500 ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}
      >
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[60vw] h-[60vw] rounded-full bg-brand-red opacity-[0.05] blur-[80px]" />
        
        <nav className="flex flex-col gap-5 items-center text-center relative z-10 w-full max-w-[280px]">
          {menuItems.map((item, idx) => {
            const isActive = window.location.pathname === '/' && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleScrollTo(item.id, e)}
                style={{ transitionDelay: isOpen ? `${idx * 40}ms` : '0ms' }}
                className={`font-display text-base font-bold tracking-[0.2em] uppercase transition-all duration-300 transform ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                } ${isActive ? 'text-brand-red' : 'text-white/50 hover:text-white'}`}
              >
                {item.label}
              </a>
            );
          })}
          
          <div 
            style={{ transitionDelay: isOpen ? '320ms' : '0ms' }}
            className={`flex flex-col gap-3 w-full mt-6 transition-all duration-300 transform ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <a 
              href="/join" 
              onClick={(e) => handleNavigatePage('/join', e)} 
              className="bg-brand-red text-center py-3 text-xs font-black tracking-[0.2em] text-white uppercase rounded-sm"
            >
              Join Now
            </a>
            <a 
              href="/join" 
              onClick={(e) => handleNavigatePage('/join', e)} 
              className="border border-white/20 text-center py-3 text-xs font-black tracking-[0.2em] text-white uppercase rounded-sm bg-transparent"
            >
              Free Trial
            </a>
          </div>
        </nav>
      </div>

    </header>
  );
};

export default Header;
