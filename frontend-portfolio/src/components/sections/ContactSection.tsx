 import { motion, useInView } from 'framer-motion';
 import { useRef, useState } from 'react';
 import { Send, MapPin, Mail, Linkedin, Github } from 'lucide-react';
 
 export function ContactSection() {
   const ref = useRef(null);
   const isInView = useInView(ref, { once: true, margin: '-100px' });
   const [formState, setFormState] = useState({
     name: '',
     email: '',
     message: '',
   });
 const [loading, setLoading] = useState(false);
const [status, setStatus] = useState<"success" | "error" | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);
  setStatus(null);

  try {
    await fetch(
      "https://script.google.com/macros/s/AKfycbx-RmIl_AWHgdiVIOGvLneLb4xhvqcTTu5cPRhgaft0u4wAbMjEQBNVM8fGU_q9H7wn/exec",
      {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          project: "Portfolio Contact",
        }).toString(),
      }
    );

    setStatus("success");
    setFormState({ name: "", email: "", message: "" });

  } catch (error) {
    setStatus("error");
  }

  setLoading(false);

  setTimeout(() => setStatus(null), 4000);
};
 
   return (
     <section
       ref={ref}
       id="contact-tower"
       className="relative py-24 md:py-32 px-4 md:px-8"
     >
       {/* Subtle top border */}
       <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
 
       <div className="max-w-6xl mx-auto">
         {/* Section header */}
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.8 }}
             className="text-center mb-12"
         >
             <div className="flex items-center justify-center gap-3 mb-4">
             <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">
               Contact Tower
             </span>
           </div>
             <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
               <span className="text-foreground/90">Request</span>{' '}
             <span className="text-gradient-sunset">Clearance</span>
           </h2>
             <p className="text-muted-foreground/80 max-w-xl mx-auto text-sm">
               Ready to embark on a new mission? Let's discuss your objectives.
           </p>
         </motion.div>
 
         <div className="grid lg:grid-cols-2 gap-12">
           {/* Contact form */}
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.8, delay: 0.2 }}
           >
             <form onSubmit={handleSubmit} className="space-y-6">
               <div>
                   <label className="font-display text-[10px] text-muted-foreground/60 uppercase tracking-wider block mb-2">
                   Callsign
                 </label>
                 <input
                   type="text"
                   value={formState.name}
                   onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                     className="w-full px-4 py-3 bg-card/50 border border-border/50 rounded focus:border-primary/50 focus:outline-none transition-colors font-body text-foreground placeholder:text-muted-foreground/50"
                   placeholder="Your name"
                 />
               </div>
 
               <div>
                   <label className="font-display text-[10px] text-muted-foreground/60 uppercase tracking-wider block mb-2">
                   Frequency
                 </label>
                 <input
                   type="email"
                   value={formState.email}
                   onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                     className="w-full px-4 py-3 bg-card/50 border border-border/50 rounded focus:border-primary/50 focus:outline-none transition-colors font-body text-foreground placeholder:text-muted-foreground/50"
                   placeholder="your@email.com"
                 />
               </div>
 
               <div>
                   <label className="font-display text-[10px] text-muted-foreground/60 uppercase tracking-wider block mb-2">
                   Transmission
                 </label>
                 <textarea
                   value={formState.message}
                   onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                     rows={4}
                     className="w-full px-4 py-3 bg-card/50 border border-border/50 rounded focus:border-primary/50 focus:outline-none transition-colors font-body text-foreground placeholder:text-muted-foreground/50 resize-none"
                   placeholder="Your message..."
                 />
               </div>
 
               <button
  type="submit"
  disabled={loading}
  className="btn-maverick w-full px-8 py-3 rounded flex items-center justify-center gap-2 text-sm font-display transition-all duration-300"
>
  {loading ? (
    <>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
      />
      Transmitting...
    </>
  ) : (
    <>
      <Send className="w-4 h-4" />
      Transmit Message
    </>
  )}
</button>
{status && (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className={`mt-4 px-4 py-3 rounded-md text-sm font-display tracking-wide border ${
      status === "success"
        ? "bg-green-500/10 text-green-400 border-green-500/30"
        : "bg-red-500/10 text-red-400 border-red-500/30"
    }`}
  >
    {status === "success"
      ? "🟢 Transmission Locked. Clearance Granted."
      : "🔴 Signal Interference Detected. Retry."}
  </motion.div>
)}
             </form>
           </motion.div>
 
           {/* Contact info */}
           <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="space-y-8"
           >
             {/* Status panel */}
               <div className="p-5 rounded-lg bg-card/30 border border-border/30">
                 <div className="flex items-center gap-2 mb-5">
                   <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                   <span className="font-display text-xs text-accent/80 uppercase tracking-wider">
                   Tower Status: Online
                 </span>
               </div>
 
               <div className="space-y-4">
                 <div className="flex items-start gap-4">
                     <MapPin className="w-4 h-4 text-primary mt-0.5" />
                   <div>
                       <p className="font-display text-[10px] text-muted-foreground/60 uppercase">Location</p>
                       <p className="text-foreground/80 text-sm">Hyderabad , India</p>
                   </div>
                 </div>
 
                 <div className="flex items-start gap-4">
                     <Mail className="w-4 h-4 text-primary mt-0.5" />
                   <div>
                       <p className="font-display text-[10px] text-muted-foreground/60 uppercase">Email</p>
                       <a href="mailto:pilot@maverick.dev" className="text-foreground/80 text-sm hover:text-primary transition-colors">
                       2310030010cse@gmail.com
                     </a>
                   </div>
                 </div>
               </div>
             </div>
 
             {/* Social links */}
               <div className="p-5 rounded-lg bg-card/30 border border-border/30">
                 <p className="font-display text-[10px] text-muted-foreground/60 uppercase tracking-wider mb-3">
                   Connect
               </p>
               <div className="flex gap-4">
                 <a
                   href="https://github.com"
                   target="_blank"
                   rel="noopener noreferrer"
                     className="p-3 bg-secondary/30 hover:bg-primary/10 rounded transition-colors group"
                 >
                     <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                 </a>
                 <a
                   href="https://linkedin.com"
                   target="_blank"
                   rel="noopener noreferrer"
                     className="p-3 bg-secondary/30 hover:bg-primary/10 rounded transition-colors group"
                 >
                     <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                 </a>
               </div>
             </div>
           </motion.div>
         </div>
       </div>
     </section>
   );
 }