import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Achievements from '../components/Achievements';
import ExperienceEducation from '../components/ExperienceEducation';
import Skills from '../components/Skills';
import About from '../components/About';
import Footer from '../components/Footer';
import { ScrollStage } from '../components/ui/ScrollStage';
import { CylinderTextReveal, SpeedingText } from '../components/ui/kinetic';

const TICKER_ITEMS = [
  'Agentix',
  'Amazon ML #3054',
  'SAMAGRA 2026 Winner',
  'SIH 2025',
  'Multi-Agent AI',
  'FastAPI',
  'Next.js',
  'OR-Tools CP-SAT',
  'WebSockets',
  'Explainable ML',
];

const CYLINDER_LINES = [
  'Autonomous Agentic Systems',
  'Competitive ML Pipelines',
  'Real-Time Web Architectures',
  'Constraint Optimization Engines',
  'Explainable Applied AI',
];

const Home = () => {
  return (
    <main className="overflow-x-clip bg-white dark:bg-[#050505]">
      <ScrollStage isHero>
        <Hero />
      </ScrollStage>

      {/* Velocity-reactive horizontal ticker */}
      <SpeedingText items={TICKER_ITEMS} baseVelocity={-1.8} />

      <ScrollStage direction="right" depthTint="cyan">
        <Projects />
      </ScrollStage>

      {/* Sticky 3D cylinder — kept outside transformed wrappers so sticky works cleanly */}
      <CylinderTextReveal
        lines={CYLINDER_LINES}
        label="What I Engineer"
      />

      <ScrollStage direction="left" depthTint="amber">
        <Achievements />
      </ScrollStage>

      <ScrollStage direction="right" depthTint="emerald">
        <ExperienceEducation />
      </ScrollStage>

      <ScrollStage direction="left" depthTint="cyan">
        <Skills />
      </ScrollStage>

      <ScrollStage direction="right" depthTint="neutral">
        <About />
      </ScrollStage>

      <ScrollStage direction="left" depthTint="cyan">
        <Footer />
      </ScrollStage>
    </main>
  );
};

export default Home;
