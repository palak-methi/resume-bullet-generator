import React from 'react';
import { Cpu, Copy, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const features = [
    {
      icon: <Cpu className="text-indigo-500 stroke-[2]" size={22} />,
      title: "ATS Optimized",
      desc: "Architected around corporate parsing schemas to secure semantic compliance checks."
    },
    {
      icon: <Copy className="text-purple-500 stroke-[2]" size={22} />,
      title: "One Click Copy",
      desc: "Instant raw markdown text loading workflows mapped clean to operational clipboard data."
    },
    {
      icon: <ShieldCheck className="text-pink-500 stroke-[2]" size={22} />,
      title: "Recruiter Friendly",
      desc: "Formats operational actions explicitly to concrete outcomes using structural frameworks."
    }
  ];

  const statistics = [
    { valuation: "3,450+", subtitle: "Bullets Compiled" },
    { valuation: "98%", subtitle: "ATS Scan Score" },
    { valuation: "< 2.5s", subtitle: "Average Generation Time" }
  ];

  return (
    <section className="text-center space-y-12 pt-4">
      {/* Structural Headers */}
      <div className="space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 tracking-wide uppercase">Next-Gen Resume Optimization</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
          Turn Routine Work History Into <br/>
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            High-Impact Achievements
          </span>
        </h2>
        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
          Leverage the Google XYZ structure to construct performance statements that recruiters look for.
        </p>
      </div>

      {/* Feature Grids */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {features.map((feat, index) => (
          <div key={index} className="glass-panel-interactive p-6 rounded-2xl text-left space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-800 shadow-sm">
              {feat.icon}
            </div>
            <h4 className="text-base font-bold text-slate-800 dark:text-slate-200">{feat.title}</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>

      {/* Performance Data Metrics */}
      <div className="glass-panel max-w-3xl mx-auto p-6 rounded-2xl grid grid-cols-3 gap-4 border border-slate-200/40 dark:border-slate-800/40 shadow-sm divide-x divide-slate-200/60 dark:divide-slate-800/60">
        {statistics.map((stat, idx) => (
          <div key={idx} className="first:pl-0 pl-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent tracking-tight">{stat.valuation}</div>
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-wider">{stat.subtitle}</div>
          </div>
        ))}
      </div>
    </section>
  );
}