import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-5"
          >
            <div className="bg-digital-blue/10 border border-digital-blue/20 p-1 rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.3)] overflow-hidden">
              <img src="https://i.imgur.com/qACOjW1.png" alt="SMK Luak Logo" className="h-10 w-10 object-contain" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl tracking-tighter text-white uppercase">
                SMK <span className="text-digital-blue">LUAK</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mt-0.5">
                Digital Comm Unit
              </p>
            </div>
          </motion.div>
          
          <nav className="hidden sm:flex items-center gap-10">
            <a href="#finder" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-digital-blue transition-colors">Semak Portal</a>
            <a href="#reset" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-digital-blue transition-colors">Bantuan ID</a>
            <div className="h-6 w-px bg-white/10 mx-2"></div>
            <div className="flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full group cursor-default">
               <span className="w-1.5 h-1.5 bg-digital-blue rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,1)]"></span>
               <span className="text-[9px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">Sistem Stabil</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
