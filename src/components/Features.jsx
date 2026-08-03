import React from 'react';
import { BrainCircuit, Search, Share2, Code2 } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: BrainCircuit,
      iconBg: 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500',
      hoverBorder: 'hover:border-cyan-500/40',
      title: 'Professional Brending',
      description: 'Logotip, brend identikasi, ranglar palitrasi va korporativ uslub qo\'llanmalarini daqiqalar ichida yarating.'
    },
    {
      icon: Search,
      iconBg: 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500',
      hoverBorder: 'hover:border-indigo-500/40',
      title: 'SEO Audit & Optimallash',
      description: 'Google va Yandex uchun kalit so\'zlar tahlili, meta-teglar hamda avtomatik semantik maqola generatsiyasi.'
    },
    {
      icon: Share2,
      iconBg: 'bg-purple-500/10 text-purple-400 group-hover:bg-purple-500',
      hoverBorder: 'hover:border-purple-500/40',
      title: 'SMM Avtomatlashtirish',
      description: 'Instagram, Telegram va Facebook uchun kontent-plan, vizual kreativlar va kopiraytingni avtomatik tayyorlash.'
    },
    {
      icon: Code2,
      iconBg: 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500',
      hoverBorder: 'hover:border-emerald-500/40',
      title: 'No-Code Sayt Builder',
      description: 'Dasturlash bilimisiz moslashuvchan landing page\'lar va Telegram Web App platformalarini yaratish.'
    }
  ];

  return (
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
          {featureList.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className={`bg-glass p-8 rounded-3xl border border-white/10 ${f.hoverBorder} transition-all group hover:-translate-y-2`}>
                <div className={`w-14 h-14 rounded-2xl ${f.iconBg} flex items-center justify-center mb-6 group-hover:text-white transition-colors`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
