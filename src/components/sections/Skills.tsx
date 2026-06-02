import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Play, RotateCcw, Plus, Minus, Terminal, FileSpreadsheet, Code, LayoutGrid, Brain, TrendingUp, Lightbulb, Target, LineChart, Compass } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import Aurora from '../ui/Aurora';

// --- Platform Icons (Custom SVG paths for brand accuracy) ---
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

// --- Static Categories Definition ---
type PlatformTab = 'excel' | 'sql' | 'python' | 'powerbi';

interface PlatformData {
  id: PlatformTab;
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  focusTitle: string;
  description: string;
}

const platforms: PlatformData[] = [
  {
    id: 'excel',
    name: 'Microsoft Excel',
    category: 'SPREADSHEET & CLEANING',
    icon: ExcelIcon,
    color: '#107c41',
    focusTitle: 'Automated Cleaning & KPI Formulae',
    description: 'Transforming legacy workbooks into automated reporting systems with robust pivot architectures and visual formulas.'
  },
  {
    id: 'sql',
    name: 'SQL / MySQL',
    category: 'RELATIONAL DATABASES',
    icon: Database,
    color: '#00758f',
    focusTitle: 'Advanced Querying & Schema Design',
    description: 'Writing performant window queries, CTE structures, multi-join views, and designing relational data schemas.'
  },
  {
    id: 'python',
    name: 'Python (Pandas)',
    category: 'DATA ANALYSIS & SCRIPTS',
    icon: PythonIcon,
    color: '#3776ab',
    focusTitle: 'Exploratory Analysis & Seaborn Viz',
    description: 'Automating extraction pipelines, cleaning massive dirty arrays, and compiling statistical insights.'
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'BUSINESS INTELLIGENCE',
    icon: PowerBIIcon,
    color: '#f2c811',
    focusTitle: 'Interactive DAX KPI Dashboards',
    description: 'Designing fully modular executive dashboards using robust DAX measures, dynamic parameters, and layout design.'
  }
];

// Rich Soft Skills Definitions with dedicated Lucide Icons and analytical descriptions
interface SoftSkillData {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const softSkillsData: SoftSkillData[] = [
  {
    name: "Analytical Thinking",
    icon: Brain,
    description: "Breaking complex raw arrays into structured, logical data partitions."
  },
  {
    name: "Data Storytelling",
    icon: TrendingUp,
    description: "Translating static numerical reports into high-impact business narratives."
  },
  {
    name: "Problem Solving",
    icon: Lightbulb,
    description: "Resolving extraction pipeline breaks and optimizing heavy queries."
  },
  {
    name: "Attention to Detail",
    icon: Target,
    description: "Ensuring zero-error data cleaning operations and precise DAX metrics."
  },
  {
    name: "Business Acumen",
    icon: LineChart,
    description: "Focusing dashboard reporting directly on operational revenue drivers."
  },
  {
    name: "Dashboard Design",
    icon: Compass,
    description: "Engineering clean, highly intuitive, and modern visual UI layouts."
  }
];

const Skills: React.FC = () => {
  const { theme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<PlatformTab>('excel');
  
  // Dynamic WebGL Aurora background configuration based on theme
  const auroraColors = isDark 
    ? ['#06b6d4', '#1d4ed8', '#7c3aed'] 
    : ['#a5f3fc', '#bfdbfe', '#ddd6fe'];
  const auroraOpacity = isDark ? 0.22 : 0.45;

  // --- SQL State ---
  const sqlQuery = `SELECT skill, level, impact_score\nFROM harsh_skills\nWHERE proficiency >= 'EXPERT'\nORDER BY impact_score DESC;`;
  const [sqlTyped, setSqlTyped] = useState('');
  const [sqlStatus, setSqlStatus] = useState<'idle' | 'typing' | 'running' | 'success'>('idle');
  const typingTimer = useRef<number | null>(null);

  // Trigger typing simulation when entering SQL tab
  useEffect(() => {
    if (activeTab === 'sql') {
      setSqlTyped('');
      setSqlStatus('typing');
      let i = 0;
      if (typingTimer.current) window.clearInterval(typingTimer.current);
      
      typingTimer.current = window.setInterval(() => {
        if (i < sqlQuery.length) {
          setSqlTyped((prev) => prev + sqlQuery.charAt(i));
          i++;
        } else {
          if (typingTimer.current) window.clearInterval(typingTimer.current);
          setSqlStatus('idle');
        }
      }, 15);
    } else {
      if (typingTimer.current) window.clearInterval(typingTimer.current);
      setSqlStatus('idle');
      setSqlTyped('');
    }
    return () => {
      if (typingTimer.current) window.clearInterval(typingTimer.current);
    };
  }, [activeTab]);

  const handleRunSqlQuery = () => {
    setSqlStatus('running');
    setTimeout(() => {
      setSqlStatus('success');
    }, 850);
  };

  const handleResetSqlQuery = () => {
    setSqlStatus('typing');
    setSqlTyped('');
    let i = 0;
    if (typingTimer.current) window.clearInterval(typingTimer.current);
    typingTimer.current = window.setInterval(() => {
      if (i < sqlQuery.length) {
        setSqlTyped((prev) => prev + sqlQuery.charAt(i));
        i++;
      } else {
        if (typingTimer.current) window.clearInterval(typingTimer.current);
        setSqlStatus('idle');
      }
    }, 15);
  };

  // --- Excel State (spreadsheet variables) ---
  const [excelRows, setExcelRows] = useState([
    { item: 'Netflix Insights', volume: 140, multiplier: 1.2, id: 1 },
    { item: 'Hospital System', volume: 180, multiplier: 1.5, id: 2 },
    { item: 'EdTech Platform', volume: 220, multiplier: 1.1, id: 3 }
  ]);
  const [excelFlash, setExcelFlash] = useState<number | null>(null);

  const updateExcelRowVolume = (id: number, delta: number) => {
    setExcelRows(prev => prev.map(row => {
      if (row.id === id) {
        const newVal = Math.max(10, row.volume + delta);
        setExcelFlash(id);
        setTimeout(() => setExcelFlash(null), 400);
        return { ...row, volume: newVal };
      }
      return row;
    }));
  };

  const calculatedExcelRows = excelRows.map(row => ({
    ...row,
    subtotal: Math.round(row.volume * row.multiplier)
  }));
  const calculatedExcelTotal = calculatedExcelRows.reduce((acc, row) => acc + row.subtotal, 0);

  // --- Python Jupyter Notebook State ---
  const [pythonStatus, setPythonStatus] = useState<'idle' | 'executing' | 'done'>('idle');
  const handleRunPythonCell = () => {
    setPythonStatus('executing');
    setTimeout(() => {
      setPythonStatus('done');
    }, 1200);
  };

  // --- Power BI Dashboard State ---
  const [powerBiFilter, setPowerBiFilter] = useState<'netflix' | 'hospital' | 'edtech'>('netflix');
  const powerBiMetrics = {
    netflix: {
      volume: '8,840',
      insight: '36.4% Drama Lead',
      rating: '9.4 / 10',
      chartData: [45, 25, 18, 12] // Drama, Action, Comedy, Docs
    },
    hospital: {
      volume: '12,410',
      insight: '41% Cardiology Rev',
      rating: '9.8 / 10',
      chartData: [55, 30, 10, 5] // Cardio, Ortho, Peds, ER
    },
    edtech: {
      volume: '45,800',
      insight: '52% Data Analytics',
      rating: '9.2 / 10',
      chartData: [60, 20, 15, 5] // Python, SQL, Excel, Viz
    }
  };

  // Tab Selection Helper to keep visual colors in active selector bounds
  const getPlatformColor = (id: PlatformTab) => {
    return platforms.find(p => p.id === id)?.color || 'var(--color-accent)';
  };

  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-20 relative overflow-hidden bg-navy">
      {/* Dynamic Theme WebGL Background */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-500"
        style={{ opacity: auroraOpacity }}
      >
        <Aurora colorStops={auroraColors} speed={0.4} />
      </div>

      {/* Premium Tech Dot Grid Background (Removed the transparency checkerboard visual bug) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none transition-all duration-300"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(255, 255, 255, 0.05) 1.2px, transparent 1.2px)'
            : 'radial-gradient(rgba(0, 0, 0, 0.04) 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px'
        }}
      />
      
      <div className="max-w-[1100px] mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-14 sm:mb-20 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <div 
              className="w-1.5 h-8 sm:h-10 rounded-full transition-colors duration-500" 
              style={{ backgroundColor: getPlatformColor(activeTab) }}
            />
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text">Technical Skills</h2>
          </div>
          <p className="text-muted text-base sm:text-xl ml-0 md:ml-4 leading-relaxed max-w-3xl">
            Interactive playground simulating my daily analytical tool stack. Experience my core capabilities in real-time.
          </p>
        </div>

        {/* Outer Grid Wrapper - Responsive Column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* LEFT: Tab Navigation Column (Horizontal scrolling list on mobile, vertical sidebar on desktop) */}
          <div 
            className="lg:col-span-5 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-3 pb-3 lg:pb-0 scrollbar-none w-full -mx-4 px-4 lg:mx-0 lg:px-0"
            role="tablist"
            aria-label="Skill Platforms Selector"
          >
            {platforms.map((plat) => {
              const Icon = plat.icon;
              const isActive = activeTab === plat.id;
              
              return (
                <button
                  key={plat.id}
                  onClick={() => setActiveTab(plat.id)}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`sandbox-panel-${plat.id}`}
                  id={`skill-tab-${plat.id}`}
                  className="flex-shrink-0 min-w-[210px] sm:min-w-[245px] lg:min-w-0 lg:w-full text-left relative overflow-hidden rounded-xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4 transition-all duration-300 border backdrop-blur-md cursor-pointer select-none group"
                  style={{
                    backgroundColor: isActive 
                      ? 'var(--color-surface-2)' 
                      : isDark ? 'rgba(17, 24, 39, 0.45)' : 'rgba(255, 255, 255, 0.75)',
                    borderColor: isActive 
                      ? plat.color 
                      : isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.08)',
                    boxShadow: isActive ? `0 4px 20px ${plat.color}12` : 'none'
                  }}
                >
                  {/* Vertical left indicator (Desktop) */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeVerticalAccent"
                      className="hidden lg:block absolute left-0 top-0 bottom-0 w-[4.5px]"
                      style={{ backgroundColor: plat.color }}
                    />
                  )}

                  {/* Horizontal bottom indicator (Mobile) */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeHorizontalAccent"
                      className="block lg:hidden absolute bottom-0 left-0 right-0 h-[4.5px]"
                      style={{ backgroundColor: plat.color }}
                    />
                  )}
                  
                  {/* Glowing background on hover */}
                  <div 
                    className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(300px circle at 50% 50%, ${plat.color}10, transparent 60%)`
                    }}
                  />

                  {/* Platform Icon Badge */}
                  <div 
                    className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: isActive ? `${plat.color}15` : 'var(--color-icon-subtle)',
                      color: isActive ? plat.color : 'var(--color-muted)'
                    }}
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-300" />
                  </div>

                  {/* Text labels */}
                  <div className="flex-grow">
                    <span 
                      className="block text-[9px] sm:text-[10.5px] font-bold tracking-widest uppercase mb-0.5 sm:mb-1"
                      style={{ color: isActive ? plat.color : 'var(--color-muted)' }}
                    >
                      {plat.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-display font-bold text-text leading-none mb-0.5 sm:mb-1">
                      {plat.name}
                    </h3>
                    <p className="text-muted text-[11.5px] sm:text-[13px] line-clamp-1 leading-normal">
                      {plat.focusTitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: High-Fidelity Workspace Simulator Canvas (60% Desktop Width / Col 7) - REMAINS SLEEK DARK INDEPENDENT OF THEME FOR REALISTIC CLI LOOK */}
          <div className="lg:col-span-7 w-full">
            <div 
              id={`sandbox-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeTab}`}
              className="w-full rounded-2xl border overflow-hidden flex flex-col relative transition-all duration-500 shadow-2xl"
              style={{
                backgroundColor: '#0c0f1a',
                borderColor: `${getPlatformColor(activeTab)}30`,
                boxShadow: `0 20px 40px -10px rgba(0,0,0,0.6), 0 0 35px ${getPlatformColor(activeTab)}12`
              }}
            >
              {/* Traffic Light Windows Control Header Bar */}
              <div 
                className="w-full px-4 sm:px-5 py-3.5 border-b flex items-center justify-between select-none bg-black/45"
                style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ef4444] opacity-80" />
                  <div className="w-3 h-3 rounded-full bg-[#f59e0b] opacity-80" />
                  <div className="w-3 h-3 rounded-full bg-[#10b981] opacity-80" />
                </div>
                
                {/* Active Window File Name Label */}
                <div className="flex items-center gap-2 text-[11px] sm:text-[12px] font-mono text-slate-400 tracking-wider">
                  {activeTab === 'excel' && <FileSpreadsheet className="w-3.5 h-3.5" style={{ color: '#107c41' }} />}
                  {activeTab === 'sql' && <Database className="w-3.5 h-3.5" style={{ color: '#00758f' }} />}
                  {activeTab === 'python' && <Code className="w-3.5 h-3.5" style={{ color: '#3776ab' }} />}
                  {activeTab === 'powerbi' && <LayoutGrid className="w-3.5 h-3.5" style={{ color: '#f2c811' }} />}
                  
                  {activeTab === 'excel' && 'data_cleaning_dashboard.xlsx'}
                  {activeTab === 'sql' && 'advanced_reporting.sql'}
                  {activeTab === 'python' && 'exploratory_analysis.ipynb'}
                  {activeTab === 'powerbi' && 'executive_overview.pbix'}
                </div>
                
                {/* Dummy layout spacing */}
                <div className="w-6 sm:w-10" />
              </div>

              {/* Dynamic Sandbox Display Body (Styled exclusively in white/slate/gradient tokens for absolute contrast in all themes) */}
              <div className="p-4 sm:p-7 min-h-[350px] sm:min-h-[380px] flex flex-col justify-between bg-gradient-to-b from-[#0c0f1a] to-[#080a12]">
                
                <AnimatePresence mode="wait">
                  {/* --- 1. EXCEL WORKSPACE --- */}
                  {activeTab === 'excel' && (
                    <motion.div
                      key="excel"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col gap-4 sm:gap-5.5 w-full"
                    >
                      <div>
                        <h4 className="text-sm sm:text-base font-semibold text-slate-100 mb-1 tracking-wide">Interactive Data Cleaning Multiplier</h4>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          Adjust mock record values. The subtotal recalculations compile instantly, dynamically morphing the layout data.
                        </p>
                      </div>

                      {/* Interactive Sheet Grid */}
                      <div className="w-full overflow-x-auto rounded-lg border border-white/5 bg-black/45 font-mono text-[11px] sm:text-[13px] text-slate-200 scrollbar-none">
                        <table className="w-full border-collapse min-w-[460px] sm:min-w-0">
                          <thead>
                            <tr className="border-b border-white/5 text-[10px] sm:text-[11px] text-slate-400 font-bold bg-white/5">
                              <th className="px-2 py-1.5 sm:px-3.5 sm:py-2 border-r border-white/5 text-center w-8 bg-white/5">#</th>
                              <th className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-r border-white/5 text-left bg-white/5">A: Project Module</th>
                              <th className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-r border-white/5 text-center bg-white/5">B: Base Items</th>
                              <th className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-r border-white/5 text-center bg-white/5">C: Scale Ftr</th>
                              <th className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-right bg-white/5">D: Clean Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {calculatedExcelRows.map((row) => (
                              <tr 
                                key={row.id} 
                                className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                              >
                                <td className="px-2 py-2 sm:px-3.5 sm:py-2.5 border-r border-white/5 text-center bg-white/5 text-slate-500 font-bold">{row.id}</td>
                                <td className="px-2.5 py-2.5 sm:px-3.5 sm:py-2.5 border-r border-white/5 font-display font-semibold text-slate-100">{row.item}</td>
                                <td className="px-2.5 py-2.5 sm:px-3.5 sm:py-2.5 border-r border-white/5 text-center">
                                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                                    <button 
                                      onClick={() => updateExcelRowVolume(row.id, -10)}
                                      aria-label={`Decrease ${row.item} base items`}
                                      className="p-0.5 sm:p-1 rounded bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white cursor-pointer transition-colors"
                                    >
                                      <Minus className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                                    </button>
                                    <span className="w-7 sm:w-10 inline-block text-center font-bold text-[#107c41] text-xs sm:text-sm">{row.volume}</span>
                                    <button 
                                      onClick={() => updateExcelRowVolume(row.id, 10)}
                                      aria-label={`Increase ${row.item} base items`}
                                      className="p-0.5 sm:p-1 rounded bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white cursor-pointer transition-colors"
                                    >
                                      <Plus className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-2.5 py-2.5 sm:px-3.5 sm:py-2.5 border-r border-white/5 text-center text-slate-400 font-semibold">{row.multiplier.toFixed(1)}x</td>
                                <td className={`px-2.5 py-2.5 text-right font-bold transition-colors duration-300 ${excelFlash === row.id ? 'bg-[#107c41]20 text-[#107c41]' : 'text-slate-100'}`}>
                                  {row.subtotal}
                                </td>
                              </tr>
                            ))}
                            {/* Total Calculations Bar */}
                            <tr className="bg-[#107c41]08 font-bold border-t-2 border-[#107c41]30 text-xs sm:text-sm">
                              <td className="px-2 py-2 sm:px-3.5 sm:py-2.5 border-r border-white/5 text-center text-slate-400">∑</td>
                              <td className="px-2.5 py-2.5 sm:px-3.5 sm:py-2.5 border-r border-white/5 text-[#107c41] tracking-wider uppercase text-[10px] sm:text-[11px] font-bold">Total Consolidated Impact</td>
                              <td className="px-2.5 py-2.5 sm:px-3.5 sm:py-2.5 border-r border-white/5" />
                              <td className="px-2.5 py-2.5 sm:px-3.5 sm:py-2.5 border-r border-white/5" />
                              <td className="px-2.5 py-2.5 text-right text-slate-100 text-sm sm:text-[15px] font-extrabold">
                                = {calculatedExcelTotal} pts
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Morphing Dynamic Excel Line Chart */}
                      <div className="w-full flex flex-col gap-1.5 mt-0.5">
                        <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono tracking-wide">Consolidated Distribution Curve (Excel Chart Object)</span>
                        <div className="h-24 sm:h-32 w-full border border-white/5 bg-black/55 rounded-lg flex items-center justify-center relative p-2.5 sm:p-3.5 overflow-hidden">
                          {/* Simulated SVG Graph rendering dynamic coordinates */}
                          <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="excelGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#107c41" stopOpacity="0.45" />
                                <stop offset="100%" stopColor="#107c41" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>
                            
                            {/* Area shape with dynamic points derived from live rows */}
                            <motion.path 
                              d={`M 0 100 
                                  L 50 ${100 - (calculatedExcelRows[0].subtotal / 4)} 
                                  L 150 ${100 - (calculatedExcelRows[1].subtotal / 4)} 
                                  L 250 ${100 - (calculatedExcelRows[2].subtotal / 4)} 
                                  L 300 100 Z`}
                              fill="url(#excelGrad)"
                              animate={{ d: `M 0 100 L 50 ${100 - (calculatedExcelRows[0].subtotal / 4.5)} L 150 ${100 - (calculatedExcelRows[1].subtotal / 4.5)} L 250 ${100 - (calculatedExcelRows[2].subtotal / 4.5)} L 300 100 Z` }}
                              transition={{ type: 'spring', stiffness: 85, damping: 14 }}
                            />
                            
                            {/* Stroke line */}
                            <motion.path 
                              d={`M 50 ${100 - (calculatedExcelRows[0].subtotal / 4)} 
                                  L 150 ${100 - (calculatedExcelRows[1].subtotal / 4)} 
                                  L 250 ${100 - (calculatedExcelRows[2].subtotal / 4)}`}
                              fill="none"
                              stroke="#107c41"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              animate={{ d: `M 50 ${100 - (calculatedExcelRows[0].subtotal / 4.5)} L 150 ${100 - (calculatedExcelRows[1].subtotal / 4.5)} L 250 ${100 - (calculatedExcelRows[2].subtotal / 4.5)}` }}
                              transition={{ type: 'spring', stiffness: 85, damping: 14 }}
                            />
                            
                            {/* Interactive Data Dots */}
                            <motion.circle 
                              cx="50" 
                              cy={100 - (calculatedExcelRows[0].subtotal / 4.5)} 
                              r="3.5" 
                              fill="#ffffff" 
                              stroke="#107c41" 
                              strokeWidth="2"
                              animate={{ cy: 100 - (calculatedExcelRows[0].subtotal / 4.5) }}
                            />
                            <motion.circle 
                              cx="150" 
                              cy={100 - (calculatedExcelRows[1].subtotal / 4.5)} 
                              r="3.5" 
                              fill="#ffffff" 
                              stroke="#107c41" 
                              strokeWidth="2"
                              animate={{ cy: 100 - (calculatedExcelRows[1].subtotal / 4.5) }}
                            />
                            <motion.circle 
                              cx="250" 
                              cy={100 - (calculatedExcelRows[2].subtotal / 4.5)} 
                              r="3.5" 
                              fill="#ffffff" 
                              stroke="#107c41" 
                              strokeWidth="2"
                              animate={{ cy: 100 - (calculatedExcelRows[2].subtotal / 4.5) }}
                            />
                          </svg>
                          
                          {/* Simulated Legend */}
                          <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] font-mono text-slate-400 bg-[#0c101d] px-2 py-0.5 rounded border border-white/5">
                            <span className="w-1 h-1 rounded-full bg-[#107c41]" />
                            Trend
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* --- 2. SQL WORKSPACE --- */}
                  {activeTab === 'sql' && (
                    <motion.div
                      key="sql"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col gap-4 w-full h-full justify-between"
                    >
                      {/* SQL Code Block Editor */}
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase">Query Console Terminal</span>
                        <div className="w-full bg-black/45 border border-white/5 rounded-lg p-3 sm:p-4 min-h-[135px] sm:min-h-[145px] font-mono text-xs sm:text-[14px] text-slate-100 relative overflow-hidden">
                          {/* Line numbers column */}
                          <div className="absolute left-2.5 top-3 flex flex-col gap-1 text-[11px] sm:text-[12px] text-slate-600 select-none text-right w-4">
                            <span>1</span>
                            <span>2</span>
                            <span>3</span>
                            <span>4</span>
                          </div>
                          
                          {/* Typewriter Text */}
                          <div className="pl-6.5 leading-relaxed whitespace-pre text-[#00758f] font-semibold">
                            {sqlTyped}
                            {sqlStatus === 'typing' && (
                              <span className="inline-block w-1.5 h-3.5 sm:h-4 bg-[#00758f] ml-0.5 animate-pulse" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Interactive Trigger Row */}
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <button
                          onClick={handleRunSqlQuery}
                          disabled={sqlStatus === 'typing' || sqlStatus === 'running'}
                          className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[#00758f] hover:bg-[#00758f]/80 text-white font-display text-xs sm:text-[13.5px] font-bold transition-all disabled:opacity-40 disabled:pointer-events-none shadow-lg cursor-pointer"
                        >
                          <Play className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-current" />
                          Execute Query
                        </button>
                        
                        <button
                          onClick={handleResetSqlQuery}
                          disabled={sqlStatus === 'typing' || sqlStatus === 'running'}
                          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white font-display text-xs sm:text-[13.5px] font-bold transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                          Reload
                        </button>
                      </div>

                      {/* Results Terminal Block */}
                      <div className="w-full flex flex-col gap-1.5">
                        <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase">Console Output Status</span>
                        <div className="h-[125px] sm:h-[130px] w-full border border-white/5 bg-black/55 rounded-lg flex items-center justify-center p-3 sm:p-4 relative overflow-hidden font-mono text-xs sm:text-[13px] scrollbar-none">
                          <AnimatePresence mode="wait">
                            {sqlStatus === 'typing' && (
                              <motion.div key="typing" className="text-slate-400 text-center select-none text-[11px] sm:text-sm leading-normal">
                                Wait for the query compile process to complete...
                              </motion.div>
                            )}

                            {sqlStatus === 'idle' && (
                              <motion.div key="idle" className="text-[#00758f] flex items-center gap-2 font-semibold text-xs sm:text-sm">
                                <Terminal className="w-4 h-4" /> Ready to compile. Click "Execute Query" above.
                              </motion.div>
                            )}

                            {sqlStatus === 'running' && (
                              <motion.div key="running" className="flex flex-col items-center gap-2 text-slate-400">
                                <div className="w-4.5 h-4.5 border-2 border-[#00758f] border-t-transparent rounded-full animate-spin" />
                                <span className="text-[11px] sm:text-[12px] animate-pulse">Running harsh_skills compiler...</span>
                              </motion.div>
                            )}

                            {sqlStatus === 'success' && (
                              <motion.div 
                                key="success" 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="w-full h-full overflow-auto text-left"
                              >
                                <table className="w-full text-xs sm:text-[12.5px] text-slate-300 min-w-[340px] sm:min-w-0">
                                  <thead>
                                    <tr className="border-b border-white/5 text-[#00758f] font-bold text-[11px] sm:text-[12px]">
                                      <th className="pb-1.5 sm:pb-2">Skill</th>
                                      <th className="pb-1.5 sm:pb-2 text-center">Level</th>
                                      <th className="pb-1.5 sm:pb-2 text-right">Core Impact Output</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr className="border-b border-white/5">
                                      <td className="py-1.5 sm:py-2 font-display font-semibold text-slate-200 text-xs sm:text-sm">SQL Joins & Subqueries</td>
                                      <td className="py-1.5 sm:py-2 text-center text-green-400 font-extrabold">EXPERT</td>
                                      <td className="py-1.5 sm:py-2 text-right">Data cleaning & cross-source blending</td>
                                    </tr>
                                    <tr className="border-b border-white/5">
                                      <td className="py-1.5 sm:py-2 font-display font-semibold text-slate-200 text-xs sm:text-sm">CTEs & Query Optimize</td>
                                      <td className="py-1.5 sm:py-2 text-center text-green-400 font-extrabold">EXPERT</td>
                                      <td className="py-1.5 sm:py-2 text-right">Performant analytical dataset structures</td>
                                    </tr>
                                    <tr className="border-b border-white/5">
                                      <td className="py-1.5 sm:py-2 font-display font-semibold text-slate-200 text-xs sm:text-sm">Window Functions</td>
                                      <td className="py-1.5 sm:py-2 text-center text-green-400 font-extrabold">EXPERT</td>
                                      <td className="py-1.5 sm:py-2 text-right">Dynamic ranking, running sums & lead/lag</td>
                                    </tr>
                                  </tbody>
                                </table>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* --- 3. PYTHON JUPYTER WORKSPACE --- */}
                  {activeTab === 'python' && (
                    <motion.div
                      key="python"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col gap-4 w-full h-full justify-between"
                    >
                      {/* Jupyter Notebook Cell */}
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase">Jupyter Code Cell [In 1]</span>
                        <div className="w-full bg-black/45 border border-white/5 rounded-lg p-3.5 sm:p-4 font-mono text-xs sm:text-[13.5px] leading-relaxed relative text-slate-300">
                          {/* Play Cell Gutter Button */}
                          <button
                            onClick={handleRunPythonCell}
                            disabled={pythonStatus === 'executing'}
                            aria-label="Run Python script"
                            className="absolute right-3 top-3 flex items-center justify-center p-1.5 rounded bg-[#3776ab]/10 border border-[#3776ab]/20 hover:bg-[#3776ab]/25 text-[#3776ab] cursor-pointer disabled:opacity-40 transition-all select-none"
                            title="Run Python Cell"
                          >
                            <Play className="w-3 h-3 fill-current" />
                          </button>
                          
                          <span className="text-[#3b82f6] font-semibold">import</span> pandas <span className="text-[#3b82f6] font-semibold">as</span> pd<br />
                          <span className="text-[#3b82f6] font-semibold">import</span> seaborn <span className="text-[#3b82f6] font-semibold">as</span> sns<br /><br />
                          
                          df = pd.read_csv(<span className="text-[#10b981]">"platform_data.csv"</span>)<br />
                          summary = df.groupby(<span className="text-[#10b981]">"skill"</span>).agg(<span className="text-[#10b981]">"enrollments"</span>: <span className="text-[#10b981]">"sum"</span>)<br /><br />
                          
                          sns.kdeplot(data=df, x=<span className="text-[#10b981]">"enrollments"</span>, fill=<span className="text-[#3b82f6] font-semibold">True</span>, color=<span className="text-[#ffd343]">"#3776AB"</span>)
                        </div>
                      </div>

                      {/* Jupyter Execution stdout / Output display */}
                      <div className="w-full flex flex-col gap-1.5">
                        <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase">Jupyter Console Out [Out 1]</span>
                        <div className="min-h-[140px] sm:h-[145px] w-full border border-white/5 bg-black/55 rounded-lg flex items-center justify-center p-3.5 sm:p-4 relative overflow-hidden font-mono text-xs sm:text-[13px]">
                          <AnimatePresence mode="wait">
                            {pythonStatus === 'idle' && (
                              <motion.div key="idle" className="text-slate-400 text-center select-none text-xs sm:text-sm">
                                Click the execute [▶] cell play button inside the workspace above...
                              </motion.div>
                            )}

                            {pythonStatus === 'executing' && (
                              <motion.div key="executing" className="w-full h-full flex flex-col gap-1 text-[11px] text-[#3776ab]/85 select-none leading-normal">
                                <div className="animate-pulse flex flex-col gap-1.5">
                                  <span>[sys] Initializing compiler kernel environment...</span>
                                  <span>[io] Loading platform_data.csv (4,200 analytical entries)</span>
                                  <span>[sys] Generating mathematical kernels & plotting outputs...</span>
                                </div>
                              </motion.div>
                            )}

                            {pythonStatus === 'done' && (
                              <motion.div 
                                key="done"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="w-full h-full flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
                              >
                                {/* Stat results */}
                                <div className="flex flex-col gap-1.5 w-full sm:w-1/2 justify-center text-left">
                                  <span className="text-[9.5px] text-green-400 font-bold uppercase tracking-wider">Stdout Output</span>
                                  <div className="text-[11.5px] sm:text-[12.5px] leading-relaxed text-slate-300">
                                    Pandas matrix consolidated.<br />
                                    Mean: <span className="text-white font-bold">14,200</span><br />
                                    Kurtosis: <span className="text-white font-bold">0.82</span><br />
                                    Plotting Seaborn KDE...
                                  </div>
                                </div>
                                
                                {/* SVG Dynamic seaborn normal distribution curve */}
                                <div className="w-full sm:w-1/2 h-[75px] sm:h-full flex items-center justify-center relative bg-black/35 rounded-md border border-white/5 overflow-hidden p-1.5 sm:p-2">
                                  <svg className="w-full h-full text-[#3776ab]" viewBox="0 0 100 50" preserveAspectRatio="none">
                                    <defs>
                                      <linearGradient id="pyGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#3776ab" stopOpacity="0.5" />
                                        <stop offset="100%" stopColor="#ffd343" stopOpacity="0.0" />
                                      </linearGradient>
                                    </defs>
                                    
                                    {/* Statistical curve area */}
                                    <motion.path 
                                      d="M 0 50 Q 25 50 40 45 T 60 10 T 80 50 L 100 50 Z" 
                                      fill="url(#pyGrad)"
                                      initial={{ pathLength: 0 }}
                                      animate={{ pathLength: 1 }}
                                      transition={{ duration: 0.8 }}
                                    />
                                    
                                    {/* Curve path line */}
                                    <motion.path 
                                      d="M 0 50 Q 25 50 40 45 T 60 10 T 80 50" 
                                      fill="none" 
                                      stroke="#3776ab" 
                                      strokeWidth="1.5"
                                      initial={{ pathLength: 0 }}
                                      animate={{ pathLength: 1 }}
                                      transition={{ duration: 0.8 }}
                                    />
                                    
                                    {/* Median line */}
                                    <motion.line 
                                      x1="58" y1="12" x2="58" y2="50" 
                                      stroke="#ffd343" 
                                      strokeWidth="1" 
                                      strokeDasharray="2,2"
                                      initial={{ y2: 12 }}
                                      animate={{ y2: 50 }}
                                      transition={{ duration: 0.5, delay: 0.8 }}
                                    />
                                  </svg>
                                  
                                  {/* Median tag */}
                                  <div className="absolute top-1.5 right-1.5 text-[8.5px] font-mono text-slate-400 font-bold bg-[#0c101d] px-2 py-0.5 rounded border border-white/5">
                                    Median: 58.2
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* --- 4. POWER BI WORKSPACE --- */}
                  {activeTab === 'powerbi' && (
                    <motion.div
                      key="powerbi"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col gap-4 sm:gap-4.5 w-full"
                    >
                      {/* Project report switcher slicer */}
                      <div>
                        <h4 className="text-[11px] text-slate-400 font-mono tracking-widest uppercase mb-1.5 sm:mb-2">Report Project Slicers</h4>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setPowerBiFilter('netflix')}
                            className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-[11.5px] sm:text-[12.5px] font-display font-bold transition-all cursor-pointer select-none ${powerBiFilter === 'netflix' ? 'bg-[#f2c811] text-black shadow-lg shadow-[#f2c811]15' : 'bg-white/5 border border-white/10 hover:bg-white/15 text-slate-300 hover:text-white'}`}
                          >
                            Netflix Analytics
                          </button>
                          <button
                            onClick={() => setPowerBiFilter('hospital')}
                            className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-[11.5px] sm:text-[12.5px] font-display font-bold transition-all cursor-pointer select-none ${powerBiFilter === 'hospital' ? 'bg-[#f2c811] text-black shadow-lg shadow-[#f2c811]15' : 'bg-white/5 border border-white/10 hover:bg-white/15 text-slate-300 hover:text-white'}`}
                          >
                            Hospital System
                          </button>
                          <button
                            onClick={() => setPowerBiFilter('edtech')}
                            className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-[11.5px] sm:text-[12.5px] font-display font-bold transition-all cursor-pointer select-none ${powerBiFilter === 'edtech' ? 'bg-[#f2c811] text-black shadow-lg shadow-[#f2c811]15' : 'bg-white/5 border border-white/10 hover:bg-white/15 text-slate-300 hover:text-white'}`}
                          >
                            EdTech Analysis
                          </button>
                        </div>
                      </div>

                      {/* Exec KPI Cards Grid - Responsive columns */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="bg-black/35 rounded-lg border border-white/5 p-3 sm:p-3.5 flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-between">
                          <span className="text-[9px] sm:text-[9.5px] font-mono text-slate-400 uppercase tracking-wider">Volume Analyzed</span>
                          <span className="text-sm sm:text-lg font-display font-bold text-white mt-0 sm:mt-1 transition-all duration-300">
                            {powerBiMetrics[powerBiFilter].volume}
                          </span>
                        </div>
                        <div className="bg-black/35 rounded-lg border border-white/5 p-3 sm:p-3.5 flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-between">
                          <span className="text-[9px] sm:text-[9.5px] font-mono text-slate-400 uppercase tracking-wider">Key Dimension</span>
                          <span className="text-xs sm:text-[14px] font-display font-bold text-[#f2c811] mt-0 sm:mt-1 transition-all duration-300 truncate max-w-[150px] sm:max-w-none">
                            {powerBiMetrics[powerBiFilter].insight}
                          </span>
                        </div>
                        <div className="bg-black/35 rounded-lg border border-white/5 p-3 sm:p-3.5 flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-between">
                          <span className="text-[9px] sm:text-[9.5px] font-mono text-slate-400 uppercase tracking-wider">Decision Metric</span>
                          <span className="text-sm sm:text-lg font-display font-bold text-white mt-0 sm:mt-1 transition-all duration-300">
                            {powerBiMetrics[powerBiFilter].rating}
                          </span>
                        </div>
                      </div>

                      {/* Visual Dashboard Object (morphing bar charts) */}
                      <div className="w-full flex flex-col gap-1.5 mt-0.5">
                        <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono tracking-wide">Dynamic KPI Distribution (Power BI Bar Chart Object)</span>
                        <div className="h-24 sm:h-32 w-full border border-white/5 bg-black/55 rounded-lg flex flex-col justify-end p-3 sm:p-4 relative overflow-hidden">
                          {/* Simulated vertical bar graphs switching heights with CSS transitions */}
                          <div className="w-full h-full flex items-end justify-around gap-2 sm:gap-6 pt-2 sm:pt-3">
                            {powerBiMetrics[powerBiFilter].chartData.map((val, idx) => (
                              <div key={idx} className="flex-grow flex flex-col items-center gap-1 sm:gap-1.5 h-full justify-end">
                                <div className="w-full bg-white/5 rounded-t-sm h-full flex items-end">
                                  <div 
                                    className="w-full rounded-t-sm transition-all duration-500 ease-out"
                                    style={{ 
                                      height: `${val}%`, 
                                      backgroundColor: idx === 0 ? '#f2c811' : 'rgba(255, 255, 255, 0.15)',
                                      boxShadow: idx === 0 ? '0 0 15px rgba(242, 200, 17, 0.22)' : 'none'
                                    }}
                                  />
                                </div>
                                <span className="text-[8.5px] sm:text-[9.5px] font-mono text-slate-400 font-bold">{val}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic & High-Fidelity Analytical Core Focus Matrix */}
        <div 
          className="mt-20 sm:mt-24 pt-12 sm:pt-16 relative"
          style={{ borderTop: '1px solid var(--color-divider)' }}
        >
          <div className="text-center mb-10 sm:mb-12">
            <h3 className="text-xs sm:text-sm font-bold text-muted uppercase tracking-widest mb-2">
              Analytical Core Focus
            </h3>
            <p className="text-[12px] sm:text-sm text-muted max-w-md mx-auto">
              Strategic cognitive core mapping my operational data validation strengths
            </p>
          </div>

          {/* High-Fidelity Competency Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {softSkillsData.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, scale: 1.01 }}
                  className="rounded-xl p-4 sm:p-5 flex items-start gap-4 transition-all duration-300 border backdrop-blur-md relative overflow-hidden group select-none cursor-default"
                  style={{
                    backgroundColor: isDark ? 'rgba(17, 24, 39, 0.45)' : 'rgba(255, 255, 255, 0.75)',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = getPlatformColor(activeTab);
                    e.currentTarget.style.boxShadow = `0 10px 25px -5px ${getPlatformColor(activeTab)}12`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Glowing background ripple on card hover */}
                  <div 
                    className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(150px circle at 15% 50%, ${getPlatformColor(activeTab)}08, transparent 70%)`
                    }}
                  />

                  {/* Icon Wrapper badge */}
                  <div 
                    className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg transition-all duration-300"
                    style={{
                      backgroundColor: 'var(--color-icon-subtle)',
                      color: 'var(--color-muted)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = getPlatformColor(activeTab);
                      e.currentTarget.style.backgroundColor = `${getPlatformColor(activeTab)}15`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--color-muted)';
                      e.currentTarget.style.backgroundColor = 'var(--color-icon-subtle)';
                    }}
                  >
                    <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  {/* Description Text */}
                  <div className="flex-grow">
                    <h4 className="text-[14.5px] sm:text-base font-display font-bold text-text leading-tight mb-1 transition-colors duration-300 group-hover:text-text">
                      {skill.name}
                    </h4>
                    <p className="text-muted text-[12px] sm:text-[12.5px] leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
