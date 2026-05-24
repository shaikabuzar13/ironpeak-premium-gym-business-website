import React from 'react';
import { motion } from 'framer-motion';

const GlowBackground = () => {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-obsidian">
      {/* Top Right Deep Red Atmosphere Node */}
      <motion.div 
        className="absolute -top-[10%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-brand-red opacity-[0.09] blur-[120px] md:blur-[180px]"
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Bottom Left Cinematic Glow Node */}
      <motion.div 
        className="absolute -bottom-[15%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-brand-red-bright opacity-[0.06] blur-[140px] md:blur-[220px]"
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 30, -40, 0],
          scale: [1, 0.93, 1.07, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Gold Accents Node for Luxury Contrast */}
      <motion.div 
        className="absolute top-[25%] left-[15%] w-[45vw] h-[45vw] rounded-full bg-accent-gold opacity-[0.015] blur-[160px] md:blur-[240px]"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* High-contrast Vignette Grid and Linear Gradients to enforce dark borders */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-obsidian opacity-90" />
    </div>
  );
};

export default GlowBackground;
