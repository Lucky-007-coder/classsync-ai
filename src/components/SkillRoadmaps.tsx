import React from 'react';
import {
  Code,
  Globe,
  Brain,
  Database,
  Sliders,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  BookOpen
} from 'lucide-react';
import { SkillTrack, WorkloadMode } from '../types';

interface SkillRoadmapsProps {
  skills: SkillTrack[];
  workloadMode: WorkloadMode;
  setWorkloadMode: (mode: WorkloadMode) => void;
  onToggleModule: (skillId: string, moduleIndex: number) => void;
}

export const SkillRoadmaps: React.FC<SkillRoadmapsProps> = ({
  skills,
  workloadMode,
  setWorkloadMode,
  onToggleModule
}) => {
  const getIcon = (name: string) => {
    if (name.includes('Web')) return Globe;
    if (name.includes('AI') || name.includes('Machine')) return Brain;
    if (name.includes('DBMS') || name.includes('Database')) return Database;
    return Code;
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner with Workload Balancer */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-purple-950/60 via-slate-900 to-slate-900">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/30 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-purple-400" /> College Workload Balancer
            </span>
            <span className="text-xs text-slate-400">Prevents Student Burnout</span>
          </div>
          <h2 className="text-xl font-bold text-white font-heading">
            Skill Roadmaps & Competition Preparation Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Dedicated roadmaps for Web Dev, AI/ML, DBMS, and Competitive Coding. Dynamically re-balances study hours based on your college exam schedule.
          </p>
        </div>

        {/* Workload Balancer Switcher */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" /> Workload Adjustment Mode:
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setWorkloadMode('balanced')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                workloadMode === 'balanced'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-900'
              }`}
            >
              Balanced (Standard)
            </button>
            <button
              onClick={() => setWorkloadMode('exam_crunch')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                workloadMode === 'exam_crunch'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-900'
              }`}
            >
              Exam Crunch (-40% Skill Hrs)
            </button>
            <button
              onClick={() => setWorkloadMode('hackathon_grind')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                workloadMode === 'hackathon_grind'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-900'
              }`}
            >
              Hackathon Grind (+50% Skill Hrs)
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Balancing AI Advisory Box */}
      <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 text-xs flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-white">
            AI College Balance Advisory (Mode: {workloadMode.toUpperCase()})
          </span>
          <p className="text-slate-300">
            {workloadMode === 'balanced' &&
              'Your skill learning hours are set to 6-8 hrs/week. Recommended slot: 1.5 hours after 6 PM daily.'}
            {workloadMode === 'exam_crunch' &&
              'College mid-sem exams detected! Skill tracks are reduced by 40% to prioritize college revision and maintain your GPA.'}
            {workloadMode === 'hackathon_grind' &&
              'Hackathon / Competition Mode active! Skill study blocks boosted to 10+ hrs/week with weekend sprint slots.'}
          </p>
        </div>
      </div>

      {/* Main Grid of Skill Tracks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill) => {
          const IconComponent = getIcon(skill.name);
          const effectiveHours =
            workloadMode === 'exam_crunch'
              ? Math.round(skill.weeklyTargetHours * 0.5 * 10) / 10
              : workloadMode === 'hackathon_grind'
              ? Math.round(skill.weeklyTargetHours * 1.4 * 10) / 10
              : skill.balancedHours;

          return (
            <div
              key={skill.id}
              className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 bg-slate-900/80 hover:border-slate-700 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-heading">{skill.name}</h3>
                    <span className="text-xs text-slate-400 font-medium">Level: {skill.level}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-cyan-400 block">
                    {effectiveHours} hrs/wk
                  </span>
                  <span className="text-[10px] text-slate-400">Auto-Balanced</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{skill.description}</p>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Track Mastery</span>
                  <span className="text-indigo-400">{skill.progressPercent}%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${skill.progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Modules Checklist */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Curriculum Modules ({skill.modules.filter((m) => m.completed).length}/
                  {skill.modules.length} Completed)
                </h4>

                <div className="space-y-2">
                  {skill.modules.map((mod, idx) => (
                    <div
                      key={idx}
                      onClick={() => onToggleModule(skill.id, idx)}
                      className={`p-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                        mod.completed
                          ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300'
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center ${
                            mod.completed
                              ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                              : 'border-slate-700 bg-slate-900'
                          }`}
                        >
                          {mod.completed && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className={mod.completed ? 'line-through opacity-80' : ''}>
                          {mod.title}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono">{mod.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
