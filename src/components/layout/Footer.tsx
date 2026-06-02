import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Mail, Download } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

const Footer: React.FC = () => {
  const { isDark } = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative pt-12" style={{ backgroundColor: 'var(--color-footer-bg)' }}>
      
      {/* ROW 1: Top Divider */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-cyan" />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        
        {/* ROW 2: Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12">
          
          {/* Left Column: Brand */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
                <img 
                  src={isDark ? '/dark_mode_logo.png' : '/logo_light_mode.png'} 
                  alt="HM Logo" 
                  className="w-full h-full object-contain" 
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-text text-lg leading-none tracking-wide">
                  Harsh Malakar
                </span>
                <span className="text-cyan text-xs font-semibold tracking-widest uppercase mt-1">
                  Data Analyst
                </span>
              </div>
            </div>
            <p className="text-muted/80 text-[15px] max-w-xs leading-relaxed">
              Turning raw data into decisions that matter. Delivering actionable insights through comprehensive dashboards and deep analysis.
            </p>
          </div>

          {/* Center Column: Quick Links */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs" style={{ color: 'var(--color-white-soft)' }}>Quick Links</h4>
            <nav className="flex flex-col items-center md:items-start gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="text-muted hover:text-text transition-all duration-300 hover:-translate-y-0.5 text-[15px]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Right Column: Socials */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start">
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs" style={{ color: 'var(--color-white-soft)' }}>Connect</h4>
            
            <div className="flex gap-4 mb-8">
              <a 
                href={portfolioData.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center text-muted transition-all duration-300 hover:scale-110 hover:bg-accent hover:text-white hover:shadow-[0_0_15px_rgba(29,78,216,0.5)]"
                style={{ backgroundColor: 'var(--color-surface-2)' }}
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a 
                href={portfolioData.github} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center text-muted transition-all duration-300 hover:scale-110 hover:bg-accent hover:text-white hover:shadow-[0_0_15px_rgba(29,78,216,0.5)]"
                style={{ backgroundColor: 'var(--color-surface-2)' }}
                aria-label="GitHub"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a 
                href={`mailto:${portfolioData.email}`}
                className="w-10 h-10 rounded-full flex items-center justify-center text-muted transition-all duration-300 hover:scale-110 hover:bg-accent hover:text-white hover:shadow-[0_0_15px_rgba(29,78,216,0.5)]"
                style={{ backgroundColor: 'var(--color-surface-2)' }}
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <a 
              href={portfolioData.resume || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted hover:text-text transition-all duration-300 hover:-translate-y-0.5 text-[15px]"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>

        </div>

        {/* ROW 3: Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left" style={{ borderTop: '1px solid var(--color-divider)' }}>
          <p className="text-muted/60 text-[13px]">
            &copy; {new Date().getFullYear()} Harsh Malakar. All rights reserved.
          </p>
          <p className="text-muted/60 text-[13px]">
            Built with React &amp; <span className="text-red-500 mx-0.5">❤️</span> in Indore, India
          </p>
        </div>

      </div>

      {/* Scroll-to-top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-11 h-11 rounded-full bg-accent text-white flex items-center justify-center shadow-[0_4px_20px_rgba(29,78,216,0.4)] z-50 hover:bg-blue-600 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
