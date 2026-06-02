import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { useTypewriter } from '../../hooks/useTypewriter';
import { useCountUp } from '../../hooks/useCountUp';
import { useTheme } from '../../context/ThemeContext';
import { portfolioData } from '../../data/portfolio';

interface StatBoxProps {
  value?: number;
  textValue?: string;
  suffix?: string;
  label: string;
  delay: number;
}

const StatBox = ({ value, textValue, suffix = '', label, delay }: StatBoxProps) => {
  const { isDark } = useTheme();
  const [count, ref] = useCountUp({ end: value || 0, duration: 2500 });
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center backdrop-blur-md transition-all duration-300 border hover:-translate-y-1.5 cursor-default select-none group"
      style={{
        borderColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.08)',
        backgroundColor: isDark ? 'rgba(17, 24, 39, 0.45)' : 'rgba(255, 255, 255, 0.75)',
        boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.2)' : '0 10px 30px -5px rgba(0, 0, 0, 0.04)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(29, 78, 216, 0.35)';
        e.currentTarget.style.boxShadow = isDark 
          ? '0 10px 25px -5px rgba(29, 78, 216, 0.2), 0 0 15px rgba(29, 78, 216, 0.1)'
          : '0 15px 30px -5px rgba(29, 78, 216, 0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.08)';
        e.currentTarget.style.boxShadow = isDark ? '0 4px 20px rgba(0, 0, 0, 0.2)' : '0 10px 30px -5px rgba(0, 0, 0, 0.04)';
      }}
    >
      {/* Light card glow effect on hover */}
      <div 
        className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(120px circle at 50% 50%, rgba(29, 78, 216, 0.08), transparent 85%)'
        }}
      />

      {/* Large Stats Numbers with premium gradient clip style */}
      <div 
        className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mb-1 bg-gradient-to-r from-accent to-cyan bg-clip-text text-transparent transition-transform duration-300 group-hover:scale-105 leading-none" 
        ref={ref as unknown as React.RefObject<HTMLDivElement>}
      >
        {textValue ? textValue : <>{count}{suffix}</>}
      </div>
      <div className="text-[9.5px] md:text-[11px] text-muted font-bold uppercase tracking-widest transition-colors duration-300 group-hover:text-text">{label}</div>
    </motion.div>
  );
};

const Hero: React.FC = () => {
  const { isDark } = useTheme();

  // Continuous typewriter animation words specifically representing platform titles
  const { displayText, isDeleting } = useTypewriter({
    words: ["Data Analyst", "SQL Developer", "Power BI Expert", "Python Analyst", "Excel Specialist"],
    typeSpeed: 80,
    deleteSpeed: 40,
    pauseDuration: 2000
  });

  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const top = projectsSection.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 sm:pt-28 overflow-hidden bg-navy">
      {/* Background Glows */}
      <div className="absolute inset-0 bg-navy -z-20" />
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--color-dot-pattern) 1.2px, transparent 1.2px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <div className="absolute left-[-15%] top-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[130px] pointer-events-none -z-10" style={{ backgroundColor: 'var(--color-glow-bg)' }} />

      <div className="max-w-[1100px] mx-auto px-6 sm:px-8 w-full relative z-10 py-10 md:py-0">
        <div className="flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-8 items-center">
          
          {/* Left Column: Core Content Dashboard */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left w-full">
            
            {/* Mobile Profile Avatar (Only visible on mobile/tablet viewports for space optimization) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="block md:hidden w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-accent shadow-lg mb-6 flex-shrink-0 relative animate-float"
            >
              <img 
                src="/assets/harsh-photo.jpg" 
                alt="Harsh Malakar" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Harsh+Malakar&size=200&background=111827&color=f1f5f9';
                }}
              />
            </motion.div>

            {/* H1 Heading - Typewriter runs directly inside the H1 title */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl sm:text-5xl lg:text-7xl font-display font-bold text-text leading-tight mb-4 min-h-[96px] sm:min-h-[130px] md:min-h-[155px] lg:min-h-[210px] flex flex-col items-center md:items-start select-none"
            >
              <span className="block mb-2 sm:mb-3">Hi, I'm {portfolioData.name.split(' ')[0]}</span>
              <span className="bg-gradient-to-r from-accent to-cyan bg-clip-text text-transparent inline-flex items-center leading-none">
                {displayText}
                <span className={`w-[2.5px] sm:w-[4px] lg:w-[5px] h-7 sm:h-10 lg:h-16 bg-cyan ml-1.5 sm:ml-2.5 ${isDeleting ? 'opacity-100' : 'animate-pulse'}`} />
              </span>
            </motion.h1>

            {/* Description Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-muted/95 text-base sm:text-lg max-w-xl mb-8 sm:mb-10 leading-relaxed"
            >
              Transforming complex datasets into clear, actionable business insights that drive real decisions — one dashboard at a time.
            </motion.p>

            {/* CTA Buttons row */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleScrollToProjects}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent text-white px-8 py-3.5 rounded-full font-medium hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(29,78,216,0.35)] transition-all cursor-pointer"
              >
                View My Work <ArrowDown size={18} />
              </motion.button>
              
              <motion.a 
                href={portfolioData.resume || '#'}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 border border-accent text-text px-8 py-3.5 rounded-full font-medium hover:bg-accent/10 transition-all"
              >
                Download Resume <Download size={18} />
              </motion.a>
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-12 md:mt-16 w-full">
              <StatBox value={3} suffix="+" label="Projects" delay={0.6} />
              <StatBox value={2} suffix="+" label="Years Experience" delay={0.7} />
              <StatBox value={4} suffix="" label="Tools Mastered" delay={0.8} />
              <StatBox textValue="MCA" label="Degree" delay={0.9} />
            </div>

          </div>

          {/* Right Column: Desktop Conic-Gradient Photo Card (Hidden on mobile/tablet to fit maximum initial content) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, type: "spring", stiffness: 90 }}
            className="hidden md:flex md:col-span-5 w-full max-w-[280px] md:max-w-md justify-center md:justify-end"
          >
            {/* Gentle float animation wrapper */}
            <div className="animate-float w-full relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(29,78,216,0.25)] aspect-[4/5]">
                {/* Rotating Conic Border */}
                <div 
                  className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,#1d4ed8,#06b6d4,#1d4ed8)] animate-spin-slow"
                  style={{ animation: 'spin 5s linear infinite' }}
                />
                
                {/* Inner Image Container */}
                <div className="absolute inset-[3px] bg-navy rounded-[1.8rem] overflow-hidden">
                  <img 
                    src="/assets/harsh-photo.jpg" 
                    alt="Harsh Malakar" 
                    className="w-full h-full object-cover opacity-90 transition-opacity hover:opacity-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Harsh+Malakar&size=500&background=111827&color=f1f5f9';
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
