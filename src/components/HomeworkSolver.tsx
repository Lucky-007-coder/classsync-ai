import React, { useState } from 'react';
import {
  HelpCircle,
  Sparkles,
  Send,
  CheckCircle2,
  BookOpen,
  Layers,
  Zap,
  Code,
  ShieldCheck,
  Key
} from 'lucide-react';
import { HomeworkQuery } from '../types';
import { runAISolverAgent, DetailedAgentSolution } from '../utils/aiSolverAgent';
import { callLiveGeminiAPI } from '../utils/geminiApi';
import { VisualDiagramCard } from './VisualDiagramCard';

interface HomeworkSolverProps {
  queries: HomeworkQuery[];
  onSolveQuery: (query: HomeworkQuery) => void;
  geminiApiKey?: string;
  setGeminiApiKey?: (key: string) => void;
}

export const HomeworkSolver: React.FC<HomeworkSolverProps> = ({
  queries,
  onSolveQuery,
  geminiApiKey,
  setGeminiApiKey
}) => {
  const [inputText, setInputText] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('Database Systems');
  const [isSolving, setIsSolving] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Active AI Agent Detailed Solution
  const [agentSolution, setAgentSolution] = useState<DetailedAgentSolution>(
    runAISolverAgent('How do you construct a B+ Tree of order 3 for keys: 10, 20, 5, 6, 12, 30?', 'Database Systems')
  );

  const handleAskAI = async () => {
    if (!inputText.trim()) return;
    setIsSolving(true);
    setSelectedOption(null);

    try {
      let detailedSol: DetailedAgentSolution;
      if (geminiApiKey && geminiApiKey.trim()) {
        detailedSol = await callLiveGeminiAPI(inputText, selectedSubject, geminiApiKey);
      } else {
        detailedSol = runAISolverAgent(inputText, selectedSubject);
      }

      setAgentSolution(detailedSol);

      const newQuery: HomeworkQuery = {
        id: `hq-${Date.now()}`,
        question: inputText,
        subject: selectedSubject,
        solutionSteps: detailedSol.solutionSteps.map((s) => `Step ${s.stepNumber}: ${s.title} — ${s.description}`),
        finalAnswer: detailedSol.finalVerifiedAnswer,
        conceptualExplanation: detailedSol.conceptualExplanation,
        quizQuestion: {
          question: detailedSol.interactiveQuiz.question,
          options: detailedSol.interactiveQuiz.options,
          correctIndex: detailedSol.interactiveQuiz.correctIndex
        }
      };

      onSolveQuery(newQuery);
      setInputText('');
    } catch (err: any) {
      alert(`Gemini API Notice: ${err.message || 'Falling back to offline AI Agent'}`);
      setAgentSolution(runAISolverAgent(inputText, selectedSubject));
    } finally {
      setIsSolving(false);
    }
  };

  const samplePrompts = [
    { subject: 'Database Systems', text: 'How do you construct a B+ Tree of order 3 for keys: 10, 20, 5, 6, 12, 30?' },
    { subject: 'Algorithms & DSA', text: 'what is an array' },
    { subject: 'Algorithms & DSA', text: 'what is a stack' },
    { subject: 'Algorithms & DSA', text: 'what is a queue' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-heading">
              Autonomous AI Agent Problem Solver & Tutor
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-xs font-semibold border border-cyan-500/30 font-mono flex items-center gap-1">
              <Key className="w-3.5 h-3.5" />
              {geminiApiKey ? 'Live Google Gemini AI Connected' : 'Offline AI Solver Ready'}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
            Ask any complex homework, coding, math, or DBMS question. Solves with step-by-step mathematical proofs, formulas, and 100% accurate vector memory diagrams.
          </p>
        </div>
      </div>

      {/* Input Form */}
      <div className="glass-panel p-5 sm:p-6 rounded-2xl border space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2.5 rounded-xl text-xs shrink-0"
          >
            <option value="Database Systems">Database Systems</option>
            <option value="Algorithms & DSA">Algorithms & DSA</option>
            <option value="Web Technologies">Web Technologies</option>
            <option value="Machine Learning">Machine Learning</option>
            <option value="Applied Physics">Applied Physics</option>
          </select>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
            placeholder="Ask AI Agent your question (e.g. what is an array, what is a stack)..."
            className="flex-1 px-4 py-2.5 rounded-xl text-xs"
          />

          <button
            onClick={handleAskAI}
            disabled={isSolving}
            className="btn-pill-cyan text-xs font-bold flex items-center justify-center gap-2 shrink-0"
          >
            {isSolving ? (
              <>
                <Sparkles className="w-4 h-4 text-cyan-200 animate-spin" />
                <span>AI Solving...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Run AI Solver</span>
              </>
            )}
          </button>
        </div>

        {/* Sample Question Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 font-mono text-[11px] font-bold">Try Sample Agent Problems:</span>
          {samplePrompts.map((sp, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedSubject(sp.subject);
                setInputText(sp.text);
              }}
              className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-cyan-500/10 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-[11px] transition-all"
            >
              {sp.text}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed AI Agent Solution Dashboard Display */}
      {agentSolution && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/40 space-y-6 shadow-2xl">
          
          {/* Solution Top Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> {agentSolution.agentStatus}
                </span>
                <span className="text-xs text-slate-500 font-mono">Domain: {agentSolution.problemClassification}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold font-heading mt-2">
                Q: {agentSolution.question}
              </h3>
            </div>

            <span className="px-3 py-1 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold shrink-0">
              {agentSolution.subject}
            </span>
          </div>

          {/* 100% Accurate Vector SVG Memory & Architecture Diagram */}
          <VisualDiagramCard
            question={agentSolution.question}
            subject={agentSolution.subject}
            caption={agentSolution.diagramCaption}
          />

          {/* Detailed Step-by-Step AI Agent Derivations */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
              <Layers className="w-4 h-4" /> Detailed Step-by-Step Agent Resolution
            </h4>

            <div className="space-y-3">
              {agentSolution.solutionSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-cyan-600 dark:text-cyan-400 font-mono">
                      Step {step.stepNumber}: {step.title}
                    </span>
                    <span className="text-[10px] text-emerald-500 font-mono">Verified</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>

                  {step.formulaOrCode && (
                    <div className="mt-2 p-3 rounded-xl bg-slate-950 text-cyan-300 font-mono text-xs overflow-x-auto border border-slate-800">
                      <pre className="whitespace-pre-wrap">{step.formulaOrCode}</pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Highlighted Verified Final Output */}
          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-700 dark:text-emerald-200 space-y-1">
            <div className="flex items-center gap-2 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Final Verified Output Answer:
            </div>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              {agentSolution.finalVerifiedAnswer}
            </p>
          </div>

          {/* Formula Sheet & Conceptual Intuition */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="glass-card p-4 rounded-xl space-y-2 border border-slate-200 dark:border-slate-800">
              <h5 className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Conceptual Takeaway
              </h5>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {agentSolution.conceptualExplanation}
              </p>
            </div>

            <div className="glass-card p-4 rounded-xl space-y-2 border border-slate-200 dark:border-slate-800">
              <h5 className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Code className="w-4 h-4" /> Formula & Theorem Reference
              </h5>
              <ul className="text-xs space-y-1 font-mono text-slate-600 dark:text-slate-300">
                {agentSolution.formulaSheet.map((f, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="text-cyan-500">•</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Quiz Me Widget */}
          {agentSolution.interactiveQuiz && (
            <div className="glass-card p-5 rounded-2xl border border-purple-500/30 bg-purple-500/5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-purple-600 dark:text-purple-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-purple-500" /> Interactive Verification Quiz
                </h4>
                <span className="text-[11px] text-purple-500 font-mono font-bold">Practice Question</span>
              </div>

              <p className="text-xs sm:text-sm font-bold">{agentSolution.interactiveQuiz.question}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {agentSolution.interactiveQuiz.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === agentSolution.interactiveQuiz.correctIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedOption(idx)}
                      className={`p-3 rounded-xl border text-left font-medium transition-all ${
                        selectedOption === null
                          ? 'glass-card text-slate-700 dark:text-slate-300 hover:border-purple-500'
                          : isSelected && isCorrect
                          ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-200'
                          : isSelected && !isCorrect
                          ? 'border-rose-500 bg-rose-500/20 text-rose-700 dark:text-rose-200'
                          : 'opacity-50'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="p-3 rounded-xl bg-slate-950 text-xs font-mono">
                  {selectedOption === agentSolution.interactiveQuiz.correctIndex ? (
                    <span className="text-emerald-400 font-bold">
                      🎉 Correct Answer! {agentSolution.interactiveQuiz.explanation}
                    </span>
                  ) : (
                    <span className="text-rose-400 font-bold">
                      ❌ Incorrect. Correct Option #{agentSolution.interactiveQuiz.correctIndex + 1}: {agentSolution.interactiveQuiz.explanation}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

        </div>
      )}
    </div>
  );
};
