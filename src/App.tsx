import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProjectGrid from './components/ProjectGrid';
import ProjectDetailDrawer from './components/ProjectDetailDrawer';
import ResumeView from './components/ResumeView';
import { Project } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('resume');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
    localStorage.setItem('theme', 'light');
  }, []);

  return (
    <div className="min-h-screen bg-[#f3faf7] text-slate-800 flex flex-col font-sans select-none antialiased transition-colors duration-350 relative overflow-hidden">
      
      {/* Playful & Fresh Ambient blur spots with elegant floating animation */}
      <motion.div 
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[5%] left-[-10%] w-[450px] h-[450px] rounded-full bg-emerald-200/35 mix-blend-multiply filter blur-[95px] opacity-80 pointer-events-none" 
      />
      <motion.div 
        animate={{
          x: [0, -40, 60, 0],
          y: [0, 50, -50, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[35%] right-[-10%] w-[500px] h-[500px] rounded-full bg-teal-200/30 mix-blend-multiply filter blur-[105px] opacity-75 pointer-events-none" 
      />
      <motion.div 
        animate={{
          x: [0, 40, -50, 0],
          y: [0, -40, 60, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-amber-150/30 mix-blend-multiply filter blur-[85px] opacity-85 pointer-events-none" 
      />

      {/* Grid Pattern overlay for crisp modern blueprint structure */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e8f5ee_1px,transparent_1px),linear-gradient(to_bottom,#e8f5ee_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      {/* Slow rotating elegant accent particles */}
      <motion.div 
        animate={{ rotate: 360, y: [0, -15, 0] }}
        transition={{ rotate: { duration: 40, repeat: Infinity, ease: "linear" }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute top-[20%] right-[15%] w-3 h-3 rounded-full bg-emerald-400/40 blur-[1px] pointer-events-none hidden md:block"
      />
      <motion.div 
        animate={{ rotate: -360, y: [0, 12, 0] }}
        transition={{ rotate: { duration: 45, repeat: Infinity, ease: "linear" }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-[30%] left-[10%] w-4 h-4 rounded-full bg-teal-400/30 blur-[1.5px] pointer-events-none hidden md:block"
      />
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[60%] left-[25%] w-2 h-2 rounded-full bg-amber-400/40 blur-[0.5px] pointer-events-none hidden md:block"
      />

      {/* Dynamic Navigation Header wrapper */}
      <div className="relative z-10">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Main Body of Content Panels */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-10 md:px-12 relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'projects' ? (
            <motion.div
              key="projects-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ProjectGrid onSelectProject={setSelectedProject} />
            </motion.div>
          ) : (
            <motion.div
              key="resume-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ResumeView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Immersive Selected Project Drawer Details */}
      <ProjectDetailDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Sticky footer for standard credentials */}
      <footer className="border-t border-slate-100 bg-white dark:bg-slate-900 dark:border-slate-800 py-10 mt-16 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-7xl px-6 md:px-12 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-left">
              <h4 className="font-semibold text-slate-800 dark:text-slate-205">Kone (K.One) 專案技術作品集</h4>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">© 2026 Kone. All Rights Reserved. Designed with Swiss Minimalism.</p>
            </div>
            <div className="flex items-center space-x-4 text-[11px] font-medium text-slate-550 dark:text-slate-400">
              <span className="hover:text-slate-900 dark:hover:text-white transition">Email: nico80160@gmail.com</span>
              <span className="text-slate-200 dark:text-slate-800">|</span>
              <a href="https://kone.mystrikingly.com/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-white transition underline">
                原 Strikingly 履歷
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
