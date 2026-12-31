import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { CipherReveal, LuminousType } from '../components/ui/kinetic';

const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const currentIndex = PROJECTS.findIndex((p) => p.id === id);

  if (currentIndex === -1) {
    return (
      <div className="min-h-screen pt-28 pb-20 px-4 flex flex-col items-center justify-center text-center bg-white dark:bg-[#050505]">
        <h1 className="font-display text-3xl font-bold text-neutral-950 dark:text-white mb-3">
          Project not found
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
          The project you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold"
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>
      </div>
    );
  }

  const project = PROJECTS[currentIndex];
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const Icon = project.icon;

  return (
    <article className="min-h-screen pt-24 pb-12 bg-white dark:bg-[#050505]">
      <div className="max-w-2xl mx-auto px-5 sm:px-6">
        {/* Back link */}
        <Link
          to="/#projects"
          data-cursor="Projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors mb-7"
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>

        {/* Header */}
        <motion.header
          key={project.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <Icon size={20} />
            </div>
            <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
              <CipherReveal text={project.category} />
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${project.statusColor}`}
            >
              {project.status}
            </span>
            {project.metric && (
              <span className="px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-neutral-300">
                {project.metric}
              </span>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white mb-3">
            <LuminousType>{project.title}</LuminousType>
          </h1>
          <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
            {project.shortSummary}
          </p>

          {/* Explainable Architecture Preview */}
          <figure className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-[#090b0f]">
            <img
              src={project.image}
              alt={`${project.title} architecture diagram`}
              className="w-full aspect-[16/9] object-cover"
            />
            <figcaption className="px-4 py-2.5 text-[11px] font-mono text-neutral-400 border-t border-white/[0.08] bg-neutral-950/90">
              {project.imageCaption}
            </figcaption>
          </figure>
        </motion.header>

        {/* Overview */}
        <section className="mb-12 pt-8 border-t border-neutral-200/80 dark:border-white/10">
          <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white mb-3">
            Overview
          </h2>
          <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {project.overview}
          </p>
        </section>

        {/* Key Architecture & Highlights */}
        <section className="mb-12 pt-8 border-t border-neutral-200/80 dark:border-white/10">
          <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white mb-5">
            Key Architecture &amp; Highlights
          </h2>
          <ul className="space-y-4">
            {project.highlights.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 text-sm leading-relaxed"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                <div>
                  <span className="font-semibold text-neutral-950 dark:text-white">
                    {item.title}:{' '}
                  </span>
                  <span className="text-neutral-600 dark:text-neutral-400">
                    {item.detail}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Technologies & Tools */}
        <section className="mb-12 pt-8 border-t border-neutral-200/80 dark:border-white/10">
          <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white mb-4">
            Technologies &amp; Tools
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10 font-mono text-xs text-neutral-800 dark:text-neutral-200"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Source & Links */}
        <section className="mb-16 pt-8 border-t border-neutral-200/80 dark:border-white/10">
          <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white mb-4">
            Source &amp; Links
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="View Code"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Github size={15} />
              View on GitHub
              <ArrowUpRight size={14} />
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Live Demo"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 dark:border-white/15 text-neutral-900 dark:text-white text-xs sm:text-sm font-semibold hover:border-cyan-500/60 transition-colors"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
          </div>
        </section>

        {/* Browse More Projects — Previous / Next */}
        <section className="pt-8 border-t border-neutral-200/80 dark:border-white/10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-4">
            Browse More Projects
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              to={`/project/${prevProject.id}`}
              data-cursor="Previous"
              className="group rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 p-5 hover:border-cyan-500/50 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 mb-1.5">
                <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" />
                Previous
              </span>
              <p className="font-display text-base font-bold text-neutral-950 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {prevProject.title}
              </p>
            </Link>

            <Link
              to={`/project/${nextProject.id}`}
              data-cursor="Next"
              className="group rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 p-5 hover:border-cyan-500/50 transition-colors sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 mb-1.5">
                Next
                <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
              <p className="font-display text-base font-bold text-neutral-950 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {nextProject.title}
              </p>
            </Link>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="mt-14 pt-6 border-t border-neutral-200/70 dark:border-white/10 text-center">
          <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} P.S.R.L. Siddhardha. All rights reserved.
          </p>
        </footer>
      </div>
    </article>
  );
};

export default ProjectDetailPage;
