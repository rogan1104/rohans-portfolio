import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';import { ExternalLink, Github, ChevronRight } from 'lucide-react';
import { Rocket, Box, Network } from 'lucide-react';
import CollabForm from "./CollabForm";
/* =========================
   PROJECT TYPE
========================= */
type Project = {
  id: string;
  type: 'main' | 'mini' | 'collab';
  codename: string;
  title: string;
  description: string;
  tags: string[];
  status: 'IN DEVELOPMENT' | 'ACTIVE' | 'COMPLETED' | 'DEPLOYED';
  highlight: { label: string; value: string };
  details: Record<string, string>;
  demo?: string;
  source?: string;
};

/* =========================
   PROJECT DATA
========================= */
const projects: Project[] = [
  {
  id: 'chess',
  type: 'main',
  codename: 'KNIGHT',
  title: 'Neural Evaluation Chess Engine',
  description:
    'AI-powered chess engine built with Java and Spring Boot, implementing recursive Minimax with Alpha-Beta pruning and a custom heuristic board evaluation system.',
  tags: [
    'Java',
    'Spring Boot',
    'Minimax',
    'Alpha-Beta Pruning',
    'Game AI',
  ],
  status: 'IN DEVELOPMENT',
  highlight: { label: 'Search Depth', value: '8 Ply' },
  details: {
    algorithm: 'Recursive Minimax',
    pruning: 'Alpha-Beta Optimization',
    evaluation: 'Custom Heuristic Evaluation Function',
    search: '8-Ply Depth Exploration',
    architecture: 'Modular Spring Boot Backend',
  },
},
  {
    id: 'filmmaker',
    type: 'main',
    codename: 'DIRECTOR',
    title: 'Collaborative Production Platform',
    description:
      'Full-stack collaboration platform enabling filmmakers to manage scripts, tasks, and production assets in real-time.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'],
    status: 'ACTIVE',
    highlight: { label: 'Modules', value: '5+' },
    details: {
      auth: 'Role-Based Access',
      realtime: 'Live Updates',
      storage: 'Cloud Media Upload',
    },
  },
  {
    id: 'airhockey',
    type: 'mini',
    codename: 'STRIKER',
    title: 'Air Hockey Physics Engine',
    description:
      'Real-time browser-based air hockey simulation with collision detection and velocity vector modeling.',
    tags: ['JavaScript', 'Canvas API', 'Physics Engine'],
    status: 'COMPLETED',
    highlight: { label: 'FPS', value: '60' },
    demo: 'https://futuristic-air-hockey--sinthakaayipari.replit.app/',
    details: {
      physics: 'Elastic Collisions',
      rendering: 'Canvas Rendering Loop',
      optimization: 'Frame Sync',
    },
  },
  {
    id: 'avl',
    type: 'mini',
    codename: 'BALANCE',
    title: 'AVL Tree Compiler Symbol Table',
    description:
      'Self-balancing AVL tree implementation for efficient symbol table management in compiler design.',
    tags: ['C++', 'AVL Tree', 'Data Structures', 'Compiler Design'],
    status: 'COMPLETED',
    highlight: { label: 'Time Complexity', value: 'O(log n)' },
    demo: 'https://avl-frontend.onrender.com',
    details: {
      rotation: 'LL, RR, LR, RL',
      usage: 'Symbol Lookup',
      structure: 'Balanced BST',
    },
  },
  {
  id: 'sudoku',
  type: 'mini',
  codename: 'GRID',
  title: 'Sudoku Solver Engine',
  description:
    'Interactive browser-based Sudoku solver implementing intelligent constraint validation and recursive solving logic.',
  tags: ['JavaScript', 'Backtracking', 'Algorithms'],
  status: 'COMPLETED',
  highlight: { label: 'Algorithm', value: 'Backtracking' },
  demo: 'https://trymysudoku.netlify.app',
  details: {
    algorithm: 'Backtracking',
    validation: 'Constraint Checking',
    solving: 'Recursive Search',
  },
},
  {
    id: 'devops',
    type: 'collab',
    codename: 'TITAN',
    title: 'DevOps Automation System',
    description:
      'Infrastructure-as-code system managing deployment pipelines and service orchestration.',
    tags: ['Terraform', 'Kubernetes', 'CI/CD', 'Cloud'],
    status: 'DEPLOYED',
    highlight: { label: 'Services', value: '200+' },
    details: {
      deployment: 'Automated Pipelines',
      monitoring: 'Service Metrics',
      uptime: '99.99%',
    },
  },
  
];

/* =========================
   PROJECT CARD
========================= */
function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: Project;
  index: number;
  isInView: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCardClick = () => {
    if (project.type === 'mini' && project.demo) {
      window.open(project.demo, '_blank');
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      onClick={handleCardClick}
      className={`bg-card/50 border border-border/50 rounded-lg overflow-hidden group transition-all duration-300
        ${
          project.type === 'mini'
            ? 'hover:border-green-400 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] cursor-pointer'
            : 'hover:border-primary/30'
        }
      `}
    >
      {/* HEADER */}
      <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
        <span className="font-display text-sm font-bold text-primary">
          {project.codename}
        </span>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          <span className="text-xs text-green-400">
            {project.status}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <h3 className="font-display text-lg font-bold mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          {project.description}
        </p>

        {/* HIGHLIGHT + DETAILS BUTTON */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              {project.highlight.label}
            </p>
            <p className="text-xl text-primary font-bold">
              {project.highlight.value}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="text-xs uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
          >
            {isExpanded ? 'Hide Details' : 'View Details'}
          </button>
        </div>

        {/* EXPAND SECTION */}
        <motion.div
          initial={false}
          animate={{
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden"
        >
          <div className="pt-3 border-t border-border/30 space-y-2">
            {Object.entries(project.details).map(([key, value]) => (
              <div key={key} className="flex justify-between text-sm">
                <span className="text-muted-foreground capitalize">
                  {key}
                </span>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

/* =========================
   FLIGHT LOG SECTION
========================= */
export function FlightLogSection() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [activeFilter, setActiveFilter] =
    useState<'main' | 'mini' | 'collab'>('main');

      const [autoProjects, setAutoProjects] = useState<Project[]>([]);
useEffect(() => {
  fetch("http://localhost:8080/api/projects")
    .then(res => res.json())
    .then(data => {
      const formatted = data.map((p: any) => ({
        id: "auto-" + p.githubId,
        type: p.category.toLowerCase(),
        codename: p.name.substring(0, 6).toUpperCase(),
        title: p.name,
        description: p.description,
        tags: ["Auto Synced"],
        status: "ACTIVE",
        highlight: {
          label: "Source",
          value: "GitHub Sync",
        },
        details: {
          repository: p.repoUrl,
        },
        source: p.repoUrl,
      }));

      setAutoProjects(formatted);
    });
}, []);
const allProjects = [...projects, ...autoProjects];
  const tabs = [
    { id: 'main' as const, icon: Rocket, label: 'Main' },
    { id: 'mini' as const, icon: Box, label: 'Mini' },
    { id: 'collab' as const, icon: Network, label: 'Collab' },
  ];

  return (
<section ref={ref} id="flight-log" className="relative min-h-screen flex flex-col justify-center px-6 md:px-10">      <div className="max-w-6xl mx-auto w-full space-y-12">
<div className="flex items-start justify-between flex-wrap gap-6 mb-8">          <div>
            <h2 className="font-display text-4xl font-bold">
              Mission <span className="text-gradient-sunset">Archive</span>
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              Documented sorties into the digital frontier.
            </p>
          </div>

          {/* REAL GREEN GLOW TABS */}
          <div className="flex gap-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className="group relative flex flex-col items-center justify-center px-6 py-5 min-w-[120px] rounded-lg border border-border/40 transition-all duration-300 hover:border-green-400"
                >
                  {/* GREEN GLOW LAYER */}
                  <span className="absolute inset-0 rounded-lg bg-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* ACTIVE GLOW */}
                  {isActive && (
                    <span className="absolute inset-0 rounded-lg shadow-[0_0_20px_rgba(34,197,94,0.4)] pointer-events-none" />
                  )}

                  <Icon
                    className={`relative w-6 h-6 transition-colors duration-300 ${
                      isActive
                        ? 'text-green-400'
                        : 'text-muted-foreground group-hover:text-green-400'
                    }`}
                  />

                  <span
                    className={`relative mt-3 text-[10px] tracking-widest uppercase transition-colors ${
                      isActive
                        ? 'text-green-400'
                        : 'text-muted-foreground group-hover:text-green-400'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

<div className="grid md:grid-cols-2 gap-5">          {/* Existing Project Cards */}
          {allProjects
            .filter((p) => p.type === activeFilter)
            .map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isInView={isInView}
              />
            ))}

          {/* Collab Form Appears Alongside DevOps */}
          {activeFilter === 'collab' && (
            <CollabForm />
          )}
        </div>
      </div>
    </section>
  );
}
