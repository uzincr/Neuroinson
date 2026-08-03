import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 relative z-10 bg-[#0d1322]/60">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6">
            Moslashtirilgan <span className="text-gradient-cyan">B2B Tariflar</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Kichik biznes yoki agentligingiz hajmiga mos keluvchi obuna rejasini tanlang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter Plan */}
          <div className="bg-glass p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-cyan-400 font-bold text-sm tracking-widest uppercase mb-2">Starter</div>
              <div className="font-heading text-4xl font-extrabold text-white mb-4">$29 <span className="text-sm font-normal text-slate-400">/oy</span></div>
              <p className="text-slate-400 text-sm mb-6">Kichik bizneslar va startaplar uchun ideal starter to'plam.</p>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 100+ AI Generatsiyalar</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Brending & Logo Generator</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Asosiy SEO Audit</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 1 ta No-code Landing Page</li>
              </ul>
            </div>
            <button className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all">
              Tanlash
            </button>
          </div>

          {/* Business Plan */}
          <div className="bg-gradient-to-b from-cyan-500/20 via-indigo-600/20 to-glass p-8 rounded-3xl border-2 border-cyan-500/50 flex flex-col justify-between relative shadow-2xl glow-cyan">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider">
              Eng Ommabop
            </div>
            <div>
              <div className="text-cyan-300 font-bold text-sm tracking-widest uppercase mb-2">Pro Business</div>
              <div className="font-heading text-4xl font-extrabold text-white mb-4">$79 <span className="text-sm font-normal text-slate-400">/oy</span></div>
              <p className="text-slate-400 text-sm mb-6">Rivojlanayotgan tadbirkorlar va faol SMM guruhlar uchun.</p>
              <ul className="space-y-3 text-sm text-slate-200 mb-8">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Cheksiz AI Generatsiya</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> To'liq SEO & SMM Avtomatlashtirish</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 5 ta No-Code Sayt & Telegram Web App</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Prioritet AI Model Serveri</li>
              </ul>
            </div>
            <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold hover:opacity-90 transition-all shadow-lg shadow-cyan-500/30">
              Hozir Boshlash
            </button>
          </div>

          {/* Agency Plan */}
          <div className="bg-glass p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-purple-400 font-bold text-sm tracking-widest uppercase mb-2">Agency Enterprise</div>
              <div className="font-heading text-4xl font-extrabold text-white mb-4">$199 <span className="text-sm font-normal text-slate-400">/oy</span></div>
              <p className="text-slate-400 text-sm mb-6">Katta marketing agentliklari va korporatsiyalar uchun.</p>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400" /> Multi-team jamoa ruxsatnomasi</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400" /> White-label Whitepaper va Eksport</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400" /> Cheksiz Telegram & Web Builder</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400" /> Shaxsiy AI Menejeri & API</li>
              </ul>
            </div>
            <button className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all">
              Bog'lanish
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
