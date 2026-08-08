# 🎓 ClassSync AI — Autonomous College Workflow & Intelligent Automation Solution

> **Built for College Intelligent Automation Competition 2026**  
> *An end-to-end AI-powered web platform that automates student WhatsApp photo ingestion, whiteboard OCR task parsing, daily lecture schedule balancing, PDF notes analysis, and autonomous problem solving.*

---

## 🌟 Executive Summary & Problem Statement

In modern college environments, student workflows are severely fragmented. Critical assignment notices, whiteboard formulas, and class updates are continuously dropped into unstructured **WhatsApp groups**, causing students to miss deadlines and struggle with schedule management.

**ClassSync AI** automates this workflow end-to-end:
1. **Ingests student whiteboard photos** and notices from WhatsApp.
2. **Runs Vision OCR & NLP extraction** to identify subjects, priority, and submission deadlines.
3. **Auto-populates an optimized Daily Schedule** balanced around live college lecture attendance.
4. **Indexes PDF notes** in an embedded reader with AI gap detection, flashcards, and vector memory diagrams.
5. **Solves complex student queries** using an autonomous AI Agent powered by **Google Gemini 2.5 Flash API** or an offline solver.

---

## ✨ Key Features & Architecture

### 📱 1. WhatsApp Ingestion Engine & Vision OCR Scanner
* **Photo & Circular Upload:** Upload whiteboard snapshots or student circulars with custom metadata (Sender Name, Group, Subject, Priority).
* **Vision AI Processing:** Extracts handwritten/printed text, identifies subject deadlines, and auto-generates action subtasks.
* **Instant Schedule Sync:** Auto-injects extracted homework directly into the student's **Daily Schedule** timeline with upload timestamps.

### 📅 2. Automated Daily Schedule & Class Attendance Tracker
* **College Lecture Log:** Track attendance compliance (Attended vs Missed) for daily lectures (DBMS, Algorithms, Web Tech, Computer Architecture).
* **Auto-Rebalance Engine:** 1-Click AI schedule rebalancing prioritizing urgent WhatsApp homework and exam crunch workloads.
* **LocalStorage & SQLite Backup:** All tasks, attendance records, and schedule slots persist seamlessly.

### 📑 3. AI Notes Analyzer, Search & Embedded PDF Reader
* **Embedded Document Viewer:** View uploaded PDF notes directly in an on-screen document reader.
* **Real-time Topic Search:** Filter uploaded notes by keyword, subject, or summary.
* **AI Knowledge Gap Detection:** Identifies missing concepts, highlights key theorems, and auto-generates flip-to-read revision flashcards.

### 🤖 4. Autonomous AI Agent Solver & Live Gemini 2.5 Flash API
* **100% Accurate Vector SVG Memory Diagrams:** Generates exact interactive vector diagrams for data structures (Array RAM offsets `0x1000`, Stack LIFO, Queue FIFO, Linked List node pointers, B+ Tree index splits).
* **Step-by-Step Mathematical Derivations:** Formulates parameter bounds, asymptotic bounds ($O(1)$, $O(N \log N)$), and code blocks.
* **Live Google Gemini 2.5 Flash Integration:** Connect your Google Gemini API Key via the top navbar for live LLM reasoning.

### 🗄️ 5. Node.js Express REST API & Persistent SQLite Database
* **Express Server (`server/index.js`):** REST API running on `http://localhost:5000`.
* **SQLite Database (`server/classsync.db`):** Persistent database storing students, WhatsApp messages, tasks, classes, and note analyses across browser sessions.

### 🎨 6. Ambient Gemini Design System & Dual Theme Switcher
* **Gemini Background Aura Orbs:** Glowing ambient floating light orbs.
* **Light & Dark Mode:** Toggle between crisp high-contrast Light mode and sleek dark glassmorphism.

---

## 🛠️ Technology Stack

| Component | Technology Used |
| :--- | :--- |
| **Frontend Framework** | React 18, Vite 5, TypeScript |
| **Styling & Design** | Custom Vanilla CSS Design System, Tailwind CSS v3, Lucide React Icons |
| **Backend API** | Node.js, Express.js (`server/index.js`), CORS |
| **Database** | SQLite3 (`server/classsync.db` & `server/db.js`), LocalStorage fallback |
| **AI Integration** | Google Gemini 2.5 Flash REST API (`src/utils/geminiApi.ts`), Autonomous AI Solver Agent (`src/utils/aiSolverAgent.ts`) |
| **Visuals & Effects** | Vector SVG Diagram Engine (`VisualDiagramCard.tsx`), Canvas Confetti |

---

## 🚀 Quick Start & Installation

### Prerequisites
* **Node.js** (v18 or higher)
* **npm** (v9 or higher)

### 1. Clone & Install Dependencies
```bash
cd classsync-ai
npm install
```

### 2. Configure Environment Variables (Optional for Live Gemini API)
Create a `.env` file in the project root:
```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key_here
```
*(Note: If no API key is provided, the application automatically uses its built-in offline AI Agent Solver!)*

### 3. Run Development Server (Backend + Frontend)
```bash
npm run dev
```
This launches both the **Node.js Express API Server** (`http://localhost:5000`) and the **Vite React App** (`http://localhost:3000`) concurrently.

### 4. Build for Production
```bash
npm run build
```

---

## 📁 Project Directory Structure

```text
classsync-ai/
├── server/
│   ├── db.js              # SQLite Database Schema & Table Initializer
│   ├── index.js           # Express REST API Routes (Students, Messages, Tasks, Notes)
│   └── classsync.db       # Persistent SQLite Local Database File
├── src/
│   ├── components/
│   │   ├── Header.tsx             # Navbar, Theme Switcher & Gemini API Key Popover
│   │   ├── WhatsAppHub.tsx        # Student Photo Upload & Vision OCR Studio
│   │   ├── ScheduleView.tsx       # Daily Work Timeline & Lecture Attendance Record
│   │   ├── NotesAnalyzer.tsx      # PDF Reader, Topic Search & AI Question Solver
│   │   ├── HomeworkSolver.tsx     # Autonomous AI Agent Homework Solver
│   │   ├── VisualDiagramCard.tsx  # 100% Accurate Vector SVG Memory & Architecture Diagrams
│   │   ├── SkillRoadmaps.tsx      # Tech Domain Skill Tracks & Balancer
│   │   ├── EduNewsFeed.tsx        # Hackathons & Exam Alert Feed
│   │   ├── PerformanceDashboard.tsx # Consistency Score & AI Recommendations
│   │   └── AutomationFlowModal.tsx # Competition Challenge Modal
│   ├── utils/
│   │   ├── aiSolverAgent.ts       # Offline Autonomous AI Solver Agent Engine
│   │   └── geminiApi.ts           # Live Google Gemini 2.5 Flash REST API Service
│   ├── api.ts                     # Frontend REST Client connecting React to Express API
│   ├── mockData.ts                # Initial Datasets & Course Data
│   ├── types.ts                   # TypeScript Interfaces & Models
│   ├── App.tsx                    # Core Master React Component
│   ├── main.tsx                   # React DOM Root Entrypoint
│   └── index.css                  # Design Tokens, Gemini Orbs & Theme Styling
├── package.json                   # Project Scripts & Dependencies
├── vite.config.ts                 # Vite Bundler Config
└── README.md                      # Comprehensive Technical Documentation
```

---

## 🏆 Competition Challenge Alignment

| Challenge Requirement | ClassSync AI Solution |
| :--- | :--- |
| **Real-World Bottleneck** | Students losing assignment notices & whiteboard photos in noisy WhatsApp groups. |
| **Intelligent Automation** | Vision OCR extracts deadlines automatically and schedules study slots without manual calendar entry. |
| **End-to-End Execution** | Full-stack solution complete with Express backend, SQLite DB, PDF reader, and live Gemini AI reasoning. |

---

## 📄 License

Distributed under the MIT License. Built for the College Intelligent Automation Competition 2026.
