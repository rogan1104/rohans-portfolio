 export function Footer() {
   return (
     <footer className="relative py-12 px-4 md:px-8 border-t border-border">
       {/* Background pattern */}
       <div className="absolute inset-0 opacity-5" style={{
         backgroundImage: 'linear-gradient(hsl(var(--hud-green) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--hud-green) / 0.3) 1px, transparent 1px)',
         backgroundSize: '30px 30px',
       }} />
 
       <div className="max-w-6xl mx-auto relative">
         <div className="flex flex-col md:flex-row items-center justify-between gap-6">
           {/* Logo */}
           <div className="flex items-center gap-3">
             <div className="w-6 h-6 relative">
               <div className="absolute inset-0 border-2 border-primary rotate-45" />
               <div className="absolute inset-1 bg-primary rotate-45" />
             </div>
             <span className="font-display text-sm font-bold tracking-wider text-foreground">
               MAVERICK
             </span>
           </div>
 
           {/* Status */}
           <div className="flex items-center gap-6 text-center md:text-left">
             <div className="flex items-center gap-2">
               <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
               <span className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                 All Systems Nominal
               </span>
             </div>
           </div>
 
           {/* Copyright */}
           <p className="font-display text-xs text-muted-foreground uppercase tracking-wider">
             © {new Date().getFullYear()} // Mission Control
           </p>
         </div>
       </div>
     </footer>
   );
 }