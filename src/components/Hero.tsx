"use client";

import { motion, Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  // Staggered animation variants for a "system boot" feel
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Ambient Terminal Glow */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      {/* Bare-Metal Hardware Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Main Execution Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          className="space-y-8"
        >
          {/* Status Indicator */}
          <motion.div variants={fadeUp} className="inline-block">
            <span className="font-mono text-accent text-xs tracking-widest uppercase px-4 py-2 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm">
              System Initialized : 0x00000000
            </span>
          </motion.div>

          {/* Name Plate */}
          <motion.h1 
            variants={fadeUp}
            className="text-6xl md:text-8xl font-black tracking-tighter text-white"
          >
            TENZIN <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-600">KALSANG</span>
          </motion.h1>

          {/* Engineering Title */}
          <motion.h2 
            variants={fadeUp}
            className="text-2xl md:text-3xl font-mono text-secondary max-w-3xl mx-auto"
          >
            Systems & Firmware Engineer
          </motion.h2>

          {/* Engineering Philosophy */}
          <motion.p 
            variants={fadeUp}
            className="text-lg text-secondary/80 max-w-2xl mx-auto leading-relaxed"
          >
            Building software from the silicon up. Specializing in bare-metal C, 
            x86 Assembly, and self-hosting monolithic kernel architecture without relying on bloated abstractions.
          </motion.p>
          
          {/* CTA Button */}
          <motion.div variants={fadeUp} className="pt-8">
             <a href="#projects" className="inline-block px-8 py-4 bg-white text-background font-bold rounded-lg hover:bg-slate-200 transition-colors duration-300 font-mono text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(255,255,255,0.1)]">
               Execute Sequence
             </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-secondary/50"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Access Memory</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
