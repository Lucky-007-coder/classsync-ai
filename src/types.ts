export type TaskType = 'homework' | 'classwork' | 'notice' | 'exam' | 'timetable';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface TaskItem {
  id: string;
  title: string;
  subject: string;
  type: TaskType;
  dueDate: string;
  priority: TaskPriority;
  extractedFrom: string;
  status: 'pending' | 'in_progress' | 'completed';
  timeSlot?: string;
  description?: string;
  aiSuggestedSubtasks?: string[];
}

export interface WhatsAppMediaMessage {
  id: string;
  sender: string;
  groupName: string;
  timestamp: string;
  mediaType: 'image' | 'pdf' | 'text';
  mediaUrl: string;
  caption: string;
  ocrExtractedText?: string;
  parsedTask?: TaskItem;
  status: 'raw' | 'scanning' | 'processed' | 'scheduled';
}

export interface ClassSession {
  id: string;
  subject: string;
  code: string;
  professor: string;
  room: string;
  time: string;
  day: string;
  attended: boolean;
  notesUploaded: boolean;
  syllabusTopic: string;
}

export interface SkillTrack {
  id: string;
  name: string;
  icon: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  progressPercent: number;
  weeklyTargetHours: number;
  balancedHours: number;
  modules: {
    title: string;
    completed: boolean;
    duration: string;
  }[];
}

export interface NoteAnalysisResult {
  id: string;
  fileName: string;
  uploadDate: string;
  subject: string;
  fileDataUrl?: string; // Embedded PDF data URL / preview
  summary: string;
  keyConcepts: string[];
  missingGaps: string[];
  actionItems: string[];
  flashcards: { question: string; answer: string }[];
  aiReviewScore: number;
}

export interface HomeworkQuery {
  id: string;
  question: string;
  subject: string;
  solutionSteps: string[];
  finalAnswer: string;
  conceptualExplanation: string;
  quizQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
  };
}

export interface EducationalNews {
  id: string;
  title: string;
  category: 'Hackathon' | 'College Notice' | 'Tech Update' | 'Exam Alert';
  date: string;
  source: string;
  summary: string;
  link: string;
  addedToSchedule: boolean;
}

export interface UserPerformance {
  streakDays: number;
  consistencyScore: number;
  tasksCompletedThisWeek: number;
  attendancePercent: number;
  hoursSpentOnSkills: number;
  aiRecommendations: string[];
  skillRadar: { domain: string; score: number }[];
}

export type WorkloadMode = 'balanced' | 'exam_crunch' | 'hackathon_grind';
