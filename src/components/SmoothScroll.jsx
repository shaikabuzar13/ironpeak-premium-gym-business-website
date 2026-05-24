import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger plugin immediately
gsap.registerPlugin(ScrollTrigger);

const ScrollContext = createContext(null);

export const useScroll = () => useContext(ScrollContext);

export const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis Scroll system
    const lenisInstance = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Luxury exponential ease
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95, // Elegant deliberate weight
      touchMultiplier: 1.15,
      infinite: false,
    });

    lenisRef.current = lenisInstance;

    // Instantly scroll Lenis to top on routing triggers (popstate)
    const handleRouteScroll = () => {
      lenisInstance.scrollTo(0, { immediate: true });
    };
    window.addEventListener('popstate', handleRouteScroll);

    // Connect Lenis scroll events to GSAP's ScrollTrigger tracker
    lenisInstance.on('scroll', ScrollTrigger.update);

    // Sync Lenis rendering to GSAP ticker for ultra-stable sync frames
    const tickHandler = (time) => {
      lenisInstance.raf(time * 1000);
    };
    gsap.ticker.add(tickHandler);

    // Disable lag smoothing to align CSS interactions with real-time hardware repaint
    gsap.ticker.lagSmoothing(0);

    // Mobile specific adjustments to maximize refresh performance on iPhone SE / S20
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        lenisInstance.options.duration = 1.0;
        lenisInstance.options.touchMultiplier = 1.0;
      } else {
        lenisInstance.options.duration = 1.4;
        lenisInstance.options.touchMultiplier = 1.15;
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial setup

    // Clean up connections on unmount
    return () => {
      window.removeEventListener('popstate', handleRouteScroll);
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(tickHandler);
      lenisInstance.destroy();
    };
  }, []);

  return (
    <ScrollContext.Provider value={lenisRef.current}>
      {children}
    </ScrollContext.Provider>
  );
};

export default SmoothScroll;
