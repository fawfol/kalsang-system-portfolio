"use client";

import { motion, Variants } from "framer-motion";
import { Cpu, Zap } from "lucide-react";

export default function About() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="about" className="py-24 px-6 relative border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="space-y-8"
        >
          <motion.div variants={fadeUp}>
            <h2 className="text-sm font-mono text-accent tracking-[0.2em] uppercase mb-4">Engineering Philosophy</h2>
            <h3 className="text-4xl font-bold text-white tracking-tight">Software should not hide the machine. It should command it.</h3>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-6 text-secondary text-lg leading-relaxed text-justify">
            <p>
              I believe in a hands-on, purist approach to systems development: build, break, learn, and grow. 
              Modern development often relies on layers of heavy, opaque abstractions that obscure the physical hardware. 
              My focus is exactly the opposite.
            </p>
            <p>
              Inspired by the raw architecture of self-hosting legacy systems, my goal is to write uncompromising, 
              memory-efficient code. Whether I am mapping physical memory via an Interrupt Descriptor Table, configuring 
              DMA ping-pong buffers, or squeezing maximum performance out of an STM32 microcontroller, I engineer 
              solutions where every instruction and clock cycle is intentional.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-6 pt-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10"><Cpu className="text-accent w-5 h-5" /></div>
              <span className="font-mono text-sm text-white">Bare-Metal Execution</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10"><Zap className="text-accent w-5 h-5" /></div>
              <span className="font-mono text-sm text-white">Zero Abstraction</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-2xl overflow-hidden group bg-[#0B0B0B]"
        >
          <img 
            src="/profile.png" 
            alt="Tenzin Kalsang" 
            className="absolute inset-0 w-full h-full object-cover z-10 filter grayscale contrast-150 brightness-75 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 transition-all duration-700"
            onError={(e) => {
              e.currentTarget.src = "https://placehold.co/800x1000/121212/22D3EE?text=Image+Not+Found";
            }}
          />

          <div className="absolute inset-0 bg-accent mix-blend-multiply z-20 opacity-60 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none" />

          <div 
            className="absolute inset-0 z-30 opacity-40 mix-blend-overlay group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)' }}
          />

          <div 
            className="absolute inset-0 z-30 opacity-20 pointer-events-none transition-opacity duration-700 group-hover:opacity-5"
            style={{ 
              backgroundImage: 'linear-gradient(to right, rgba(34, 211, 238, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.2) 1px, transparent 1px)', 
              backgroundSize: '2rem 2rem' 
            }}
          />

          {/* Hardware Frame / Border */}
          <div className="absolute inset-0 border border-white/10 group-hover:border-accent/50 rounded-2xl z-40 transition-colors duration-500 pointer-events-none" />

          {/* Terminal Readout Overlay */}
          <div className="absolute bottom-4 left-4 z-40 font-mono text-[10px] text-accent/80 flex flex-col pointer-events-none drop-shadow-md">
            <span>{'>'} USER_IDENT: LOADED</span>
            <span>{'>'} SYS_MEM: OPTIMIZED</span>
            <span className="animate-pulse">_</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
