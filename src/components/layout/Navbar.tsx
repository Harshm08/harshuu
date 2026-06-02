import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import ThemeToggle from '../ui/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';
import { portfolioData } from '../../data/portfolio';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

const Navbar: React.FC = React.memo(() => {
  const { isDark } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Track active section using the custom hook
  const activeSection = useScrollSpy(navLinks.map(link => link.id), 80);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Throttle scroll event using requestAnimationFrame
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledHandleScroll, { passive: true });
    // Initialize
    handleScroll();

    return () => {
      window.removeEventListener('scroll', throttledHandleScroll);
    };
  }, []);

  // Handle smooth scroll for anchor links
  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 120, damping: 20 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ease-in-out will-change-transform ${
          isScrolled 
            ? 'backdrop-blur-md border-b' 
            : 'bg-transparent border-b border-transparent'
        }`}
        style={isScrolled ? {
          backgroundColor: 'var(--color-overlay)',
          borderBottomColor: 'var(--color-divider)',
        } : undefined}
      >
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="flex justify-between items-center h-20 md:h-24">
            {/* Left: Logo */}
            <div 
              className="flex items-center cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="h-16 md:h-20 flex items-center justify-center transition-transform group-hover:scale-105">
                <img 
                  src={isDark ? '/dark_mode_logo.png' : '/logo_light_mode.png'} 
                  alt="Harsh Malakar" 
                  className="h-full w-auto object-contain" 
                />
              </div>
            </div>

            {/* Center: Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className="relative text-[15px] font-medium transition-colors hover:text-cyan group focus:outline-none"
                  >
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className={`${isActive ? 'text-cyan' : 'text-muted'} block py-1`}
                    >
                      {link.name}
                    </motion.span>
                    
                    {/* Animated Underline */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavUnderline"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cyan rounded-full"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: Theme Toggle, CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <ThemeToggle />

              <motion.a
                href={portfolioData.resume || '#'}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex items-center justify-center px-6 py-2 border border-accent text-text text-[15px] font-medium rounded-full hover:bg-accent hover:text-white hover:shadow-[0_0_15px_rgba(29,78,216,0.3)] transition-all duration-300"
              >
                Download Resume
              </motion.a>

              {/* Mobile Hamburger Toggle */}
              <button
                className="md:hidden flex flex-col items-center justify-center w-10 h-10 relative focus:outline-none z-50"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Navigation"
              >
                <motion.span
                  animate={{ 
                    rotate: isMobileMenuOpen ? 45 : 0, 
                    y: isMobileMenuOpen ? 6 : 0 
                  }}
                  className="w-5 h-[2px] bg-text absolute top-[14px] rounded-full transition-transform"
                />
                <motion.span
                  animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                  className="w-5 h-[2px] bg-text absolute top-[20px] rounded-full transition-opacity"
                />
                <motion.span
                  animate={{ 
                    rotate: isMobileMenuOpen ? -45 : 0, 
                    y: isMobileMenuOpen ? -6 : 0 
                  }}
                  className="w-5 h-[2px] bg-text absolute top-[26px] rounded-full transition-transform"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 backdrop-blur-xl flex flex-col justify-center items-center md:hidden"
            style={{
              backgroundColor: 'var(--color-overlay-heavy)',
            }}
          >
            <div className="flex flex-col items-center gap-8 w-full px-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-2xl font-display font-medium tracking-wide ${
                    activeSection === link.id ? 'text-cyan' : 'text-text'
                  } hover:text-cyan transition-colors`}
                >
                  {link.name}
                </motion.button>
              ))}
              
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.1 + navLinks.length * 0.1 }}
                href={portfolioData.resume || '#'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 px-8 py-3 border border-accent text-text font-medium rounded-full hover:bg-accent hover:text-white hover:shadow-[0_0_20px_rgba(29,78,216,0.3)] transition-all"
              >
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
