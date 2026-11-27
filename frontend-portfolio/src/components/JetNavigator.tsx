 import { useEffect, useState, useRef } from 'react';
 import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
 
 interface Waypoint {
   id: string;
   label: string;
   phase: string;
 }
 
 const waypoints: Waypoint[] = [
   { id: 'hero', label: 'DEPARTURE', phase: 'Standby' },
   { id: 'mission-brief', label: 'TAKEOFF', phase: 'Mission Brief' },
   { id: 'flight-systems', label: 'CRUISE', phase: 'Flight Systems' },
   { id: 'flight-log', label: 'TARGET ZONE', phase: 'Flight Log' },
   { id: 'contact-tower', label: 'LANDING', phase: 'Contact Tower' },
 ];
 
 export function JetNavigator() {
   const [mouseX, setMouseX] = useState(0);
   const [currentWaypoint, setCurrentWaypoint] = useState(0);
   const [isLocked, setIsLocked] = useState(false);
   const prevWaypointRef = useRef(0);
   
   const { scrollYProgress } = useScroll();
   
   // Map scroll progress to vertical position
   const jetY = useTransform(scrollYProgress, [0, 1], [60, window.innerHeight - 120]);
   
   // Calculate current waypoint based on scroll
   useEffect(() => {
     const handleScroll = () => {
       const sections = waypoints.map(w => document.getElementById(w.id));
       const scrollPos = window.scrollY + window.innerHeight / 3;
       
       let newWaypoint = 0;
       sections.forEach((section, index) => {
         if (section && scrollPos >= section.offsetTop) {
           newWaypoint = index;
         }
       });
       
       if (newWaypoint !== prevWaypointRef.current) {
         setIsLocked(true);
         setTimeout(() => setIsLocked(false), 800);
         prevWaypointRef.current = newWaypoint;
       }
       
       setCurrentWaypoint(newWaypoint);
     };
     
     window.addEventListener('scroll', handleScroll);
     return () => window.removeEventListener('scroll', handleScroll);
   }, []);
   
   // Track mouse for banking effect
   useEffect(() => {
     const handleMouseMove = (e: MouseEvent) => {
       const x = (e.clientX / window.innerWidth - 0.5) * 2;
       setMouseX(x);
     };
     
     window.addEventListener('mousemove', handleMouseMove);
     return () => window.removeEventListener('mousemove', handleMouseMove);
   }, []);
   
   return (
     <div className="fixed left-4 md:left-8 top-0 bottom-0 z-40 pointer-events-none hidden md:flex flex-col">
       {/* Flight path line */}
       <div className="absolute left-[18px] top-16 bottom-16 w-px bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20" />
       
       {/* Waypoint markers */}
       {waypoints.slice(1).map((waypoint, index) => {
         const isActive = currentWaypoint === index + 1;
         const isPassed = currentWaypoint > index + 1;
         
         return (
           <div
             key={waypoint.id}
             className="absolute left-0 pointer-events-auto"
             style={{ top: `${15 + (index + 1) * 18}%` }}
           >
             <button
               onClick={() => {
                 document.getElementById(waypoint.id)?.scrollIntoView({ behavior: 'smooth' });
               }}
               className="flex items-center gap-3 group"
             >
               {/* Waypoint dot */}
               <div className={`relative w-[38px] h-[38px] flex items-center justify-center`}>
                 <div className={`
                   w-2 h-2 rounded-full transition-all duration-300
                   ${isActive ? 'bg-primary scale-150' : isPassed ? 'bg-primary/60' : 'bg-muted-foreground/40'}
                 `} />
                 {isActive && (
                   <motion.div
                     className="absolute inset-0 border border-primary/50 rounded-full"
                     animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                     transition={{ duration: 2, repeat: Infinity }}
                   />
                 )}
               </div>
               
               {/* Label */}
               <span className={`
                 font-display text-xs tracking-wider uppercase transition-all duration-300
                 ${isActive ? 'text-primary opacity-100' : 'text-muted-foreground/60 opacity-0 group-hover:opacity-100'}
               `}>
                 {waypoint.label}
               </span>
             </button>
           </div>
         );
       })}
       
       {/* Jet aircraft */}
       <motion.div
         className="absolute left-0"
         style={{ y: jetY }}
       >
         <motion.div
           animate={{ 
             rotateZ: mouseX * 15,
             x: mouseX * 8,
           }}
           transition={{ type: 'spring', stiffness: 100, damping: 20 }}
           className="relative"
         >
           {/* Jet silhouette */}
           <svg 
             width="38" 
             height="38" 
             viewBox="0 0 24 24" 
             className="text-primary drop-shadow-[0_0_8px_hsl(var(--sunset-orange)/0.6)]"
           >
             <path
               fill="currentColor"
               d="M12 2L8 8H4L2 12L4 12L6 16H8L10 22H14L16 16H18L20 12L22 12L20 8H16L12 2ZM12 6L14 9H10L12 6ZM8 10H16L18 12L16 14H8L6 12L8 10Z"
             />
           </svg>
           
           {/* Lock indicator */}
           <AnimatePresence>
             {isLocked && (
               <motion.div
                 initial={{ scale: 0.5, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 exit={{ scale: 1.5, opacity: 0 }}
                 className="absolute -right-2 -top-2"
               >
                 <div className="w-3 h-3 border border-accent rounded-full flex items-center justify-center">
                   <div className="w-1 h-1 bg-accent rounded-full" />
                 </div>
               </motion.div>
             )}
           </AnimatePresence>
           
           {/* Thrust trail */}
           <motion.div
             className="absolute top-full left-1/2 -translate-x-1/2 w-1 origin-top"
             style={{
               background: 'linear-gradient(to bottom, hsl(var(--sunset-orange) / 0.6), transparent)',
               height: '20px',
             }}
             animate={{
               scaleY: [1, 1.3, 1],
               opacity: [0.6, 0.8, 0.6],
             }}
             transition={{ duration: 0.3, repeat: Infinity }}
           />
         </motion.div>
       </motion.div>
       
       {/* Current waypoint HUD display */}
       <AnimatePresence mode="wait">
         <motion.div
           key={currentWaypoint}
           initial={{ opacity: 0, x: -10 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: 10 }}
           className="fixed left-16 md:left-20 bottom-8 pointer-events-none"
         >
           <div className="font-display text-xs space-y-1">
             <div className="text-muted-foreground/60 tracking-widest">
               WPT {String(currentWaypoint).padStart(2, '0')}
             </div>
             <div className="text-primary tracking-wider">
               {waypoints[currentWaypoint]?.phase}
             </div>
           </div>
         </motion.div>
       </AnimatePresence>
     </div>
   );
 }