"use client";

import { Download, FileText } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030303] py-12 px-6 border-t border-white/5 text-center">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Core Philosophy */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-widest text-white">TENZIN KALSANG</h2>
          <p className="text-secondary italic font-serif max-w-md mx-auto">
            "Growth begins where comfort ends"
          </p>
        </div>

        {/* Action Center */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="/KalsangResume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-mono text-sm"
          >
            <Download className="w-4 h-4 text-accent" />
            DOWNLOAD_RESUME
          </a>
          <a
            href="/copyright.html"
            className="flex items-center gap-2 px-6 py-3 border border-transparent rounded-lg text-secondary hover:text-white transition-all duration-300 font-mono text-sm"
          >
            <FileText className="w-4 h-4" />
            LEGAL_AND_COPYRIGHT
          </a>
        </div>

        {/* Sub-data / Easter Eggs */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-white/30">
          <p>&copy; {currentYear} ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 opacity-50 hover:opacity-100 transition-opacity duration-500 cursor-default">
            <span>[ I LOVE CAPPUCCINO & LONG SOCKS ]</span>
            <span className="hidden md:inline">[ ADHD ]</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
