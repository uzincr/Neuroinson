import React from 'react';
import { BrainCircuit } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-[#070a12]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <BrainCircuit className="w-6 h-6 text-cyan-400" />
          <span className="font-heading font-bold text-xl text-white">Neuroinson.AI</span>
        </div>
        <p className="text-xs text-slate-500">
          © 2026 Neuroinson AI. President Tech Awards Nominee. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
}
