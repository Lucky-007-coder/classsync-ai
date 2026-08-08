import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { WhatsAppHub } from './components/WhatsAppHub';
import { ScheduleView } from './components/ScheduleView';
import { NotesAnalyzer } from './components/NotesAnalyzer';
import { SkillRoadmaps } from './components/SkillRoadmaps';
import { HomeworkSolver } from './components/HomeworkSolver';
import { EduNewsFeed } from './components/EduNewsFeed';
import { PerformanceDashboard } from './components/PerformanceDashboard';
import { AutomationFlowModal } from './components/AutomationFlowModal';

import {
  checkServerHealth,
  getDbMessages,
  saveDbMessage,
  clearDbMessages,
  getDbTasks,
  updateDbTaskStatus,
  getDbClasses,
  updateDbAttendance,
  getDbNotes,
  saveDbNote,
  deleteDbNote
} from './api';

import {
  INITIAL_WHATSAPP_MESSAGES,
  INITIAL_TODAY_CLASSES,
  INITIAL_SKILL_TRACKS,
  INITIAL_NOTE_ANALYSES,
  INITIAL_HOMEWORK_QUERIES,
  INITIAL_NEWS_ITEMS,
  INITIAL_USER_PERFORMANCE
} from './mockData';
import {
  TaskItem,
  WhatsAppMediaMessage,
  ClassSession,
  SkillTrack,
  NoteAnalysisResult,
  HomeworkQuery,
  EducationalNews,
  UserPerformance,
  WorkloadMode
} from './types';

const LOCAL_STORAGE_NOTES_KEY = 'classsync_notes_v1';
const LOCAL_STORAGE_MESSAGES_KEY = 'classsync_messages_v1';
const LOCAL_STORAGE_TASKS_KEY = 'classsync_tasks_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('whatsapp');
  const [workloadMode, setWorkloadMode] = useState<WorkloadMode>('balanced');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState<boolean>(false);
  const [isDbConnected, setIsDbConnected] = useState<boolean>(false);

  // User's Google Gemini API Key
  const [geminiApiKey, setGeminiApiKey] = useState<string>(
    import.meta.env.VITE_GEMINI_API_KEY || ''
  );

  // Synchronize body class for themes
  useEffect(() => {
    document.body.className = theme === 'light' ? 'light-theme light' : 'dark-theme dark';
  }, [theme]);

  // Core Datasets initialized with localStorage persistence fallback
  const [whatsappMessages, setWhatsappMessages] = useState<WhatsAppMediaMessage[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_MESSAGES_KEY);
    return saved ? JSON.parse(saved) : INITIAL_WHATSAPP_MESSAGES;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_TASKS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [classes, setClasses] = useState<ClassSession[]>(INITIAL_TODAY_CLASSES);
  const [skills, setSkills] = useState<SkillTrack[]>(INITIAL_SKILL_TRACKS);

  const [notesAnalyses, setNotesAnalyses] = useState<NoteAnalysisResult[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_NOTES_KEY);
    return saved ? JSON.parse(saved) : INITIAL_NOTE_ANALYSES;
  });

  const [homeworkQueries, setHomeworkQueries] = useState<HomeworkQuery[]>(INITIAL_HOMEWORK_QUERIES);
  const [newsFeed, setNewsFeed] = useState<EducationalNews[]>(INITIAL_NEWS_ITEMS);
  const [performance, setPerformance] = useState<UserPerformance>(INITIAL_USER_PERFORMANCE);

  // Synchronize state changes to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_NOTES_KEY, JSON.stringify(notesAnalyses));
  }, [notesAnalyses]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_MESSAGES_KEY, JSON.stringify(whatsappMessages));
  }, [whatsappMessages]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Synchronize with Express + SQLite Backend DB on initial mount
  useEffect(() => {
    async function loadBackendData() {
      const isOnline = await checkServerHealth();
      setIsDbConnected(isOnline);
      if (isOnline) {
        const dbMsgs = await getDbMessages();
        if (dbMsgs.length > 0) setWhatsappMessages(dbMsgs);

        const dbTasks = await getDbTasks();
        if (dbTasks.length > 0) setTasks(dbTasks);

        const dbClasses = await getDbClasses();
        if (dbClasses.length > 0) setClasses(dbClasses);

        const dbNotes = await getDbNotes();
        if (dbNotes.length > 0) setNotesAnalyses(dbNotes);
      }
    }
    loadBackendData();
  }, []);

  // Handlers
  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setTimeout(() => {
      const section = document.getElementById('section-content');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleAddNewTask = async (newTask: TaskItem) => {
    setTasks((prev) => {
      if (prev.some((t) => t.id === newTask.id)) return prev;
      return [newTask, ...prev];
    });
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
  };

  const handleAddNewMessage = async (newMsg: WhatsAppMediaMessage) => {
    setWhatsappMessages((prev) => [newMsg, ...prev]);
    if (newMsg.parsedTask) {
      handleAddNewTask(newMsg.parsedTask);
    }
    await saveDbMessage(newMsg);
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.7 } });
  };

  const handleClearAllMessages = async () => {
    setWhatsappMessages([]);
    setTasks([]);
    localStorage.removeItem(LOCAL_STORAGE_MESSAGES_KEY);
    localStorage.removeItem(LOCAL_STORAGE_TASKS_KEY);
    await clearDbMessages();
  };

  const handleSimulateNewDrop = async () => {
    const randomSubjects = ['Applied Physics', 'Data Structures', 'Web Technologies', 'Cyber Security'];
    const randomSub = randomSubjects[Math.floor(Math.random() * randomSubjects.length)];
    
    const newMsg: WhatsAppMediaMessage = {
      id: `wa-sim-${Date.now()}`,
      sender: 'Class Representative - Priya',
      groupName: `${randomSub} Official Group`,
      timestamp: 'Just now',
      mediaType: 'image',
      mediaUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      caption: `Prof. shared urgent notice and problem set for ${randomSub}.`,
      ocrExtractedText: `URGENT CLASSWORK NOTICE:\nSubject: ${randomSub}\nTopic: Practical Lab Assignment 3\nSubmission: Tomorrow 05:00 PM in Faculty Room.`,
      parsedTask: {
        id: `task-sim-${Date.now()}`,
        title: `${randomSub} Practical Assignment 3`,
        subject: randomSub,
        type: 'homework',
        dueDate: 'Tomorrow, 5:00 PM',
        priority: 'urgent',
        extractedFrom: `WhatsApp (${randomSub} Group)`,
        status: 'pending',
        timeSlot: '4:00 PM - 5:30 PM Today',
        description: 'Solve lab worksheet exercises and prepare graph plots for submission.',
        aiSuggestedSubtasks: ['Review lecture formulas', 'Draft code solution', 'Export as PDF']
      },
      status: 'raw'
    };

    await handleAddNewMessage(newMsg);
  };

  const handleToggleAttendance = async (classId: string) => {
    const target = classes.find((c) => c.id === classId);
    const newAttended = target ? !target.attended : true;

    setClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, attended: newAttended } : c))
    );
    await updateDbAttendance(classId, newAttended);
  };

  const handleToggleTaskComplete = async (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    const nextStatus = target && target.status === 'completed' ? 'pending' : 'completed';

    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          if (nextStatus === 'completed') {
            confetti({ particleCount: 60, spread: 80, origin: { y: 0.7 } });
          }
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
    await updateDbTaskStatus(taskId, nextStatus);
  };

  const handleRebalanceSchedule = () => {
    setTasks((prev) => {
      const sorted = [...prev].sort((a, b) => {
        if (a.priority === 'urgent') return -1;
        if (b.priority === 'urgent') return 1;
        return 0;
      });
      return sorted;
    });
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
  };

  const handleUploadNewNotes = async (newAnalysis: NoteAnalysisResult) => {
    setNotesAnalyses((prev) => [newAnalysis, ...prev]);
    await saveDbNote(newAnalysis);
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.7 } });
  };

  const handleDeleteNote = async (noteId: string) => {
    setNotesAnalyses((prev) => prev.filter((n) => n.id !== noteId));
    await deleteDbNote(noteId);
  };

  const handleToggleModule = (skillId: string, moduleIndex: number) => {
    setSkills((prev) =>
      prev.map((sk) => {
        if (sk.id === skillId) {
          const updatedMods = sk.modules.map((mod, idx) =>
            idx === moduleIndex ? { ...mod, completed: !mod.completed } : mod
          );
          const completedCount = updatedMods.filter((m) => m.completed).length;
          const newPercent = Math.round((completedCount / updatedMods.length) * 100);
          return { ...sk, modules: updatedMods, progressPercent: newPercent };
        }
        return sk;
      })
    );
    confetti({ particleCount: 30, spread: 50 });
  };

  const handleSolveQuery = (newQuery: HomeworkQuery) => {
    setHomeworkQueries((prev) => [newQuery, ...prev]);
  };

  const handleAddNewsToSchedule = (newsId: string) => {
    setNewsFeed((prev) =>
      prev.map((n) => {
        if (n.id === newsId) {
          if (!n.addedToSchedule) {
            const newTask: TaskItem = {
              id: `task-news-${Date.now()}`,
              title: itemTitle(n.title),
              subject: 'Career & Hackathons',
              type: 'notice',
              dueDate: n.date,
              priority: 'high',
              extractedFrom: 'Edu News Feed',
              status: 'pending',
              timeSlot: '6:00 PM Weekend',
              description: n.summary
            };
            handleAddNewTask(newTask);
          }
          return { ...n, addedToSchedule: true };
        }
        return n;
      })
    );
  };

  const itemTitle = (t: string) => (t.length > 40 ? t.slice(0, 40) + '...' : t);

  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden transition-colors duration-300 ${
      isLight ? 'text-slate-900' : 'text-slate-100'
    }`}>
      
      {/* Gemini Ambient Floating Background Orbs */}
      <div className="gemini-orb-container">
        <div className="gemini-orb gemini-orb-1"></div>
        <div className="gemini-orb gemini-orb-2"></div>
        <div className="gemini-orb gemini-orb-3"></div>
        <div className="gemini-orb gemini-orb-4"></div>
      </div>

      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleSelectTab}
        workloadMode={workloadMode}
        setWorkloadMode={setWorkloadMode}
        streakDays={performance.streakDays}
        consistencyScore={performance.consistencyScore}
        openChallengeModal={() => setIsChallengeModalOpen(true)}
        theme={theme}
        setTheme={setTheme}
        geminiApiKey={geminiApiKey}
        setGeminiApiKey={setGeminiApiKey}
      />

      {/* Minimalist Hero Banner */}
      <section className="relative max-w-7xl w-full mx-auto px-6 sm:px-8 pt-8 pb-6 z-10">
        <div className="max-w-3xl space-y-5">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border flex items-center gap-1.5 ${
              isDbConnected
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isDbConnected ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'}`}></span>
              {isDbConnected ? 'Express.js + SQLite Database Connected' : 'LocalStorage & Standalone Mode Active'}
            </span>
          </div>

          <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading leading-[1.1] tracking-tight ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            Creative <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-500">
              intelligent
            </span> <br />
            workflow website
          </h1>

          <p className={`text-base sm:text-lg leading-relaxed font-sans ${
            isLight ? 'text-slate-600' : 'text-slate-400'
          }`}>
            Automating college WhatsApp group photos, whiteboard notes, and lecture timetables end-to-end with Node.js Express & SQLite database persistence.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => handleSelectTab('whatsapp')}
              className={isLight ? 'btn-pill-cyan' : 'btn-minimalist'}
            >
              explore live ocr
            </button>

            <button
              onClick={handleSimulateNewDrop}
              className={`px-6 py-3 rounded-full font-heading text-sm font-semibold transition-all lowercase border ${
                isLight
                  ? 'bg-white hover:bg-slate-50 border-slate-300 text-slate-800 shadow-sm'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
              }`}
            >
              simulate photo drop
            </button>
          </div>
        </div>
      </section>

      {/* Target Content Section Anchor */}
      <section id="section-content" className="scroll-mt-24 max-w-7xl w-full mx-auto px-6 sm:px-8 py-6 z-10">
        
        {/* Section Title Pill */}
        <div className="mb-6 flex items-center justify-between pb-3 border-b border-slate-500/10">
          <span className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
            Active Section: {activeTab.replace('_', ' ')}
          </span>
          <span className="text-xs text-slate-500 font-mono">
            {geminiApiKey ? '🔑 Live Google Gemini AI Key Active' : '⚡ LocalStorage + SQLite Active'}
          </span>
        </div>

        {activeTab === 'whatsapp' && (
          <WhatsAppHub
            messages={whatsappMessages}
            onAddNewMessage={handleAddNewMessage}
            onSimulateNewDrop={handleSimulateNewDrop}
            onClearAllMessages={handleClearAllMessages}
          />
        )}

        {activeTab === 'schedule' && (
          <ScheduleView
            tasks={tasks}
            classes={classes}
            onToggleAttendance={handleToggleAttendance}
            onToggleTaskComplete={handleToggleTaskComplete}
            onRebalanceSchedule={handleRebalanceSchedule}
          />
        )}

        {activeTab === 'notes' && (
          <NotesAnalyzer
            noteAnalyses={notesAnalyses}
            onUploadNewNotes={handleUploadNewNotes}
            onDeleteNote={handleDeleteNote}
            geminiApiKey={geminiApiKey}
          />
        )}

        {activeTab === 'skills' && (
          <SkillRoadmaps
            skills={skills}
            workloadMode={workloadMode}
            setWorkloadMode={setWorkloadMode}
            onToggleModule={handleToggleModule}
          />
        )}

        {activeTab === 'solver' && (
          <HomeworkSolver
            queries={homeworkQueries}
            onSolveQuery={handleSolveQuery}
            geminiApiKey={geminiApiKey}
            setGeminiApiKey={setGeminiApiKey}
          />
        )}

        {activeTab === 'news' && (
          <EduNewsFeed
            news={newsFeed}
            onAddToSchedule={handleAddNewsToSchedule}
          />
        )}

        {activeTab === 'analytics' && (
          <PerformanceDashboard performance={performance} />
        )}
      </section>

      {/* Footer */}
      <footer className={`border-t py-6 mt-12 text-xs text-center z-10 transition-colors ${
        isLight ? 'bg-white/50 border-slate-200 text-slate-600' : 'bg-[#050508] border-white/5 text-slate-400'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono">
          <span>ClassSync AI — Built for College Intelligent Automation Competition 2026</span>
          <span>
            Node.js Express + SQLite Database Integration
          </span>
        </div>
      </footer>

      {/* Competition Challenge Alignment Modal */}
      <AutomationFlowModal
        isOpen={isChallengeModalOpen}
        onClose={() => setIsChallengeModalOpen(false)}
      />

    </div>
  );
}
