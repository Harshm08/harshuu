import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, LayoutDashboard, Lightbulb, Activity, CheckCircle2 } from 'lucide-react';

interface ProjectData {
  id: string;
  number: string;
  badge: string;
  badgeColor: string;
  category: string;
  title: string;
  description: string;
  insight: string;
  metrics: string[];
  tags: string[];
  process: string[];
}

const projects: ProjectData[] = [
  {
    id: "netflix",
    number: "01",
    badge: "Power BI",
    badgeColor: "#e50914",
    category: "Entertainment Analytics",
    title: "Netflix Content Analysis Dashboard",
    description: "Analyzed Netflix's entire content library to uncover distribution patterns, top genres, and regional trends using Power BI. This comprehensive dashboard enables quick filtering across a global dataset to understand content strategy.",
    insight: "Drama dominates 36% of content — and the USA produces nearly 3x more titles than any other country.",
    metrics: ["8,000+ Titles Analyzed", "10+ Countries", "5 KPI Cards"],
    tags: ["Power BI", "DAX", "Data Visualization", "KPI Dashboard"],
    process: [
      "Extracted raw Netflix dataset and cleaned missing values.",
      "Created DAX measures to calculate content ratios and growth over time.",
      "Designed interactive map visuals and genre distribution charts."
    ]
  },
  {
    id: "hospital",
    number: "02",
    badge: "SQL + Power BI",
    badgeColor: "#0d9488",
    category: "Healthcare Analytics",
    title: "Hospital Management System Dashboard",
    description: "Dual-view dashboard for doctors and patients — tracking appointments, billing, and department performance in a hospital system. The SQL backend ensures clean relational mapping before visualization.",
    insight: "Cardiology handles 28% of appointments but drives 41% of total revenue — a critical resource allocation signal.",
    metrics: ["2 Dashboard Views", "4 Departments", "MySQL Backend"],
    tags: ["SQL", "Power BI", "MySQL", "Healthcare"],
    process: [
      "Designed normalized MySQL database for patient and doctor records.",
      "Wrote complex CTEs and joins to extract billing and appointment KPIs.",
      "Built dual-view Power BI dashboard with row-level security concepts."
    ]
  },
  {
    id: "edtech",
    number: "03",
    badge: "Python + Power BI",
    badgeColor: "#4f46e5",
    category: "EdTech Analytics",
    title: "Online Education Platform Analytics",
    description: "End-to-end analytics for an EdTech platform — enrollment trends, revenue per course, teacher performance, and student completion rates. Leveraged Python for deep EDA before dashboarding.",
    insight: "Data Science courses are 18% of the catalog but generate 52% of total platform revenue.",
    metrics: ["Python EDA", "5 Key Metrics", "Power BI Dashboard"],
    tags: ["Python", "Pandas", "Seaborn", "Power BI"],
    process: [
      "Performed deep Exploratory Data Analysis (EDA) using Python Pandas.",
      "Generated statistical correlation matrices using Seaborn.",
      "Imported transformed data into Power BI for live interactive tracking."
    ]
  }
];

const ProjectModal = ({ project, onClose }: { project: ProjectData | null, onClose: () => void }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    if (project) document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4 sm:p-6 backdrop-blur-md"
          style={{ backgroundColor: 'var(--color-overlay-heavy)' }}
        >
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-2xl md:rounded-[2rem] overflow-hidden max-h-[90vh] flex flex-col shadow-2xl relative"
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-divider-strong)',
            }}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-start p-5 sm:p-6 md:p-8 relative bg-gradient-to-b from-white/[0.02] to-transparent" style={{ borderBottom: '1px solid var(--color-divider)' }}>
              <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: project.badgeColor }} />
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm"
                    style={{ backgroundColor: project.badgeColor }}
                  >
                    {project.badge}
                  </span>
                  <span className="text-xs font-semibold text-muted uppercase tracking-widest">{project.category}</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-display font-bold text-text leading-tight">{project.title}</h2>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-text transition-colors"
                style={{ backgroundColor: 'var(--color-icon-subtle)' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="overflow-y-auto p-5 sm:p-6 md:p-8 custom-scrollbar">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                
                {/* Left Column */}
                <div className="lg:col-span-7 space-y-8">
                  {/* Dashboard Placeholder */}
                  <div className="w-full aspect-[16/9] bg-navy rounded-xl flex flex-col items-center justify-center text-muted/60 shadow-inner relative overflow-hidden group" style={{ border: '1px solid var(--color-divider)' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <LayoutDashboard size={48} className="mb-4 opacity-50" />
                    <p className="font-display font-semibold tracking-wide text-sm md:text-base">Dashboard Screenshot Coming Soon</p>
                  </div>
                  
                  {/* Process */}
                  <div>
                    <h3 className="text-lg font-display font-bold text-text mb-4 flex items-center gap-2">
                      <CheckCircle2 size={20} className="text-accent" /> Analytics Process
                    </h3>
                    <ul className="space-y-4">
                      {project.process.map((step, i) => (
                         <li key={i} className="flex gap-4">
                           <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-muted shrink-0" style={{ backgroundColor: 'var(--color-tag-bg)' }}>
                             {i + 1}
                           </div>
                           <p className="text-muted/90 text-sm md:text-[15px] pt-1.5">{step}</p>
                         </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-5 space-y-8">
                  {/* Description */}
                  <div>
                    <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-3">Project Overview</h3>
                    <p className="text-muted/90 text-[15px] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Insight */}
                  <div className="p-5 rounded-xl border-l-4" style={{ backgroundColor: 'var(--color-tag-bg)', borderLeftColor: project.badgeColor }}>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-text mb-2">
                      <Lightbulb size={16} style={{ color: project.badgeColor }} /> Key Insight
                    </h4>
                    <p className="text-muted text-[15px] italic">"{project.insight}"</p>
                  </div>

                  {/* Metrics */}
                  <div>
                     <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Activity size={16} /> Key Metrics
                     </h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                       {project.metrics.map((metric, i) => (
                         <div key={i} className="px-4 py-3 bg-surface rounded-lg text-sm font-medium text-text/90" style={{ border: '1px solid var(--color-divider)' }}>
                           {metric}
                         </div>
                       ))}
                     </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-3">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-surface rounded-md text-xs font-medium text-muted" style={{ border: '1px solid var(--color-divider-strong)' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
    }
  };

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 relative">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">Featured Projects</h2>
          <p className="text-muted/90 text-lg md:text-xl font-medium">Real data problems. Real solutions.</p>
        </div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group relative rounded-2xl overflow-hidden flex flex-col transition-all duration-300"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                border: '1px solid var(--color-card-border)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = project.badgeColor;
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = `0 20px 60px ${project.badgeColor}25`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-card-border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Background Project Number */}
              <div className="absolute -top-6 -right-2 text-[6rem] font-display font-black pointer-events-none select-none z-0 transition-transform group-hover:scale-110 duration-500" style={{ color: 'var(--color-number-ghost)' }}>
                {project.number}
              </div>

              <div className="p-6 md:p-8 flex flex-col h-full relative z-10">
                
                {/* Card Header */}
                <div className="flex items-center justify-between mb-5">
                  <span 
                    className="px-3 py-1 rounded-full text-[10px] font-bold text-white shadow-sm tracking-wider uppercase"
                    style={{ backgroundColor: project.badgeColor }}
                  >
                    {project.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-muted uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>

                <div className="w-full h-[1px]" style={{ background: `linear-gradient(to right, var(--color-divider-strong), var(--color-divider), transparent)` }} />
                <div className="mb-6" />

                {/* Middle Section */}
                <h3 className="text-[1.4rem] font-display font-bold mb-3 leading-tight group-hover:text-accent transition-colors" style={{ color: 'var(--color-white-soft)' }}>
                  {project.title}
                </h3>
                
                <p className="text-muted/90 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                <div 
                  className="p-4 rounded-lg border-l-[3px] mb-6"
                  style={{ 
                    borderLeftColor: project.badgeColor,
                    backgroundColor: 'color-mix(in srgb, var(--color-surface) 50%, transparent)',
                  }}
                >
                  <p className="text-xs text-muted/90 italic line-clamp-3">
                    <span className="font-bold not-italic mr-1" style={{ color: project.badgeColor }}>💡 Key Insight:</span>
                    {project.insight}
                  </p>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-1 gap-2 mb-8">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-muted">
                       <div className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--color-bullet)' }} />
                       {metric}
                    </div>
                  ))}
                </div>

                {/* Bottom Section */}
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-2 py-1 rounded text-[11px] font-medium text-text/70" style={{ backgroundColor: 'var(--color-tag-bg)' }}>
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-1 rounded text-[11px] font-medium text-text/70" style={{ backgroundColor: 'var(--color-tag-bg)' }}>
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-3 rounded-lg text-sm font-semibold text-text transition-colors flex items-center justify-center gap-2 group/btn"
                    style={{ border: '1px solid var(--color-divider-strong)', }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-icon-subtle)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                  >
                    View Details 
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Sub CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <span className="text-sm font-medium text-muted/60 hover:text-accent transition-colors cursor-default">
            More projects coming soon &rarr;
          </span>
        </motion.div>

      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
