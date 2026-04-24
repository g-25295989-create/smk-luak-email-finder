export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h3 className="font-display font-bold text-xl text-white tracking-tighter uppercase italic">SMK LUAK <span className="text-digital-blue">MIRI</span></h3>
            <p className="text-[10px] text-white/20 uppercase tracking-[0.5rem] mt-2 font-black leading-none">Keunggulan Digital SMK Luak</p>
          </div>
          
          <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.25em] text-white/30">
            <a href="https://www.moe.gov.my" target="_blank" rel="noopener noreferrer" className="hover:text-digital-blue transition-colors">Portal MOE</a>
            <a href="https://delima.moe-dl.edu.my" target="_blank" rel="noopener noreferrer" className="hover:text-digital-blue transition-colors">Digital DELIMa</a>
          </div>
          
          <div className="text-[10px] text-gold/30 font-black uppercase tracking-widest border-l border-white/10 pl-8 h-10 flex items-center">
            &copy; {new Date().getFullYear()} SMK_LUAK.OS
          </div>
        </div>
      </div>
    </footer>
  );
}
