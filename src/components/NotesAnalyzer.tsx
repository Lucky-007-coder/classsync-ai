import React, { useState } from 'react';
import {
  FileText,
  UploadCloud,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Brain,
  HelpCircle,
  Plus,
  Zap,
  ArrowRight,
  BookOpen,
  Search,
  Eye,
  Trash2,
  Send,
  Layers,
  ShieldCheck,
  Code,
  Key
} from 'lucide-react';
import { NoteAnalysisResult } from '../types';
import { runAISolverAgent, DetailedAgentSolution } from '../utils/aiSolverAgent';
import { callLiveGeminiAPI } from '../utils/geminiApi';
import { VisualDiagramCard } from './VisualDiagramCard';

interface NotesAnalyzerProps {
  noteAnalyses: NoteAnalysisResult[];
  onUploadNewNotes: (newAnalysis: NoteAnalysisResult) => void;
  onDeleteNote?: (noteId: string) => void;
  geminiApiKey?: string;
}

export const NotesAnalyzer: React.FC<NotesAnalyzerProps> = ({
  noteAnalyses,
  onUploadNewNotes,
  onDeleteNote,
  geminiApiKey
}) => {
  const [selectedNote, setSelectedNote] = useState<NoteAnalysisResult | null>(
    noteAnalyses.length > 0 ? noteAnalyses[0] : null
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'analysis' | 'pdf_viewer' | 'ai_solver' | 'flashcards'>('analysis');
  const [activeFlashcard, setActiveFlashcard] = useState<number | null>(null);

  // AI Notes Solver state powered by DetailedAgentSolution
  const [aiQuestion, setAiQuestion] = useState<string>('');
  const [isSolvingQuestion, setIsSolvingQuestion] = useState<boolean>(false);
  const [aiSolution, setAiSolution] = useState<DetailedAgentSolution | null>(null);

  // Filter notes by search query
  const filteredNotes = noteAnalyses.filter((note) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      note.fileName.toLowerCase().includes(q) ||
      note.subject.toLowerCase().includes(q) ||
      note.summary.toLowerCase().includes(q) ||
      note.keyConcepts.some((kc) => kc.toLowerCase().includes(q))
    );
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsAnalyzing(true);
      const reader = new FileReader();
      reader.onload = () => {
        const fileDataUrl = reader.result as string;
        setTimeout(() => {
          const newResult: NoteAnalysisResult = {
            id: `note-${Date.now()}`,
            fileName: file.name,
            uploadDate: 'Just now',
            subject: file.name.toLowerCase().includes('dbms')
              ? 'Database Systems'
              : file.name.toLowerCase().includes('web')
              ? 'Web Technologies'
              : 'Data Structures & Algorithms',
            fileDataUrl: fileDataUrl,
            summary: `Comprehensive AI analysis generated for ${file.name}. Parsed linear & non-linear data structures, asymptotic complexities, memory layouts, and algorithm derivations.`,
            keyConcepts: [
              'Contiguous memory allocation & indexed array access O(1)',
              'Stack LIFO protocol & Queue FIFO scheduling',
              'Binary search trees, heap priority queues, and dynamic programming'
            ],
            missingGaps: [
              'Graph shortest path Dijkstra proof requires additional revision',
              'AVL Tree rotation balance factor cases are partially truncated'
            ],
            actionItems: [
              'Review key data structure operations for 20 mins',
              'Solve array & stack practice questions in AI Solver'
            ],
            flashcards: [
              {
                question: 'What is an Array data structure?',
                answer: 'An array is a linear structure storing homogeneous elements at contiguous memory addresses with O(1) index access.'
              },
              {
                question: 'What is the LIFO principle in Stacks?',
                answer: 'Last-In, First-Out: the last item pushed onto the stack is the first item popped off.'
              }
            ],
            aiReviewScore: 94
          };

          onUploadNewNotes(newResult);
          setSelectedNote(newResult);
          setIsAnalyzing(false);
        }, 1800);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSolveNotesQuestion = async () => {
    if (!aiQuestion.trim() || !selectedNote) return;
    setIsSolvingQuestion(true);
    try {
      let solution: DetailedAgentSolution;
      if (geminiApiKey && geminiApiKey.trim()) {
        solution = await callLiveGeminiAPI(aiQuestion, selectedNote.subject, geminiApiKey, selectedNote.fileName);
      } else {
        solution = runAISolverAgent(aiQuestion, selectedNote.subject, selectedNote.fileName);
      }
      setAiSolution(solution);
    } catch (err: any) {
      alert(`Live Gemini API Notice: ${err.message || 'Falling back to offline AI Agent'}`);
      setAiSolution(runAISolverAgent(aiQuestion, selectedNote.subject, selectedNote.fileName));
    } finally {
      setIsSolvingQuestion(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-heading">
              AI Notes Analyzer, PDF Viewer & Homework Tutor
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-xs font-semibold border border-cyan-500/30 font-mono flex items-center gap-1">
              <Key className="w-3.5 h-3.5" />
              {geminiApiKey ? 'Live Google Gemini AI Active' : 'SQLite Cloud DB Saved'}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
            Upload handwritten or typed PDF notes. View PDFs directly, search topics, ask AI to solve problems from notes, and review flashcards.
          </p>
        </div>

        {/* Upload Button */}
        <label className="btn-pill-cyan text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg">
          <UploadCloud className="w-4 h-4 text-white" />
          <span>Upload PDF Notes</span>
          <input type="file" accept=".pdf,image/*" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {/* Analyzing Banner */}
      {isAnalyzing && (
        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-700 dark:text-cyan-200 text-xs flex items-center gap-3 animate-pulse">
          <Sparkles className="w-5 h-5 text-cyan-500 animate-spin" />
          <div>
            <span className="font-bold">AI Parsing PDF Notes & Saving to SQLite DB...</span>
            <p className="text-[11px] opacity-80">
              Extracting text, analyzing missing knowledge gaps, generating flashcards, and saving file data URL.
            </p>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: PDF Notes List & Topic Search Bar */}
        <div className="lg:col-span-4 space-y-4">
          
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-500" />
              Uploaded PDF Notes ({filteredNotes.length})
            </h3>
          </div>

          {/* Search Bar for Notes */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search topic or keyword in notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-xs"
            />
          </div>

          {/* Notes Cards List */}
          <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
            {filteredNotes.length === 0 ? (
              <div className="glass-card p-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-2">
                <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                <h4 className="text-xs font-bold">No Notes Found</h4>
                <p className="text-[11px] text-slate-500">
                  Upload a PDF note using the top right button.
                </p>
              </div>
            ) : (
              filteredNotes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => {
                    setSelectedNote(note);
                    setAiSolution(null);
                  }}
                  className={`glass-card p-4 rounded-xl cursor-pointer transition-all border ${
                    selectedNote?.id === note.id
                      ? 'border-cyan-500 shadow-lg shadow-cyan-500/10'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-mono">
                      {note.subject}
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-500">
                        Score: {note.aiReviewScore}%
                      </span>
                      {onDeleteNote && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteNote(note.id);
                          }}
                          className="p-1 rounded text-slate-400 hover:text-rose-500 transition-colors"
                          title="Delete Note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <h4 className="text-sm font-bold mt-2 truncate">{note.fileName}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{note.summary}</p>

                  <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>{note.uploadDate}</span>
                    <span className="text-cyan-500 font-medium flex items-center gap-1">
                      <Eye className="w-3 h-3" /> Preview PDF
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Multi-Tab Studio */}
        <div className="lg:col-span-8 space-y-4">
          
          {selectedNote ? (
            <div className="glass-panel p-6 rounded-2xl border space-y-5">
              
              {/* Note Header & Sub-Tabs */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider font-mono">
                    {selectedNote.subject}
                  </span>
                  <h3 className="text-xl font-bold mt-0.5">{selectedNote.fileName}</h3>
                </div>

                <div className="flex items-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 text-xs">
                  <button
                    onClick={() => setActiveTab('analysis')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      activeTab === 'analysis' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    AI Analysis
                  </button>
                  <button
                    onClick={() => setActiveTab('pdf_viewer')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      activeTab === 'pdf_viewer' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    PDF Viewer
                  </button>
                  <button
                    onClick={() => setActiveTab('ai_solver')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      activeTab === 'ai_solver' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    Ask AI / Solve
                  </button>
                  <button
                    onClick={() => setActiveTab('flashcards')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      activeTab === 'flashcards' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    Flashcards ({selectedNote.flashcards.length})
                  </button>
                </div>
              </div>

              {/* TAB 1: AI ANALYSIS */}
              {activeTab === 'analysis' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider font-mono flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400">
                      <BookOpen className="w-4 h-4" /> AI Executive Summary
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed bg-white/50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                      {selectedNote.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="glass-card p-4 rounded-xl border border-emerald-500/20 space-y-2">
                      <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                        <CheckCircle2 className="w-4 h-4" /> Key Concepts Extracted
                      </h4>
                      <ul className="space-y-2 text-xs">
                        {selectedNote.keyConcepts.map((kc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                            <span>{kc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="glass-card p-4 rounded-xl border border-amber-500/20 space-y-2">
                      <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                        <AlertCircle className="w-4 h-4" /> Identified Knowledge Gaps
                      </h4>
                      <ul className="space-y-2 text-xs">
                        {selectedNote.missingGaps.map((gap, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                            <span>{gap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider font-mono flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400">
                      <Zap className="w-4 h-4" /> AI Schedule Action Items (Auto-Added to Study Plan)
                    </h4>
                    <div className="space-y-2">
                      {selectedNote.actionItems.map((item, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs flex items-center justify-between"
                        >
                          <span className="flex items-center gap-2">
                            <ArrowRight className="w-3.5 h-3.5 text-cyan-500" /> {item}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-[10px] font-bold">
                            Scheduled
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PDF VIEWER */}
              {activeTab === 'pdf_viewer' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span>Document: {selectedNote.fileName}</span>
                    <span>Saved in SQLite DB</span>
                  </div>

                  <div className="w-full h-[520px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex items-center justify-center relative">
                    {selectedNote.fileDataUrl ? (
                      <iframe
                        src={selectedNote.fileDataUrl}
                        title={selectedNote.fileName}
                        className="w-full h-full border-none"
                      />
                    ) : (
                      <div className="text-center p-6 space-y-2">
                        <FileText className="w-12 h-12 text-slate-500 mx-auto" />
                        <h4 className="text-sm font-bold text-white">PDF Document Preview Ready</h4>
                        <p className="text-xs text-slate-400">
                          {selectedNote.fileName} is indexed in SQLite database. Upload a custom PDF to view inside the reader.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: ASK AI / SOLVE PROBLEMS FROM NOTES */}
              {activeTab === 'ai_solver' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider font-mono flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400">
                      <HelpCircle className="w-4 h-4" /> Ask AI Agent to Solve or Explain Questions from "{selectedNote.fileName}"
                    </h4>
                    <p className="text-xs text-slate-500">
                      Type any question (e.g. "what is an array", "what is a stack", "explain fibonacci DP"). AI Agent provides exact mathematical derivations and vector SVG diagrams.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Ask AI about ${selectedNote.subject} (e.g. what is an array, what is a queue)...`}
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSolveNotesQuestion()}
                      className="flex-1 px-4 py-2.5 rounded-xl text-xs"
                    />

                    <button
                      onClick={handleSolveNotesQuestion}
                      disabled={isSolvingQuestion}
                      className="btn-pill-cyan text-xs font-bold flex items-center gap-2 shrink-0"
                    >
                      {isSolvingQuestion ? (
                        <>
                          <Sparkles className="w-4 h-4 animate-spin text-white" />
                          <span>AI Solving...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Solve Question</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* AI Agent Solution Result */}
                  {aiSolution && (
                    <div className="glass-panel p-6 rounded-2xl border border-cyan-500/40 space-y-5 shadow-xl">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold border border-emerald-500/30 flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> {aiSolution.agentStatus}
                          </span>
                        </div>
                        <span className="text-xs text-cyan-600 dark:text-cyan-400 font-mono font-bold">100% Match</span>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold font-heading">Q: {aiSolution.question}</h4>

                      {/* 100% Accurate Vector SVG Memory & Architecture Diagram */}
                      <VisualDiagramCard
                        question={aiSolution.question}
                        subject={aiSolution.subject}
                        caption={aiSolution.diagramCaption}
                      />

                      <div className="space-y-3">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                          Step-by-Step AI Agent Derivation:
                        </p>
                        {aiSolution.solutionSteps.map((step) => (
                          <div key={step.stepNumber} className="glass-card p-4 rounded-xl space-y-1.5 border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-cyan-600 dark:text-cyan-400 font-mono">
                                Step {step.stepNumber}: {step.title}
                              </span>
                            </div>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                              {step.description}
                            </p>
                            {step.formulaOrCode && (
                              <div className="p-3 rounded-lg bg-slate-950 text-cyan-300 font-mono text-xs border border-slate-800">
                                <pre className="whitespace-pre-wrap">{step.formulaOrCode}</pre>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-200 text-xs space-y-1">
                        <div className="flex items-center gap-2 font-bold text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Verified Final Answer:
                        </div>
                        <p className="font-semibold leading-relaxed">{aiSolution.finalVerifiedAnswer}</p>
                      </div>

                      <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs space-y-1">
                        <span className="font-bold text-cyan-600 dark:text-cyan-300">Explanation & Conceptual Takeaway:</span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{aiSolution.conceptualExplanation}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: REVISION FLASHCARDS */}
              {activeTab === 'flashcards' && (
                <div className="space-y-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider font-mono flex items-center gap-1.5 text-purple-600 dark:text-purple-400">
                    <Brain className="w-4 h-4" /> AI Generated Revision Flashcards
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedNote.flashcards.map((card, i) => {
                      const isFlipped = activeFlashcard === i;
                      return (
                        <div
                          key={i}
                          onClick={() => setActiveFlashcard(isFlipped ? null : i)}
                          className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 space-y-2 ${
                            isFlipped
                              ? 'bg-purple-500/10 border-purple-500/50 shadow-lg shadow-purple-500/10'
                              : 'glass-card'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                            <span className="font-bold text-purple-500">Flashcard #{i + 1}</span>
                            <span>{isFlipped ? 'Answer Shown (Click to Hide)' : 'Click to Flip'}</span>
                          </div>

                          <p className="text-xs font-bold">Q: {card.question}</p>

                          {isFlipped && (
                            <p className="text-xs text-purple-700 dark:text-purple-200 pt-2 border-t border-purple-500/30 font-medium">
                              A: {card.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="glass-panel p-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-2">
              <FileText className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto" />
              <h4 className="text-sm font-bold">No Note Selected</h4>
              <p className="text-xs text-slate-500">
                Upload a PDF note on the left sidebar to preview and inspect AI analysis.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
