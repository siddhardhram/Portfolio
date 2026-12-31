import { Trophy, Award, Target, ArrowUpRight, ShieldCheck, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { CipherReveal } from './ui/kinetic';

interface Achievement {
  title: string;
  organization: string;
  metric: string;
  summary: string;
  link: string;
  icon: LucideIcon;
  badgeColor: string;
}

interface Certification {
  title: string;
  issuer: string;
  date: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Amazon ML Challenge',
    organization: 'Business Entity Resolution',
    metric: 'Rank #3054 · 0.9197',
    summary: 'Entity resolution pipeline across US, India, and unseen France splits.',
    link: 'https://github.com/siddhardhram/amazon-ml-entity-resolver.git',
    icon: Target,
    badgeColor: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
  },
  {
    title: 'SAMAGRA 2026 Winner',
    organization: 'SRKR Innovation Conclave',
    metric: '1st Place · ₹2,000',
    summary: 'AI Timetable Generator cutting scheduling conflicts by 90%.',
    link: 'https://github.com/siddhardhram/Timetable_server.git',
    icon: Trophy,
    badgeColor: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  },
  {
    title: '4x National Hackathons',
    organization: 'Smart India Hackathon 2025',
    metric: '24–48 hr Sprints',
    summary: 'Built full-stack and AI prototypes under national hackathon timelines.',
    link: 'https://github.com/siddhardhram',
    icon: Award,
    badgeColor: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400',
  },
];

const CERTIFICATIONS: Certification[] = [
  {
    title: 'AWS Academy — ML Foundations',
    issuer: 'AWS',
    date: 'Mar 2025',
  },
  {
    title: 'Mastering MySQL & SQL',
    issuer: 'Udemy',
    date: 'Oct 2024',
  },
  {
    title: 'Git & GitHub Workshop',
    issuer: 'GDG',
    date: 'Oct 2024',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-10">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 border-t border-neutral-200/70 dark:border-white/[0.06] pt-10">
        <div className="mb-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-1.5">
            <CipherReveal text="Recognition" />
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Achievements &amp; Certifications
          </h2>
        </div>

        <div className="divide-y divide-neutral-200/80 dark:divide-white/[0.08] rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 overflow-hidden mb-4">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className="group flex items-center justify-between gap-3 px-4 py-3 hover:bg-white dark:hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-white/[0.04] border border-neutral-200 dark:border-white/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                    <Icon size={14} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xs sm:text-sm font-semibold text-neutral-950 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`hidden sm:inline-flex px-2 py-0.5 rounded-full font-mono text-[10px] font-medium border ${item.badgeColor}`}
                  >
                    {item.metric}
                  </span>
                  <ArrowUpRight
                    size={13}
                    className="text-neutral-400 group-hover:text-cyan-500 transition-colors"
                  />
                </div>
              </motion.a>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="flex items-center gap-2.5 rounded-lg border border-neutral-200/80 dark:border-white/10 bg-neutral-50/50 dark:bg-white/[0.02] px-3 py-2.5"
            >
              <ShieldCheck size={13} className="text-cyan-600 dark:text-cyan-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-neutral-900 dark:text-white truncate">
                  {cert.title}
                </p>
                <p className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 truncate">
                  {cert.issuer} · {cert.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
