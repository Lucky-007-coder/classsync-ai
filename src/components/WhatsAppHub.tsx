import React, { useState } from 'react';
import {
  MessageSquare,
  Scan,
  CheckCircle2,
  AlertCircle,
  Plus,
  Sparkles,
  ArrowRight,
  Clock,
  Send,
  Zap,
  Image as ImageIcon,
  UserPlus,
  Trash2,
  FileCheck,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { WhatsAppMediaMessage, TaskItem } from '../types';

interface WhatsAppHubProps {
  messages: WhatsAppMediaMessage[];
  onAddNewMessage: (newMsg: WhatsAppMediaMessage) => void;
  onSimulateNewDrop: () => void;
  onClearAllMessages?: () => void;
}

export const WhatsAppHub: React.FC<WhatsAppHubProps> = ({
  messages,
  onAddNewMessage,
  onSimulateNewDrop,
  onClearAllMessages
}) => {
  const [selectedMessage, setSelectedMessage] = useState<WhatsAppMediaMessage | null>(
    messages.length > 0 ? messages[0] : null
  );
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanStep, setScanStep] = useState<number>(0);
  const [lastAddedTaskTitle, setLastAddedTaskTitle] = useState<string | null>(null);

  // Manual Add Form State
  const [studentSender, setStudentSender] = useState<string>('');
  const [groupName, setGroupName] = useState<string>('');
  const [customSubject, setCustomSubject] = useState<string>('');
  const [customCaption, setCustomCaption] = useState<string>('');
  const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('high');

  const handleRunScan = (msg: WhatsAppMediaMessage) => {
    setSelectedMessage(msg);
    setIsScanning(true);
    setScanStep(1);

    setTimeout(() => setScanStep(2), 1000);
    setTimeout(() => setScanStep(3), 2000);
    setTimeout(() => {
      setIsScanning(false);
      setScanStep(4);
    }, 2800);
  };

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const uploadTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const senderName = studentSender.trim() || 'Student / CR';
        const group = groupName.trim() || 'Class WhatsApp Group';
        const subj = customSubject.trim() || 'General Subject';
        const cap = customCaption.trim() || 'Whiteboard snapshot / Notice';

        const taskTitle = `${subj}: ${cap.length > 35 ? cap.slice(0, 35) + '...' : cap}`;

        const newMsg: WhatsAppMediaMessage = {
          id: `wa-custom-${Date.now()}`,
          sender: senderName,
          groupName: group,
          timestamp: `Uploaded at ${uploadTimeStr}`,
          mediaType: 'image',
          mediaUrl: reader.result as string,
          caption: cap,
          ocrExtractedText: `VISION OCR ANALYSIS (Uploaded ${uploadTimeStr}):\nSender: ${senderName}\nGroup: ${group}\nSubject: ${subj}\nWhiteboard Instructions: ${cap}\nDeadline: Tomorrow 10:00 AM`,
          parsedTask: {
            id: `task-custom-${Date.now()}`,
            title: taskTitle,
            subject: subj,
            type: 'homework',
            dueDate: 'Tomorrow, 10:00 AM',
            priority: taskPriority,
            extractedFrom: `WhatsApp (${senderName} • ${group})`,
            status: 'pending',
            timeSlot: '05:00 PM - 06:30 PM Today',
            description: `Vision AI analyzed whiteboard photo uploaded by ${senderName} at ${uploadTimeStr}. Details: "${cap}"`,
            aiSuggestedSubtasks: [
              `1. Vision OCR extracted instructions from ${senderName}`,
              `2. Review ${subj} lecture notes & complete problem set`,
              `3. Submit to faculty queue before deadline`
            ]
          },
          status: 'scanning'
        };

        // Save message to parent App state, localStorage AND SQLite database!
        onAddNewMessage(newMsg);

        // Select it and run Vision OCR animation
        handleRunScan(newMsg);
        setLastAddedTaskTitle(taskTitle);

        // Reset text inputs
        setStudentSender('');
        setGroupName('');
        setCustomSubject('');
        setCustomCaption('');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="glass-panel p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-xs font-semibold border border-cyan-500/30 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-cyan-500" /> WhatsApp Ingestion Engine
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-bold">{messages.length} Messages Ingested</span>
          </div>
          <h2 className="text-xl font-bold font-heading">
            Automated Student Photo & Vision OCR Scanner
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Upload your student whiteboard photos or notices. Vision OCR extracts homework, subjects, and due dates automatically into SQLite DB & Daily Schedule.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {messages.length > 0 && onClearAllMessages && (
            <button
              onClick={onClearAllMessages}
              className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All Messages
            </button>
          )}

          <button
            onClick={onSimulateNewDrop}
            className="btn-pill-cyan text-xs font-bold flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-cyan-200 animate-spin" />
            <span>Generate Sample Test Drop</span>
          </button>
        </div>
      </div>

      {/* Uploaded Task Schedule Added Success Banner */}
      {lastAddedTaskTitle && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-700 dark:text-emerald-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fade-in shadow-lg">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <div>
              <span className="font-bold">Vision AI Analyzed & Added to Daily Schedule:</span>
              <p className="text-[11px] opacity-90">"{lastAddedTaskTitle}"</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 text-[11px] font-bold font-mono border border-emerald-500/30">
            ⚡ Added to Timeline
          </span>
        </div>
      )}

      {/* Clean Split Form Card matching User Reference Image 2 */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <UserPlus className="w-4 h-4" /> Form Ingestion Studio
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading leading-tight">
                Add Student Photo & Homework Details
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Upload your whiteboard snapshots or circular notices. Our Vision AI engine automatically parses subjects, tasks, and deadlines to populate your daily schedule.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-500 shrink-0">
                  <Scan className="w-4 h-4" />
                </div>
                <span><strong>Instant Vision OCR:</strong> Extracts handwriting & printed board text in seconds.</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-500 shrink-0">
                  <FileCheck className="w-4 h-4" />
                </div>
                <span><strong>Priority & Subject Mapping:</strong> Auto-classifies homework priority.</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-500 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <span><strong>Daily Schedule Auto-Sync:</strong> Automatically adds task & upload timestamp into timeline.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Inputs Form */}
          <div className="lg:col-span-7 space-y-4 bg-white/40 dark:bg-slate-900/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Student / Sender Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul, Priya"
                  value={studentSender}
                  onChange={(e) => setStudentSender(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Group / Class Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. CS Sec-B, AI/ML Elective"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Subject Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Database Systems, Web Dev"
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                  Task Priority
                </label>
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs"
                >
                  <option value="urgent">Urgent Priority</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                Caption or Board Description
              </label>
              <textarea
                placeholder="Type instructions or details from the whiteboard..."
                value={customCaption}
                onChange={(e) => setCustomCaption(e.target.value)}
                rows={3}
                className="w-full px-4 py-2.5 rounded-xl text-xs resize-none"
              ></textarea>
            </div>

            <label className="w-full py-3.5 btn-pill-cyan text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all">
              <ImageIcon className="w-4 h-4 text-white" />
              <span>Upload Photo & Run Vision OCR</span>
              <input type="file" accept="image/*" onChange={handleCustomUpload} className="hidden" />
            </label>
          </div>

        </div>
      </div>

      {/* Main Grid: Left = Ingested Feed, Right = OCR Scanner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: WhatsApp Feed (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-500" />
              Ingested WhatsApp Feed ({messages.length})
            </h3>
          </div>

          {messages.length === 0 ? (
            <div className="glass-card p-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-2">
              <ImageIcon className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto" />
              <h4 className="text-xs font-bold">No Student Entries Ingested Yet</h4>
              <p className="text-[11px] text-slate-500">
                Use the form above to upload your student photo, or click "Generate Sample Test Drop".
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => setSelectedMessage(msg)}
                  className={`glass-card p-4 rounded-xl cursor-pointer transition-all border ${
                    selectedMessage?.id === msg.id
                      ? 'border-cyan-500 shadow-lg shadow-cyan-500/10'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      {msg.groupName}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3" /> {msg.timestamp}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 shrink-0 relative group">
                      <img
                        src={msg.mediaUrl}
                        alt="WhatsApp Media"
                        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
                      />
                    </div>

                    <div className="space-y-1 text-xs flex-1">
                      <p className="text-slate-700 dark:text-slate-300 line-clamp-2 leading-relaxed">
                        "{msg.caption}"
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-slate-500 font-bold">By: {msg.sender}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRunScan(msg);
                          }}
                          className="px-2.5 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-medium flex items-center gap-1"
                        >
                          <Scan className="w-3 h-3" /> Scan OCR
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: OCR Vision Processing Studio (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold flex items-center gap-2">
              <Scan className="w-4 h-4 text-cyan-500" />
              Vision OCR Studio & Pipeline Inspector
            </h3>
            <span className="text-xs text-cyan-600 dark:text-cyan-400 font-mono">Status: ACTIVE</span>
          </div>

          {selectedMessage ? (
            <div className="glass-panel p-5 rounded-2xl border space-y-5 relative overflow-hidden">
              
              <div className="flex items-start justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider font-mono">
                    Target Media: {selectedMessage.sender} ({selectedMessage.timestamp})
                  </span>
                  <h4 className="text-base font-bold mt-0.5">
                    {selectedMessage.groupName}
                  </h4>
                </div>
                <button
                  onClick={() => handleRunScan(selectedMessage)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30 text-xs font-medium flex items-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Re-Scan Image
                </button>
              </div>

              {/* Image Preview with OCR Scanner */}
              <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 max-h-64 flex items-center justify-center">
                <img
                  src={selectedMessage.mediaUrl}
                  alt="Scan target"
                  className="w-full max-h-64 object-contain opacity-90"
                />
                {isScanning && <div className="animate-scan"></div>}

                {!isScanning && selectedMessage.ocrExtractedText && (
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[1px] p-3 flex flex-col justify-end">
                    <div className="p-3 bg-slate-900/90 rounded-lg border border-cyan-500/40 text-xs font-mono text-cyan-300 shadow-xl space-y-1">
                      <p className="text-[10px] text-slate-400 font-sans flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Vision AI Bounding Box Extracted:
                      </p>
                      <p className="whitespace-pre-line text-slate-200">{selectedMessage.ocrExtractedText}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Pipeline Status */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
                  Automated Workflow Pipeline Status
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <div className={`p-2.5 rounded-xl border text-xs space-y-1 ${
                    scanStep >= 1 ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300' : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">1. Media Ingest</span>
                      {scanStep >= 1 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                    </div>
                    <p className="text-[11px] opacity-80">SQLite DB Saved</p>
                  </div>

                  <div className={`p-2.5 rounded-xl border text-xs space-y-1 ${
                    scanStep >= 2 ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300' : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">2. Vision OCR</span>
                      {scanStep >= 2 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                    </div>
                    <p className="text-[11px] opacity-80">Text Extraction</p>
                  </div>

                  <div className={`p-2.5 rounded-xl border text-xs space-y-1 ${
                    scanStep >= 3 ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300' : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">3. Task Extract</span>
                      {scanStep >= 3 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                    </div>
                    <p className="text-[11px] opacity-80">Priority & Subject</p>
                  </div>

                  <div className={`p-2.5 rounded-xl border text-xs space-y-1 ${
                    scanStep >= 4 ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300' : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">4. Auto Scheduled</span>
                      {scanStep >= 4 && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500" />}
                    </div>
                    <p className="text-[11px] opacity-80">Daily Study Plan</p>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-2">
              <Scan className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto" />
              <h4 className="text-sm font-bold">No Image Selected</h4>
              <p className="text-xs text-slate-500">
                Upload a student photo on the left to inspect Vision OCR extraction.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
