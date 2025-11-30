import React, { useState } from 'react';
import { ArrowRight, Box, Code2, Zap, LayoutTemplate, Sparkles, ShieldCheck, Cpu, Globe } from 'lucide-react';

interface LandingPageProps {
  onStart: (prompt: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onStart(input);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-accent-500 selection:text-black font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="border-b border-dark-border bg-dark-bg/80 backdrop-blur-xl fixed w-full z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent-500 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(234,179,8,0.4)]">
              <Zap className="text-black w-6 h-6 fill-current" />
            </div>
            <span className="font-extrabold text-2xl tracking-tighter text-white">
              Clone<span className="text-accent-500">AI</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-400">
            <a href="#features" className="hover:text-accent-500 transition-colors">FEATURES</a>
            <a href="#demo" className="hover:text-accent-500 transition-colors">DEMO</a>
            <a href="https://aistudio.google.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors bg-dark-card px-3 py-1.5 rounded-full border border-dark-border hover:border-accent-500/50">
              <Sparkles className="w-4 h-4 text-accent-500" />
              <span>Gemini API</span>
            </a>
          </div>
          <button 
            onClick={() => onStart('')}
            className="bg-accent-500 hover:bg-accent-400 text-black px-6 py-2.5 rounded-lg text-sm font-extrabold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)]"
          >
            LAUNCH STUDIO
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent-500/5 rounded-full blur-[120px] -z-10 animate-pulse-fast"></div>
        <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] -z-10"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-card border border-accent-500/30 mb-8 shadow-[0_0_15px_rgba(245,158,11,0.1)] hover:border-accent-500/60 transition-colors cursor-default">
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-glow"></span>
            <span className="text-xs font-bold text-accent-300 tracking-wide uppercase">Powered by Google Gemini 2.5</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
            CLONE ANY WEBSITE <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 via-yellow-200 to-white drop-shadow-sm">
              OR APP INSTANTLY
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Generate production-ready clones of any website or fully functional web apps. 
            <span className="text-white"> 100% Error-Free.</span> Powered by the world's most capable AI.
          </p>

          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent-600 to-accent-300 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative flex items-center bg-dark-card rounded-xl p-2 border border-dark-border shadow-2xl">
              <div className="pl-4 text-gray-500">
                <Globe size={20} />
              </div>
              <input 
                type="text" 
                placeholder="Paste URL, or describe an App (e.g., 'To-Do App')..." 
                className="flex-1 bg-transparent px-4 text-white placeholder-gray-600 outline-none h-14 text-lg font-medium"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="bg-accent-500 hover:bg-accent-400 text-black h-14 px-8 rounded-lg font-bold transition-colors flex items-center gap-2 uppercase tracking-wide">
                Generate <ArrowRight size={20} />
              </button>
            </div>
          </form>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm text-gray-500 font-bold uppercase tracking-wider">
             <span className="flex items-center gap-2 hover:text-white transition-colors"><ShieldCheck size={18} className="text-accent-500"/> Error Free</span>
             <span className="flex items-center gap-2 hover:text-white transition-colors"><Zap size={18} className="text-accent-500"/> Instant Apps</span>
             <span className="flex items-center gap-2 hover:text-white transition-colors"><Code2 size={18} className="text-accent-500"/> Full React/HTML</span>
             <span className="flex items-center gap-2 hover:text-white transition-colors"><Cpu size={18} className="text-accent-500"/> Gemini 2.5 Flash</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-dark-card relative border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Why Choose CloneAI?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We use advanced heuristics and the latest Gemini models to ensure your clones are not just images, but working code with functional logic.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-10 h-10 text-accent-500" />,
                title: "Lightning Fast",
                desc: "Powered by Gemini 2.5 Flash. Generate complex landing pages or interactive apps in under 5 seconds."
              },
              {
                icon: <LayoutTemplate className="w-10 h-10 text-blue-400" />,
                title: "Pixel Perfect",
                desc: "Our engine understands complex layouts, recreating padding, margins, and typography with high fidelity."
              },
              {
                icon: <Code2 className="w-10 h-10 text-green-400" />,
                title: "Functional Logic",
                desc: "Generate working calculators, dashboards, and tools. Full JavaScript support included."
              }
            ].map((f, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-dark-bg border border-dark-border hover:border-accent-500/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(234,179,8,0.1)] hover:-translate-y-2">
                <div className="w-16 h-16 bg-dark-card rounded-2xl flex items-center justify-center mb-6 border border-dark-border group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-dark-border text-center text-gray-500 text-sm bg-dark-bg">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center">
              <Zap className="text-black w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-xl text-white">Clone<span className="text-accent-500">AI</span></span>
          </div>
          <p className="max-w-md mx-auto">
            Professional Website & App Cloning Tool. <br/>
            © 2024. Powered by Google Gemini API.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;