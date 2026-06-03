import { useState } from 'react';
import { PROJECTS_DATA } from '../projectsData';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, List, Clock } from 'lucide-react';

interface ProjectGridProps {
  onSelectProject?: (project: Project) => void;
}

const getDomainTagStyle = (tag: string) => {
  switch (tag) {
    case '勞工行政':
      return 'bg-emerald-50 text-emerald-700 border-emerald-100/60 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30';
    case '市政服務':
      return 'bg-blue-50 text-blue-700 border-blue-100/60 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
    case '醫療照護':
    case '醫療衛安':
      return 'bg-sky-50 text-sky-700 border-sky-100/60 dark:bg-sky-950/25 dark:text-sky-450 dark:border-sky-900/30';
    case '議事治安與採購':
      return 'bg-amber-50 text-amber-700 border-amber-100/60 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
    case '教育與文化':
      return 'bg-violet-50 text-violet-700 border-violet-100/60 dark:bg-violet-950/20 dark:text-violet-400 dark:border-violet-900/30';
    default:
      return 'bg-slate-50 text-slate-700 border-slate-100/60 dark:bg-slate-900/60 dark:text-slate-400 dark:border-slate-800';
  }
};

// Start Date value mapping: standardizes ROC and Western years for timeline sorting
const getProjectStartDateVal = (period: string): number => {
  try {
    const startPart = period.split('~')[0].trim(); // e.g. "2014/11" or "98/09"
    const parts = startPart.split('/');
    let year = parseInt(parts[0], 10);
    if (year < 1000) {
      year += 1911; // conversion for ROC calendar (e.g., 98 -> 2009)
    }
    const month = parts[1] ? parseInt(parts[1], 10) : 1;
    return year * 12 + month;
  } catch {
    return 0;
  }
};

export default function ProjectGrid({ onSelectProject }: ProjectGridProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'timeline'>('grid');
  const [timelineOrder, setTimelineOrder] = useState<'desc' | 'asc'>('desc');

  // Compute unique tag list and counts dynamically
  const tagsWithCount = Array.from(
    PROJECTS_DATA.reduce((acc, current) => {
      if (current.domainTag) {
        acc.set(current.domainTag, (acc.get(current.domainTag) || 0) + 1);
      }
      return acc;
    }, new Map<string, number>())
  ).map(([tag, count]) => ({ tag, count }))
   .sort((a, b) => b.count - a.count); // Sort by quantity descending

  // Filter projects by selected tag
  const filteredProjects = selectedTag
    ? PROJECTS_DATA.filter(project => project.domainTag === selectedTag)
    : PROJECTS_DATA;

  // Sorted list for timeline view
  const sortedTimelineProjects = [...filteredProjects].sort((a, b) => {
    const valA = getProjectStartDateVal(a.period);
    const valB = getProjectStartDateVal(b.period);
    return timelineOrder === 'desc' ? valB - valA : valA - valB;
  });

  return (
    <section className="space-y-8" id="projects-showroom">
      {/* Page Header with Filters & Layout Toggle */}
      <div className="border-b border-slate-150 dark:border-slate-800 pb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between transition-colors duration-300">
        <div className="flex items-center justify-between sm:justify-start gap-4">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-slate-900 dark:text-white">專案經歷</h2>
          
          {/* Card / List / Timeline Layout View Controls */}
          <div className="bg-slate-100/80 dark:bg-slate-900 p-0.5 rounded-lg flex items-center gap-0.5 border border-slate-150 dark:border-slate-800 shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-all duration-200 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
              title="圖卡式呈現"
              id="btn-layout-grid"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-all duration-200 cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
              title="條列式呈現"
              id="btn-layout-list"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`p-1.5 rounded-md transition-all duration-200 cursor-pointer ${
                viewMode === 'timeline'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
              title="時間軸呈現"
              id="btn-layout-timeline"
            >
              <Clock className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Category Filtering Chips */}
        <div className="flex flex-wrap items-center gap-1.5 max-w-full overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
              selectedTag === null
                ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-sm shadow-teal-150/60 border border-transparent translate-y-[-0.5px]'
                : 'bg-white text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 hover:text-emerald-700 hover:border-emerald-100 dark:hover:bg-slate-850 border border-slate-205 dark:border-slate-805'
            }`}
          >
            全部 ({PROJECTS_DATA.length})
          </button>
          {tagsWithCount.map(({ tag, count }) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                selectedTag === tag
                  ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-sm shadow-teal-150/60 border border-transparent translate-y-[-0.5px]'
                  : 'bg-white text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 hover:text-emerald-700 hover:border-emerald-100 dark:hover:bg-slate-855 border border-slate-205 dark:border-slate-805'
              }`}
            >
              {tag} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Timeline view header / control */}
      {viewMode === 'timeline' && (
        <div className="flex items-center justify-between border-b border-dashed border-slate-150 dark:border-slate-800 pb-3 flex-wrap gap-2 text-xs">
          <div className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
            <span>目前顯示共 <strong>{sortedTimelineProjects.length}</strong> 個專案經歷之履歷時間軸</span>
          </div>
          
          <div className="flex items-center gap-1 bg-slate-100/75 dark:bg-slate-900/60 p-0.5 rounded-lg border border-slate-150 dark:border-slate-800 animate-fade-in">
            <button
              onClick={() => setTimelineOrder('desc')}
              className={`px-3 py-1.5 rounded-md transition font-medium cursor-pointer ${
                timelineOrder === 'desc'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-450 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              最近起迄 (由新到舊)
            </button>
            <button
              onClick={() => setTimelineOrder('asc')}
              className={`px-3 py-1.5 rounded-md transition font-medium cursor-pointer ${
                timelineOrder === 'asc'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-450 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              職涯軌跡 (由舊到新)
            </button>
          </div>
        </div>
      )}

      {/* Projects Display Container */}
      <AnimatePresence mode="popLayout">
        {viewMode === 'grid' ? (
          /* Graph Card Layout Mode */
          <motion.div
            layout
            key="grid-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.98, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.3) }}
                className="flex flex-col bg-white/95 dark:bg-slate-900 border border-emerald-100/50 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-emerald-200/25 dark:hover:shadow-none hover:border-emerald-300 hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 group"
                id={`project-card-${project.id}`}
              >
                {/* System Image */}
                <div className="w-full h-40 overflow-hidden bg-slate-50/70 dark:bg-slate-950 border-b border-slate-50 dark:border-slate-850 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.04] transition duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=300';
                    }}
                  />
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Domain Tag */}
                    {project.domainTag && (
                      <div className="mb-2">
                        <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border ${getDomainTagStyle(project.domainTag)}`}>
                          {project.domainTag}
                        </span>
                      </div>
                    )}

                    {/* System Name */}
                    <h3 className="font-sans text-[14px] font-bold leading-snug text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-indigo-400 transition">
                      {project.title}
                    </h3>
                  </div>

                  <div className="mt-3.5 space-y-1 border-t border-slate-100/70 dark:border-slate-800/80 pt-2.5 text-[11px] font-sans">
                    {/* Client Unit */}
                    <div className="flex items-start gap-1">
                      <span className="text-slate-400 shrink-0">單位：</span>
                      <span className="text-slate-600 dark:text-slate-300 font-medium">{project.client}</span>
                    </div>
                    
                    {/* Responsible Period */}
                    <div className="flex items-start gap-1">
                      <span className="text-slate-400 shrink-0">期間：</span>
                      <span className="text-slate-500 dark:text-slate-400">{project.period}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : viewMode === 'list' ? (
          /* Sleek Row List Layout Mode */
          <motion.div
            layout
            key="list-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-3"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.02, 0.2) }}
                className="flex items-center gap-4 bg-white/95 dark:bg-slate-900 border border-emerald-100/50 dark:border-slate-800 rounded-2xl p-3.5 hover:border-emerald-300 dark:hover:border-slate-705 transition-all duration-300 group hover:scale-[1.015] hover:-translate-y-0.5 hover:shadow-md hover:shadow-emerald-150/20"
                id={`project-list-row-${project.id}`}
              >
                {/* Info block */}
                <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="min-w-0 flex flex-col md:flex-row md:items-center gap-2">
                    {/* Domain Tag */}
                    {project.domainTag && (
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border shrink-0 text-center md:text-left self-start md:self-auto ${getDomainTagStyle(project.domainTag)}`}>
                        {project.domainTag}
                      </span>
                    )}
                    {/* System title */}
                    <h3 className="font-sans text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-indigo-400 transition">
                      {project.title}
                    </h3>
                  </div>

                  {/* Core details on right side */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-sans text-slate-550 shrink-0">
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 dark:text-slate-500">單位：</span>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{project.client}</span>
                    </div>
                    <div className="hidden sm:block text-slate-205 dark:text-slate-800">|</div>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 dark:text-slate-500">期間：</span>
                      <span className="text-slate-600 dark:text-slate-400">{project.period}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Immersive Timeline View Mode */
          <motion.div
            layout
            key="timeline-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative border-l-2 border-emerald-200 dark:border-slate-800 ml-4 pl-6 md:pl-8 space-y-6 py-2"
          >
            {sortedTimelineProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
                className="relative group"
                id={`project-timeline-row-${project.id}`}
              >
                {/* Timeline active/inactive circular node */}
                <div className="absolute -left-[35px] md:-left-[43px] top-1.5 h-[18px] w-[18px] rounded-full bg-white dark:bg-slate-950 border-2 border-emerald-200 dark:border-slate-700 flex items-center justify-center group-hover:border-emerald-500 dark:group-hover:border-indigo-400 transition-all duration-300 group-hover:scale-125 z-10 shadow-xs">
                  <div className="h-2 w-2 rounded-full bg-emerald-200 dark:bg-slate-600 group-hover:bg-emerald-500 dark:group-hover:bg-indigo-400 transition" />
                </div>
                
                {/* Timeline Project Card */}
                <div className="bg-white/95 dark:bg-slate-900 border border-emerald-100/50 dark:border-slate-850 rounded-2xl p-5 hover:border-emerald-300 dark:hover:border-slate-700 hover:shadow-xl hover:shadow-emerald-200/25 hover:-translate-y-1.5 hover:scale-[1.025] transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.domainTag && (
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${getDomainTagStyle(project.domainTag)}`}>
                          {project.domainTag}
                        </span>
                      )}
                      
                      {/* Period tag details */}
                      <span className="text-[10px] font-mono font-bold bg-emerald-50/60 border border-emerald-100/40 dark:bg-slate-950 px-2.5 py-0.5 rounded-full text-emerald-800 dark:text-slate-450 shadow-3xs">
                        {project.period}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-sans text-sm md:text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                    {project.title}
                  </h3>

                  <div className="mt-2.5 pt-2 border-t border-slate-100/50 dark:border-slate-800/40 flex items-center gap-1 text-[11px] text-slate-550 dark:text-slate-400">
                    <span className="text-slate-400 dark:text-slate-505 font-semibold font-sans">委建單位：</span>
                    <span className="text-slate-700 dark:text-slate-300 font-semibold font-sans">{project.client}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty Filter State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
          <p className="text-sm text-slate-400 dark:text-slate-505 font-sans">無此分類之專案經歷</p>
        </div>
      )}
    </section>
  );
}
