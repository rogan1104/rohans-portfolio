 import { createContext, useContext, useState, ReactNode } from 'react';
 import { motion } from 'framer-motion';
 
 type Mode = 'combat' | 'cruise';
 
 interface ExperienceModeContextType {
   mode: Mode;
   toggleMode: () => void;
 }
 
 const ExperienceModeContext = createContext<ExperienceModeContextType | undefined>(undefined);
 
 export function useExperienceMode() {
   const context = useContext(ExperienceModeContext);
   if (!context) {
     throw new Error('useExperienceMode must be used within ExperienceModeProvider');
   }
   return context;
 }
 
 export function ExperienceModeProvider({ children }: { children: ReactNode }) {
   const [mode, setMode] = useState<Mode>('cruise');
   
   const toggleMode = () => {
     setMode(prev => prev === 'combat' ? 'cruise' : 'combat');
   };
   
   return (
     <ExperienceModeContext.Provider value={{ mode, toggleMode }}>
       <div className={mode === 'cruise' ? 'cruise-mode' : ''}>
         {children}
       </div>
     </ExperienceModeContext.Provider>
   );
 }
 
 export function ExperienceModeToggle() {
   const { mode, toggleMode } = useExperienceMode();
   
   return (
     <motion.button
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       transition={{ delay: 1.5 }}
       onClick={toggleMode}
       className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-4 py-2 rounded bg-card/80 backdrop-blur-sm border border-border hover:border-primary/50 transition-colors group"
     >
       <div className="relative w-10 h-5 rounded-full bg-secondary">
         <motion.div
           className="absolute top-0.5 w-4 h-4 rounded-full"
           animate={{
             left: mode === 'combat' ? '2px' : '22px',
             backgroundColor: mode === 'combat' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
           }}
           transition={{ type: 'spring', stiffness: 300, damping: 25 }}
         />
       </div>
       <span className="font-display text-xs tracking-wider uppercase text-muted-foreground group-hover:text-foreground transition-colors">
         {mode === 'combat' ? 'Combat' : 'Cruise'}
       </span>
     </motion.button>
   );
 }