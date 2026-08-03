import React, { useState } from 'react';
import { Bot, Zap, Sparkles } from 'lucide-react';

export default function AiSimulator() {
  const [promptText, setPromptText] = useState('O\'zbekiston bo\'ylab tezkor kuryerlik xizmati uchun brending va SEO kontent tuzib ber');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState('');

  const handleSimulate = () => {
    setIsGenerating(true);
    setGeneratedOutput('');
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedOutput(`✨ NEUROINSON AI AVTOMATLASHTIRILGAN NATIJA:
---------------------------------------------
📌 BREND LOGO: Geometric Speed Arrow + Cyan Gradient
📌 SLOGAN: "Tezkorlik — Bizning Kafolatimiz!"
📌 SEO AUDIT: H1/H2 optimallashtirildi. Kalit so'zlar: 'tezkor kuryer', 'toshkent kuryerlik'
📌 SMM PLAN: 7 kunlik avtomatlashtirilgan Instagram reel/post rejalari va kopirayting yaratildi.`);
    }, 1000);
  };

  return (
    <section id="simulator" className="py-20 px-6 relative z-10 bg-[#0d1322]/80">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Neuroinson AI Generatorini Sinab Ko'ring
          </h2>
          <p className="text-slate-400 text-lg">O'zbekcha oddiy so'rov kiriting va sun'iy intellekt natijalarini darhol oling.</p>
        </div>

        <div className="bg-glass rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col gap-4">
            <label className="text-sm font-semibold text-cyan-300 flex items-center gap-2">
              <Bot className="w-4 h-4" /> AI Buyruq (Prompt)
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                value={promptText} 
                onChange={(e) => setPromptText(e.target.value)}
                className="flex-1 bg-[#090d16] border border-white/15 rounded-xl px-5 py-3.5 text-slate-200 focus:outline-none focus:border-cyan-400 font-mono text-sm"
                placeholder="Masalan: Kafe uchun brending va instagram postlar tayyorla..."
              />
              <button 
                onClick={handleSimulate}
                disabled={isGenerating}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
              >
                {isGenerating ? <Zap className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                {isGenerating ? 'Generatsiya...' : 'AI Generatsiya'}
              </button>
            </div>

            {generatedOutput && (
              <div className="mt-6 p-5 rounded-2xl bg-[#090d16] border border-cyan-500/30 text-emerald-400 font-mono text-xs md:text-sm whitespace-pre-line leading-relaxed shadow-inner">
                {generatedOutput}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
