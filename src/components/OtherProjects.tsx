"use client";

import { motion, Variants } from "framer-motion";
import { FolderGit2, ArrowUpRight } from "lucide-react";

const otherProjects = [
  {
    title: "EN to Tibetan Transliterator",
    description: "A transliteration engine designed to lower the typing barrier for the Tibetan language. Converts phonetics to script to encourage native language use in digital spaces.",
    tags: ["Java", "Python", "NLP", "Gradio"],
    sourceUrl: "https://github.com/Epstien/English-to-Tibetan-Transliterator.git"
  },
  {
    title: "TOTP Cryptography Protocol",
    description: "An experimental time-based encryption protocol concept mimicking TOTP. Explores zero-shared-key ephemeral communications and AES implementation.",
    tags: ["Java", "AES", "Cryptography"],
    sourceUrl: "https://github.com/fawfol/TOTP-Cryptography.git"
  },
  {
    title: "Duogram App",
    description: "A private, real-time communication platform built for Android. Features secure media sharing, user authentication, and live state management.",
    tags: ["React Native", "Firebase", "Android"],
    sourceUrl: "https://github.com/fawfol/DUOGRAM"
  },
  {
    title: "PhaserJS Game Architecture",
    description: "Physics-based platforming (Fling) and multiplayer web games (VaryBrawl). Built to master complex game loop logic, collision math, and state synchronization.",
    tags: ["PhaserJS 3", "JavaScript", "Game Dev"],
    sourceUrl: "https://github.com/fawfol/Fling"
  }
];

export default function OtherProjects() {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="py-16 px-6 relative bg-background border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-12">
          <h2 className="text-sm font-mono text-accent tracking-[0.2em] uppercase mb-2">Supplementary Archives</h2>
          <h3 className="text-2xl font-bold text-white tracking-tight">High-Level & Full-Stack Projects</h3>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={container}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {otherProjects.map((project, idx) => (
            <motion.div 
              key={idx}
              variants={item}
              className="glass-panel p-6 rounded-xl border border-white/5 group hover:border-white/20 transition-colors duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <FolderGit2 className="w-6 h-6 text-secondary group-hover:text-white transition-colors" />
                  <a 
                    href={project.sourceUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-secondary hover:text-accent transition-colors"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">{project.title}</h4>
                  <p className="text-secondary text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/5 rounded text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
