import React from 'react';
import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';

/**
 * Elegant transparent ghost keyline button featuring slow hover scales, fine line borders, 
 * subtle glowing radial hovers, and premium magnetic cursor locks.
 */
export const SecondaryButton = ({
  children,
  onClick,
  href,
  className = '',
  magnetic = true,
  strength = 0.18,
  ...props
}) => {
  // Activate magnetic attraction if enabled
  const magneticRef = useMagnetic(magnetic ? strength : 0);

  const content = (
    <motion.span
      ref={magneticRef}
      className={`relative inline-flex items-center justify-center px-8 py-4.5 font-display text-[0.8rem] font-extrabold uppercase tracking-[0.2em] text-white bg-transparent border border-white/10 rounded-sm cursor-pointer overflow-hidden select-none transition-all duration-500 hover:border-brand-red/60 hover:shadow-[0_0_25px_rgba(200,10,18,0.08)] ${className}`}
      whileHover={{ 
        scale: 1.025,
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
      }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background soft red sweep on hover */}
      <span className="absolute inset-0 w-full h-full bg-brand-red/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
      
      {/* Light sweep sweep overlay */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.8s_infinite] z-0" />

      {/* Button contents */}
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

export default SecondaryButton;
