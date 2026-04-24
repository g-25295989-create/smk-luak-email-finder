/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import EmailFinder from './components/EmailFinder';
import PasswordReset from './components/PasswordReset';
import Footer from './components/Footer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-digital-blue/30 selection:text-white relative overflow-x-hidden tech-grid">
      {/* Background Digital Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-digital-blue/10 to-transparent"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-digital-blue/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-0 w-full h-px bg-white/5"></div>
      </div>

      <Header />
      
      <main className="relative z-10">
        {/* Digital Hero Section */}
        <section className="pt-48 pb-20 px-4">
          <div className="max-w-7xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-center mb-8"
            >
              <img src="https://i.imgur.com/qACOjW1.png" alt="SMK Luak" className="h-24 w-24 object-contain brightness-110 drop-shadow-[0_10px_20px_rgba(59,130,246,0.3)]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center px-4 py-2 bg-digital-blue/10 border border-digital-blue/20 text-digital-blue text-[10px] font-black uppercase tracking-[0.4em] rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-digital-blue rounded-full mr-2 animate-pulse"></span>
              Pusat Data Digital SMK Luak
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-10 font-display"
            >
              Akses Digital <br className="hidden md:block" />
              <span className="text-digital-blue">Portal Emel</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-14 leading-relaxed font-medium tracking-wide"
            >
              Sistem carian emel DELIMa yang selamat dan modul bantuan kata laluan untuk komuniti pendidik serta pelajar SMK Luak.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <a href="#finder" className="group relative px-10 py-5 bg-digital-blue text-white font-black transition-all hover:bg-white hover:text-black rounded-xl shadow-2xl shadow-digital-blue/20 w-full sm:w-auto overflow-hidden">
                <span className="relative z-10 uppercase tracking-widest text-sm">Carian Identiti</span>
              </a>
              <a href="#reset" className="group relative px-10 py-5 bg-black text-gold border border-gold/40 font-black transition-all hover:border-gold hover:bg-gold/5 text-gold rounded-xl w-full sm:w-auto">
                <span className="relative z-10 uppercase tracking-widest text-sm">Bantuan Kata Laluan</span>
              </a>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 px-4 pb-40">
           <EmailFinder />
           <PasswordReset />
        </div>
      </main>

      <Footer />
    </div>
  );
}
