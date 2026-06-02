import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { useTypewriter } from '../../hooks/useTypewriter';
import { useCountUp } from '../../hooks/useCountUp';
import { portfolioData } from '../../data/portfolio';

const AnimatedText = ({ text }: { text: string }) => {
  const letters = Array.from(text);
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.3 },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, damping: 12, stiffness: 100 },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.div
      className="flex flex-wrap bg-gradient-to-r from-accent to-cyan bg-clip-text text-transparent"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {letters.map((letter, index) => (
        <motion.span variants={child} key={index}>
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

interface StatBoxProps {
  value?: number;
  textValue?: string;
  suffix?: string;
  label: string;
  delay: number;
}

const StatBox = ({ value, textValue, suffix = '', label, delay }: StatBoxProps) => {
  const [count, ref] = useCountUp({ end: value || 0, duration: 2500 });
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className="rounded-xl p-5 flex flex-col items-center justify-center text-center backdrop-blur-sm transition-colors"
      style={{
        border: '1px solid var(--color-card-border)',
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 50%, transparent)',
      }}
    >
      <div 
        className="text-3xl md:text-4xl font-display font-bold text-text mb-2" 
        ref={ref as unknown as React.RefObject<HTMLDivElement>}
      >
        {textValue ? textValue : <>{count}{suffix}</>}
      </div>
      <div className="text-[11px] md:text-xs text-muted font-semibold uppercase tracking-widest">{label}</div>
    </motion.div>
  );
};

const Hero: React.FC = () => {
  const { displayText, isDeleting } = useTypewriter({
    words: ["SQL & Databases", "Power BI Dashboards", "Python Analytics", "Excel Reporting"],
    typeSpeed: 80,
    deleteSpeed: 40,
    pauseDuration: 2000
  });

  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const top = projectsSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-navy -z-20" />
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--color-dot-pattern) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute left-[-20%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none -z-10" style={{ backgroundColor: 'var(--color-glow-bg)' }} />

      <div className="max-w-[1100px] mx-auto px-6 sm:px-8 w-full relative z-10 py-12 md:py-0">
        <div className="flex flex-col-reverse md:grid md:grid-cols-12 gap-12 md:gap-8 items-center">
          
          {/* Left Column: Content */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left w-full">
            

            {/* H1 Heading */}
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-text leading-tight mb-2"
            >
              Hi, I'm {portfolioData.name.split(' ')[0]} <br className="hidden md:block" />
              <AnimatedText text="Data Analyst" />
            </motion.h1>

            {/* Typewriter Subtitle */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="h-8 md:h-10 flex items-center justify-center md:justify-start text-lg sm:text-xl md:text-2xl text-muted font-medium mt-4 mb-6"
            >
              <span>I specialize in&nbsp;</span>
              <span className="text-cyan">{displayText}</span>
              <span className={`w-0.5 h-5 md:h-6 bg-cyan ml-1 ${isDeleting ? 'opacity-100' : 'animate-pulse'}`} />
            </motion.div>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-muted/90 text-base md:text-lg max-w-xl mb-10 leading-relaxed"
            >
              Transforming complex datasets into clear, actionable business insights that drive real decisions — one dashboard at a time.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleScrollToProjects}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent text-white px-8 py-3.5 rounded-full font-medium hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(29,78,216,0.4)] transition-all"
              >
                View My Work <ArrowDown size={18} />
              </motion.button>
              
              <motion.a 
                href="/assets/resume-harsh.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 border border-accent text-text px-8 py-3.5 rounded-full font-medium hover:bg-accent/10 transition-all"
              >
                Download Resume <Download size={18} />
              </motion.a>
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-12 md:mt-16 w-full">
              <StatBox value={3} suffix="+" label="Projects" delay={0.8} />
              <StatBox value={2} suffix="+" label="Years Experience" delay={0.9} />
              <StatBox value={4} suffix="" label="Tools Mastered" delay={1.0} />
              <StatBox textValue="MCA" label="Degree" delay={1.1} />
            </div>

          </div>

          {/* Right Column: Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.7, type: "spring", stiffness: 100 }}
            className="md:col-span-5 w-full max-w-[280px] md:max-w-md flex justify-center md:justify-end"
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
                      // Fallback if image is missing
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
