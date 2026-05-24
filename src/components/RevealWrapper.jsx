import React from 'react';
import { motion } from 'framer-motion';

/**
 * High-end reveal animation wrapper using hardware-accelerated Framer Motion variants.
 * @param {React.ReactNode} children - React elements to animate
 * @param {'upward' | 'fade' | 'scale' | 'text'} type - Type of cinematic animation
 * @param {number} delay - Animation delay in seconds
 * @param {number} duration - Animation duration in seconds
 * @param {string} className - Additional CSS classes
 * @param {number} threshold - Viewport trigger threshold
 */
export const RevealWrapper = ({
  children,
  type = 'upward',
  delay = 0,
  duration = 1.1,
  className = '',
  threshold = 0.1,
}) => {
  const getVariants = () => {
    switch (type) {
      case 'fade':
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 }
        };
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.94 },
          visible: { opacity: 1, scale: 1 }
        };
      case 'text':
        return {
          hidden: { y: '110%' },
          visible: { y: '0%' }
        };
      case 'upward':
      default:
        return {
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0 }
        };
    }
  };

  const isText = type === 'text';

  const motionProps = {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, margin: `-${threshold * 100}% 0px` },
    transition: {
      duration: duration,
      delay: delay,
      ease: [0.16, 1, 0.3, 1] // Custom premium cubic-bezier easeOutExpo
    },
    variants: getVariants()
  };

  // For typography heading slide reveals, wrap in a overflow-hidden mask
  if (isText) {
    return (
      <span className={`overflow-hidden block py-[0.05em] leading-normal ${className}`}>
        <motion.span className="block" {...motionProps}>
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <motion.div className={className} {...motionProps}>
      {children}
    </motion.div>
  );
};

export default RevealWrapper;
