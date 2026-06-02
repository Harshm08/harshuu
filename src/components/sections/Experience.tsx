import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    isCurrent: true,
    period: "April 2025 – Present",
    location: "Indore, India",
    title: "Data Analyst",
    company: "Coding Ninjas",
    points: [
      "Applied Excel, SQL, Power BI, and Python for real-world data analysis projects",
      "Engineered complex SQL queries including joins, CTEs, and window functions",
      "Built interactive Power BI dashboards tracking KPIs and business performance",
      "Delivered 3 end-to-end analytics projects from raw data to actionable dashboards"
    ],
    skills: ["Excel", "SQL", "Power BI", "Python"]
  },
  {
    id: 2,
    isCurrent: false,
    period: "Oct 2024 – Mar 2025",
    location: "Indore, India",
    title: "Excel Specialist",
    company: "Paras Enterprises",
    points: [
      "Managed data entry and record-keeping for import/export operations",
      "Created accurate billing, invoices, and shipment tracking reports",
      "Optimized Excel workflows reducing manual reporting time significantly"
    ],
    skills: ["Excel", "Data Entry", "Reporting"]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Injecting CSS for the pulse glow animation */}
      <style>
        {`
          @keyframes pulseGlow {
            0%, 100% { transform: scale(1) translateX(-50%); box-shadow: 0 0 12px rgba(6, 182, 212, 0.4); }
            50% { transform: scale(1.4) translateX(-35%); box-shadow: 0 0 20px rgba(6, 182, 212, 0.8); }
          }
          .animate-node {
            animation: pulseGlow 2s infinite ease-in-out;
            transform-origin: left center;
          }
          @media (min-width: 768px) {
            @keyframes pulseGlowDesktop {
              0%, 100% { transform: scale(1) translateX(-50%); box-shadow: 0 0 12px rgba(6, 182, 212, 0.4); }
              50% { transform: scale(1.4) translateX(-35%); box-shadow: 0 0 20px rgba(6, 182, 212, 0.8); }
            }
            .animate-node {
              animation: pulseGlowDesktop 2s infinite ease-in-out;
              transform-origin: center center;
            }
          }
        `}
      </style>

      <div className="max-w-[1000px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">Work Experience</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </div>

        <div className="relative w-full">
          {/* Timeline Vertical Line */}
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 z-0"
            style={{ 
              background: 'linear-gradient(to bottom, rgba(29,78,216,0) 0%, #1d4ed8 15%, #06b6d4 85%, rgba(6,182,212,0) 100%)',
              transformOrigin: 'top'
            }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {experiences.map((exp, index) => {
            const isRightSide = index % 2 === 0;

            return (
              <div key={exp.id} className={`relative flex items-center w-full mb-16 ${isRightSide ? 'justify-end' : 'justify-end md:justify-start'}`}>
                
                {/* Timeline Glowing Node */}
                <div 
                  className="absolute left-4 md:left-1/2 w-[14px] h-[14px] rounded-full z-10 animate-node"
                  style={{
                    background: `radial-gradient(circle at center, #06b6d4 20%, var(--color-navy) 100%)`,
                  }}
                />

                {/* Experience Card */}
                <motion.div
                  className="w-[calc(100%-3.5rem)] md:w-[45%] rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:border-accent hover:-translate-y-1 relative group"
                  style={{
                    backgroundColor: 'var(--color-card-bg)',
                    border: '1px solid var(--color-card-border)',
                  }}
                  initial={{ opacity: 0, x: isRightSide ? 60 : -60, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1, type: "spring", stiffness: 80, damping: 20 }}
                >
                  {/* Top Left Colored Dot */}
                  <div className="absolute top-8 left-6 sm:left-7 w-2 h-2 rounded-full bg-cyan group-hover:scale-150 transition-transform duration-300" />
                  
                  {/* Header Area */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-5 gap-4 pl-6 sm:pl-7">
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-bold mb-2 leading-tight" style={{ color: 'var(--color-white-soft)' }}>
                        {exp.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-muted/90 text-sm font-medium" style={{ border: '1px solid var(--color-divider-strong)', backgroundColor: 'var(--color-tag-bg)' }}>
                          {exp.company}
                        </span>
                        <span className="hidden sm:inline" style={{ color: 'var(--color-bullet)' }}>•</span>
                        <span className="text-muted/60 text-sm">{exp.location}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-row lg:flex-col items-center lg:items-end gap-3 lg:gap-1.5 mt-1 lg:mt-0">
                      {exp.isCurrent ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 w-fit">
                           <span className="relative flex h-2 w-2">
                             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                             <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                           </span>
                           <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest">Current</span>
                        </div>
                      ) : (
                        <div className="px-3 py-1 rounded-full w-fit text-[10px] font-bold text-muted uppercase tracking-widest" style={{ backgroundColor: 'var(--color-icon-subtle)', border: '1px solid var(--color-divider-strong)' }}>
                           Completed
                        </div>
                      )}
                      <span className="text-accent text-sm font-semibold whitespace-nowrap">{exp.period}</span>
                    </div>
                  </div>

                  <div className="w-full h-px mb-5 pl-6 sm:pl-7" style={{ backgroundColor: 'var(--color-divider)' }} />

                  {/* Bullet Points */}
                  <ul className="space-y-3 mb-7 pl-6 sm:pl-7">
                    {exp.points.map((point, i) => (
                      <li key={i} className="text-muted/80 text-[14.5px] leading-relaxed relative before:content-[''] before:absolute before:left-[-1rem] before:top-[0.6rem] before:w-1.5 before:h-[1.5px]" style={{ ['--tw-before-bg' as string]: 'var(--color-bullet)' }}>
                         {point}
                      </li>
                    ))}
                  </ul>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2 pl-6 sm:pl-7 mt-auto">
                    {exp.skills.map((skill, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md text-[11.5px] font-medium text-text/70 transition-colors hover:text-text" style={{ backgroundColor: 'var(--color-tag-bg)', border: '1px solid var(--color-divider)' }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
