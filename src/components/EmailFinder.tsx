import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Papa from 'papaparse';
import { Search, Mail, User, CreditCard, Loader2, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const DATA_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQG9d03bKI-N9C3IEtO3atX2vmQBty1rcgKPqSZy238JuqosgPCbVaWTswtXsAnWMgydfeImUuef1Ac/pub?output=csv";

interface StudentData {
  nama: string;
  ic: string;
  email: string;
}

export default function EmailFinder() {
  const [ic, setIc] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<StudentData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rawRows, setRawRows] = useState<any[]>([]);

  // Fetch data on mount to make search local and fast
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(DATA_URL);
        const csvText = await response.text();
        Papa.parse(csvText, {
          header: false,
          skipEmptyLines: true,
          complete: (results) => {
            // First row might be header
            setRawRows(results.data);
          },
        });
      } catch (err) {
        console.error("Failed to fetch data:", err);
      }
    };
    fetchData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    // Simulate network delay for better UX feel
    setTimeout(() => {
      const normalizedIc = ic.replace(/[^0-9]/g, "");
      const normalizedName = name.trim().toUpperCase();

      if (!normalizedIc || !normalizedName) {
        setError("Sila isi semua maklumat.");
        setIsLoading(false);
        return;
      }

      // Find in rawRows
      // We assume columns: Nama, IC, Email (this needs verification vs actual sheet structure)
      // Since we don't know the column order exactly, we'll try to find any column matching the pattern
      
      const found = rawRows.find(row => {
        const rowString = JSON.stringify(row).toUpperCase();
        const hasName = rowString.includes(normalizedName);
        const hasIc = row.some((col: any) => String(col).replace(/[^0-9]/g, "") === normalizedIc);
        return hasName && hasIc;
      });

      if (found) {
        // Try to identify email column (usually contains '@')
        const email = found.find((col: any) => String(col).includes("@"));
        const studentName = found.find((col: any) => String(col).toUpperCase().includes(normalizedName));
        const studentIc = found.find((col: any) => String(col).replace(/[^0-9]/g, "") === normalizedIc);

        setResult({
          nama: studentName || normalizedName,
          ic: studentIc || normalizedIc,
          email: email || "Emel tidak dijumpai dalam rekod"
        });
      } else {
        setError("Maaf, maklumat tidak dijumpai. Sila pastikan Nama dan No. IC adalah betul.");
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <section id="finder" className="py-24 px-4">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Cari Emel Pelajar</h2>
          <p className="text-gray-500">Gunakan No. Kad Pengenalan dan Nama Penuh anda untuk mendapatkan alamat emel sekolah (@moe-dl.edu.my).</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="digital-card p-10 border-t-4 border-t-digital-blue shadow-[0_0_50px_rgba(59,130,246,0.1)] rounded-3xl"
        >
          <div className="absolute top-0 right-0 p-5 font-display text-[10px] text-white/10 font-black tracking-[0.3em]">
            SRC_NODE: SEARCH_LX
          </div>
          
          <div className="mb-10 text-center relative">
            <div className="w-20 h-20 bg-digital-blue/10 border border-digital-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]">
               <Search className="w-8 h-8 text-digital-blue" />
            </div>
            <h2 className="text-3xl font-black text-white font-display tracking-tight uppercase">Semakan Emel</h2>
            <p className="text-white/30 text-sm mt-3 px-6 uppercase tracking-widest font-black leading-relaxed">Sila sahkan kelayakan akses digital anda</p>
          </div>

          <form onSubmit={handleSearch} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black tracking-[0.3em] text-digital-blue uppercase ml-1 block">
                No. Kad Pengenalan
              </label>
              <div className="relative group">
                <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/10 group-focus-within:text-digital-blue transition-colors" />
                <input
                  type="text"
                  value={ic}
                  onChange={(e) => setIc(e.target.value)}
                  placeholder="DIGIT SAHAJA: 050101XXXXXXXX"
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 text-white placeholder-white/5 focus:outline-none focus:bg-white/10 focus:border-digital-blue/40 transition-all font-display text-sm tracking-widest rounded-2xl"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black tracking-[0.3em] text-digital-blue uppercase ml-1 block">
                Nama Penuh
              </label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/10 group-focus-within:text-digital-blue transition-colors" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="SILA ISI NAMA PENUH ANDA"
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 text-white placeholder-white/5 focus:outline-none focus:bg-white/10 focus:border-digital-blue/40 transition-all font-display text-sm tracking-widest uppercase rounded-2xl"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full py-6 bg-digital-blue hover:bg-white text-white hover:text-black font-black transition-all shadow-2xl shadow-digital-blue/30 rounded-2xl flex items-center justify-center gap-4 uppercase tracking-[0.3em] text-sm group",
                isLoading && "opacity-50 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Mengesahkan...
                </>
              ) : (
                <>
                  <Search className="h-5 w-5" />
                  Mula Semakan
                </>
              )}
            </button>
          </form>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mt-8 p-6 bg-red-500/10 text-red-400 border border-red-500/20 rounded-2xl flex items-start gap-4 font-black uppercase text-[10px] tracking-widest leading-relaxed"
              >
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <p>{error}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Result UI */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-8 bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4">
                 <button onClick={() => setResult(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white">
                    <X className="h-5 w-5" />
                 </button>
              </div>
              <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Mail className="h-48 w-48" />
              </div>
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-emerald-300" />
                  </div>
                  <span className="font-semibold text-blue-100 uppercase tracking-widest text-xs">Maklumat Dijumpai!</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Nama Pelajar</p>
                    <p className="text-xl font-bold">{result.nama}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Alamat Emel</p>
                    <div className="flex items-center gap-3">
                      <p className="text-2xl font-mono tracking-tight break-all border-b-2 border-white/30 pb-1">{result.email}</p>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(result.email);
                          alert("Emel telah disalin!");
                        }}
                        className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-xs font-bold"
                      >
                        SALIN
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 text-blue-100/60 text-xs">
                  Sila gunakan emel ini untuk log masuk ke portal Digital Educational Learning Initiative Malaysia (DELIMa).
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
