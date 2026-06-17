import React from 'react';
import { Briefcase, Sun, Moon } from 'lucide-react';

export default function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/60 dark:border-slate-800/60 transition-colors duration-300">
      <div className="container mx-auto px-6 py-3 max-w-5xl flex justify-between items-center">
        
        {/* Logo Branding */}
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
            <Briefcase size={20} className="stroke-[2.5]" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              BulletCraft
            </span>
            <span className="text-indigo-500 font-bold ml-0.5 text-xs px-1.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/30">
              PRO
            </span>
          </div>
        </div>

        {/* Dynamic CTA Operations */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 transition-all duration-200"
            aria-label="Toggle structural theme"
          >
            {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-700" />}
          </button>
          
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group overflow-hidden inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white rounded-xl bg-slate-950 dark:bg-white dark:text-slate-950 hover:opacity-95 shadow-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10">Built for Digital Heroes</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
            <span className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-semibold text-sm">
              Built for Digital Heroes
            </span>
          </a>
        </div>

      </div>
    </header>
  );
}