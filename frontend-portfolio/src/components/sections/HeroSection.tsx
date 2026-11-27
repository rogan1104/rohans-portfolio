 import { useState, useEffect, useRef } from 'react';
 import { motion, useScroll, useTransform } from 'framer-motion';
 import { HeroHUD } from '../HeroHUD';
 import { ChevronDown } from 'lucide-react';
 
 export function HeroSection() {
   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
   const sectionRef = useRef<HTMLElement>(null);
   const { scrollYProgress } = useScroll({
     target: sectionRef,
     offset: ['start start', 'end start'],
   });
 
   const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
   const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
   const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
 
   useEffect(() => {
     const handleMouseMove = (e: MouseEvent) => {
       const x = (e.clientX / window.innerWidth - 0.5) * 2;
       const y = -(e.clientY / window.innerHeight - 0.5) * 2;
       setMousePosition({ x, y });
     };
 
     window.addEventListener('mousemove', handleMouseMove);
     return () => window.removeEventListener('mousemove', handleMouseMove);
   }, []);
 
   const scrollToNext = () => {
     document.getElementById('mission-brief')?.scrollIntoView({ behavior: 'smooth' });
   };
 
   return (
     <section
       ref={sectionRef}
       id="hero"
       className="relative h-screen w-full overflow-hidden"
     >
       {/* Sunset gradient background */}
       <div className="absolute inset-0 bg-sunset-gradient" />
       
       {/* Horizon line effect */}
       <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sunset-orange/30 to-transparent" />
       
       {/* 3D HUD Canvas */}
       <motion.div 
         className="absolute inset-0"
         style={{ opacity, scale }}
       >
         <HeroHUD mousePosition={mousePosition} />
       </motion.div>
 
       {/* Content overlay */}
       <motion.div
         className="relative z-10 flex h-full flex-col items-center justify-center px-4"
         style={{ y }}
       >
         {/* Status indicator */}
         <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="mb-6 flex items-center gap-2"
         >
           <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
           <span className="font-display text-xs tracking-[0.3em] text-accent uppercase">
CALL SIGN: ROGUN           </span>
         </motion.div>
 
         {/* Main title */}
<motion.h1
  className="font-display text-center mb-4 leading-[0.95]"
>
  {/* ROHAN */}
  <motion.span
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
    className="block text-5xl md:text-7xl lg:text-8xl font-bold sunset-text text-gradient-sunset tracking-widest"
  >
    ROHAN
  </motion.span>

  {/* KOUNDINYA */}
  <motion.span
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
    className="block text-5xl md:text-7xl lg:text-8xl font-bold sunset-text text-gradient-sunset tracking-widest"
  >
    KOUNDINYA
  </motion.span>
</motion.h1>
 
         {/* Subtitle / Role */}
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.6 }}
           className="flex flex-col items-center gap-2 mb-8"
         >
           <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent" />
           <p className="font-display text-lg md:text-xl tracking-[0.2em] text-muted-foreground uppercase">
             Full Stack Developer
           </p>
           <p className="font-body text-base md:text-lg text-muted-foreground/70 max-w-md text-center">
Engineering intelligent systems  
with precision, scale, and intent.           </p>
         </motion.div>
 
         {/* CTA Buttons */}
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.8 }}
           className="flex flex-wrap gap-4 justify-center"
         >
           <a
             href="#flight-log"
             className="btn-maverick px-8 py-3 rounded text-sm font-display"
           >
             View Projects
           </a>
           <a
             href="#contact-tower"
             className="btn-ghost-hud px-8 py-3 rounded text-sm"
           >
             Contact Tower
           </a>
         </motion.div>
 
         {/* HUD corner data */}
         <div className="absolute top-8 left-8 hidden md:block">
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, delay: 1 }}
             className="font-display text-xs text-hud-green/70 space-y-1"
           >
             <p>LAT: 36.7783° N</p>
             <p>LONG: 119.4179° W</p>
             <p className="text-primary">ALT: 35,000 FT</p>
           </motion.div>
         </div>
 
         <div className="absolute top-8 right-8 hidden md:block text-right">
           <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, delay: 1 }}
             className="font-display text-xs text-hud-green/70 space-y-1"
           >
             <p>MACH: 1.2</p>
             <p>HDG: 270°</p>
             <p className="text-primary">STATUS: ACTIVE</p>
           </motion.div>
         </div>
       </motion.div>
 
       {/* Scroll indicator */}
       <motion.button
         onClick={scrollToNext}
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ duration: 1, delay: 1.2 }}
         className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
       >
         <span className="font-display text-xs tracking-widest uppercase">Scroll for Descend</span>
         <motion.div
           animate={{ y: [0, 8, 0] }}
           transition={{ duration: 1.5, repeat: Infinity }}
         >
           <ChevronDown className="w-5 h-5" />
         </motion.div>
       </motion.button>
 
       {/* Scanline overlay */}
         <div className="absolute inset-0 pointer-events-none scanlines opacity-10" />
     </section>
   );
 }