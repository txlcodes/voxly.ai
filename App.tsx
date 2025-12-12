import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import DemoSection from './components/DemoSection';
import CRMIntegration from './components/CRMIntegration';
import Pricing from './components/Pricing';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 origin-left z-50"
      style={{ scaleX }}
    />
  );
};

const App = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add scroll reveal class for CSS animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section').forEach((section) => {
      observer.observe(section);
    });

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-indigo-500/30 selection:text-indigo-200">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <DemoSection />
        <CRMIntegration />
        <Features />
        <Pricing />
        
        {/* Footer Preview */}
        <motion.footer 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-12 border-t border-white/5 bg-black"
        >
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-zinc-500 text-sm">
                    © 2024 Voxly AI Inc. All rights reserved.
                </div>
                <div className="flex gap-6">
                    <a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm hover:scale-105 inline-block transition-transform">Privacy</a>
                    <a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm hover:scale-105 inline-block transition-transform">Terms</a>
                    <a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm hover:scale-105 inline-block transition-transform">Twitter</a>
                </div>
            </div>
        </motion.footer>
      </main>
    </div>
  );
};

export default App;