import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Zap, Shield } from 'lucide-react';

export function MissionBriefSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { label: 'Projects Built', value: '11+', icon: Zap },
    { label: 'Problems Solved', value: '500+', icon: Target },
    { label: 'Success Rate', value: '95%', icon: Shield },
  ];

  return (
    <section
      ref={ref}
      id="mission-brief"
      className="
        relative
        min-h-screen
        pt-28 pb-40
        md:pt-36 md:pb-44
        px-4 md:px-8
        overflow-hidden
      "
    >
      {/* ================= BACKGROUND GRID ================= */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--hud-green) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--hud-green) / 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="max-w-6xl mx-auto">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">
              Mission Brief
            </span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient-sunset">About</span>{' '}
            <span className="text-foreground/90">The Pilot</span>
          </h2>
        </motion.div>

        {/* ================= CONTENT GRID ================= */}
        {/* ✅ FIXED: items-start prevents next section overlap */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ================= LEFT TEXT ================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-foreground/90 leading-relaxed">
              I navigate modern software systems with{" "}
              <span className="text-primary font-medium">precision</span>,
              focusing on clear structure, deliberate design decisions,
              and{" "}
              <span className="text-primary font-medium">
                long-term reliability
              </span>.
            </p>

            <p className="text-muted-foreground/80 leading-relaxed">
              I’m a Computer Science student who enjoys building systems
              from first principles, stress-testing assumptions, and
              refining designs until they are clear, predictable,
              and easy to reason about. I’m an AI enthusiast interested
              in how data, algorithms, and learning models integrate
              into real-world production systems. I pay close attention
              to how architectural decisions compound over time and
              influence scalability.
            </p>

            {/* Mission Parameters */}
            <div className="pt-6 border-t border-border/30">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-display text-[10px] text-muted-foreground/60 uppercase tracking-wider mb-1">
                    Base
                  </p>
                  <p className="text-foreground/80 text-sm">
                    Hyderabad, India
                  </p>
                </div>

                <div>
                  <p className="font-display text-[10px] text-muted-foreground/60 uppercase tracking-wider mb-1">
                    Status
                  </p>
                  <p className="text-foreground/80 text-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Available
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ================= RIGHT STATS ================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.5 + index * 0.1,
                }}
                className="
                  p-5
                  rounded-lg
                  bg-card/30
                  border border-border/30
                  group
                  hover:border-primary/20
                  transition-colors
                "
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded bg-primary/10 text-primary">
                    <stat.icon className="w-5 h-5" />
                  </div>

                  <div>
                    <p className="font-display text-[10px] text-muted-foreground/60 uppercase tracking-wider">
                      {stat.label}
                    </p>

                    <p className="font-display text-2xl font-bold text-foreground/90">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}