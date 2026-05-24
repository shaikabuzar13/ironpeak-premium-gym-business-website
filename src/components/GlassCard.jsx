import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Glass Card container supporting layered glassmorphism, 
 * fine-line high-contrast borders, custom hover-elevations, Awwwards shine sweeps, and atmospheric glows.
 */
export const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  glowEffect = false,
  ...props
}) => {
  return (
    <motion.div
      className={`relative rounded-sm overflow-hidden p-6 sm:p-8 select-none transition-colors duration-500 ${
        glowEffect ? 'glass-premium-glow' : 'glass-premium'
      } ${hoverEffect ? 'hover-shine-sweep group/card' : ''} ${className}`}
      whileHover={hoverEffect ? {
        y: -6,
        borderColor: 'rgba(200, 10, 18, 0.35)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.85), 0 0 30px rgba(200, 10, 18, 0.08)',
      } : {}}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} // Luxury cubic-bezier curve
      {...props}
    >
      {/* Top Edge Ambient Mirror Highlight */}
      <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent z-10 pointer-events-none" />
      
      {/* Ambient Red glow on hover */}
      <span className="absolute -top-[20%] -left-[20%] w-[50%] h-[50%] rounded-full bg-brand-red opacity-0 group-hover/card:opacity-[0.06] blur-[50px] transition-opacity duration-700 pointer-events-none z-0" />
      
      {/* Inner shadow overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] via-transparent to-black/40 pointer-events-none z-0" />
      
      {/* Render children directly to allow custom layouts (flex, row/col grid, stretch, etc.) to function properly */}
      {children}
    </motion.div>
  );
};

export default GlassCard;
