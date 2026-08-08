import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Serve compiled React frontend dist assets in production
app.use(express.static(path.join(__dirname, '../dist')));

// -------------------------------------------------------------
// 1. STUDENTS API ENDPOINTS
// -------------------------------------------------------------
app.get('/api/students', (req, res) => {
  db.all('SELECT * FROM students ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/students', (req, res) => {
  const { id, name, rollNo, groupName, email, attendancePercent } = req.body;
  const studentId = id || `std-${Date.now()}`;

  const query = `
    INSERT INTO students (id, name, rollNo, groupName, email, attendancePercent)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [studentId, name, rollNo, groupName, email, attendancePercent || 90.0], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: studentId, message: 'Student record saved to SQLite database!' });
  });
});

// -------------------------------------------------------------
// 2. WHATSAPP MESSAGES API ENDPOINTS
// -------------------------------------------------------------
app.get('/api/messages', (req, res) => {
  db.all('SELECT * FROM whatsapp_messages ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/messages', (req, res) => {
  const { id, sender, groupName, timestamp, mediaType, mediaUrl, caption, ocrExtractedText, status, parsedTask } = req.body;
  const msgId = id || `wa-${Date.now()}`;

  const query = `
    INSERT INTO whatsapp_messages (id, sender, groupName, timestamp, mediaType, mediaUrl, caption, ocrExtractedText, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [
      msgId,
      sender || 'Student / CR',
      groupName || 'Class WhatsApp Group',
      timestamp || 'Just now',
      mediaType || 'image',
      mediaUrl || '',
      caption || '',
      ocrExtractedText || '',
      status || 'processed'
    ],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const studentQuery = `INSERT OR IGNORE INTO students (id, name, groupName) VALUES (?, ?, ?)`;
      db.run(studentQuery, [`std-${sender}`, sender, groupName]);

      if (parsedTask) {
        const taskQuery = `
          INSERT INTO tasks (id, title, subject, type, dueDate, priority, extractedFrom, status, timeSlot, description, aiSuggestedSubtasks)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        db.run(taskQuery, [
          parsedTask.id || `task-${Date.now()}`,
          parsedTask.title,
          parsedTask.subject,
          parsedTask.type || 'homework',
          parsedTask.dueDate || 'Tomorrow',
          parsedTask.priority || 'high',
          parsedTask.extractedFrom || `WhatsApp (${sender})`,
          parsedTask.status || 'pending',
          parsedTask.timeSlot || '5:00 PM Today',
          parsedTask.description || caption,
          JSON.stringify(parsedTask.aiSuggestedSubtasks || [])
        ]);
      }

      res.json({ id: msgId, message: 'WhatsApp message & student entry saved to SQLite DB!' });
    }
  );
});

app.delete('/api/messages', (req, res) => {
  db.run('DELETE FROM whatsapp_messages', [], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    db.run('DELETE FROM tasks');
    res.json({ message: 'All student entries cleared from database.' });
  });
});

// -------------------------------------------------------------
// 3. TASKS API ENDPOINTS
// -------------------------------------------------------------
app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formatted = rows.map((r) => ({
      ...r,
      aiSuggestedSubtasks: r.aiSuggestedSubtasks ? JSON.parse(r.aiSuggestedSubtasks) : []
    }));
    res.json(formatted);
  });
});

app.patch('/api/tasks/:id', (req, res) => {
  const { status } = req.body;
  db.run('UPDATE tasks SET status = ? WHERE id = ?', [status, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Task status updated' });
  });
});

// -------------------------------------------------------------
// 4. CLASSES API ENDPOINTS
// -------------------------------------------------------------
app.get('/api/classes', (req, res) => {
  db.all('SELECT * FROM class_sessions', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formatted = rows.map((r) => ({
      ...r,
      attended: Boolean(r.attended),
      notesUploaded: Boolean(r.notesUploaded)
    }));
    res.json(formatted);
  });
});

app.patch('/api/classes/:id/attendance', (req, res) => {
  const { attended } = req.body;
  db.run('UPDATE class_sessions SET attended = ? WHERE id = ?', [attended ? 1 : 0, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Attendance updated' });
  });
});

// -------------------------------------------------------------
// 5. NOTES PDF & AI ANALYSIS API ENDPOINTS
// -------------------------------------------------------------
app.get('/api/notes', (req, res) => {
  db.all('SELECT * FROM note_analyses ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formatted = rows.map((r) => ({
      ...r,
      keyConcepts: r.keyConcepts ? JSON.parse(r.keyConcepts) : [],
      missingGaps: r.missingGaps ? JSON.parse(r.missingGaps) : [],
      actionItems: r.actionItems ? JSON.parse(r.actionItems) : [],
      flashcards: r.flashcards ? JSON.parse(r.flashcards) : []
    }));
    res.json(formatted);
  });
});

app.post('/api/notes', (req, res) => {
  const { id, fileName, uploadDate, subject, fileDataUrl, summary, keyConcepts, missingGaps, actionItems, flashcards, aiReviewScore } = req.body;
  const noteId = id || `note-${Date.now()}`;

  const query = `
    INSERT INTO note_analyses (id, fileName, uploadDate, subject, fileDataUrl, summary, keyConcepts, missingGaps, actionItems, flashcards, aiReviewScore)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [
      noteId,
      fileName,
      uploadDate || 'Just now',
      subject || 'General Subject',
      fileDataUrl || '',
      summary || '',
      JSON.stringify(keyConcepts || []),
      JSON.stringify(missingGaps || []),
      JSON.stringify(actionItems || []),
      JSON.stringify(flashcards || []),
      aiReviewScore || 90
    ],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: noteId, message: 'PDF Note & AI Analysis saved to SQLite database!' });
    }
  );
});

app.delete('/api/notes/:id', (req, res) => {
  db.run('DELETE FROM note_analyses WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Note deleted from database.' });
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', server: 'Node.js Express + SQLite Database Server', port: PORT });
});

// Wildcard Fallback route to serve React Single Page Application in Production
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`⚡ ClassSync AI Express Server running on http://localhost:${PORT}`);
});
