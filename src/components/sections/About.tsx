import React, { useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { GraduationCap, MapPin, Briefcase, Target } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const softSkills = [
  "Analytical Thinking", 
  "Problem Solving", 
  "Attention to Detail", 
  "Data Storytelling"
];

const cards = [
  {
    icon: GraduationCap,
    iconColor: "text-accent",
    title: "Education",
    value: "MCA — Data Analysis",
    sub: "IPS Academy, Indore",
  },
  {
    icon: MapPin,
    iconColor: "text-cyan",
    title: "Location",
    value: "Indore, India",
    sub: "Open to remote work",
  },
  {
    icon: Briefcase,
    iconColor: "text-accent",
    title: "Experience",
    value: "2+ Years",
    sub: "Data & Analytics",
  },
  {
    icon: Target,
    iconColor: "text-cyan",
    title: "Specialization",
    value: "Business Intelligence",
    sub: "Dashboards & Reporting",
  }
];

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.2, triggerOnce: true });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 }
    }
  };

  return (
    <section id="about" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 max-w-[1100px] mx-auto px-6 sm:px-8 overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-stretch">
        
        {/* LEFT - Bio Text */}
        <motion.div 
          className="w-full lg:w-[55%] flex flex-col justify-center"
          initial={{ opacity: 0, x: -40 }}
          animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-accent rounded-full" />
            <span className="text-sm font-display font-bold tracking-widest text-accent uppercase">About Me</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text leading-tight mb-6">
            Passionate About Data, <br className="hidden md:block" /> Driven by Insights
          </h2>
          
          <div className="space-y-5 text-muted/90 text-base md:text-[17px] leading-relaxed mb-10">
            <p>
              I'm an aspiring Data Analyst based in Indore, India, holding a Master's in Computer Applications with a specialization in Data Analysis. Through the Coding Ninjas Job Bootcamp, I've developed hands-on expertise in transforming raw, unstructured data into dashboards and reports that drive real decisions.
            </p>
            <p>
              I believe great analysis isn't just technically accurate — it's the kind someone can understand in 30 seconds and immediately act on. Whether it's a hospital's revenue pattern or a Netflix content trend, I find the story hiding inside the numbers.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {softSkills.map((skill, index) => (
              <div 
                key={index} 
                className="px-4 py-2 bg-surface rounded-full text-[13px] font-display font-medium text-text/90 shadow-sm"
                style={{ border: '1px solid var(--color-card-border)' }}
              >
                {skill}
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT - Info Cards */}
        <motion.div 
          className="w-full lg:w-[45%] grid grid-cols-1 sm:grid-cols-2 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -3, borderColor: '#1d4ed8' }}
              className="rounded-[12px] p-6 flex flex-col transition-colors duration-300"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                border: '1px solid var(--color-card-border)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="w-10 h-10 rounded-[10px] bg-accent/10 flex items-center justify-center mb-5">
                <card.icon className={`${card.iconColor}`} size={20} strokeWidth={2.5} />
              </div>
              <h3 className="text-xs font-semibold text-muted uppercase tracking-widest mb-2">
                {card.title}
              </h3>
              <p className="text-[17px] font-display font-bold text-text mb-1">
                {card.value}
              </p>
              <p className="text-[13px] text-muted/80">
                {card.sub}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
