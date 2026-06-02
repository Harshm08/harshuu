import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('LOADING');
    
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // Formspree endpoint Placeholder
      const response = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      setStatus('ERROR');
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 relative overflow-hidden bg-surface/30">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center lg:text-left lg:ml-4"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">Let's Work Together</h2>
          <p className="text-muted/90 text-lg">Open to full-time roles, freelance projects, and collaborations.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* LEFT: Info Column */}
          <motion.div 
            className="w-full lg:w-5/12 relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -mr-10 -mt-10 pointer-events-none opacity-[0.02] z-0 hidden sm:block" style={{ color: 'var(--color-text)' }}>
               <MessageSquare size={300} strokeWidth={1} />
            </div>

            <div className="space-y-8 relative z-10">
              <motion.div variants={itemVariants} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-1">Email</p>
                  <a href={`mailto:${portfolioData.email}`} className="text-text font-medium text-[15px] hover:text-accent transition-colors">
                    {portfolioData.email}
                  </a>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-cyan/10 text-cyan flex items-center justify-center shrink-0 group-hover:bg-cyan group-hover:text-white transition-colors">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-1">Phone</p>
                  <a href={`tel:${portfolioData.phone.replace(/\s+/g, '')}`} className="text-text font-medium text-[15px] hover:text-cyan transition-colors">
                    {portfolioData.phone}
                  </a>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-1">Location</p>
                  <p className="text-text font-medium text-[15px]">{portfolioData.location}</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-1">LinkedIn</p>
                  <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" className="text-text font-medium text-[15px] hover:text-blue-500 transition-colors flex items-center gap-1">
                    View Profile <span className="text-lg leading-none mt-[-2px]">&rarr;</span>
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Quote Box */}
            <motion.div variants={itemVariants} className="mt-12 p-6 rounded-2xl relative z-10" style={{ backgroundColor: 'var(--color-card-bg)', border: '1px solid var(--color-card-border)' }}>
              <p className="text-muted/90 text-sm leading-relaxed italic mb-4">
                "I'm actively looking for Data Analyst opportunities where I can contribute, grow, and make data-driven impact."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-accent" />
                <span className="text-sm font-display font-bold text-text">— Harsh Malakar</span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Form Column */}
          <motion.div 
            className="w-full lg:w-7/12"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="rounded-3xl p-8 sm:p-10 shadow-2xl" style={{ backgroundColor: 'var(--color-card-bg)', border: '1px solid var(--color-card-border)' }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="relative group">
                    <label htmlFor="name" className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      className="w-full border-none rounded-lg px-4 py-3.5 text-text focus:outline-none focus:ring-0 peer"
                      style={{ backgroundColor: 'var(--color-input-bg)' }}
                      placeholder="John Doe"
                    />
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-300 peer-focus:w-full rounded-b-lg" />
                  </div>

                  {/* Email Input */}
                  <div className="relative group">
                    <label htmlFor="email" className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      className="w-full border-none rounded-lg px-4 py-3.5 text-text focus:outline-none focus:ring-0 peer"
                      style={{ backgroundColor: 'var(--color-input-bg)' }}
                      placeholder="john@example.com"
                    />
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-300 peer-focus:w-full rounded-b-lg" />
                  </div>
                </div>

                {/* Subject Select */}
                <div className="relative group">
                  <label htmlFor="subject" className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">Subject</label>
                  <select 
                    id="subject" 
                    name="subject" 
                    required 
                    className="w-full border-none rounded-lg px-4 py-3.5 text-text focus:outline-none focus:ring-0 appearance-none peer cursor-pointer"
                    style={{ backgroundColor: 'var(--color-input-bg)' }}
                  >
                    <option value="Job Opportunity" style={{ backgroundColor: 'var(--color-navy)', color: 'var(--color-text)' }}>Job Opportunity</option>
                    <option value="Freelance" style={{ backgroundColor: 'var(--color-navy)', color: 'var(--color-text)' }}>Freelance</option>
                    <option value="Collaboration" style={{ backgroundColor: 'var(--color-navy)', color: 'var(--color-text)' }}>Collaboration</option>
                    <option value="Other" style={{ backgroundColor: 'var(--color-navy)', color: 'var(--color-text)' }}>Other</option>
                  </select>
                  {/* Custom dropdown arrow */}
                  <div className="absolute right-4 top-[38px] pointer-events-none text-muted">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-300 peer-focus:w-full rounded-b-lg" />
                </div>

                {/* Message Textarea */}
                <div className="relative group">
                  <label htmlFor="message" className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={5} 
                    required 
                    className="w-full border-none rounded-lg px-4 py-3.5 text-text focus:outline-none focus:ring-0 peer resize-none"
                    style={{ backgroundColor: 'var(--color-input-bg)' }}
                    placeholder="Tell me about your project..."
                  />
                  <div className="absolute bottom-1.5 left-0 h-0.5 w-0 bg-accent transition-all duration-300 peer-focus:w-full rounded-b-lg" />
                </div>

                {/* Submit Button & Status */}
                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={status === 'LOADING' || status === 'SUCCESS'}
                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${
                      status === 'SUCCESS' 
                        ? 'bg-green-500/20 text-green-400 cursor-default' 
                        : status === 'ERROR'
                        ? 'bg-red-500/20 text-red-400 cursor-default'
                        : 'bg-accent hover:bg-blue-600 text-white shadow-[0_0_20px_rgba(29,78,216,0.2)] hover:shadow-[0_0_30px_rgba(29,78,216,0.4)]'
                    }`}
                  >
                    {status === 'IDLE' && (
                      <>Send Message <Send size={18} /></>
                    )}
                    {status === 'LOADING' && (
                      <>Sending... <Loader2 size={18} className="animate-spin" /></>
                    )}
                    {status === 'SUCCESS' && (
                      <>Message Sent! <CheckCircle2 size={18} /></>
                    )}
                    {status === 'ERROR' && (
                      <>Something went wrong. <AlertCircle size={18} /></>
                    )}
                  </button>
                  
                  {/* Status Messages */}
                  {status === 'SUCCESS' && (
                    <p className="text-green-400 text-sm text-center mt-3 font-medium">I'll reply within 24 hours.</p>
                  )}
                  {status === 'ERROR' && (
                    <p className="text-red-400 text-sm text-center mt-3 font-medium">Please email me directly at {portfolioData.email}</p>
                  )}
                </div>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
