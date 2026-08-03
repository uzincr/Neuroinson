import React from 'react';
import { BrainCircuit } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0b0f19]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[2px] shadow-lg shadow-cyan-500/20">
            <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
              <BrainCircuit className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <span className="font-heading font-bold text-2xl tracking-tight text-white">
            Neuroinson<span className="text-cyan-400">.AI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-cyan-400 transition-colors">Imkoniyatlar</a>
          <a href="#simulator" className="hover:text-cyan-400 transition-colors">AI Demo</a>
          <a href="#market" className="hover:text-cyan-400 transition-colors">Bozor & Stat</a>
          <a href="#pricing" className="hover:text-cyan-400 transition-colors">Tariflar</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:inline-flex px-5 py-2.5 rounded-xl bg-glass text-sm font-semibold hover:bg-white/10 transition-all border border-white/10">
            Kirish
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white text-sm font-bold shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-all">
            Sinab Ko'rish
          </button>
        </div>
      </div>
    </nav>
  );
}
