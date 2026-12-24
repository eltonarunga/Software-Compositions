import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { Cpu, LayoutGrid, Sparkles, ShieldCheck, Terminal, Heart } from 'lucide-react';

interface AboutStatsBentoProps {
  activeProfileImage: string;
  onAvatarError?: () => void;
  projects: Project[];
  onTotalClick?: () => void;
  onAiEcosystemClick?: () => void;
  onToolsClick?: () => void;
  onCategoriesClick?: () => void;
}

const AboutStatsBento: React.FC<AboutStatsBentoProps> = ({
  activeProfileImage,
  onAvatarError,
  projects,
  onTotalClick,
  onAiEcosystemClick,
  onToolsClick,
  onCategoriesClick,
}) => {
  // Compute Stats
  const totalProjects = projects.length;
  
  const aiToolsCount = React.useMemo(() => {
    const tools = new Set<string>();
    projects.forEach(p => {
      if (p.aiTools) {
        p.aiTools.forEach(t => tools.add(t));
      }
    });
    return tools.size;
  }, [projects]);

  const uniqueCategories = React.useMemo(() => {
    const cats = new Set<string>();
    projects.forEach(p => cats.add(p.category));
    return cats.size;
  }, [projects]);

  const aiAidedProjectsCount = React.useMemo(() => {
    return projects.filter(p => p.aiTools && p.aiTools.length > 0).length;
  }, [projects]);

  return (
    <motion.section 
      id="about-stats-bento"
      aria-label="About Architect and Portfolio Statistics"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="w-full max-w-5xl mx-auto mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {/* Left Bento: About Me Deep Profile (Col 7) */}
      <div 
        id="about-profile-card"
        className="lg:col-span-7 bg-white/80 backdrop-blur-md border border-zinc-200/80 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden"
      >
        {/* Subtle geometric line pattern inside card */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-50 to-transparent opacity-50 z-0 pointer-events-none" />
        
        <div className="relative group flex-shrink-0 z-10">
          <img 
            id="bento-avatar-img"
            src={activeProfileImage} 
            alt="Elton Arunga"
            onError={onAvatarError}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border border-zinc-200 object-cover shadow-sm transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        
        <div className="relative z-10 flex-grow text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2 mb-2">
            <h2 id="bento-profile-name" className="text-xl sm:text-2xl font-bold font-display text-zinc-950">Elton Arunga</h2>
            <span className="text-xs text-zinc-500 font-mono">@eltonarunga</span>
          </div>
          <p className="text-sm text-zinc-700 leading-relaxed font-sans mb-3">
            I'm a passionate Software Architect and AI Enthusiast, prototyping impactful applications and exploring how technology can solve real-world problems. I'm particularly excited about AI and community-driven projects.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4 text-[11px] font-semibold text-zinc-600 font-mono">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-50 border border-zinc-200 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4]" /> Software Architecture
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-50 border border-zinc-200 rounded-md">
              <Terminal className="w-3.5 h-3.5 text-zinc-700" /> Clean Code & Systems
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#ECFEFF] border border-[#CFFAFE] text-[#0E7490] rounded-md font-semibold">
              <Heart className="w-3.5 h-3.5 text-[#06B6D4] fill-[#06B6D4]" /> Community-Driven
            </span>
          </div>
        </div>
      </div>

      {/* Right Bento: Professional Stats Dashboard (Col 5) */}
      <div id="stats-grid" className="lg:col-span-5 grid grid-cols-2 gap-4">
        {/* Stat 1: Total projects */}
        <button 
          id="stat-card-total-compositions"
          type="button"
          onClick={onTotalClick}
          className="text-left w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-5 shadow-sm text-white flex flex-col justify-between hover:border-[#06B6D4]/50 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
        >
          <div>
            <LayoutGrid className="w-5 h-5 text-zinc-400 group-hover:text-[#06B6D4] transition-colors mb-3" aria-hidden="true" />
            <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest font-mono">Compositions</h3>
          </div>
          <div className="mt-4">
            <span className="text-3xl sm:text-4xl font-extrabold font-display leading-none">{totalProjects}</span>
            <p className="text-[10px] text-zinc-400 font-mono mt-1">View All Live Apps</p>
          </div>
        </button>

        {/* Stat 2: AI Enhanced */}
        <button 
          id="stat-card-ai-ecosystem"
          type="button"
          onClick={onAiEcosystemClick}
          className="text-left w-full bg-white/80 backdrop-blur-md border border-zinc-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:border-[#06B6D4]/60 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
        >
          <div>
            <Sparkles className="w-5 h-5 text-[#06B6D4] mb-3" aria-hidden="true" />
            <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-widest font-mono">AI Ecosystem</h3>
          </div>
          <div className="mt-4">
            <span className="text-3xl sm:text-4xl font-extrabold font-display text-zinc-950 leading-none group-hover:text-[#0891B2] transition-colors">{aiAidedProjectsCount}</span>
            <p className="text-[10px] text-zinc-500 font-mono mt-1">Filter AI Labs</p>
          </div>
        </button>

        {/* Stat 3: Unique AI Tools */}
        <button 
          id="stat-card-tools-mastery"
          type="button"
          onClick={onToolsClick}
          className="text-left w-full bg-white/80 backdrop-blur-md border border-zinc-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:border-[#06B6D4]/60 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
        >
          <div>
            <Cpu className="w-5 h-5 text-zinc-600 group-hover:text-[#06B6D4] transition-colors mb-3" aria-hidden="true" />
            <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-widest font-mono">Tools Mastery</h3>
          </div>
          <div className="mt-4">
            <span className="text-3xl sm:text-4xl font-extrabold font-display text-zinc-950 leading-none">{aiToolsCount}</span>
            <p className="text-[10px] text-zinc-500 font-mono mt-1">Explore AI Engines</p>
          </div>
        </button>

        {/* Stat 4: Unique categories */}
        <button 
          id="stat-card-categories"
          type="button"
          onClick={onCategoriesClick}
          className="text-left w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:border-[#06B6D4]/60 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
        >
          <div>
            <LayoutGrid className="w-5 h-5 text-zinc-700 group-hover:text-[#06B6D4] transition-colors mb-3" aria-hidden="true" />
            <h3 className="text-zinc-600 text-xs font-bold uppercase tracking-widest font-mono">Categories</h3>
          </div>
          <div className="mt-4">
            <span className="text-3xl sm:text-4xl font-extrabold font-display text-zinc-950 leading-none">{uniqueCategories}</span>
            <p className="text-[10px] text-zinc-500 font-mono mt-1">Browse Domains</p>
          </div>
        </button>
      </div>
    </motion.section>
  );
};

export default AboutStatsBento;
