"use client";

import { motion, Variants } from "framer-motion";
import { Send, TerminalSquare } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Contact() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const inputClasses = "w-full bg-transparent border-b border-white/20 pb-3 text-white focus:outline-none focus:border-accent transition-colors duration-300 font-mono text-sm placeholder:text-white/30";
  
  return (
    <section id="contact" className="py-24 px-6 relative bg-[#050505] border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Terminal Output / Socials */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
            className="space-y-10"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-sm font-mono text-accent tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <TerminalSquare className="w-4 h-4" /> root@contact
              </h2>
              <h3 className="text-4xl font-bold text-white tracking-tight">Initiate Connection.</h3>
              <p className="text-secondary mt-4 leading-relaxed">
                Currently open for new opportunities. Whether it's a bare-metal architecture project, firmware engineering role, or a complex system challenge—let's execute.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4 font-mono text-sm">
               <div className="flex items-center gap-4 text-secondary hover:text-white transition-colors duration-300">
                  <span className="text-accent">›</span> kalsangkalsan5@gmail.com
               </div>
               <div className="flex items-center gap-4 text-secondary hover:text-white transition-colors duration-300">
                  <span className="text-accent">›</span> 
               </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex gap-4 pt-4">
              {[
                { icon: FaGithub, href: "https://github.com/fawfol" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/tenzin-kalsang-090985285/" },
                { icon: FaTwitter, href: "https://x.com/Hilarious_Monke" },
              ].map((Social, idx) => (
                <a 
                  key={idx}
                  href={Social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-secondary hover:text-accent hover:border-accent/50 transition-all duration-300 flex items-center justify-center"
                >
                  <Social.icon className="w-5 h-5" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: The Command Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="glass-panel p-8 rounded-2xl border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[80px] rounded-full pointer-events-none" />
            
            <form action="https://formspree.io/f/mldebeze" method="POST" className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <input type="text" name="first-name" placeholder="FIRST_NAME" required className={inputClasses} />
                </div>
                <div>
                  <input type="text" name="last-name" placeholder="LAST_NAME" required className={inputClasses} />
                </div>
              </div>
              
              <div>
                <input type="email" name="email" placeholder="EMAIL_ADDRESS" required className={inputClasses} />
              </div>

              <div>
                <textarea 
                  name="message" 
                  rows={4} 
                  placeholder="PAYLOAD // Write your message here..." 
                  required 
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-white text-background font-bold font-mono text-sm tracking-widest uppercase hover:bg-accent transition-colors duration-300 flex items-center justify-center gap-3"
              >
                Transmit <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
