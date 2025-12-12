import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const [lastScrollY, setLastScrollY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastScrollY(latest);
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#features', label: 'Solutions' },
    { href: '#demo', label: 'Live Demo' },
    { href: '#pricing', label: 'Pricing' }
  ];

  return (
    <motion.header 
      initial={{ y: 0 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-white/10 py-4 shadow-lg' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.a 
          href="#"
          className="flex items-center gap-3 group cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Premium Logo Icon: Metallic/Glassy V shape */}
          <div className="relative w-10 h-10 flex items-center justify-center">
            <motion.div 
              className="absolute inset-0 bg-gradient-to-tr from-zinc-200 via-zinc-400 to-zinc-200 rounded-xl opacity-20 group-hover:opacity-30 transition-opacity blur-[1px]"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative bg-black border border-white/20 rounded-lg w-full h-full flex items-center justify-center overflow-hidden group-hover:border-white/40 transition-colors">
               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
               <motion.div
                 animate={{ 
                   opacity: [0.5, 1, 0.5],
                   scale: [1, 1.1, 1]
                 }}
                 transition={{ 
                   duration: 2, 
                   repeat: Infinity,
                   ease: "easeInOut"
                 }}
               >
                 <Sparkles className="w-4 h-4 text-zinc-300 absolute top-2 right-2" />
               </motion.div>
               <span className="font-serif italic font-bold text-2xl text-white mt-1 mr-1 relative z-10">V</span>
            </div>
          </div>
          
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">Voxly.ai</span>
        </motion.a>
        
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-zinc-400 hover:text-white transition-colors px-3 py-2 rounded-lg group"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {item.label}
              <motion.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <motion.a 
            href="#" 
            className="hidden sm:block text-sm font-medium text-white hover:text-indigo-400 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.a>
          <motion.button 
            className="px-4 py-2 text-sm font-semibold text-black bg-white rounded-full hover:bg-zinc-200 transition-colors relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10">Get Started</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;