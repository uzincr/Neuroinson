import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarketMetrics from './components/MarketMetrics';
import AiSimulator from './components/AiSimulator';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-cyan-600/20 via-purple-600/20 to-blue-600/10 blur-[140px] pointer-events-none rounded-full" />
      
      <Navbar />
      <Hero />
      <MarketMetrics />
      <AiSimulator />
      <Features />
      <Pricing />
      <Footer />
    </div>
  );
}
