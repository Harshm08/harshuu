import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  Star, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  X 
} from 'lucide-react';

interface ExperienceItem {
  id: number;
  isCurrent: boolean;
  period: string;
  location: string;
  title: string;
  company: string;
  points: string[];
  skills: string[];
  metrics: { label: string; value: string }[];
  skillDetails: Record<string, string>;
  color: 'cyan' | 'blue';
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    isCurrent: true,
    period: "April 2025 – Present",
    location: "Indore, India",
    title: "Data Analyst",
    company: "Coding Ninjas",
    points: [
      "Applied Excel, SQL, Power BI, and Python for real-world data analysis tasks.",
      "Engineered complex SQL queries utilizing subqueries, CTEs, and window functions.",
      "Built interactive Power BI dashboards tracking key business KPIs and operational metrics.",
      "Completed 3 end-to-end analytical project capstones from raw cleaning to executive visual reports."
    ],
    skills: ["Excel", "SQL", "Power BI", "Python"],
    metrics: [
      { label: 'Dashboards Created', value: '3+' },
      { label: 'Analytical Engine', value: 'SQL/Python' },
      { label: 'Bootcamp Projects', value: 'Complete' }
    ],
    skillDetails: {
      "Excel": "Utilized advanced pivot charts, lookup tables, and nested logic to clean, format, and aggregate messy raw business data.",
      "SQL": "Wrote optimized, highly performant queries leveraging Joins, Common Table Expressions (CTEs), and analytical Window Functions.",
      "Power BI": "Engineered multi-tab visual dashboards featuring dynamic filters, cohesive typography, clean color systems, and DAX metric models.",
      "Python": "Applied Pandas, NumPy, and Seaborn libraries to automate dataset manipulations, identify statistical trends, and render plots."
    },
    color: 'cyan'
  },
  {
    id: 2,
    isCurrent: false,
    period: "Oct 2024 – Mar 2025",
    location: "Indore, India",
    title: "Excel Specialist",
    company: "Paras Enterprises",
    points: [
      "Managed strict database logging and records for import/export shipping operations.",
      "Formulated dynamic billing statements, invoices, and active shipment tracking sheets.",
      "Optimized standard Excel spreadsheets, reducing manual reporting times and increasing workflow speed."
    ],
    skills: ["Excel", "Data Entry", "Reporting"],
    metrics: [
      { label: 'Operations Logged', value: 'Import/Export' },
      { label: 'Data Accuracy', value: '99.9%' },
      { label: 'Workflow Efficiency', value: '+30%' }
    ],
    skillDetails: {
      "Excel": "Deployed INDEX/MATCH formulations, conditional lookups, and macros to automate daily invoice calculations and cargo logs.",
      "Data Entry": "Maintained extreme database accuracy tracking inbound and outbound shipping container serials and customs rates.",
      "Reporting": "Constructed clean weekly and monthly performance reports and billing summaries to streamline logistics reviews."
    },
    color: 'blue'
  }
];

const Experience: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  
  // States for 3D Card Tilt Physics
  const [rotateX, setRotateX] = useState<number>(0);
  const [rotateY, setRotateY] = useState<number>(0);
  
  const activeExp = experiences[activeIdx];
  const isCyan = activeExp.color === 'cyan';

  useEffect(() => {
    // Detect touch-only devices by checking hover support
    setIsTouchDevice(!window.matchMedia('(hover: hover)').matches);
  }, []);

  // Calculate card tilt angle on mouse cursor movement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Disable 3D tilt on touch-only devices to avoid stuck rotation
    if (isTouchDevice) return;

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Limits max rotation angle to 10 degrees for elegant subtle effect
    const rX = -(mouseY / (height / 2)) * 10;
    const rY = (mouseX / (width / 2)) * 10;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const resetCardPosition = () => {
    setRotateX(0);
    setRotateY(0);
    setHoveredSkill(null);
  };

  return (
    <section id="experience" className="py-16 sm:py-24 relative overflow-hidden bg-navy/10">
      {/* Decorative cyber elements */}
      <div className="absolute top-1/3 right-1/4 w-[380px] h-[380px] rounded-full bg-accent/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[320px] h-[320px] rounded-full bg-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">Professional Milestones</h2>
          <p className="text-muted/80 max-w-lg mx-auto text-sm sm:text-base">
            Click nodes along the time-machine dial to project experience credentials onto the 3D card.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-cyan mx-auto mt-6 rounded-full" />
        </div>

        {/* TIME-MACHINE DIAL SELECTOR */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-16 relative">
          {/* Active Connector Track under the nodes */}
          <div className="hidden sm:block absolute left-[20px] right-[20px] md:left-1/4 md:right-1/4 h-[2px] bg-divider pointer-events-none z-0" />
          
          {experiences.map((exp, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={exp.id}
                onClick={() => {
                  setActiveIdx(idx);
                  resetCardPosition();
                }}
                className={`relative py-3.5 px-5 sm:px-8 rounded-xl border transition-all duration-300 font-display font-bold text-[11px] sm:text-xs flex flex-col items-center gap-1.5 cursor-pointer z-10
                  ${isActive 
                    ? exp.color === 'cyan' 
                      ? 'border-cyan bg-cyan/10 text-cyan shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
                      : 'border-accent bg-accent/10 text-accent-light shadow-[0_0_20px_rgba(29,78,216,0.15)]'
                    : 'border-divider bg-card-bg/50 text-muted/60 hover:text-muted hover:border-divider-strong'
                  }
                `}
              >
                <span className="text-[9px] tracking-widest uppercase opacity-75">{exp.company}</span>
                <span className="text-white-soft text-xs font-semibold">{exp.period}</span>
                
                {/* Active arrow indicator pointing down to the holographic projection */}
                {isActive && (
                  <motion.span 
                    layoutId="activeArrow"
                    className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 border-r border-b ${
                      exp.color === 'cyan' ? 'border-cyan bg-navy' : 'border-accent bg-navy'
                    }`} 
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 3D HOLOGRAPHIC CARD STAGE */}
        <div className="perspective-[1000px] flex justify-center items-center py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={{ rotateY: 80, opacity: 0, scale: 0.95 }}
              animate={{ rotateY: rotateY, rotateX: rotateX, opacity: 1, scale: 1 }}
              exit={{ rotateY: -80, opacity: 0, scale: 0.95 }}
              transition={{ 
                type: "spring", 
                stiffness: 120, 
                damping: 18, 
                rotateX: { type: "tween", duration: 0.1 },
                rotateY: { type: "tween", duration: 0.1 }
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetCardPosition}
              className={`relative w-full max-w-[680px] rounded-3xl p-6 sm:p-8 md:p-10 border backdrop-blur-xl cursor-default transition-shadow duration-300
                bg-card-bg/60 select-none
                ${isCyan 
                  ? 'border-cyan/20 hover:border-cyan/35 hover:shadow-[0_10px_40px_rgba(6,182,212,0.06)]' 
                  : 'border-accent/20 hover:border-accent/35 hover:shadow-[0_10px_40px_rgba(29,78,216,0.06)]'
                }
              `}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Glow Projection Bottom Vent */}
              <div className={`absolute -bottom-3 left-10 right-10 h-[4px] blur-sm rounded-full pointer-events-none transition-all duration-300 opacity-60 ${
                isCyan ? 'bg-cyan shadow-[0_0_15px_rgba(6,182,212,0.8)]' : 'bg-accent shadow-[0_0_15px_rgba(29,78,216,0.8)]'
              }`} />

              {/* Status Header */}
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                    isCyan ? 'bg-cyan/10 border-cyan/20' : 'bg-accent/10 border-accent/20'
                  }`}>
                    <Briefcase className={`w-4 h-4 ${isCyan ? 'text-cyan' : 'text-accent-light'}`} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white-soft leading-tight">
                      {activeExp.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-muted/80 mt-0.5">
                      <span className="font-semibold">{activeExp.company}</span>
                      <span>•</span>
                      <div className="flex items-center gap-0.5">
                        <MapPin size={12} className="opacity-60" />
                        <span>{activeExp.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                {activeExp.isCurrent ? (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                     <span className="relative flex h-2 w-2">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                     </span>
                     <span className="text-[9px] font-bold text-green-400 uppercase tracking-widest">Active</span>
                  </div>
                ) : (
                  <div className="px-3 py-1 rounded-full text-[9px] font-bold text-muted/80 uppercase tracking-widest bg-tag-bg border border-divider">
                     Completed
                  </div>
                )}
              </div>

              {/* Glass Divider */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-divider to-transparent mb-6" />

              {/* IMPACT METRICS HUD */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {activeExp.metrics.map((met, i) => (
                  <div 
                    key={i} 
                    className="p-3 sm:p-4 rounded-2xl bg-surface-2 border border-divider flex flex-col justify-center items-center text-center group/hud transition-all duration-300 hover:border-divider-strong"
                  >
                    <span className="text-[10px] sm:text-xs font-bold text-muted/60 uppercase tracking-wider mb-1">
                      {met.label}
                    </span>
                    <span className={`text-xs sm:text-sm font-display font-bold leading-none ${
                      isCyan ? 'text-cyan' : 'text-accent-light'
                    }`}>
                      {met.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* IMPACT ACTION BULLETS */}
              <ul className="space-y-3 mb-8">
                {activeExp.points.map((point, i) => (
                  <li 
                    key={i} 
                    className="flex items-start gap-2.5 text-text/80 text-xs sm:text-sm leading-relaxed"
                  >
                    <ChevronRight size={16} className={`shrink-0 mt-0.5 ${
                      isCyan ? 'text-cyan' : 'text-accent-light'
                    }`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* TECH EXPLODER Badges */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-muted/50 uppercase tracking-wider mb-3.5">
                  <Sparkles size={12} />
                  <span>Skills Used {isTouchDevice ? '(Tap to Explode Deep Dive)' : '(Hover to Explode Deep Dive)'}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {activeExp.skills.map((skill, i) => {
                    const isSkillHovered = hoveredSkill === skill;
                    return (
                      <span 
                        key={i} 
                        onMouseEnter={() => !isTouchDevice && setHoveredSkill(skill)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setHoveredSkill(hoveredSkill === skill ? null : skill);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer sm:cursor-help transition-all duration-300 border flex items-center gap-1
                          ${isSkillHovered 
                            ? isCyan 
                              ? 'bg-cyan/15 border-cyan text-cyan scale-105 shadow-[0_0_12px_rgba(6,182,212,0.2)]'
                              : 'bg-accent/15 border-accent text-accent-light scale-105 shadow-[0_0_12px_rgba(29,78,216,0.2)]'
                            : 'bg-tag-bg border-divider text-muted/90 hover:border-divider-strong'
                          }
                        `}
                      >
                        <span>{skill}</span>
                        <ExternalLink size={10} className="opacity-40 shrink-0" />
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* DYNAMIC TECH EXPLODER POPUP OVERLAY */}
              <AnimatePresence>
                {hoveredSkill && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 200, damping: 18 }}
                    className={`absolute left-6 right-6 bottom-6 p-5 rounded-2xl border backdrop-blur-xl shadow-2xl z-30 bg-surface-2/95 text-left
                      ${isCyan ? 'border-cyan/30' : 'border-accent/30'}
                    `}
                    style={{
                      transform: 'translateZ(20px)', // Pushes popup out along Z-axis in 3D perspective
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full animate-pulse ${
                          isCyan ? 'bg-cyan' : 'bg-accent-light'
                        }`} />
                        <h4 className={`text-xs font-bold uppercase tracking-widest ${
                          isCyan ? 'text-cyan' : 'text-accent-light'
                        }`}>
                          {hoveredSkill} Application in Action
                        </h4>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setHoveredSkill(null);
                        }}
                        className="text-muted hover:text-text transition-colors p-1 cursor-pointer focus:outline-none"
                        aria-label="Close deep dive"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <p className="text-[12.5px] text-text/80 leading-relaxed font-medium">
                      {activeExp.skillDetails[hoveredSkill]}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Experience;
