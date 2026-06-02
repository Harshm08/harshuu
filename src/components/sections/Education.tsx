import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { 
  GraduationCap, 
  BookOpen, 
  MapPin, 
  Calendar, 
  Star, 
  Database, 
  Sparkles, 
  TrendingUp 
} from 'lucide-react';

interface TimelineItem {
  id: string;
  type: 'degree' | 'milestone';
  title: string;
  subtitle: string;
  date: string;
  location?: string;
  icon: React.ComponentType<any>;
  color: 'cyan' | 'blue';
  tags: string[];
  highlight: string;
  align: 'left' | 'right';
}

const timelineData: TimelineItem[] = [
  {
    id: 'bsc',
    type: 'degree',
    title: 'Bachelor of Science',
    subtitle: 'Devi Ahilya Vishwa Vidyalaya (DAVV)',
    date: '2019 – 2022',
    location: 'Indore, Madhya Pradesh',
    icon: BookOpen,
    color: 'blue',
    tags: ['Computer Science', 'Programming Foundations', 'Data Structures'],
    highlight: 'Built robust core programming skills, relational database concepts, and system architectures.',
    align: 'left',
  },
  {
    id: 'sql-foundations',
    type: 'milestone',
    title: 'Discovered the Power of SQL',
    subtitle: 'Self-Guided Database Deep Dive',
    date: '2020',
    icon: Database,
    color: 'blue',
    tags: ['MySQL Queries', 'Joins & Subqueries', 'Database Design'],
    highlight: 'Fell in love with relational databases and query logic, discovering a talent for extracting data.',
    align: 'right',
  },
  {
    id: 'data-pivot',
    type: 'milestone',
    title: 'The Analytical Pivot',
    subtitle: 'Focus Shift to Business Intelligence',
    date: '2022',
    icon: TrendingUp,
    color: 'cyan',
    tags: ['Excel Modeling', 'Insights Extraction', 'Data Wrangling'],
    highlight: 'Shifted focus from software creation to data narration, studying how to translate numbers into actions.',
    align: 'left',
  },
  {
    id: 'mca',
    type: 'degree',
    title: 'Master of Computer Applications',
    subtitle: 'Institute of Professional Studies Academy',
    date: '2024',
    location: 'Indore, Madhya Pradesh',
    icon: GraduationCap,
    color: 'cyan',
    tags: ['Data Analysis', 'Business Intelligence', 'Data Visualization'],
    highlight: 'Specialized in Data Analysis & Business Intelligence, learning predictive models and executive dashboarding.',
    align: 'right',
  },
  {
    id: 'bootcamp-projects',
    type: 'milestone',
    title: 'Interactive Dashboard Suites',
    subtitle: 'Coding Ninjas Bootcamp & Applied Capstones',
    date: '2024 – Present',
    icon: Sparkles,
    color: 'cyan',
    tags: ['Power BI', 'SQL Databases', 'Python (Pandas)', 'Analytics'],
    highlight: 'Created full analytics platforms for Netflix library data, Hospital systems, and Online Education KPIs.',
    align: 'left',
  }
];

const Education: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Hook to track container scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Smooth out scroll progress using spring physics
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <section id="education" ref={containerRef} className="py-16 sm:py-24 relative overflow-hidden bg-navy/20">
      {/* Visual background glows */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">Academic Journey</h2>
          <p className="text-muted/80 max-w-lg mx-auto text-sm sm:text-base">
            Tracing my professional evolution from software fundamentals to business intelligence specialization.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-cyan mx-auto mt-6 rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Central Vertical Subway Track */}
          {/* 1. Desktop Track */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[6px] -translate-x-1/2 pointer-events-none">
            {/* Background Rails (Dark Path) */}
            <div className="absolute inset-0 bg-divider rounded-full" />
            {/* Active Glowing Metro Line */}
            <motion.div 
              className="absolute top-0 left-0 right-0 origin-top bg-gradient-to-b from-accent via-accent-light to-cyan rounded-full shadow-[0_0_12px_rgba(6,182,212,0.6)]"
              style={{
                height: '100%',
                scaleY: scaleY,
              }}
            />
          </div>

          {/* 2. Mobile Track */}
          <div className="block md:hidden absolute left-[24px] top-4 bottom-4 w-[6px] pointer-events-none">
            {/* Background Rails */}
            <div className="absolute inset-0 bg-divider rounded-full" />
            {/* Active Glowing Line */}
            <motion.div 
              className="absolute top-0 left-0 right-0 origin-top bg-gradient-to-b from-accent via-accent-light to-cyan rounded-full shadow-[0_0_12px_rgba(6,182,212,0.6)]"
              style={{
                height: '100%',
                scaleY: scaleY,
              }}
            />
          </div>

          {/* Timeline Nodes & Cards */}
          <div className="space-y-12 md:space-y-16">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              const isLeft = item.align === 'left';
              const isCyan = item.color === 'cyan';
              const isHovered = hoveredNode === item.id;

              return (
                <div 
                  key={item.id}
                  className="relative flex flex-col md:flex-row items-start md:items-center justify-between"
                >
                  
                  {/* METRO STOP NODE */}
                  {/* Concentric glowing indicator */}
                  <div 
                    className={`absolute z-20 cursor-pointer transition-all duration-300 rounded-full flex items-center justify-center border-2
                      left-[24px] md:left-1/2 -translate-x-1/2
                      ${item.type === 'degree' ? 'w-12 h-12 bg-navy' : 'w-7 h-7 bg-navy'}
                      ${isCyan 
                        ? 'border-cyan shadow-[0_0_8px_rgba(6,182,212,0.2)] hover:bg-cyan/10' 
                        : 'border-accent shadow-[0_0_8px_rgba(29,78,216,0.2)] hover:bg-accent/10'
                      }
                      ${isHovered 
                        ? isCyan 
                          ? 'scale-120 shadow-[0_0_18px_rgba(6,182,212,0.6)] bg-cyan/10' 
                          : 'scale-120 shadow-[0_0_18px_rgba(29,78,216,0.6)] bg-accent/10'
                        : ''
                      }
                    `}
                    onMouseEnter={() => setHoveredNode(item.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Ring Pulse for Degree Terminals */}
                    {item.type === 'degree' && (
                      <span className={`absolute inset-0 rounded-full -m-[2px] animate-ping opacity-25 pointer-events-none ${
                        isCyan ? 'bg-cyan' : 'bg-accent'
                      }`} />
                    )}

                    {/* Node contents */}
                    {item.type === 'degree' ? (
                      <Icon className={`w-5 h-5 ${isCyan ? 'text-cyan' : 'text-accent-light'}`} />
                    ) : (
                      <div className={`w-2 h-2 rounded-full ${isCyan ? 'bg-cyan' : 'bg-accent-light'}`} />
                    )}
                  </div>

                  {/* TIMELINE CARD CONTAINER */}
                  <motion.div 
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                    className={`w-full md:w-[calc(50%-36px)] pl-16 md:pl-0 ${
                      isLeft 
                        ? 'md:mr-auto md:pr-8 text-left md:text-right' 
                        : 'md:ml-auto md:pl-8 text-left'
                    }`}
                    onMouseEnter={() => setHoveredNode(item.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <div 
                      className={`group relative p-6 sm:p-7 rounded-2xl transition-all duration-300 border backdrop-blur-lg cursor-default
                        ${isHovered 
                          ? isCyan 
                            ? 'border-cyan/40 bg-card-bg/90 shadow-[0_8px_32px_rgba(6,182,212,0.08)]' 
                            : 'border-accent/40 bg-card-bg/90 shadow-[0_8px_32px_rgba(29,78,216,0.08)]'
                          : 'border-card-border bg-card-bg/60 shadow-md'
                        }
                      `}
                    >
                      {/* Accent Corner Glow */}
                      <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 pointer-events-none bg-gradient-to-br transition-opacity duration-300 group-hover:opacity-20 ${
                        isCyan ? 'from-cyan to-transparent' : 'from-accent to-transparent'
                      }`} />

                      {/* Header Row */}
                      <div className={`flex flex-col mb-4 ${isLeft ? 'md:items-end' : 'md:items-start'}`}>
                        {/* Year Badge */}
                        <div className={`inline-flex px-3 py-1 text-[11px] font-bold tracking-wider uppercase rounded-full mb-3
                          ${isCyan 
                            ? 'bg-cyan/10 border border-cyan/20 text-cyan' 
                            : 'bg-accent/10 border border-accent/20 text-accent-light'
                          }
                        `}>
                          <Calendar size={12} className="mr-1.5 mt-0.5" />
                          <span>{item.date}</span>
                        </div>

                        {/* Title & Subtitle */}
                        <h3 className="text-lg sm:text-xl font-display font-bold text-white-soft leading-tight mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm font-semibold text-muted leading-relaxed">
                          {item.subtitle}
                        </p>
                        
                        {item.location && (
                          <div className={`flex items-center gap-1 mt-1.5 text-xs text-muted/60 ${
                            isLeft ? 'md:justify-end' : 'md:justify-start'
                          }`}>
                            <MapPin size={12} />
                            <span>{item.location}</span>
                          </div>
                        )}
                      </div>

                      {/* Highlight Box */}
                      <div className={`p-4 rounded-xl flex gap-3 text-[13px] sm:text-sm leading-relaxed mb-6 bg-surface-2 border border-divider/60 text-left
                        ${isLeft ? 'md:flex-row-reverse md:text-right' : ''}
                      `}>
                        <Star className={`w-4 h-4 shrink-0 mt-0.5 ${isCyan ? 'text-cyan' : 'text-accent-light'}`} />
                        <p className="text-text/80 font-medium">
                          {item.highlight}
                        </p>
                      </div>

                      {/* Badges / Tech Tags */}
                      <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                        {item.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="px-2.5 py-1 text-[11px] font-semibold rounded bg-tag-bg border border-divider text-muted/95"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;

