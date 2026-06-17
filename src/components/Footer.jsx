import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';

export default function Footer() {
const currentYear = new Date().getFullYear();

return ( <footer className="border-t border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-950/50 py-8 mt-24 transition-colors duration-300"> <div className="container mx-auto px-6 max-w-5xl flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">

    <div className="flex items-center space-x-1">
      <span>© {currentYear}</span>
      <span className="font-semibold text-slate-700 dark:text-slate-300">
        BulletCraft App.
      </span>
      <span>All rights reserved.</span>
    </div>

    <div className="flex items-center space-x-6 flex-wrap justify-center">
      <div className="flex items-center space-x-1.5">
        <span className="text-slate-400">Developed by:</span>
        <span className="font-bold text-slate-800 dark:text-slate-200">
          Palak Methi
        </span>
      </div>

      <div className="flex items-center space-x-4 border-l border-slate-200 dark:border-slate-800 pl-4">

        <a
          href="mailto:palakmethi1234@gmail.com"
          className="flex items-center gap-1 hover:text-indigo-500 transition-colors"
          title="Send Email"
        >
          <Mail size={13} />
          <span>palakmethi1234@gmail.com</span>
        </a>

        <a
          href="https://github.com/palak-methi"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-indigo-500 transition-colors"
          title="Open GitHub Profile"
        >
          <Github size={13} />
          <span>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/palak-methi"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-indigo-500 transition-colors"
          title="Open LinkedIn Profile"
        >
          <Linkedin size={13} />
          <span>LinkedIn</span>
        </a>

      </div>
    </div>

  </div>
</footer>
);
}
