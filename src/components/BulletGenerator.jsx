import React, { useState, useEffect } from 'react';
import { Copy, Check, Sparkles, RefreshCw, Terminal, EyeOff } from 'lucide-react';

const ACTION_VERBS = [
  "Accelerated", "Achieved", "Spearheaded", "Architected", "Optimized", 
  "Cultivated", "Decreased", "Delivered", "Directed", "Engineered", 
  "Formulated", "Generated", "Increased", "Launched", "Maximized"
];

const METRIC_TEMPLATES = [
  "resulting in a 25% increase in quarterly revenue.",
  "reducing infrastructure costs by $15,000 annually.",
  "improving team operational efficiency by 40%.",
  "boosting user engagement metrics by 18% month-over-month.",
  "cutting software deployment latency down by 2.5 seconds."
];

export default function BulletGenerator() {
  const [actionVerb, setActionVerb] = useState(ACTION_VERBS[0]);
  const [coreTask, setCoreTask] = useState('');
  const [measurableImpact, setMeasurableImpact] = useState('');
  const [generatedBullet, setGeneratedBullet] = useState('');
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (coreTask.trim() || measurableImpact.trim()) {
      setIsProcessing(true);
      const timer = setTimeout(() => {
        const formattedTask = coreTask.trim() ? ` ${coreTask.trim().replace(/^\w/, (c) => c.toLowerCase())}` : '';
        const formattedImpact = measurableImpact.trim() ? `, ${measurableImpact.trim().replace(/^\w/, (c) => c.toLowerCase())}` : '';
        
        let combined = `${actionVerb}${formattedTask}${formattedImpact}`;
        if (combined && !combined.endsWith('.')) combined += '.';
        
        setGeneratedBullet(combined);
        setIsProcessing(false);
      }, 2000); // 200ms micro-loading simulation

      return () => clearTimeout(timer);
    } else {
      setGeneratedBullet('');
    }
  }, [actionVerb, coreTask, measurableImpact]);

  const handleCopy = async () => {
    if (!generatedBullet) return;
    try {
      await navigator.clipboard.writeText(generatedBullet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const loadExample = () => {
    setActionVerb("Optimized");
    setCoreTask("cross-functional cloud data pipelines using AWS and Terraform");
    setMeasurableImpact(METRIC_TEMPLATES[Math.floor(Math.random() * METRIC_TEMPLATES.length)]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Configuration Controls */}
      <div className="lg:col-span-7 space-y-6">
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-premium dark:shadow-dark-premium space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Bullet Builder</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Configure parameters sequentially</p>
            </div>
            <button 
              onClick={loadExample}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40 rounded-xl transition-all duration-200 active:scale-95"
            >
              <RefreshCw size={13} className="animate-hover" />
              <span>Load Mock Dataset</span>
            </button>
          </div>

          <div className="space-y-5">
            {/* Action Verb Selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">1. Action Verb</label>
              <div className="relative">
                <select 
                  value={actionVerb} 
                  onChange={(e) => setActionVerb(e.target.value)}
                  className="w-full appearance-none rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-500 text-slate-800 dark:text-slate-200 transition-all duration-200"
                >
                  {ACTION_VERBS.map((verb) => (
                    <option key={verb} value={verb}>{verb}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 dark:text-slate-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            {/* Core Accomplishment / Task */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">2. Core Accomplishment / Task</label>
              <input 
                type="text"
                value={coreTask}
                onChange={(e) => setCoreTask(e.target.value)}
                placeholder="e.g., designed high-traffic features for the mobile banking platform"
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-500 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-200"
              />
            </div>

            {/* Measurable Impact */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">3. Quantifiable Metric / Result</label>
              <input 
                type="text"
                value={measurableImpact}
                onChange={(e) => setMeasurableImpact(e.target.value)}
                placeholder="e.g., cutting latency by 35% for over 2M active users"
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-500 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-200"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Code/Result Preview Card */}
      <div className="lg:col-span-5 h-full lg:sticky lg:top-24">
        <div className="bg-slate-900 dark:bg-black border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col min-h-[340px] h-full justify-between">
          
          {/* Output Window Header bar */}
          <div className="bg-slate-950/60 border-b border-slate-800/60 px-4 py-3.5 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 block"></span>
              </div>
              <span className="text-slate-500 text-xs font-semibold pl-2 flex items-center gap-1.5 font-mono">
                <Terminal size={12} /> raw_preview.md
              </span>
            </div>
            
            {generatedBullet && !isProcessing && (
              <div className="text-[10px] uppercase tracking-wider font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-900/40">
                Ready
              </div>
            )}
          </div>

          {/* Interactive Core Display */}
          <div className="p-6 flex-grow flex items-center justify-center relative">
            {isProcessing ? (
              <div className="flex flex-col items-center space-y-3 text-slate-500">
                <RefreshCw size={24} className="animate-spin text-indigo-500" />
                <p className="text-xs font-mono">Recompiling AST content structures...</p>
              </div>
            ) : generatedBullet ? (
              <div className="w-full animate-fadeIn">
                <p className="font-mono text-sm leading-relaxed text-slate-200 pl-4 border-l-2 border-indigo-500 py-1">
                  {generatedBullet}
                </p>
              </div>
            ) : (
              <div className="text-center p-4 max-w-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800/40 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                  <EyeOff size={18} />
                </div>
                <p className="text-xs font-medium text-slate-500 leading-relaxed">
                  Enter configuration variables inside the constructor panel to parse optimized compiler previews.
                </p>
              </div>
            )}
          </div>

          {/* Execution Copy CTA Footer element */}
          <div className="bg-slate-950/60 border-t border-slate-800/60 p-4">
            <button
              onClick={handleCopy}
              disabled={!generatedBullet || isProcessing}
              className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
                generatedBullet && !isProcessing
                  ? copied
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/10'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/10 hover:scale-[1.01] active:scale-[0.99]'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
              }`}
            >
              {copied ? (
                <>
                  <Check size={16} className="stroke-[2.5]" />
                  <span>Copied Successfully!</span>
                </>
              ) : (
                <>
                  <Copy size={15} />
                  <span>Copy to Clipboard</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}