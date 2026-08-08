import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'classsync.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
  }
});

// Initialize Tables
db.serialize(() => {
  // 1. Students Table
  db.run(`
    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      rollNo TEXT,
      groupName TEXT,
      email TEXT,
      attendancePercent REAL DEFAULT 90.0,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 2. WhatsApp Ingested Messages Table
  db.run(`
    CREATE TABLE IF NOT EXISTS whatsapp_messages (
      id TEXT PRIMARY KEY,
      sender TEXT NOT NULL,
      groupName TEXT NOT NULL,
      timestamp TEXT NOT NULL,
      mediaType TEXT DEFAULT 'image',
      mediaUrl TEXT,
      caption TEXT,
      ocrExtractedText TEXT,
      status TEXT DEFAULT 'processed',
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 3. Automated Tasks Table
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subject TEXT NOT NULL,
      type TEXT DEFAULT 'homework',
      dueDate TEXT,
      priority TEXT DEFAULT 'high',
      extractedFrom TEXT,
      status TEXT DEFAULT 'pending',
      timeSlot TEXT,
      description TEXT,
      aiSuggestedSubtasks TEXT
    )
  `);

  // 4. College Classes & Attendance Table
  db.run(`
    CREATE TABLE IF NOT EXISTS class_sessions (
      id TEXT PRIMARY KEY,
      subject TEXT NOT NULL,
      code TEXT NOT NULL,
      professor TEXT,
      room TEXT,
      time TEXT,
      day TEXT DEFAULT 'Today',
      attended INTEGER DEFAULT 1,
      notesUploaded INTEGER DEFAULT 0,
      syllabusTopic TEXT
    )
  `);

  // 5. Notes PDF & AI Analysis Table (Persistent SQLite Cloud Database)
  db.run(`
    CREATE TABLE IF NOT EXISTS note_analyses (
      id TEXT PRIMARY KEY,
      fileName TEXT NOT NULL,
      uploadDate TEXT NOT NULL,
      subject TEXT NOT NULL,
      fileDataUrl TEXT,
      summary TEXT,
      keyConcepts TEXT,
      missingGaps TEXT,
      actionItems TEXT,
      flashcards TEXT,
      aiReviewScore INTEGER DEFAULT 90,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

export default db;
