import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Database } from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import Aurora from '../ui/Aurora';

// --- SVG Icons ---
const ExcelIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M2.889 1.611l10.889-1.611v24l-10.889-1.611v-20.778zm11.778 1.611v17.556h6.444v-17.556h-6.444zm-7.667 4.167l2.833 4.167-2.833 4.167h2.333l1.556-2.556 1.556 2.556h2.333l-2.833-4.167 2.833-4.167h-2.333l-1.556 2.556-1.556-2.556h-2.333z"/>
  </svg>
);

const PowerBIIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <rect x="15" y="2" width="6" height="20" rx="1" />
    <rect x="9" y="8" width="6" height="14" rx="1" />
    <rect x="3" y="14" width="6" height="8" rx="1" />
  </svg>
);

const PythonIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.08.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.14-.18.22-.15.27-.09.32-.03.35.04.34.09.31.15.26.2.22.25.16.3.1.34.05.35-.01.35-.07.33-.14.28-.21.23-.27.16-.33.08-.37.01-.39-.06-.38-.13-.35-.2-.31-.26-.26-.32-.2-.37-.12-.41-.05zM9.75 23.82l-.9-.2-.73-.26-.59-.3-.45-.32-.34-.34-.25-.34-.16-.33-.1-.3-.04-.26-.02-.2.01-.13V15.5l.05-.63.13-.55.21-.46.26-.38.3-.31.33-.25.35-.19.35-.14.33-.1.3-.07.26-.04.21-.02h5.23l.69-.05.59-.14.5-.22.41-.27.33-.32.27-.35.2-.36.15-.37.1-.35.07-.32.04-.27.02-.21v-3.06h3.17l.21.03.28.07.32.12.35.18.36.26.36.36.35.46.32.59.28.73.21.88.14 1.05.05 1.23-.06 1.22-.16 1.04-.24.87-.32.71-.36.57-.4.44-.42.33-.42.24-.4.16-.36.1-.32.05-.24.01h-.16l-.06-.01H9.84v.83h5.98l.01 2.75.02.37-.05.34-.11.31-.17.28-.25.26-.31.23-.38.2-.44.18-.51.15-.58.12-.64.1-.71.08-.77.04-.84.02-1.27-.05zm6.3-1.98l.23-.14.18-.22.15-.27.09-.32.03-.35-.04-.34-.09-.31-.15-.26-.2-.22-.25-.16-.3-.1-.34-.05-.35.01-.35.07-.33.14-.28.21-.23.27-.16.33-.08.37-.01.39.06.38.13.35.2.31.26.26.32.2.37.12.41.05z"/>
  </svg>
);

// --- Data ---
const skillsData = [
  {
    name: "Microsoft Excel",
    icon: ExcelIcon,
    color: "#217346",
    proficiency: 90,
    description: "Advanced data cleaning, pivot analysis, and reporting dashboards",
    tags: ["Data Cleaning", "Pivot Tables", "VLOOKUP", "Charts", "Dashboards"]
  },
  {
    name: "SQL / MySQL",
    icon: Database,
    color: "#1d4ed8",
    proficiency: 85,
    description: "Complex queries for reporting, analysis, and database management",
    tags: ["Joins", "Subqueries", "CTEs", "Window Functions", "MySQL"]
  },
  {
    name: "Power BI",
    icon: PowerBIIcon,
    color: "#F2C811",
    proficiency: 85,
    description: "Interactive dashboards with DAX measures and KPI reporting",
    tags: ["Dashboards", "DAX", "Data Visualization", "KPI Reporting"]
  },
  {
    name: "Python",
    icon: PythonIcon,
    color: "#3776AB",
    proficiency: 75,
    description: "Data manipulation, EDA, and statistical visualization",
    tags: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"]
  }
];

const softSkills = [
  "Analytical Thinking", "Data Storytelling", "Problem Solving",
  "Attention to Detail", "Business Acumen", "Dashboard Design"
];

// --- Subcomponents ---
const AnimatedProgressBar = ({ targetValue, color }: { targetValue: number, color: string }) => {
  const [count, ref] = useCountUp({ end: targetValue, duration: 1400 });

  return (
    <div className="mt-8 w-full" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="flex justify-between items-end mb-2">
        <span className="text-[11px] font-semibold text-muted uppercase tracking-widest">Proficiency</span>
        <span className="text-sm font-display font-bold" style={{ color }}>{count}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--color-progress-track)' }}>
        <motion.div 
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${targetValue}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        />
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Aurora */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <Aurora colorStops={['#06b6d4', '#1d4ed8', '#7c3aed']} speed={0.5} />
      </div>

      {/* Background Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(45deg, currentColor 25%, transparent 25%, transparent 75%, currentColor 75%, currentColor), linear-gradient(45deg, currentColor 25%, transparent 25%, transparent 75%, currentColor 75%, currentColor)',
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px'
        }}
      />
      
      <div className="max-w-[1100px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <div className="w-1 h-6 bg-accent rounded-full" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text">Technical Skills</h2>
          </div>
          <p className="text-muted/90 text-lg ml-0 md:ml-4">Tools & technologies I work with daily</p>
        </div>

        {/* Skills Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillsData.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                className="group relative rounded-2xl p-6 md:p-8 flex flex-col transition-all duration-250 ease-out border-t-2"
                style={{ 
                  backgroundColor: 'var(--color-card-bg)',
                  borderTopColor: 'var(--color-card-border)',
                  boxShadow: 'var(--shadow-card)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderTopColor = skill.color;
                  e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderTopColor = 'var(--color-card-border)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                }}
              >
                {/* Header Row */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl" style={{ backgroundColor: 'var(--color-icon-subtle)' }}>
                    <Icon className="w-6 h-6" style={{ color: skill.color }} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-text">{skill.name}</h3>
                </div>

                {/* Description */}
                <p className="text-muted text-[15px] mb-6 leading-relaxed">
                  {skill.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {skill.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 rounded-md text-[12px] font-medium text-text/80"
                      style={{ backgroundColor: 'var(--color-tag-bg)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Progress Bar */}
                <AnimatedProgressBar targetValue={skill.proficiency} color={skill.color} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Soft Skills Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 pt-12"
          style={{ borderTop: '1px solid var(--color-divider)' }}
        >
          <h3 className="text-center text-sm font-semibold text-muted uppercase tracking-widest mb-8">Core Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {softSkills.map((skill, index) => (
              <div 
                key={index}
                className="px-5 py-2.5 rounded-full bg-surface/30 text-[14px] font-medium text-text/90 hover:border-accent hover:bg-accent/10 transition-colors cursor-default"
                style={{ border: '1px solid var(--color-divider-strong)' }}
              >
                {skill}
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
