import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, MapPin, Calendar, Star } from 'lucide-react';

const Education: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
    }
  };

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">Academic Background</h2>
          <div className="w-16 h-1 bg-cyan mx-auto rounded-full" />
        </div>

        {/* Education Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Card 1: MCA */}
          <motion.div 
            variants={cardVariants}
            className="group rounded-2xl p-7 md:p-8 flex flex-col relative transition-all duration-300 hover:border-cyan hover:shadow-[0_10px_40px_rgba(6,182,212,0.1)]"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              border: '1px solid var(--color-card-border)',
            }}
          >
            {/* Top Row: Icon & Titles */}
            <div className="flex items-start sm:items-center gap-5 mb-8">
              <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300" style={{ border: '1px solid var(--color-divider-strong)' }}>
                <GraduationCap className="text-cyan" size={26} strokeWidth={2} />
              </div>
              <div className="pt-1 sm:pt-0">
                <h3 className="text-xl md:text-[22px] font-display font-bold mb-2 leading-tight" style={{ color: 'var(--color-white-soft)' }}>
                  Master of Computer Applications
                </h3>
                <div className="inline-flex px-3 py-1 bg-cyan/10 border border-cyan/20 text-cyan text-[11px] font-bold uppercase tracking-wider rounded-full">
                  Data Analysis
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4 mb-6 mt-auto">
              <div>
                <p className="text-text/90 font-semibold text-[15px]">Institute of Professional Studies Academy</p>
              </div>
              <div className="flex flex-wrap gap-4 text-muted/80 text-sm">
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-muted/40" />
                  <span>Indore, Madhya Pradesh</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={16} className="text-muted/40" />
                  <span>2024</span>
                </div>
              </div>
            </div>

            {/* Highlight */}
            <div className="p-4 rounded-xl flex gap-3 items-start" style={{ backgroundColor: 'var(--color-tag-bg)', border: '1px solid var(--color-divider)' }}>
              <Star size={16} className="text-cyan mt-0.5 shrink-0" />
              <p className="text-sm font-medium text-text/80 leading-snug">
                Specialized in Data Analysis & Business Intelligence
              </p>
            </div>
          </motion.div>

          {/* Card 2: BSc */}
          <motion.div 
            variants={cardVariants}
            className="group rounded-2xl p-7 md:p-8 flex flex-col relative transition-all duration-300 hover:border-accent hover:shadow-[0_10px_40px_rgba(29,78,216,0.1)]"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              border: '1px solid var(--color-card-border)',
            }}
          >
            {/* Top Row: Icon & Titles */}
            <div className="flex items-start sm:items-center gap-5 mb-8">
              <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300" style={{ border: '1px solid var(--color-divider-strong)' }}>
                <BookOpen className="text-accent" size={26} strokeWidth={2} />
              </div>
              <div className="pt-1 sm:pt-0">
                <h3 className="text-xl md:text-[22px] font-display font-bold mb-2 leading-tight" style={{ color: 'var(--color-white-soft)' }}>
                  Bachelor of Science
                </h3>
                <div className="inline-flex px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[11px] font-bold uppercase tracking-wider rounded-full">
                  Computer Science
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4 mt-auto">
              <div>
                <p className="text-text/90 font-semibold text-[15px]">Devi Ahilya Vishwa Vidyalaya (DAVV)</p>
              </div>
              <div className="flex flex-col gap-3 text-muted/80 text-sm">
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-muted/40" />
                  <span>Indore, Madhya Pradesh</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={16} className="text-muted/40" />
                  <span>2019 – 2022</span>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Education;
