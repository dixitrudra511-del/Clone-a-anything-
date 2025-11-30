import React, { useState } from 'react';
import { generateClone } from '../services/gemini';
import { CloneResponse, ViewMode } from '../types';
import LiveFrame from './LiveFrame';
import { Loader2, Code, Eye, RefreshCw, Wand2, Smartphone, Monitor, Tablet, Download, ChevronLeft, Zap, FileDown } from 'lucide-react';

interface CloneStudioProps {
  initialPrompt: string;
  onBack: () => void;
}

type DeviceMode = 'MOBILE' | 'TABLET' | 'DESKTOP';

const CloneStudio: React.FC<CloneStudioProps> = ({ initialPrompt, onBack }) => {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<CloneResponse | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('PREVIEW');
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('DESKTOP');
  
  React.useEffect(() => {
    if (initialPrompt && !data) {
      handleGenerate(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerate = async (inputPrompt: string, isRefinement = false) => {
    if (!inputPrompt.trim()) return;
    setLoading(true);
    try {
      const currentCode = isRefinement && data ? data.html : undefined;
      const result = await generateClone(inputPrompt, currentCode);
      setData(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRefine = () => {
    handleGenerate(prompt, true);
  };

  const handleDownload = () => {
    if (!data?.html) return;
    const blob = new Blob([data.html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cloned_website.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getPreviewStyle = () => {
    switch (deviceMode) {
      case 'MOBILE': return { width: '375px', height: '100%' };
      case 'TABLET': return { width: '768px', height: '100%' };
      case 'DESKTOP': return { width: '100%', height: '100%' };
    }
  };

  return (
    <div className="flex flex-col h-screen bg-dark-bg text-white overflow-hidden font-sans selection:bg-accent-500 selection:text-black">
      {/* Header */}
      <header className="h-16 border-b border-dark-border flex items-center justify-between px-6 bg-dark-card z-20 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-gray-400 hover:text-accent-500 transition-colors flex items-center gap-1 text-sm font-medium hover:bg-white/5 px-2 py-1 rounded">
            <ChevronLeft size={16} /> Back
          </button>
          <div className="h-6 w-px bg-dark-border"></div>
          <h1 className="font-bold text-lg flex items-center gap-2 tracking-tight">
            <Zap className="text-accent-500 fill-current" size={20} />
            <span className="text-white">Clone</span><span className="text-accent-500">Studio</span>
          </h1>
        </div>

        {/* Device Toggles (Center) */}
        {data && viewMode === 'PREVIEW' && (
          <div className="hidden md:flex bg-dark-bg rounded-lg p-1 border border-dark-border shadow-inner">
             <button 
                onClick={() => setDeviceMode('MOBILE')} 
                title="Mobile View"
                className={`p-2 rounded-md transition-all ${deviceMode === 'MOBILE' ? 'bg-accent-500 text-black shadow' : 'text-gray-400 hover:text-white'}`}
             >
                <Smartphone size={18} />
             </button>
             <button 
                onClick={() => setDeviceMode('TABLET')} 
                title="Tablet View"
                className={`p-2 rounded-md transition-all ${deviceMode === 'TABLET' ? 'bg-accent-500 text-black shadow' : 'text-gray-400 hover:text-white'}`}
             >
                <Tablet size={18} />
             </button>
             <button 
                onClick={() => setDeviceMode('DESKTOP')} 
                title="Desktop View"
                className={`p-2 rounded-md transition-all ${deviceMode === 'DESKTOP' ? 'bg-accent-500 text-black shadow' : 'text-gray-400 hover:text-white'}`}
             >
                <Monitor size={18} />
             </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          {data && (
            <button 
              onClick={handleDownload}
              className="flex items-center gap-2 text-xs font-bold bg-accent-500 hover:bg-accent-400 text-black border border-accent-600 px-4 py-2 rounded-md transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:shadow-[0_0_25px_rgba(234,179,8,0.5)] transform hover:scale-105"
              title="Download Source Code"
            >
              <Download size={16} /> 
              <span className="hidden sm:inline">DOWNLOAD CODE</span>
            </button>
          )}
          <div className="flex bg-dark-bg rounded-lg p-1 border border-dark-border shadow-inner">
            <button
              onClick={() => setViewMode('PREVIEW')}
              className={`px-4 py-1.5 rounded-md text-sm font-bold flex items-center gap-2 transition-all ${
                viewMode === 'PREVIEW' ? 'bg-accent-500 text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Eye size={16} /> Preview
            </button>
            <button
              onClick={() => setViewMode('CODE')}
              className={`px-4 py-1.5 rounded-md text-sm font-bold flex items-center gap-2 transition-all ${
                viewMode === 'CODE' ? 'bg-accent-500 text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Code size={16} /> Code
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Controls */}
        <div className="w-80 bg-dark-card border-r border-dark-border flex flex-col z-10 shadow-2xl relative">
          <div className="p-5 flex-1 overflow-y-auto custom-scrollbar">
            <div className="mb-6">
              <label className="block text-xs font-bold text-accent-500 uppercase tracking-widest mb-3">
                Prompt / Instructions
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-dark-bg border border-dark-border rounded-xl p-4 text-sm text-gray-200 focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 outline-none resize-none h-40 transition-all placeholder-gray-600 leading-relaxed shadow-inner"
                placeholder="E.g. Clone netflix.com login page with a yellow theme..."
              />
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleGenerate(prompt, false)}
                disabled={loading}
                className="w-full bg-accent-500 hover:bg-accent-400 text-black font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-accent-500/30 active:scale-95 uppercase tracking-wide"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
                {loading ? 'Generating...' : 'Generate Build'}
              </button>
              
              {data && (
                <button
                  onClick={handleRefine}
                  disabled={loading}
                  className="w-full bg-dark-bg border border-dark-border hover:border-accent-500 text-gray-300 hover:text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 transition-all group"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />}
                  Auto Fix & Refine
                </button>
              )}
            </div>

            {data && (
              <div className="mt-8 space-y-6 animate-fade-in-up">
                <div className="p-4 bg-dark-bg/80 rounded-xl border border-dark-border shadow-sm">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> 
                    Build Summary
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-medium">{data.summary}</p>
                </div>
                
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Suggested Updates</h3>
                  <ul className="space-y-2">
                    {data.suggestedImprovements.map((imp, i) => (
                      <li key={i} className="text-xs text-gray-300 flex gap-2 items-start bg-dark-bg/50 p-3 rounded-lg border border-dark-border/50 hover:border-accent-500/30 transition-colors">
                        <span className="text-accent-500 mt-0.5">•</span> 
                        {imp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 bg-black relative overflow-hidden flex flex-col items-center">
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 1px)', backgroundSize: '32px 32px'}}>
          </div>

          {loading && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center flex-col gap-6">
              <div className="relative">
                <div className="w-24 h-24 border-4 border-accent-500/20 border-t-accent-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap className="text-accent-500 animate-pulse fill-current" size={32} />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Constructing Interface</h3>
                <p className="text-accent-500 font-mono text-sm animate-pulse">Running Gemini 2.5 Flash...</p>
              </div>
            </div>
          )}

          <div className={`flex-1 w-full p-6 flex items-start justify-center overflow-auto ${viewMode === 'CODE' ? 'h-full' : ''}`}>
            {data ? (
              viewMode === 'PREVIEW' ? (
                <div 
                  className="transition-all duration-300 shadow-2xl rounded-xl overflow-hidden flex flex-col bg-white border-4 border-dark-border"
                  style={getPreviewStyle()}
                >
                  <LiveFrame html={data.html} title={prompt} />
                </div>
              ) : (
                <div className="w-full h-full max-w-6xl bg-dark-card rounded-xl border border-dark-border overflow-hidden flex flex-col shadow-2xl">
                  <div className="bg-[#0f172a] px-4 py-3 border-b border-dark-border text-xs text-gray-400 font-mono flex justify-between items-center">
                    <span className="flex items-center gap-2"><Code size={14}/> source_code.html</span>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500">{data.html.length} chars</span>
                      <button 
                        onClick={handleDownload}
                        className="flex items-center gap-1 text-accent-500 hover:text-accent-300 transition-colors font-bold hover:bg-white/5 px-2 py-1 rounded"
                      >
                        <FileDown size={14} /> Download File
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={data.html}
                    onChange={(e) => setData({ ...data, html: e.target.value })}
                    className="flex-1 bg-[#0f172a] text-blue-300 p-6 font-mono text-sm resize-none outline-none leading-relaxed selection:bg-accent-500/30"
                    spellCheck={false}
                  />
                </div>
              )
            ) : (
               <div className="flex flex-col items-center justify-center text-gray-600 gap-8 animate-fade-in-up mt-20">
                 <div className="p-10 bg-dark-card rounded-3xl border border-dark-border shadow-[0_0_50px_rgba(234,179,8,0.1)] group hover:border-accent-500/50 transition-all duration-500">
                   <Wand2 size={80} className="text-accent-500/50 group-hover:text-accent-500 transition-colors duration-500" />
                 </div>
                 <div className="text-center space-y-2">
                   <h3 className="text-2xl font-bold text-gray-300">Ready to Clone</h3>
                   <p className="text-sm text-gray-500 max-w-sm mx-auto">Enter a URL or description in the sidebar to generate a 100% working clone.</p>
                 </div>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloneStudio;