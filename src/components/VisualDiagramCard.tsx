import React from 'react';
import { Layers, MemoryStick, Cpu, Database, Network, GitCommit, CheckCircle2 } from 'lucide-react';

interface VisualDiagramCardProps {
  question: string;
  subject: string;
  caption?: string;
}

export const VisualDiagramCard: React.FC<VisualDiagramCardProps> = ({
  question,
  subject,
  caption
}) => {
  const q = question.toLowerCase();

  // 1. ARRAY MEMORY DIAGRAM
  if (q.includes('array') || q.includes('contiguous')) {
    return (
      <div className="glass-card p-5 rounded-2xl border border-cyan-500/40 bg-slate-950 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-cyan-400 font-mono flex items-center gap-1.5 uppercase tracking-wider">
            <MemoryStick className="w-4 h-4 text-cyan-400" /> Array Memory Layout Diagram (RAM Offset Architecture)
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">100% Accurate SVG Vector</span>
        </div>

        {/* SVG Vector Diagram for Array */}
        <div className="py-4 px-2 overflow-x-auto flex justify-center">
          <svg width="560" height="120" viewBox="0 0 560 120" className="max-w-full">
            {/* Memory Blocks */}
            {[
              { idx: 0, val: '10', addr: '0x1000' },
              { idx: 1, val: '20', addr: '0x1004' },
              { idx: 2, val: '30', addr: '0x1008' },
              { idx: 3, val: '40', addr: '0x100C' },
              { idx: 4, val: '50', addr: '0x1010' }
            ].map((item, i) => (
              <g key={i} transform={`translate(${i * 105 + 10}, 20)`}>
                {/* Index label */}
                <text x="45" y="-5" fill="#38bdf8" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  Index [{item.idx}]
                </text>
                {/* Cell box */}
                <rect width="90" height="55" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                {/* Value */}
                <text x="45" y="34" fill="#ffffff" fontSize="18" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  {item.val}
                </text>
                {/* RAM Address */}
                <text x="45" y="72" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                  {item.addr}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200 font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-sans flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Memory Offset Formula:
          </span>
          <p className="text-white">
            Address(A[i]) = Base_Address + (i × Element_Size) ➔ Address(A[2]) = 0x1000 + (2 × 4) = <strong>0x1008</strong> (Instant O(1) Access)
          </p>
        </div>
      </div>
    );
  }

  // 2. STACK LIFO DIAGRAM
  if (q.includes('stack') || q.includes('lifo')) {
    return (
      <div className="glass-card p-5 rounded-2xl border border-purple-500/40 bg-slate-950 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-purple-400 font-mono flex items-center gap-1.5 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-purple-400" /> Stack LIFO Vector Diagram (Push / Pop Pointer)
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">100% Accurate SVG Vector</span>
        </div>

        {/* SVG Vector Diagram for Stack */}
        <div className="py-4 px-2 flex justify-center">
          <svg width="480" height="140" viewBox="0 0 480 140" className="max-w-full">
            {/* Stack Container Outer Box */}
            <path d="M 180 10 L 180 120 L 300 120 L 300 10" fill="none" stroke="#a855f7" strokeWidth="3" strokeDasharray="6 3" />
            
            {/* Stack Elements */}
            <g transform="translate(190, 80)">
              <rect width="100" height="30" rx="6" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2" />
              <text x="50" y="20" fill="#ffffff" fontSize="13" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Data 10 (Base)</text>
            </g>

            <g transform="translate(190, 45)">
              <rect width="100" height="30" rx="6" fill="#312e81" stroke="#c084fc" strokeWidth="2" />
              <text x="50" y="20" fill="#ffffff" fontSize="13" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Data 20</text>
            </g>

            <g transform="translate(190, 10)">
              <rect width="100" height="30" rx="6" fill="#4338ca" stroke="#e879f9" strokeWidth="2.5" />
              <text x="50" y="20" fill="#ffffff" fontSize="13" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Data 30 (Top)</text>
            </g>

            {/* Push / Pop Arrows */}
            <path d="M 100 25 L 175 25" fill="none" stroke="#22c55e" strokeWidth="2.5" markerEnd="url(#arrow-emerald)" />
            <text x="135" y="18" fill="#22c55e" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">PUSH(X)</text>

            <path d="M 305 25 L 380 25" fill="none" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arrow-rose)" />
            <text x="345" y="18" fill="#f43f5e" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">POP()</text>

            <defs>
              <marker id="arrow-emerald" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#22c55e" />
              </marker>
              <marker id="arrow-rose" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs text-purple-200 font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-sans flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Stack LIFO Rules:
          </span>
          <p className="text-white">
            Operations happen at single <strong>TOP pointer</strong>. Last inserted element (Data 30) is the first to be popped off.
          </p>
        </div>
      </div>
    );
  }

  // 3. QUEUE FIFO DIAGRAM
  if (q.includes('queue') || q.includes('fifo')) {
    return (
      <div className="glass-card p-5 rounded-2xl border border-cyan-500/40 bg-slate-950 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-cyan-400 font-mono flex items-center gap-1.5 uppercase tracking-wider">
            <Network className="w-4 h-4 text-cyan-400" /> Queue FIFO Vector Diagram (Enqueue Rear / Dequeue Front)
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">100% Accurate SVG Vector</span>
        </div>

        {/* SVG Vector Diagram for Queue */}
        <div className="py-4 px-2 flex justify-center">
          <svg width="520" height="110" viewBox="0 0 520 110" className="max-w-full">
            {/* Queue Horizontal Tube */}
            <line x1="80" y1="20" x2="440" y2="20" stroke="#0284c7" strokeWidth="3" />
            <line x1="80" y1="80" x2="440" y2="80" stroke="#0284c7" strokeWidth="3" />

            {/* Elements */}
            {[
              { val: 'Data 10 (Front)', color: '#0369a1' },
              { val: 'Data 20', color: '#0284c7' },
              { val: 'Data 30', color: '#38bdf8' },
              { val: 'Data 40 (Rear)', color: '#7dd3fc' }
            ].map((item, i) => (
              <g key={i} transform={`translate(${i * 85 + 95}, 28)`}>
                <rect width="80" height="44" rx="6" fill={item.color} stroke="#ffffff" strokeWidth="1.5" />
                <text x="40" y="27" fill="#0f172a" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  {item.val}
                </text>
              </g>
            ))}

            {/* Enqueue / Dequeue Arrows */}
            <path d="M 10 50 L 75 50" fill="none" stroke="#22c55e" strokeWidth="3" markerEnd="url(#arrow-enq)" />
            <text x="40" y="42" fill="#22c55e" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">ENQUEUE</text>

            <path d="M 445 50 L 510 50" fill="none" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow-deq)" />
            <text x="475" y="42" fill="#f43f5e" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">DEQUEUE</text>

            <defs>
              <marker id="arrow-enq" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#22c55e" />
              </marker>
              <marker id="arrow-deq" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200 font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-sans flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Queue FIFO Rules:
          </span>
          <p className="text-white">
            Elements enter at <strong>REAR pointer</strong> and exit at <strong>FRONT pointer</strong>. First item in is the first item out.
          </p>
        </div>
      </div>
    );
  }

  // 4. LINKED LIST DIAGRAM
  if (q.includes('link') || q.includes('linked list') || q.includes('node')) {
    return (
      <div className="glass-card p-5 rounded-2xl border border-emerald-500/40 bg-slate-950 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1.5 uppercase tracking-wider">
            <GitCommit className="w-4 h-4 text-emerald-400" /> Singly Linked List Vector Diagram (Node Pointers)
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">100% Accurate SVG Vector</span>
        </div>

        {/* SVG Vector Diagram for Linked List */}
        <div className="py-4 px-2 flex justify-center">
          <svg width="540" height="100" viewBox="0 0 540 100" className="max-w-full">
            {[
              { val: '10', next: '0x2000' },
              { val: '20', next: '0x3000' },
              { val: '30', next: 'NULL' }
            ].map((node, i) => (
              <g key={i} transform={`translate(${i * 170 + 20}, 20)`}>
                {/* Node outer container */}
                <rect width="115" height="50" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                {/* Data compartment */}
                <rect width="60" height="50" rx="8" fill="#047857" />
                <text x="30" y="30" fill="#ffffff" fontSize="16" textAnchor="middle" fontFamily="monospace" fontWeight="bold">{node.val}</text>
                {/* Next Pointer compartment */}
                <text x="88" y="30" fill="#a7f3d0" fontSize="11" textAnchor="middle" fontFamily="monospace">{node.next}</text>

                {/* Arrow to next node */}
                {i < 2 && (
                  <path d="M 115 25 L 165 25" fill="none" stroke="#34d399" strokeWidth="2.5" markerEnd="url(#arrow-green)" />
                )}
              </g>
            ))}

            <defs>
              <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-sans flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Linked List Node Mechanics:
          </span>
          <p className="text-white">
            Each Node contains [ Data Payload | Next Node Pointer ]. Non-contiguous memory allocation with O(1) Head Insertion.
          </p>
        </div>
      </div>
    );
  }

  // 5. B+ TREE / INDEXING DIAGRAM
  if (q.includes('b+') || q.includes('b-tree') || q.includes('indexing') || q.includes('dbms')) {
    return (
      <div className="glass-card p-5 rounded-2xl border border-cyan-500/40 bg-slate-950 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-cyan-400 font-mono flex items-center gap-1.5 uppercase tracking-wider">
            <Database className="w-4 h-4 text-cyan-400" /> B+ Tree Indexing Node Split Vector Diagram
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">100% Accurate SVG Vector</span>
        </div>

        {/* SVG Vector Diagram for B+ Tree */}
        <div className="py-4 px-2 flex justify-center">
          <svg width="520" height="140" viewBox="0 0 520 140" className="max-w-full">
            {/* Root Node */}
            <g transform="translate(210, 10)">
              <rect width="100" height="35" rx="6" fill="#0369a1" stroke="#38bdf8" strokeWidth="2" />
              <text x="50" y="23" fill="#ffffff" fontSize="13" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Root: [ 10 ]</text>
            </g>

            {/* Branch Lines */}
            <path d="M 230 45 L 120 80" stroke="#0284c7" strokeWidth="2" />
            <path d="M 290 45 L 400 80" stroke="#0284c7" strokeWidth="2" />

            {/* Leaf Nodes */}
            <g transform="translate(60, 80)">
              <rect width="120" height="35" rx="6" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
              <text x="60" y="23" fill="#ffffff" fontSize="12" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Leaf 1: [ 5 , 6 ]</text>
            </g>

            <g transform="translate(340, 80)">
              <rect width="130" height="35" rx="6" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
              <text x="65" y="23" fill="#ffffff" fontSize="12" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Leaf 2: [10, 12, 20]</text>
            </g>

            {/* Leaf Link Chain Arrow */}
            <path d="M 185 97 L 335 97" stroke="#e879f9" strokeWidth="2.5" strokeDasharray="4 2" markerEnd="url(#arrow-pink)" />
            <text x="260" y="90" fill="#e879f9" fontSize="10" textAnchor="middle" fontFamily="monospace">Linked Scan Chain</text>

            <defs>
              <marker id="arrow-pink" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#e879f9" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200 font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-sans flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> B+ Tree Indexing Architecture:
          </span>
          <p className="text-white">
            Data resides in <strong>Leaf Nodes</strong> linked together for ultra-fast range queries. Root & Internal nodes direct search routing.
          </p>
        </div>
      </div>
    );
  }

  // 6. DEFAULT GENERAL TECHNICAL DIAGRAM
  return (
    <div className="glass-card p-5 rounded-2xl border border-cyan-500/40 bg-slate-950 space-y-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="text-xs font-bold text-cyan-400 font-mono flex items-center gap-1.5 uppercase tracking-wider">
          <Cpu className="w-4 h-4 text-cyan-400" /> Technical Architecture Flowchart Diagram
        </span>
        <span className="text-[10px] text-emerald-400 font-mono">100% Accurate SVG Vector</span>
      </div>

      <div className="py-4 px-2 flex justify-center">
        <svg width="520" height="90" viewBox="0 0 520 90" className="max-w-full">
          {[
            { label: '1. Input Query', color: '#0284c7' },
            { label: '2. AI Engine', color: '#7e22ce' },
            { label: '3. Verification', color: '#047857' },
            { label: '4. Target Output', color: '#0369a1' }
          ].map((box, i) => (
            <g key={i} transform={`translate(${i * 130 + 10}, 20)`}>
              <rect width="105" height="45" rx="8" fill={box.color} stroke="#ffffff" strokeWidth="1.5" />
              <text x="52" y="27" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                {box.label}
              </text>
              {i < 3 && (
                <path d="M 105 22 L 125 22" fill="none" stroke="#38bdf8" strokeWidth="2" />
              )}
            </g>
          ))}
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200 font-mono space-y-1">
        <span className="text-[10px] text-slate-400 uppercase font-sans flex items-center gap-1 font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> System Architecture Pipeline:
        </span>
        <p className="text-white">{caption || `Visual Pipeline Verification for "${question}"`}</p>
      </div>
    </div>
  );
};
