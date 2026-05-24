import React from 'react';
import { motion } from 'framer-motion';

/**
 * Editorial typography Section Heading featuring premium visual accents,
 * tighter line-heights, letter-spacing, and spring animations.
 */
export const SectionHeading = ({
  subtitle,
  title,
  titleAccent,
  alignment = 'left',
  className = '',
}) => {
  const isCenter = alignment === 'center';

  return (
    <div className={`flex flex-col gap-2 ${isCenter ? 'items-center text-center' : 'items-start text-left'} ${className}`}>
      {subtitle && (
        <motion.span 
          className="text-[0.65rem] sm:text-[0.72rem] md:text-[0.78rem] font-black uppercase tracking-[0.32em] text-brand-red select-none block leading-none"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {subtitle}
        </motion.span>
      )}
      
      <motion.h2 
        className="text-[1.8rem] sm:text-[2.6rem] md:text-[3.4rem] lg:text-[3.8rem] text-white font-black tracking-tight uppercase leading-[0.95] mt-1 font-display"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        {title}{' '}
        {titleAccent && (
          <span className="text-brand-red bg-clip-text bg-gradient-to-r from-brand-red to-brand-red-bright">
            {titleAccent}
          </span>
        )}
      </motion.h2>
    </div>
  );
};

export default SectionHeading;
