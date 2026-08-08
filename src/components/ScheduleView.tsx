import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  Sparkles,
  UserCheck,
  UserX,
  FileCheck,
  AlertTriangle,
  Layers,
  ArrowUpRight,
  Filter
} from 'lucide-react';
import { TaskItem, ClassSession } from '../types';

interface ScheduleViewProps {
  tasks: TaskItem[];
  classes: ClassSession[];
  onToggleAttendance: (classId: string) => void;
  onToggleTaskComplete: (taskId: string) => void;
  onRebalanceSchedule: () => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  tasks,
  classes,
  onToggleAttendance,
  onToggleTaskComplete,
  onRebalanceSchedule
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'timeline' | 'class_records'>('timeline');

  const filteredTasks = tasks.filter((t) => {
    if (filterType === 'pending') return t.status !== 'completed';
    if (filterType === 'completed') return t.status === 'completed';
    if (filterType === 'urgent') return t.priority === 'urgent' || t.priority === 'high';
    return true;
  });

  const totalClasses = classes.length;
  const attendedClasses = classes.filter((c) => c.attended).length;
  const attendanceRate = Math.round((attendedClasses / totalClasses) * 100);

  return (
    <div className="space-y-6">
      
      {/* Schedule Control Bar */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white font-heading">
              Automated Daily Schedule & Class Record
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold border border-cyan-500/20">
              Live Optimized
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Combines today's college lectures, auto-ingested WhatsApp homework, and skill learning slots into an optimized timeline.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                viewMode === 'timeline'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Today's Schedule
            </button>
            <button
              onClick={() => setViewMode('class_records')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                viewMode === 'class_records'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Class Records & Attendance ({attendanceRate}%)
            </button>
          </div>

          <button
            onClick={onRebalanceSchedule}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/25 transition-all"
          >
            <Sparkles className="w-4 h-4 text-cyan-200 animate-spin" />
            <span>Auto-Rebalance Schedule</span>
          </button>
        </div>
      </div>

      {/* Main View Mode Selector */}
      {viewMode === 'timeline' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Today's College Lectures (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-200 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                Today's College Lectures ({attendedClasses}/{totalClasses} Attended)
              </h3>
              <span className="text-xs text-emerald-400 font-semibold">{attendanceRate}% Attendance</span>
            </div>

            <div className="space-y-3">
              {classes.map((cls) => (
                <div
                  key={cls.id}
                  className={`glass-card p-4 rounded-xl border transition-all ${
                    cls.attended
                      ? 'border-emerald-500/30 bg-slate-900/80'
                      : 'border-slate-800 bg-slate-900/40 opacity-80'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-indigo-400 font-semibold">
                        {cls.code} • {cls.room}
                      </span>
                      <h4 className="text-sm font-bold text-white mt-0.5">{cls.subject}</h4>
                      <p className="text-xs text-slate-400">{cls.professor}</p>
                    </div>

                    <button
                      onClick={() => onToggleAttendance(cls.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        cls.attended
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-rose-500/10 text-rose-300 border border-rose-500/20 hover:bg-rose-500/20'
                      }`}
                    >
                      {cls.attended ? (
                        <>
                          <UserCheck className="w-3.5 h-3.5 text-emerald-400" /> Attended
                        </>
                      ) : (
                        <>
                          <UserX className="w-3.5 h-3.5 text-rose-400" /> Mark Attendance
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-cyan-300">
                      <Clock className="w-3.5 h-3.5" /> {cls.time}
                    </span>
                    <span className="text-slate-400">
                      Topic: <span className="text-slate-200">{cls.syllabusTopic}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: AI Auto-Scheduled Homework & Study Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-200 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                AI Generated Work & Study Timeline
              </h3>

              {/* Filter Pills */}
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
                <button
                  onClick={() => setFilterType('all')}
                  className={`px-2 py-0.5 rounded font-medium ${
                    filterType === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  All ({tasks.length})
                </button>
                <button
                  onClick={() => setFilterType('pending')}
                  className={`px-2 py-0.5 rounded font-medium ${
                    filterType === 'pending' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setFilterType('urgent')}
                  className={`px-2 py-0.5 rounded font-medium ${
                    filterType === 'urgent' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Urgent
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredTasks.map((task) => {
                const isCompleted = task.status === 'completed';
                return (
                  <div
                    key={task.id}
                    className={`glass-card p-4 rounded-xl border transition-all ${
                      isCompleted
                        ? 'border-emerald-500/20 bg-slate-950/40 opacity-70'
                        : task.priority === 'urgent'
                        ? 'border-rose-500/40 bg-slate-900/90 shadow-lg shadow-rose-500/10'
                        : 'border-slate-800 bg-slate-900/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => onToggleTaskComplete(task.id)}
                          className={`mt-1 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                            isCompleted
                              ? 'bg-emerald-500 border-emerald-400 text-white'
                              : 'border-slate-600 hover:border-indigo-400 bg-slate-950'
                          }`}
                        >
                          {isCompleted && <CheckCircle2 className="w-4 h-4 text-slate-950 stroke-[3]" />}
                        </button>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                              {task.subject}
                            </span>
                            <span
                              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                task.priority === 'urgent'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                  : task.priority === 'high'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                  : 'bg-slate-800 text-slate-300'
                              }`}
                            >
                              {task.priority}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              Extracted: <span className="text-slate-300">{task.extractedFrom}</span>
                            </span>
                          </div>

                          <h4
                            className={`text-sm font-bold text-white ${
                              isCompleted ? 'line-through text-slate-500' : ''
                            }`}
                          >
                            {task.title}
                          </h4>
                          {task.description && (
                            <p className="text-xs text-slate-300">{task.description}</p>
                          )}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-semibold text-cyan-300 block">
                          ⏱️ {task.timeSlot || 'Auto-Allocated'}
                        </span>
                        <span className="text-[11px] text-amber-400 font-medium">
                          Due: {task.dueDate}
                        </span>
                      </div>
                    </div>

                    {task.aiSuggestedSubtasks && task.aiSuggestedSubtasks.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-slate-800/70 space-y-1">
                        <p className="text-[11px] font-semibold text-slate-400">
                          AI Breakdown Action Steps:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {task.aiSuggestedSubtasks.map((st, i) => (
                            <span
                              key={i}
                              className="text-[11px] bg-slate-950 px-2 py-1 rounded border border-slate-800 text-slate-300 flex items-center gap-1"
                            >
                              <Layers className="w-3 h-3 text-indigo-400" /> {st}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Class Records & Syllabus Progress View */
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white font-heading">
                College Class Attendance & Syllabus Log
              </h3>
              <p className="text-xs text-slate-400">
                Track historic attendance compliance across semesters and check uploaded notes.
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-emerald-400">{attendanceRate}%</span>
              <p className="text-xs text-slate-400">Overall Semester Attendance</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {classes.map((cls) => (
              <div key={cls.id} className="glass-card p-4 rounded-xl border border-slate-800 bg-slate-900/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400 font-semibold">{cls.code}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                    cls.attended ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                  }`}>
                    {cls.attended ? 'Attended' : 'Missed'}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">{cls.subject}</h4>
                  <p className="text-xs text-slate-400">Instructor: {cls.professor} • {cls.room}</p>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1">
                  <p className="text-slate-400">Syllabus Topic Covered:</p>
                  <p className="text-slate-200 font-semibold">{cls.syllabusTopic}</p>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400 flex items-center gap-1">
                    <FileCheck className="w-3.5 h-3.5 text-indigo-400" /> Notes Status:
                  </span>
                  <span className={cls.notesUploaded ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                    {cls.notesUploaded ? '✓ Uploaded & Analyzed' : '⚠️ Pending Upload'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
