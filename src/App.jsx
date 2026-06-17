import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BulletGenerator from './components/BulletGenerator';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(pre-gradient-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="min-h-screen transition-colors duration-300 selection:bg-indigo-500/20 bg-white dark:bg-slate-950 bg-[linear-gradient(135deg,rgba(99,102,241,0.03)_0%,rgba(168,85,247,0.03)_100%)] dark:bg-[linear-gradient(135deg,rgba(99,102,241,0.1)_0%,rgba(168,85,247,0.05)_100%)] text-slate-900 dark:text-slate-100">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="container mx-auto px-4 py-12 max-w-5xl space-y-20 relative z-10">
        <Hero />
        <BulletGenerator />
      </main>
      <Footer />
    </div>
  );
}

export default App;