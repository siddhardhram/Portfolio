import { MapPin, GraduationCap } from 'lucide-react';
import { BackgroundBeams } from './ui/BackgroundBeams';
import { CipherReveal } from './ui/kinetic';

const About = () => {
  return (
    <section id="about" className="py-10 relative overflow-hidden">
      <BackgroundBeams />

      <div className="max-w-2xl mx-auto px-5 sm:px-6 border-t border-neutral-200/70 dark:border-white/[0.06] pt-10 relative z-10">
        <div className="mb-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-1.5">
            <CipherReveal text="Profile" />
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
            About Me
          </h2>
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/80 dark:bg-neutral-950/80 backdrop-blur-md p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-neutral-950 dark:text-white">
                P.S.R.L. Siddhardha
              </h3>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mt-0.5 font-mono">
                <MapPin size={10} className="text-cyan-500" />
                Bhimavaram, Andhra Pradesh, India
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[11px] font-medium">
              <GraduationCap size={12} />
              <span>B.Tech AI &amp; ML · 9.12</span>
            </div>
          </div>

          <div className="space-y-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            <p>
              I'm a Computer Science &amp; AI/ML undergraduate at{' '}
              <strong className="text-neutral-950 dark:text-white">SRKR Engineering College</strong>.
              I work across machine learning pipelines, autonomous agent workflows, and real-time
              backend services — turning ideas into systems that hold up under real data.
            </p>
            <p>
              Proven in the{' '}
              <strong className="text-neutral-950 dark:text-white">Amazon ML Challenge</strong>{' '}
              (Rank #3054, F0.5 0.9197), <strong className="text-neutral-950 dark:text-white">SIH 2025</strong>,
              and <strong className="text-neutral-950 dark:text-white">SAMAGRA 2026</strong> (1st Prize).
              Previously interned at <strong className="text-neutral-950 dark:text-white">Infosys Springboard</strong> building explainable ML.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
