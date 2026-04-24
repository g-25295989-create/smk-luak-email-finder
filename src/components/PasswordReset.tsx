import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, GraduationCap, Mail, Loader2, CheckCircle2, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const CLASSES = [
  "1 AMANAH", "1 BESTARI", "1 AZAM", "1 BIJAK", "1 CERDIK", "1 DEDIKASI", "1 ELOK",
  "2 AMANAH", "2 BESTARI", "2 AZAM", "2 BIJAK", "2 CERDIK", "2 DEDIKASI",
  "3 AMANAH", "3 BESTARI", "3 AZAM", "3 BIJAK", "3 CERDIK", "3 DEDIKASI",
  "4 AMANAH", "4 BESTARI", "4 AZAM", "4 BIJAK", "4 CERDIK", "4 DEDIKASI",
  "5 AMANAH", "5 BESTARI", "5 AZAM", "5 BIJAK", "5 CERDIK", "5 DEDIKASI",
  "PERALIHAN"
].sort();

export default function PasswordReset() {
  const [formData, setFormData] = useState({
    name: "",
    kelas: "",
    email: ""
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.kelas || !formData.email) {
      setErrorMessage("Sila isi semua bahagian borang.");
      setStatus('error');
      return;
    }

    setStatus('loading');
    
    // The Google Apps Script Web App URL
    const scriptUrl = "https://script.google.com/macros/s/AKfycbz15qgPHpHQckwQ9E-FGvqPj7N4OqJTI9u5SNE5xyz8touKxHv7zLvzV5Vd-h2lHtBo1Q/exec";

    try {
      // We use a simple fetch with text/plain to avoid CORS preflight issues with Apps Script
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(formData),
      });

      // Since we use 'no-cors', we assume it worked if no exception is thrown
      setStatus('success');
      setFormData({ name: "", kelas: "", email: "" });
    } catch (err) {
      console.error("Submission failed:", err);
      setErrorMessage("Gagal menghantar permohonation. Sila cuba lagi atau hubungi guru.");
      setStatus('error');
    }
  };

  return (
    <section id="reset" className="py-24 px-4">
      <div className="max-w-xl mx-auto">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="digital-card p-12 shadow-[0_0_50px_rgba(34,197,94,0.1)] border-t-4 border-t-emerald-500 text-center rounded-3xl"
          >
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-400/30">
              <CheckCircle2 className="h-10 w-10 text-emerald-400" />
            </div>
            <h3 className="text-3xl font-black text-white font-display tracking-tight uppercase mb-4">Signal Sent</h3>
            <p className="text-white/30 mb-10 uppercase tracking-widest text-xs font-black leading-relaxed">Permohonan anda telah berjaya dihantar. Kata laluan yang baru akan di hantar kepada Emel anda.</p>
            <button
              onClick={() => setStatus('idle')}
              className="px-10 py-4 bg-white/5 hover:bg-white/10 text-white font-black border border-white/10 transition-colors uppercase tracking-[0.2em] text-xs rounded-xl"
            >
              Reset Borang
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="digital-card p-10 border-t-4 border-t-gold shadow-[0_0_50px_rgba(255,215,0,0.1)] rounded-3xl"
          >
            <div className="absolute top-0 right-0 p-5 font-display text-[10px] text-white/10 font-black tracking-[0.3em]">
              MOD_TYPE: PASS_REC
            </div>

            <div className="mb-10 text-center relative">
              <div className="w-20 h-20 bg-gold/10 border border-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-6">
                <Mail className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-3xl font-black text-white font-display tracking-tight uppercase">LUPA KATA LALUAN</h2>
              <p className="text-white/30 text-sm mt-3 px-6 uppercase tracking-widest font-black leading-relaxed">Penetapan semula kunci sistem</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase ml-1 block">
                    Nama Penuh
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value.toUpperCase() })}
                    placeholder="NAMA PENUH"
                    className="w-full px-6 py-5 bg-white/5 border border-white/10 text-white placeholder-white/5 focus:outline-none focus:bg-white/10 focus:border-gold/40 transition-all font-display text-sm tracking-widest uppercase rounded-2xl"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase ml-1 block">
                    Kelas
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.kelas}
                      onChange={(e) => setFormData({ ...formData, kelas: e.target.value })}
                      className="w-full px-6 py-5 bg-[#0a0a0a] border border-white/10 text-white focus:outline-none focus:border-gold/40 transition-all appearance-none font-display text-xs tracking-widest uppercase rounded-2xl"
                    >
                      <option value="" disabled className="bg-black">Pilih Kelas</option>
                      {CLASSES.map((cls) => (
                        <option key={cls} value={cls} className="bg-black">{cls}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/10 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase ml-1 block">
                  Alamat Emel [Peribadi]
                </label>
                <input
                  type="email"
                  required
                  placeholder="abc123@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-6 py-5 bg-white/5 border border-white/10 text-white placeholder-white/5 focus:outline-none focus:bg-white/10 focus:border-gold/40 transition-all font-display text-sm tracking-widest uppercase rounded-2xl"
                />
              </div>

              {status === 'error' && (
                <div className="p-6 bg-red-500/10 text-red-400 border border-red-500/20 font-black uppercase text-[10px] tracking-[0.2em] leading-relaxed rounded-2xl text-center">
                  [SYSTEM_ERROR]: {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className={cn(
                  "w-full py-6 bg-black border border-gold text-gold hover:bg-gold hover:text-black font-black transition-all shadow-2xl shadow-gold/10 flex items-center justify-center gap-4 uppercase tracking-[0.3em] text-sm rounded-2xl group",
                  status === 'loading' && "opacity-50 cursor-not-allowed"
                )}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Transmitting...
                  </>
                ) : (
                  <>
                    <Mail className="h-5 w-5" />
                    Hantar Bantuan
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}
      </div>
    </section>
  );
}
