import React from 'react';

export default function MarketMetrics() {
  return (
    <section id="market" className="py-12 border-y border-white/10 bg-[#0d1322]/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-heading text-4xl font-extrabold text-white mb-1">$120M+</div>
            <div className="text-sm text-cyan-400 font-semibold">Bozor Hajmi (TAM)</div>
            <div className="text-xs text-slate-400 mt-1">600,000+ KOB Bizneslar</div>
          </div>
          <div>
            <div className="font-heading text-4xl font-extrabold text-cyan-400 mb-1">$25M+</div>
            <div className="text-sm text-indigo-400 font-semibold">Qamrov Maydoni (SAM)</div>
            <div className="text-xs text-slate-400 mt-1">150,000+ O'zbekiston KOB</div>
          </div>
          <div>
            <div className="font-heading text-4xl font-extrabold text-indigo-400 mb-1">10x</div>
            <div className="text-sm text-purple-400 font-semibold">Tezkor Generatsiya</div>
            <div className="text-xs text-slate-400 mt-1">SEO, SMM va Brending</div>
          </div>
          <div>
            <div className="font-heading text-4xl font-extrabold text-purple-400 mb-1">100%</div>
            <div className="text-sm text-emerald-400 font-semibold">O'zbek Tili</div>
            <div className="text-xs text-slate-400 mt-1">Tabiiy AI buyruqlar</div>
          </div>
        </div>
      </div>
    </section>
  );
}
