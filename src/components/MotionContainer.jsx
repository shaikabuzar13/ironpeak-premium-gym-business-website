import React from 'react';
import { motion } from 'framer-motion';

/**
 * Orchestrates staggered animated layout reveals for child motion elements.
 * @param {React.ReactNode} children - Child elements that inherit animate triggers
 * @param {number} delay - Base container delay in seconds
 * @param {number} staggerChildren - Time between triggering adjacent children
 * @param {string} className - Additional CSS classes
 */
export const MotionContainer = ({
  children,
  delay = 0,
  staggerChildren = 0.12,
  className = '',
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerChildren,
        delayChildren: delay,
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default MotionContainer;
