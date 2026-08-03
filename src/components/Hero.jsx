import React from 'react';
import { Sparkles, ArrowRight, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-28 px-6">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs md:text-sm font-semibold mb-8">
          <Award className="w-4 h-4 text-cyan-400" />
          <span>President Tech Awards Nominate loyihasi — All-in-One AI Ekotizim</span>
        </div>

        <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.15] mb-8">
          Sun'iy Intellekt Bilan Biznesingizni <br />
          <span className="text-gradient-cyan">To'liq Avtomatlashtiring</span>
        </h1>

        <p className="max-w-3xl mx-auto text-slate-400 text-lg md:text-xl leading-relaxed mb-10">
          Neuroinson AI — o'zbek tilidagi oddiy buyruqlar orqali brending, SEO audit, SMM strategiyalar hamda No-code veb-saytlarni daqiqalar ichida yaratuvchi universal AI platforma.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-lg shadow-xl shadow-cyan-500/25 hover:scale-105 transition-transform flex items-center justify-center gap-3">
            <Sparkles className="w-5 h-5" /> Tizimni Boshlash <ArrowRight className="w-5 h-5" />
          </button>
          <a href="#simulator" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-glass text-slate-200 font-semibold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            AI Demoni Sinash
          </a>
        </div>
      </div>
    </section>
  );
}
