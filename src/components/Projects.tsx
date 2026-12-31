import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CipherReveal } from './ui/kinetic';
import { PROJECTS } from '../data/projects';

const CATEGORIES = ['All', 'AI & Agentic Systems', 'Machine Learning & Data', 'Full Stack & Web'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-10 relative">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 border-t border-neutral-200/70 dark:border-white/[0.06] pt-10">
        {/* Header */}
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-1.5">
              <CipherReveal text="Selected Work" />
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
              Projects
            </h2>
          </div>

          <a
            href="https://github.com/siddhardhram"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="GitHub"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <Github size={13} />
            See more
            <ArrowUpRight size={12} />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 mb-5">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-cursor="Filter"
                className={`relative px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-white dark:text-neutral-950'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white border border-neutral-200 dark:border-white/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-neutral-950 dark:bg-white -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Compact 2-Column Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <Link
                    to={`/project/${project.id}`}
                    data-cursor="Read Details"
                    className="group relative h-full rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/75 flex flex-col justify-between overflow-hidden hover:border-cyan-500/50 transition-all duration-200"
                  >
                    {/* Preview Diagram */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090b0f] border-b border-neutral-200/70 dark:border-white/[0.08]">
                      <img
                        src={project.image}
                        alt={`${project.title} architecture diagram`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                        {project.demo && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/90 text-neutral-950 shadow-sm backdrop-blur-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-950/70 animate-pulse" />
                            Live
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium border backdrop-blur-md bg-neutral-950/70 text-white border-white/15`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 rounded-md bg-white dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                            <Icon size={12} />
                          </div>
                          <h3 className="font-display text-sm sm:text-base font-bold text-neutral-950 dark:text-white tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate">
                            {project.title}
                          </h3>
                        </div>

                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                          {project.shortSummary}
                        </p>
                      </div>

                      <div className="mt-3.5 pt-2.5 border-t border-neutral-200/70 dark:border-white/[0.08] flex items-center justify-between text-[11px] font-medium text-neutral-600 dark:text-neutral-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        <span>{project.demo ? 'Details & Live Demo' : 'Details'}</span>
                        <ArrowRight
                          size={12}
                          className="group-hover:translate-x-0.5 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
