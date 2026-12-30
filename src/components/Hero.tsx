import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Check,
  MapPin,
} from 'lucide-react';
import { motion } from 'framer-motion';
import profileImg from '../assests/profile.jpg';
import { GhostType, GlyphLottery, LetterSwap3D, LuminousType } from './ui/kinetic';

const ROLES = [
  { text: 'AI / ML Engineer', className: 'text-neutral-700 dark:text-neutral-300' },
  { text: 'Agentic Systems Builder', className: 'text-cyan-600 dark:text-cyan-400' },
  { text: 'Full Stack Developer', className: 'text-neutral-700 dark:text-neutral-300' },
  { text: 'Competitive ML Practitioner', className: 'text-cyan-600 dark:text-cyan-400' },
];

const HIGHLIGHTS = [
  { value: '9.12', suffix: '/10', label: 'CGPA' },
  { value: '#3054', suffix: '', label: 'Amazon ML' },
  { value: '1st', suffix: '', label: 'SAMAGRA 26' },
  { value: '4x', suffix: '', label: 'Hackathons' },
];

const ClockIST = () => {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatted = time.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/10 text-neutral-500 dark:text-neutral-400 text-[11px] font-mono tabular-nums">
      <MapPin size={10} className="text-cyan-500" />
      {formatted} IST
    </span>
  );
};

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ponnamandaram711@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'mailto:ponnamandaram711@gmail.com';
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-20 pb-8 md:pt-24 md:pb-10 bg-white dark:bg-[#050505]"
    >
      {/* Subtle Grid + Ambient Top Glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-radial-fade" />
      <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-[520px] h-[240px] bg-gradient-to-b from-cyan-500/10 via-blue-500/5 to-transparent blur-3xl rounded-full" />

      <div className="max-w-2xl mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* Compact Avatar + Identity Header */}
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900 p-0.5 shrink-0 shadow-sm">
              <img
                src={profileImg}
                alt="P.S.R.L. Siddhardha"
                className="w-full h-full object-cover object-center rounded-[14px]"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[10px] font-medium">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  Open to collaborate
                </span>
                <ClockIST />
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white leading-tight">
                P.S.R.L. <LuminousType className="cursor-default">Siddhardha</LuminousType>
              </h1>

              <div className="h-5 text-xs sm:text-sm font-medium mt-0.5 flex items-center font-mono">
                <span className="text-cyan-500 mr-1.5">&gt;</span>
                <GhostType
                  words={ROLES}
                  className="inline-flex"
                  cursorClassName="bg-cyan-500"
                />
              </div>
            </div>
          </div>

          {/* Compact Bio */}
          <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
            Building autonomous agentic systems, machine learning pipelines, and real-time web apps.
            AI &amp; ML undergraduate at{' '}
            <span className="text-neutral-900 dark:text-neutral-200 font-medium">
              SRKR Engineering College
            </span>{' '}
            — focused on clean systems that hold up under real data.
          </p>

          {/* Minimal Actions + Social Links Row */}
          <div className="flex flex-wrap items-center gap-2 mb-7">
            <button
              type="button"
              onClick={scrollToProjects}
              data-cursor="Explore"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <LetterSwap3D text="View Projects" />
              <ArrowDownRight size={13} />
            </button>

            <a
              href="/resume.pdf"
              download="P_S_R_L_Siddhardha_Resume.pdf"
              data-cursor="Download PDF"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] text-neutral-900 dark:text-white text-xs font-medium hover:border-cyan-500/60 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <Download size={12} />
              Resume
            </a>

            <span className="hidden sm:inline-block h-4 w-px bg-neutral-200 dark:bg-white/10 mx-1" />

            <a
              href="https://github.com/siddhardhram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-cursor="GitHub"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              <Github size={13} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/ponnamandasiddhardha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-cursor="LinkedIn"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              <Linkedin size={13} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email"
              data-cursor="Copy Email"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-neutral-600 dark:text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              {copied ? <Check size={13} className="text-emerald-500" /> : <Mail size={13} />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Email'}</span>
            </button>
          </div>
        </motion.div>

        {/* Compact Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          className="grid grid-cols-4 rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-white/[0.02] overflow-hidden divide-x divide-neutral-200 dark:divide-white/10"
        >
          {HIGHLIGHTS.map((item, idx) => (
            <div key={item.label} className="px-3 py-3 text-center">
              <p className="font-display text-base sm:text-lg font-bold tracking-tight text-neutral-950 dark:text-white tabular-nums">
                <GlyphLottery text={item.value} duration={900 + idx * 120} />
                <span className="text-[10px] font-medium text-neutral-400 dark:text-neutral-500">
                  {item.suffix}
                </span>
              </p>
              <p className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
