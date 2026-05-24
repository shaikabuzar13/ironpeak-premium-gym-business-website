import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import NoiseTexture from '../components/NoiseTexture';
import GlowBackground from '../components/GlowBackground';
import GradientOverlay from '../components/GradientOverlay';
import SmoothScroll from '../components/SmoothScroll';

/**
 * Base Application Layout binding together the high-end smooth scroll matrix, 
 * film-grain noise texture, moving lighting glows, screen edge vignettes, and premium hot toasts.
 */
export const GlobalLayout = ({ children }) => {
  return (
    <HelmetProvider>
      <SmoothScroll>
        {/* Premium Atmosphere Layers */}
        <NoiseTexture />
        <GlowBackground />
        <GradientOverlay />
        
        {/* Custom Cinematic Toast alerts for premium UX feedback */}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            duration: 4500,
            style: {
              background: 'rgba(9, 9, 10, 0.95)',
              backdropFilter: 'blur(12px)',
              color: '#f5f5f7',
              border: '1px solid rgba(200, 10, 18, 0.3)',
              borderRadius: '4px',
              fontFamily: 'Outfit, sans-serif',
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6), 0 0 15px rgba(200, 10, 18, 0.05)',
            }
          }}
        />

        {/* Relative content page tree */}
        <div className="relative w-full min-h-screen z-10 flex flex-col justify-between overflow-x-hidden">
          <main className="w-full flex-grow">
            {children}
          </main>
        </div>
      </SmoothScroll>
    </HelmetProvider>
  );
};

export default GlobalLayout;
