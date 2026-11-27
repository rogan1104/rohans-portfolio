import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

/* =======================
   DATA
======================= */

const skills = [
  {
    category: 'Backend Avionics',
    items: [
      { name: 'Java', level: 90 },
      { name: 'Spring Boot', level: 88 },
      { name: 'RESTful API Development', level: 86 },
      { name: 'API Integration', level: 84 },
      { name: 'Object-Oriented Programming', level: 87 },
      { name: 'Software Design', level: 84 },
      { name: 'Data Structures & Algorithms', level: 85 },
    ],
  },
  {
    category: 'Data & Database Systems',
    items: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MySQL', level: 82 },
      { name: 'MongoDB', level: 80 },
      { name: 'Supabase', level: 82 },
      { name: 'SQL', level: 88 },
      { name: 'DBMS', level: 85 },
    ],
  },
  {
    category: 'Frontend Systems',
    items: [
      { name: 'React', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript', level: 90 },
      { name: 'TailwindCSS', level: 90 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    category: 'Systems & Automation',
    items: [
      { name: 'Operating Systems', level: 80 },
      { name: 'Python', level: 82 },
      { name: 'C Programming', level: 75 },
      { name: 'Web Scraping', level: 84 },
      { name: 'Google Mail API', level: 82 },
      { name: 'n8n Automation', level: 78 },
      { name: 'Scheduler Automation', level: 82 },
    ],
  },
  {
    category: 'Deployment & Operations',
    items: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 90 },
      { name: 'Docker', level: 80 },
      { name: 'AWS (Foundational)', level: 75 },
      { name: 'CI/CD Pipelines', level: 84 },
    ],
  },
];

const certifications: {
  title: string;
  provider: string;
  logo: string;
  pdf?: string;
}[] = [
  {
    title: 'AWS Certified AI Practitioner',
    provider: 'Amazon Web Services',
    logo: '/certifications/ai-practioner.png',
    pdf: '/certifications/AWS Certified AI Practitioner certificate (1).pdf',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    provider: 'Amazon Web Services',
    logo: '/certifications/aws-certified-cloud-practitioner.png',
    pdf: '/certifications/AWS Certified Cloud Practitioner certificate (1).pdf',
  },
  {
    title: 'AWS Certified Solutions Architect – Associate',
    provider: 'Amazon Web Services',
    logo: '/certifications/aws-certified-solutions-architect-associate.svg',
    pdf: '/certifications/aws-certified-solutions-architect-associate.pdf',
  },
  {
    title: 'Certified Advanced Automation Professional',
    provider: 'Automation Anywhere',
    logo: '/certifications/Certified Advanced Automation Professional.svg',
    pdf: '/certifications/automation-anywhere.pdf',
  },
  {
    title: 'Building Agentic AI Applications with Large Language Models',
    provider: 'NVIDIA DLI',
    logo: '/certifications/Building Agentic AI Applications with Large Language Models.svg',
    pdf: '/certifications/Building Agentic AI Applications with Large Language Models.pdf',
  },
  {
    title: 'GitHub Foundations',
    provider: 'GitHub',
    logo: '/certifications/github-foundations.svg',
    pdf: '/certifications/GitHubFoundations_Badge20261127-20-sw1eb6.pdf',
  },
  {
    title: 'MongoDB Associate Developer',
    provider: 'MongoDB',
    logo: '/certifications/mongodb-associate-developer.8.svg',
  },
  {
    title: 'MongoDB Associate Database Administrator',
    provider: 'MongoDB',
    logo: '/certifications/mongodb-associate-database-administrator.svg',
  },
  {
    title: 'Oracle AI Autonomous Database 2025 Professional',
    provider: 'Oracle',
    logo: '/certifications/Oracle AI Autonomous Database 2025 Professional.svg',
    pdf: '/certifications/Oracle AI Autonomous Database 2025 Professional.pdf',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 DevOps Professional',
    provider: 'Oracle',
    logo: '/certifications/Oracle Cloud Infrastructure 2025 DevOps Professional.svg',
    pdf: '/certifications/Oracle Cloud Infrastructure 2025 DevOps Professional.pdf',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Generative AI Professional',
    provider: 'Oracle',
    logo: '/certifications/Oracle Cloud Infrastructure 2025 Generative AI Professional.svg',
    pdf: '/certifications/Oracle Cloud Infrastructure 2025 Generative AI Professional.pdf',
  },
  {
    title: 'Salesforce Certified Agentforce Specialist',
    provider: 'Salesforce',
    logo: '/certifications/Salesforce Certified Agentforce Specialist.svg',
  },
];

/* =======================
   COMPONENTS
======================= */

function SkillBar({
  name,
  level,
  delay,
}: {
  name: string;
  level: number;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      className="space-y-2 group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-center">
        <span className="font-body text-sm text-muted-foreground group-hover:text-foreground transition-colors">
          {name}
        </span>

        <motion.span
          className="font-display text-xs text-primary"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
          transition={{ duration: 0.2 }}
        >
          {level}%
        </motion.span>
      </div>

      <div className="h-1.5 bg-secondary/50 rounded-sm overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full bg-primary/60 group-hover:bg-primary transition-colors rounded-sm"
        />
      </div>
    </div>
  );
}

/* =======================
   SECTION
======================= */

export function FlightSystemsSection() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

return (
  <section
    ref={ref}
    id="flight-systems"
    className="relative min-h-screen pt-24 pb-40 px-4 md:px-8 bg-cockpit-gradient"
  >
    {/* Decorative rails */}
    <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
    <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />

    <div className="max-w-6xl mx-auto">

      {/* ================= HEADER ================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
          <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">
            Flight Systems
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="text-foreground">Technical</span>{' '}
          <span className="text-gradient-sunset">Arsenal</span>
        </h2>

        <p className="text-muted-foreground max-w-2xl mx-auto">
          Every system calibrated for maximum performance.
        </p>
      </motion.div>
    </div>

      {/* ================= CERTIFICATIONS BELT ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mb-20 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen pl-4 pr-4 md:pl-[12rem] md:pr-[2.5vw]"
      >
        <p className="text-center text-xs tracking-[0.3em] text-muted-foreground uppercase mb-6">
          Certifications & Badges
        </p>

        <div className="relative overflow-hidden">

          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing px-2">
            <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused]">
              {[...certifications, ...certifications].map((cert, i) => (
  <div
    key={i}
    onClick={() => {
      if (cert.pdf) {
        window.open(cert.pdf, '_blank', 'noopener,noreferrer');
      }
    }}
    className={`
      group
      w-[300px]
      shrink-0
      rounded-xl
      border border-border/40
      bg-card/30
      px-8 py-7
      text-center
      hover:border-primary/60
      hover:bg-card/40
      transition-all duration-300
      ${cert.pdf ? 'cursor-pointer' : ''}
    `}
  >
    <div className="flex flex-col items-center gap-4">

      <img
        src={cert.logo}
        alt={cert.provider}
       className="
h-28 w-auto
opacity-80 grayscale
group-hover:opacity-100
group-hover:grayscale-0
group-hover:scale-110
group-hover:drop-shadow-[0_0_20px_rgba(255,140,0,0.55)]
transition-all duration-300
"
      />

      <p className="text-base font-medium text-foreground leading-snug">
        {cert.title}
      </p>

      <p className="text-sm text-muted-foreground">
        {cert.provider}
      </p>

    </div>
  </div>
))}
            </div>
          </div>

        </div>
      </motion.div>

    <div className="max-w-6xl mx-auto">
      {/* ================= SKILLS GRID ================= */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          gap-10
          items-start
        "
      >
        {skills.map((skillGroup, groupIndex) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: groupIndex * 0.12,
            }}
            className="h-fit p-7 rounded-xl bg-card/40 border border-border/40 backdrop-blur-md hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-border/30">
              <div className="w-2 h-2 rounded-full bg-primary" />

              <h3 className="font-display text-xs tracking-[0.25em] text-muted-foreground uppercase">
                {skillGroup.category}
              </h3>
            </div>

            <div className="space-y-4">
              {skillGroup.items.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={
                    0.2 +
                    groupIndex * 0.12 +
                    skillIndex * 0.07
                  }
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);
}