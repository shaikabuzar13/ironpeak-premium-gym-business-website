import React from 'react';

const GradientOverlay = () => {
  return (
    <>
      {/* Hardware-accelerated High-fidelity Vignette Frame */}
      <div className="cinematic-vignette pointer-events-none" />
      
      {/* Top Header Fade Shroud */}
      <div className="fixed top-0 left-0 w-full h-[20vh] bg-gradient-to-b from-obsidian via-obsidian/70 to-transparent pointer-events-none z-10" />
      
      {/* Bottom Footer/Mobile Bar Shroud */}
      <div className="fixed bottom-0 left-0 w-full h-[25vh] bg-gradient-to-t from-obsidian via-obsidian/85 to-transparent pointer-events-none z-10" />
      
      {/* Horizontal Ambient Edge Light blockers */}
      <div className="fixed top-0 left-0 h-full w-[4vw] bg-gradient-to-r from-obsidian to-transparent pointer-events-none z-10 opacity-60 md:opacity-40" />
      <div className="fixed top-0 right-0 h-full w-[4vw] bg-gradient-to-l from-obsidian to-transparent pointer-events-none z-10 opacity-60 md:opacity-40" />
    </>
  );
};

export default GradientOverlay;
