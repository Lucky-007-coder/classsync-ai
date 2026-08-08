import React from 'react';
import {
  BarChart3,
  Flame,
  Award,
  Zap,
  CheckCircle2,
  Brain,
  Sparkles,
  TrendingUp,
  Target,
  ArrowUpRight
} from 'lucide-react';
import { UserPerformance } from '../types';

interface PerformanceDashboardProps {
  performance: UserPerformance;
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({
  performance
}) => {
  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-950/60 via-slate-900 to-slate-900">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white font-heading">
              AI Academic Performance & Skill Tracker
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              Live Diagnostics
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Tracks homework completion consistency, class attendance compliance, skill roadmap hours, and generates daily AI performance tips.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
            <span className="text-xs text-slate-400 block">AI Consistency Score</span>
            <span className="text-2xl font-extrabold text-cyan-400">{performance.consistencyScore}%</span>
          </div>
        </div>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-card p-4 rounded-xl border border-amber-500/30 bg-slate-900/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Daily Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white">{performance.streakDays} Days</span>
            <span className="text-xs text-emerald-400 font-semibold">+3 this week</span>
          </div>
          <p className="text-[11px] text-slate-400">Consistency maintained across all classes</p>
        </div>

        <div className="glass-card p-4 rounded-xl border border-emerald-500/30 bg-slate-900/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Semester Attendance</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white">{performance.attendancePercent}%</span>
            <span className="text-xs text-emerald-400 font-semibold">Above 75% Limit</span>
          </div>
          <p className="text-[11px] text-slate-400">Safe for final university examinations</p>
        </div>

        <div className="glass-card p-4 rounded-xl border border-indigo-500/30 bg-slate-900/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Weekly Tasks Done</span>
            <Target className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white">{performance.tasksCompletedThisWeek} Tasks</span>
            <span className="text-xs text-cyan-400 font-semibold">94% Completion</span>
          </div>
          <p className="text-[11px] text-slate-400">Auto-extracted from WhatsApp OCR</p>
        </div>

        <div className="glass-card p-4 rounded-xl border border-cyan-500/30 bg-slate-900/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Skill Hours Invested</span>
            <Brain className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white">{performance.hoursSpentOnSkills} hrs</span>
            <span className="text-xs text-indigo-400 font-semibold">WebDev & AI/ML</span>
          </div>
          <p className="text-[11px] text-slate-400">Balanced with college coursework</p>
        </div>

      </div>

      {/* Main Grid: Left = AI Recommendations, Right = Domain Skill Scores */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: AI Assistant Recommendations (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-base font-semibold text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            AI Assistant Performance Coaching & Daily Advice
          </h3>

          <div className="space-y-3">
            {performance.aiRecommendations.map((rec, i) => (
              <div
                key={i}
                className="glass-card p-4 rounded-xl border border-slate-800 bg-slate-900/90 space-y-1 hover:border-indigo-500/40 transition-all"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-semibold text-indigo-400">AI Tip #{i + 1}</span>
                  <span className="text-emerald-400 font-medium">Action Recommended</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed pt-1">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Skill Domain Performance Matrix (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-base font-semibold text-slate-200 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            Multi-Domain Mastery Matrix
          </h3>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 bg-slate-900/90">
            {performance.skillRadar.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-300">{item.domain}</span>
                  <span className="text-cyan-400">{item.score}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      item.score >= 90
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                        : item.score >= 80
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-400'
                        : 'bg-gradient-to-r from-amber-500 to-rose-400'
                    }`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
