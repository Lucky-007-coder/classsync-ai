import React, { useState } from 'react';
import {
  Award,
  Sun,
  Moon,
  Key,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { WorkloadMode } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  workloadMode: WorkloadMode;
  setWorkloadMode: (mode: WorkloadMode) => void;
  streakDays: number;
  consistencyScore: number;
  openChallengeModal: () => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  workloadMode,
  setWorkloadMode,
  streakDays,
  consistencyScore,
  openChallengeModal,
  theme,
  setTheme,
  geminiApiKey,
  setGeminiApiKey
}) => {
  const [showKeyInput, setShowKeyInput] = useState<boolean>(false);

  const navItems = [
    { id: 'whatsapp', label: 'whatsapp ingest' },
    { id: 'schedule', label: 'daily schedule' },
    { id: 'notes', label: 'ai notes' },
    { id: 'skills', label: 'skill tracks' },
    { id: 'solver', label: 'homework solver' },
    { id: 'news', label: 'edu news' },
    { id: 'analytics', label: 'performance' }
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    setTimeout(() => {
      const targetSection = document.getElementById('section-content');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const isLight = theme === 'light';

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-2xl transition-all py-3.5 ${
      isLight ? 'bg-white/70 border-b border-slate-900/5' : 'bg-[#050508]/90 border-b border-white/5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo - Dual Circles */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleTabClick('whatsapp')}>
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute left-0 w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 blur-[2px] opacity-90"></div>
              <div className="absolute right-0 w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 blur-[2px] opacity-90 mix-blend-screen"></div>
            </div>
            <div>
              <span className={`text-lg font-extrabold tracking-tight font-heading leading-tight block ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}>
                ClassSync<span className="text-cyan-500">.</span>
              </span>
              <span className={`text-[10px] tracking-wider font-mono uppercase block -mt-1 ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Autonomous AI
              </span>
            </div>
          </div>

          {/* Minimalist Right-Aligned Navbar */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`nav-link-minimal ${activeTab === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={openChallengeModal}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-all flex items-center gap-1.5 ${
                isLight
                  ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-cyan-500" />
              <span>challenge</span>
            </button>
          </nav>

          {/* Gemini API Key Bar & Actions */}
          <div className="flex items-center gap-2.5">
            
            {/* Gemini API Key Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowKeyInput(!showKeyInput)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 border transition-all ${
                  geminiApiKey
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    : 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/20'
                }`}
              >
                <Key className="w-3.5 h-3.5" />
                <span>{geminiApiKey ? 'Gemini API Active' : 'Add Gemini API Key'}</span>
              </button>

              {/* Popover Key Input */}
              {showKeyInput && (
                <div className="absolute right-0 top-10 w-72 p-3 glass-panel rounded-2xl border shadow-2xl z-50 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold font-heading">
                    <span className="flex items-center gap-1 text-cyan-500">
                      <Sparkles className="w-3.5 h-3.5" /> Google Gemini API Key
                    </span>
                    <button onClick={() => setShowKeyInput(false)} className="text-slate-400 text-xs">✕</button>
                  </div>
                  <input
                    type="password"
                    placeholder="Paste AIZASy... key"
                    value={geminiApiKey}
                    onChange={(e) => setGeminiApiKey(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl text-xs"
                  />
                  <p className="text-[10px] text-slate-500">
                    When provided, live Google Gemini 2.5 Flash AI will solve your PDF notes & questions directly!
                  </p>
                </div>
              )}
            </div>

            {/* Dark / Light Theme Toggle Button */}
            <button
              onClick={() => setTheme(isLight ? 'dark' : 'light')}
              className={`p-2 rounded-full border transition-all ${
                isLight
                  ? 'bg-white border-slate-300 text-amber-600 hover:bg-slate-100 shadow-sm'
                  : 'bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10'
              }`}
              title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Metrics */}
            <div className={`hidden sm:flex items-center gap-2 border px-3 py-1.5 rounded-full text-xs font-mono ${
              isLight ? 'bg-white border-slate-300 shadow-sm' : 'bg-white/5 border-white/10'
            }`}>
              <span className="text-amber-500 font-bold">🔥 {streakDays}d</span>
              <span className={isLight ? 'text-slate-300' : 'text-slate-600'}>|</span>
              <span className="text-cyan-500 font-bold">{consistencyScore}%</span>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className={`md:hidden flex items-center gap-3 overflow-x-auto py-2.5 mt-2 no-scrollbar border-t ${
          isLight ? 'border-slate-200' : 'border-white/5'
        }`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`nav-link-minimal shrink-0 ${activeTab === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
