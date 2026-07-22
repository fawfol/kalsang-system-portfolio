"use client";

import { motion, Variants } from "framer-motion";

const skillsData = [
  {
    category: "Firmware & Hardware",
    skills: ["C", "C++", "x86 Assembly", "ARM Cortex-M", "Verilog", "UART", "CAN", "SPI", "I2C"]
  },
  {
    category: "Systems Architecture",
    skills: ["Custom OS", "Bootloaders", "Memory Management", "Bare-Metal Programming", "RTOS", "Linux Subsystems", "Interrupt Handler"]
  },
  {
    category: "Tools & Environments",
    skills: ["STM32", "QEMU", "Bochs", "Git", "Linux", "GDB", "Make"]
  }
];

export default function Skills() {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="skills" className="py-24 px-6 relative bg-background">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16 text-center">
          <h2 className="text-sm font-mono text-accent tracking-[0.2em] uppercase mb-4">Technical Stack</h2>
          <h3 className="text-3xl font-bold text-white tracking-tight">Core Competencies</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((group, idx) => (
            <motion.div 
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={container}
              className="glass-panel p-8 rounded-xl border border-white/5"
            >
              <h4 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4 inline-block w-full">
                {group.category}
              </h4>
              <ul className="space-y-3 font-mono text-sm">
                {group.skills.map((skill, i) => (
                  <motion.li 
                    key={i} 
                    variants={item}
                    className="flex items-center text-secondary hover:text-accent transition-colors duration-300"
                  >
                    <span className="text-accent mr-3">›</span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
