import { TaskItem, WhatsAppMediaMessage, ClassSession, NoteAnalysisResult } from './types';

const API_BASE_URL = 'http://localhost:5000/api';

export async function checkServerHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    const data = await res.json();
    return data.status === 'ok';
  } catch (err) {
    console.warn('Backend server not reachable, running in standalone mode.');
    return false;
  }
}

// Fetch WhatsApp student messages from Express + SQLite DB
export async function getDbMessages(): Promise<WhatsAppMediaMessage[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/messages`);
    if (!res.ok) throw new Error('Failed to fetch messages');
    return await res.json();
  } catch (err) {
    console.error('Error fetching messages from Express server:', err);
    return [];
  }
}

// Save WhatsApp student message & parsed OCR task to Express + SQLite DB
export async function saveDbMessage(message: WhatsAppMediaMessage): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message)
    });
  } catch (err) {
    console.error('Error saving message to Express server:', err);
  }
}

// Clear all WhatsApp student entries from SQLite DB
export async function clearDbMessages(): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/messages`, { method: 'DELETE' });
  } catch (err) {
    console.error('Error clearing messages:', err);
  }
}

// Fetch student tasks from SQLite DB
export async function getDbTasks(): Promise<TaskItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/tasks`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return await res.json();
  } catch (err) {
    console.error('Error fetching tasks:', err);
    return [];
  }
}

// Update task status in SQLite DB
export async function updateDbTaskStatus(taskId: string, status: 'pending' | 'in_progress' | 'completed'): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
  } catch (err) {
    console.error('Error updating task status:', err);
  }
}

// Fetch class sessions from SQLite DB
export async function getDbClasses(): Promise<ClassSession[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/classes`);
    if (!res.ok) throw new Error('Failed to fetch classes');
    return await res.json();
  } catch (err) {
    console.error('Error fetching classes:', err);
    return [];
  }
}

// Update attendance in SQLite DB
export async function updateDbAttendance(classId: string, attended: boolean): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/classes/${classId}/attendance`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ attended })
    });
  } catch (err) {
    console.error('Error updating attendance:', err);
  }
}

// -------------------------------------------------------------
// NOTES PDF & AI ANALYSIS DB API
// -------------------------------------------------------------

// Fetch notes from SQLite DB
export async function getDbNotes(): Promise<NoteAnalysisResult[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/notes`);
    if (!res.ok) throw new Error('Failed to fetch notes');
    return await res.json();
  } catch (err) {
    console.error('Error fetching notes:', err);
    return [];
  }
}

// Save note analysis to SQLite DB
export async function saveDbNote(note: NoteAnalysisResult): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(note)
    });
  } catch (err) {
    console.error('Error saving note:', err);
  }
}

// Delete note from SQLite DB
export async function deleteDbNote(noteId: string): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/notes/${noteId}`, { method: 'DELETE' });
  } catch (err) {
    console.error('Error deleting note:', err);
  }
}
