"use client";

import { motion, Variants } from "framer-motion";
import { Terminal, Cpu, HardDrive, Activity, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };
  
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="space-y-4"
        >
          <h2 className="text-sm font-mono text-accent tracking-[0.2em] uppercase">Architecture & Systems</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Bare-Metal Deployments.</h3>
          <p className="text-secondary max-w-2xl text-lg">
            Engineering uncompromising software from the silicon up. Bypassing abstractions to directly interface with hardware, memory, and processors.
          </p>
        </motion.div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          
          {/* CROWN JEWEL: KalsangOS */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="md:col-span-2 md:row-span-2 glass-panel rounded-2xl p-8 relative overflow-hidden group border border-border hover:border-accent/50 transition-colors duration-500 flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-accent/20 transition-all duration-700" />
            
            <div className="relative z-10 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <Terminal className="w-8 h-8 text-accent" />
                  
                  {/* Documentation & Source Links */}
                  <div className="flex gap-3">
                    <a href="/KalsangOS_Doc.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-secondary hover:text-white hover:border-accent/50 transition-all duration-300 font-mono text-xs">
                      <FileText className="w-4 h-4 text-accent" /> DOCS (PDF)
                    </a>
                    <a href="https://github.com/fawfol/myos" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-secondary hover:text-white hover:border-accent/50 transition-all duration-300 font-mono text-xs">
                      <FaGithub className="w-4 h-4" /> SOURCE
                    </a>
                  </div>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-3">KalsangOS</h4>
                  <p className="text-secondary leading-relaxed max-w-lg">
                    A self-hosting 32-bit x86 monolithic kernel built completely from scratch. 
                    Inspired by uncompromising bare-metal architecture, featuring a custom C library, 
                    Interrupt Descriptor Table (IDT), dynamic paging, and a VFS/FAT32 stack. Multiboot-compliant via GRUB.
                  </p>
                </div>
              </div>

              <div className="bg-[#050505] border border-white/10 rounded-lg p-5 font-mono text-sm text-secondary shadow-inner mt-6 hidden md:block">
                <div className="flex gap-2 mb-4 border-b border-white/5 pb-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                </div>
                <div className="space-y-1 opacity-80">
                  <p><span className="text-green-400">root@kalsang-sys:~$</span> make run</p>
                  <p className="text-slate-400">Loading GRUB multiboot configuration...</p>
                  <p className="text-cyan-400">[ OK ] Initialized Interrupt Descriptor Table (IDT)</p>
                  <p className="text-cyan-400">[ OK ] Custom libc linked successfully</p>
                  <p className="text-white mt-2 animate-pulse">_</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {['Bare-metal C', 'x86 Assembly', 'Kernel Dev', 'QEMU/Bochs', 'OS Dev'].map(tag => (
                  <span key={tag} className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/*RTOS Audio Synthesizer */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="glass-panel rounded-2xl p-8 flex flex-col justify-between group hover:border-accent/30 transition-colors duration-500"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <Activity className="w-7 h-7 text-white" />
                
                <div className="flex items-center gap-4">
				  <a href="/RTOS_Audio_Doc.pdf" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors" title="View PDF Docs">
                  <FileText className="w-5 h-5" />
                </a>
				  <a href="https://github.com/fawfol/STM32-Audio-Player-Mp3.git" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors" title="Source Code">
					<FaGithub className="w-5 h-5" />
				  </a>
				</div>
              </div>
              <h4 className="text-xl font-bold text-white">RTOS Audio Synthesizer</h4>
              <p className="text-secondary text-sm leading-relaxed">
                Synthesized 44.1kHz PCM audio on-the-fly using an STM32F407. Streamed audio using I2S and DMA ping-pong buffers with FreeRTOS.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">STM32F407</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">Bare-Metal C</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">ARM Cortex M4</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">ES8388 DAC/ADC</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">I2S/I2C/DMA</span>
            </div>
          </motion.div>

          {/*Standalone STM32 Console */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="glass-panel rounded-2xl p-8 flex flex-col justify-between group hover:border-accent/30 transition-colors duration-500"
          >
            <div className="space-y-4">
               <div className="flex justify-between items-start">
                <Cpu className="w-7 h-7 text-white" />
                <div className="flex items-center gap-4">
				  <a href="/STM32_Console_Doc.pdf" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors" title="View PDF Docs">
					<FileText className="w-5 h-5" />
				  </a>
				  <a href="https://github.com/fawfol/STM32-HandHeld-Gaming-console.git" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors" title="Source Code">
					<FaGithub className="w-5 h-5" />
				  </a>
				</div>
              </div>
              <h4 className="text-xl font-bold text-white">Standalone STM32 Game Console</h4>
              <p className="text-secondary text-sm leading-relaxed">
                Programmed bare-metal C frame buffers to drive a 60FPS OLED via I2C/SPI with debounced hardware interrupts.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">STM32F103C8T6</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">ARM Cortex M3</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">Bare-Metal C</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">I2C/SPI</span>
            </div>
          </motion.div>

          {/* x86 Bootloader */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="glass-panel rounded-2xl p-8 flex flex-col justify-between group hover:border-accent/30 transition-colors duration-500"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <HardDrive className="w-7 h-7 text-white" />
                <a href="https://github.com/fawfol/bootloader.git" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors" title="Source Code">
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
              <h4 className="text-xl font-bold text-white">Custom x86 Bootloader</h4>
              <p className="text-secondary text-sm leading-relaxed">
                Engineered a low-level bootloader interacting directly with BIOS interrupts and transitioned into 32-bit protected mode.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">x86 Assembly</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">Qemu</span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-300">BIOS</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
