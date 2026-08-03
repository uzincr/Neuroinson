import React, { useState } from 'react';
import { 
  Sparkles, 
  BrainCircuit, 
  Search, 
  Share2, 
  Code2, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  TrendingUp, 
  Zap, 
  Bot, 
  Globe, 
  Award,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('branding');
  const [promptText, setPromptText] = useState('O\'zbekiston bo\'ylab tezkor yetkazib berish xizmati uchun brending va SEO kontent tuzib ber');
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
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 relative overflow-hidden">
      {/* Glow ambient background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-cyan-600/20 via-purple-600/20 to-blue-600/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-[800px] right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] pointer-events-none rounded-full" />

      {/* Header / Navbar */}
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

      {/* Hero Section */}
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

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8 border-t border-white/10">
            <div>
              <div className="font-heading text-3xl font-bold text-white">600K+</div>
              <div className="text-xs text-slate-400 mt-1">Potensial Bizneslar (TAM)</div>
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-cyan-400">10x</div>
              <div className="text-xs text-slate-400 mt-1">Tezroq Brending & SEO</div>
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-indigo-400">100%</div>
              <div className="text-xs text-slate-400 mt-1">O'zbek Tili Qo'llab-quvvatlovi</div>
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-purple-400">0 Kod</div>
              <div className="text-xs text-slate-400 mt-1">No-code Veb Sayt Builder</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Interactive Simulator */}
      <section id="simulator" className="py-20 px-6 relative z-10 bg-[#0d1322]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
              Neuroinson AI Generatorini Sinab Ko'ring
            </h2>
            <p className="text-slate-400 text-lg">O'zbekcha oddiy so'rov kiriting va sun'iy intellekt natjalarini darhol oling.</p>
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

      {/* Core Ecosystem Modules */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6">
              Barchasi-Birda <span className="text-gradient-cyan">AI Modullari</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Kompaniyangiz marketing, dizayn va IT jarayonlarini bitta platformada birlashtiring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-glass p-8 rounded-3xl border border-white/10 hover:border-cyan-500/40 transition-all group hover:-translate-y-2">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                <BrainCircuit className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-3">Professional Brending</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Logotip, brend identikasi, ranglar palitrasi va korporativ uslub qo'llanmalarini daqiqalar ichida yarating.
              </p>
            </div>

            <div className="bg-glass p-8 rounded-3xl border border-white/10 hover:border-indigo-500/40 transition-all group hover:-translate-y-2">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-3">SEO Audit & Optimallash</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Google va Yandex uchun kalit so'zlar tahlili, meta-teglar hamda avtomatik semantik maqola generatsiyasi.
              </p>
            </div>

            <div className="bg-glass p-8 rounded-3xl border border-white/10 hover:border-purple-500/40 transition-all group hover:-translate-y-2">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <Share2 className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-3">SMM Avtomatlashtirish</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Instagram, Telegram va Facebook uchun kontent-plan, vizual kreativlar va kopiraytingni avtomatik tayyorlash.
              </p>
            </div>

            <div className="bg-glass p-8 rounded-3xl border border-white/10 hover:border-emerald-500/40 transition-all group hover:-translate-y-2">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <Code2 className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-3">No-Code Sayt Builder</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Dasturlash bilimisiz moslashuvchan landing page'lar va Telegram Web App platformalarini yaratish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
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

      {/* Footer */}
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
    </div>
  );
}
