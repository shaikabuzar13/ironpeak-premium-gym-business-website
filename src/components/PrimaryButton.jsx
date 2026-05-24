import React from 'react';
import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';

/**
 * Premium solid-fill Call-to-Action button featuring custom magnetic cursor physics, 
 * elegant overlay sweeps, and ambient red glowing shadows.
 */
export const PrimaryButton = ({
  children,
  onClick,
  href,
  className = '',
  magnetic = true,
  strength = 0.2,
  glow = true,
  ...props
}) => {
  // Activate magnetic attraction if enabled
  const magneticRef = useMagnetic(magnetic ? strength : 0);
  
  const content = (
    <motion.span 
      ref={magneticRef}
      className={`relative inline-flex items-center justify-center px-8 py-4.5 font-display text-[0.8rem] font-extrabold uppercase tracking-[0.2em] text-white bg-brand-red border border-brand-red rounded-sm cursor-pointer overflow-hidden select-none transition-shadow duration-500 ${
        glow ? 'shadow-red-glow hover:shadow-red-glow-strong' : ''
      } ${className}`}
      whileHover={{ 
        scale: 1.025,
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
      }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Slow premium background sliding color swap */}
      <span className="absolute inset-0 w-full h-full bg-brand-red-bright transition-transform duration-700 ease-cinematic transform translate-y-full group-hover:translate-y-0 z-0" />
      
      {/* Light diagonal sweep shimmer on hover */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] z-0" />
      
      {/* Discrete top highlights */}
      <span className="absolute top-0 left-0 w-full h-[1px] bg-white/15 z-10" />

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
      </span>
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} className="group inline-block focus:outline-none" {...props}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="group inline-block focus:outline-none" {...props}>
      {content}
    </button>
  );
};

export default PrimaryButton;
