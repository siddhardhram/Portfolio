import {
  Bot,
  Target,
  Calendar,
  Layers,
  Cpu,
  Globe,
  type LucideIcon,
} from 'lucide-react';
import agentixImg from '../assests/projects/agentix.jpg';
import amazonMlImg from '../assests/projects/amazon-ml.jpg';
import timetableImg from '../assests/projects/timetable.jpg';
import nebulaSketchImg from '../assests/projects/nebula-sketch.jpg';
import agriyieldImg from '../assests/projects/agriyield.jpg';
import offlinePaymentImg from '../assests/projects/offline-payment.jpg';

export interface ProjectHighlight {
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  shortSummary: string;
  overview: string;
  category: 'AI & Agentic Systems' | 'Machine Learning & Data' | 'Full Stack & Web';
  status: string;
  statusColor: string;
  metric?: string;
  highlights: ProjectHighlight[];
  tech: string[];
  github: string;
  demo?: string;
  image: string;
  imageCaption: string;
  icon: LucideIcon;
  accent: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'agentix',
    index: '01',
    title: 'Agentix',
    subtitle: 'Autonomous Agentic Issue Resolution Platform',
    shortSummary:
      'End-to-end multi-agent platform that triages, investigates, patches, tests, and audits software tickets with human-in-the-loop governance.',
    overview:
      'Agentix is an autonomous issue resolution platform designed to automate the software ticket lifecycle while keeping engineers in control. Incoming tickets are classified by severity (P0–P3), deduplicated against historical repositories via vector similarity search, investigated inside a sandboxed code environment, patched, verified with automated tests, and recorded into an institutional audit log for traceability.',
    category: 'AI & Agentic Systems',
    status: 'Flagship',
    statusColor: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400',
    metric: 'P0–P3 Auto-Triage',
    highlights: [
      {
        title: 'Multi-Agent Routing',
        detail: 'Triages and routes software tickets by severity (P0–P3) and issue classification.',
      },
      {
        title: 'Vector Deduplication',
        detail: 'Uses vector similarity search to detect and merge duplicate issues across historic repositories.',
      },
      {
        title: 'Sandboxed Patching & Tests',
        detail: 'Investigates code, generates candidate patches inside an isolated Git sandbox, and runs automated tests.',
      },
      {
        title: 'Human-in-the-Loop Audit Memory',
        detail: 'Maintains institutional memory and approval gates before any automated fix ships.',
      },
    ],
    tech: ['FastAPI', 'Python', 'React', 'Multi-Agent', 'Vector Search', 'Git Sandbox'],
    github: 'https://github.com/siddhardhram/Agentix.git',
    image: agentixImg,
    imageCaption: 'End-to-end flow: ticket triage → vector search → sandboxed patch & test → human audit approval.',
    icon: Bot,
    accent: 'from-cyan-500/12 via-blue-500/5 to-transparent',
  },
  {
    id: 'amazon-ml',
    index: '02',
    title: 'Business Entity Resolver',
    subtitle: 'Amazon ML Challenge — Global Competition',
    shortSummary:
      'Entity resolution pipeline matching noisy business records across US, India, and unseen France splits, achieving F0.5 0.9197 and global rank #3054.',
    overview:
      'Built for the Amazon ML Challenge, this end-to-end entity resolution pipeline matches noisy multi-national business records across three data sources (US and India training splits and an unseen France evaluation split). The system is optimized specifically for the precision-heavy F0.5 metric, addressing real-world enterprise noise including abbreviations, transliterations, and incomplete address records.',
    category: 'Machine Learning & Data',
    status: 'Rank #3054',
    statusColor: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
    metric: 'F0.5: 0.9197',
    highlights: [
      {
        title: 'Fuzzy Blocking Stage',
        detail: 'Engineered Levenshtein and Jaccard similarity blocking to prune candidate pairs efficiently.',
      },
      {
        title: 'Rule-Based Precision Scoring',
        detail: 'Weighted multi-rule matching tuned specifically for the precision-heavy F0.5 objective.',
      },
      {
        title: 'Noise & Cross-Locale Handling',
        detail: 'Normalized abbreviations, phonetic transliterations, and missing fields across unseen geographies.',
      },
      {
        title: 'Global Benchmark Result',
        detail: 'Achieved 0.9197 F0.5 score, ranking #3054 globally among thousands of competing teams.',
      },
    ],
    tech: ['Python', 'Levenshtein', 'Jaccard', 'Fuzzy Matching', 'Rule Scoring'],
    github: 'https://github.com/siddhardhram/amazon-ml-entity-resolver.git',
    image: amazonMlImg,
    imageCaption: 'Multi-region noisy records filtered through fuzzy blocking into matched entities (0.92 F0.5).',
    icon: Target,
    accent: 'from-amber-500/12 via-orange-500/5 to-transparent',
  },
  {
    id: 'timetable-system',
    index: '03',
    title: 'AI Timetable Generator',
    subtitle: 'SIH 2025 · 1st Prize SAMAGRA 2026',
    shortSummary:
      'Hybrid CP-SAT and genetic algorithm scheduling engine that reduced institutional conflicts by 90%, paired with role-based React dashboards.',
    overview:
      'Developed for Smart India Hackathon (SIH 2025) and awarded 1st Prize at Innovation Conclave, SAMAGRA 2026, this platform replaces manual academic timetabling with a hybrid optimization engine. It combines constraint satisfaction (Google OR-Tools CP-SAT) with heuristic genetic algorithms to eliminate faculty, room, and batch overlaps while serving role-based dashboards for admins, faculty, and students.',
    category: 'AI & Agentic Systems',
    status: 'Winner 2026',
    statusColor: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    metric: '90% Conflict Drop',
    highlights: [
      {
        title: 'Hybrid Optimization Engine',
        detail: 'Blends Google OR-Tools CP-SAT constraint solving with genetic algorithms for fast convergence.',
      },
      {
        title: '90% Conflict Reduction',
        detail: 'Cut real institutional scheduling conflicts by 90% compared to manual planning workflows.',
      },
      {
        title: 'Role-Based Dashboards',
        detail: 'Built three React dashboards on a shared component library backed by Node.js + MongoDB REST APIs.',
      },
      {
        title: 'Award Recognition',
        detail: 'Won 1st prize and ₹2,000 cash award at Innovation Conclave, SAMAGRA 2026.',
      },
    ],
    tech: ['Python', 'CP-SAT', 'Genetic Algorithms', 'React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/siddhardhram/Timetable_server.git',
    demo: 'https://timetable-server-beta.vercel.app',
    image: timetableImg,
    imageCaption: 'Overlapping schedule conflicts resolved by the CP-SAT + genetic solver into a clean weekly grid.',
    icon: Calendar,
    accent: 'from-emerald-500/12 via-teal-500/5 to-transparent',
  },
  {
    id: 'nebula-sketch',
    index: '04',
    title: 'Nebula Sketch',
    subtitle: 'Real-Time Collaborative Drawing Canvas',
    shortSummary:
      'Multiplayer drawing app delivering sub-100ms WebSocket updates with server-authoritative sync and Redis-backed session management.',
    overview:
      'Nebula Sketch is a real-time multiplayer drawing application engineered for low-latency collaborative sessions. It uses WebSocket-driven incremental state updates under 100ms, a server-authoritative conflict resolution model to keep every client canvas synchronized, Redis-managed sessions for fast state caching, and Docker containerization for clean local and production deployment.',
    category: 'Full Stack & Web',
    status: 'Production',
    statusColor: 'border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-400',
    metric: '<100ms Sync',
    highlights: [
      {
        title: 'Low-Latency WebSockets',
        detail: 'Streams incremental stroke updates across connected clients with sub-100ms latency.',
      },
      {
        title: 'Server-Authoritative Sync',
        detail: 'Prevents state drift by reconciling concurrent drawing actions on the server.',
      },
      {
        title: 'Redis Session Management',
        detail: 'Handles room lifecycle, caching, and low-latency state persistence.',
      },
      {
        title: 'Containerized Setup',
        detail: 'Packaged with Docker for reproducible local development and deployment.',
      },
    ],
    tech: ['Next.js', 'Node.js', 'Express.js', 'WebSockets', 'Redis', 'Docker'],
    github: 'https://github.com/siddhardhram',
    image: nebulaSketchImg,
    imageCaption: 'Live multiplayer canvas synchronizing concurrent strokes under 100ms via WebSockets.',
    icon: Layers,
    accent: 'from-purple-500/12 via-indigo-500/5 to-transparent',
  },
  {
    id: 'agriyield-predictor',
    index: '05',
    title: 'AgriYield Predictor',
    subtitle: 'Infosys Springboard · Explainable ML',
    shortSummary:
      'Crop yield forecasting platform comparing XGBoost, Random Forest, and regression models via Flask with SHAP plain-language explanations.',
    overview:
      'Built during the Infosys Springboard internship, AgriYield Predictor forecasts crop yields from environmental and agricultural features. Multiple ML models (Random Forest, XGBoost, Linear Regression) were trained and benchmarked with cross-validation, the top performer was served through a live Flask REST API, and SHAP (SHapley Additive exPlanations) was integrated so users can understand why each prediction was made.',
    category: 'Machine Learning & Data',
    status: 'Infosys 2025',
    statusColor: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400',
    metric: 'SHAP Explainable',
    highlights: [
      {
        title: 'Model Benchmarking',
        detail: 'Compared Random Forest, XGBoost, and Linear Regression with cross-validation pipelines.',
      },
      {
        title: 'Explainable AI (SHAP)',
        detail: 'Translated complex feature attributions into clear, plain-language insights.',
      },
      {
        title: 'REST API Serving',
        detail: 'Deployed the winning model behind a lightweight Flask API for real-time inputs.',
      },
    ],
    tech: ['Python', 'XGBoost', 'Random Forest', 'Flask', 'SHAP', 'Scikit-learn'],
    github: 'https://github.com/siddhardhram',
    image: agriyieldImg,
    imageCaption: 'Weather & soil inputs feeding yield forecast curves paired with SHAP feature-importance bars.',
    icon: Cpu,
    accent: 'from-blue-500/12 via-cyan-500/5 to-transparent',
  },
  {
    id: 'offline-payment',
    index: '06',
    title: 'Offline Payment App',
    subtitle: 'Zero-Connectivity Encrypted PWA',
    shortSummary:
      'Offline-first payment PWA enabling secure transactions via dynamic QR handshakes, encrypted IndexedDB storage, and automatic sync on reconnect.',
    overview:
      'Designed for low- or zero-connectivity environments, the Offline Payment App is a progressive web app that lets users complete transactions without active internet access. Records are encrypted locally inside IndexedDB, exchanged via dynamic QR code handshakes and optical scanning, and automatically reconciled with the backend once network connectivity returns.',
    category: 'Full Stack & Web',
    status: 'PWA',
    statusColor: 'border-neutral-400/40 bg-neutral-500/10 text-neutral-700 dark:text-neutral-300',
    metric: 'Offline-First',
    highlights: [
      {
        title: 'Encrypted Local Ledger',
        detail: 'Stores pending transactions securely on-device using client-side encryption in IndexedDB.',
      },
      {
        title: 'QR Code Handshake',
        detail: 'Generates dynamic QR payloads and validates them through an optical scanner.',
      },
      {
        title: 'Automatic Reconciliation',
        detail: 'Synchronizes offline transactions cleanly with the server upon reconnection.',
      },
    ],
    tech: ['React', 'IndexedDB', 'QR Code', 'Encryption', 'PWA'],
    github: 'https://github.com/siddhardhram/offlinepayment',
    image: offlinePaymentImg,
    imageCaption: 'Offline QR handshake with locally encrypted IndexedDB storage and automatic cloud sync.',
    icon: Globe,
    accent: 'from-neutral-500/10 via-neutral-400/5 to-transparent',
  },
];
