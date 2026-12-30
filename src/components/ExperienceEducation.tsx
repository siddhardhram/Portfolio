import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { CipherReveal } from './ui/kinetic';
import srkrLogo from '../assests/srkr-logo.jpg';

const ExperienceEducation = () => {
  return (
    <section id="experience" className="py-10">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 border-t border-neutral-200/70 dark:border-white/[0.06] pt-10 space-y-8">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-1.5">
            <CipherReveal text="Background" />
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Experience &amp; Education
          </h2>
        </div>

        {/* Experience */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Briefcase size={13} className="text-cyan-600 dark:text-cyan-400" />
            <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
              Experience
            </h3>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 p-4 sm:p-5 hover:border-cyan-500/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-display text-sm sm:text-base font-bold text-neutral-950 dark:text-white">
                Infosys Springboard Intern
              </h4>
              <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 shrink-0">
                2025
              </span>
            </div>
            <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400 mb-2">
              Infosys Limited · AgriYield Predictor
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Benchmarked Random Forest, XGBoost, and Linear Regression models, deployed the best model via Flask REST API, and added SHAP explainability for plain-language insights.
            </p>
          </motion.div>
        </div>

        {/* Education */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <GraduationCap size={13} className="text-cyan-600 dark:text-cyan-400" />
            <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
              Education
            </h3>
          </div>

          <div className="space-y-3">
            {/* SRKR */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 p-4 flex items-center justify-between gap-3 hover:border-cyan-500/40 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white border border-neutral-200 dark:border-white/15 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={srkrLogo}
                    alt="SRKR Engineering College logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-display text-sm font-bold text-neutral-950 dark:text-white leading-snug truncate">
                    Sagi Ramakrishnam Raju Engineering College
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 truncate">
                    B.Tech · Artificial Intelligence &amp; Machine Learning
                  </p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-500 flex items-center gap-1 mt-0.5">
                    <MapPin size={10} className="text-cyan-500" /> Bhimavaram · CGPA 9.12/10
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 shrink-0 hidden sm:block">
                2023 – 2027
              </span>
            </motion.div>

            {/* Aditya Junior College */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-neutral-950/70 p-4 flex items-center justify-between gap-3 hover:border-cyan-500/40 transition-colors"
            >
              <div className="min-w-0">
                <h4 className="font-display text-sm font-bold text-neutral-950 dark:text-white truncate">
                  Aditya Junior College
                </h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Intermediate — MPC · 97.6%
                </p>
              </div>
              <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 shrink-0 hidden sm:block">
                2021 – 2023
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
