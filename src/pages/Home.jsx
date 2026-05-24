import React from 'react';
import Header from '../sections/Header';
import Hero from '../sections/Hero';
import Marquee from '../sections/Marquee';
import Features from '../sections/Features';
import Calculators from '../sections/Calculators';
import Programs from '../sections/Programs';
import Trainers from '../sections/Trainers';
import Pricing from '../sections/Pricing';
import Transformations from '../sections/Transformations';
import VirtualTour from '../sections/VirtualTour';
import Community from '../sections/Community';
import Blog from '../sections/Blog';
import CallToAction from '../sections/CallToAction';
import Footer from '../sections/Footer';

export const Home = () => {
  return (
    <div className="relative w-full overflow-x-hidden min-h-screen bg-obsidian flex flex-col justify-between">
      {/* Navigation Fixed Header */}
      <Header />

      {/* Main Cinematic luxury layout */}
      <div className="relative w-full">
        <Hero />
        <Marquee />
        <Features />
        <Programs />
        <Trainers />
        <Calculators />
        <Pricing />
        <Transformations />
        <VirtualTour />
        <Community />
        <Blog />
        <CallToAction />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
