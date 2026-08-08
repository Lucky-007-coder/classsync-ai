import {
  WhatsAppMediaMessage,
  TaskItem,
  ClassSession,
  SkillTrack,
  NoteAnalysisResult,
  HomeworkQuery,
  EducationalNews,
  UserPerformance
} from './types';

// Empty initial WhatsApp messages so the user can manually add their own real students and photos!
export const INITIAL_WHATSAPP_MESSAGES: WhatsAppMediaMessage[] = [];

export const INITIAL_TODAY_CLASSES: ClassSession[] = [
  {
    id: 'cls-1',
    subject: 'Database Management Systems',
    code: 'CS301',
    professor: 'Prof. S. K. Sharma',
    room: 'Hall B-201',
    time: '09:30 AM - 10:30 AM',
    day: 'Today',
    attended: true,
    notesUploaded: true,
    syllabusTopic: 'B-Tree & B+ Tree Indexing Structures'
  },
  {
    id: 'cls-2',
    subject: 'Design & Analysis of Algorithms',
    code: 'CS302',
    professor: 'Dr. Neha Verma',
    room: 'Lab 102',
    time: '10:45 AM - 11:45 AM',
    day: 'Today',
    attended: true,
    notesUploaded: false,
    syllabusTopic: 'Dynamic Programming vs Greedy Method'
  },
  {
    id: 'cls-3',
    subject: 'Web Technologies & Frameworks',
    code: 'CS303',
    professor: 'Prof. Vikram Rao',
    room: 'Lab 304',
    time: '01:30 PM - 03:00 PM',
    day: 'Today',
    attended: true,
    notesUploaded: true,
    syllabusTopic: 'Async State Management & Custom Hooks'
  },
  {
    id: 'cls-4',
    subject: 'Computer Organization & Architecture',
    code: 'CS304',
    professor: 'Prof. R. C. Gupta',
    room: 'Hall B-105',
    time: '03:15 PM - 04:15 PM',
    day: 'Today',
    attended: false,
    notesUploaded: false,
    syllabusTopic: 'Pipelining Hazards & Cache Coherence'
  }
];

export const INITIAL_SKILL_TRACKS: SkillTrack[] = [
  {
    id: 'sk-webdev',
    name: 'Full Stack Web Development',
    icon: 'Globe',
    description: 'Master React, TypeScript, Node.js, Next.js, and Modern CSS for production web apps.',
    level: 'Intermediate',
    progressPercent: 68,
    weeklyTargetHours: 8,
    balancedHours: 6,
    modules: [
      { title: 'HTML5 Semantic API & Web Vitals', completed: true, duration: '2 hrs' },
      { title: 'Modern CSS Grid & Glassmorphic UI', completed: true, duration: '3 hrs' },
      { title: 'React State Management & Async Hooks', completed: true, duration: '4 hrs' },
      { title: 'RESTful API & Express Backend Setup', completed: false, duration: '4 hrs' },
      { title: 'Full Stack Deployment & CI/CD Pipelines', completed: false, duration: '3 hrs' }
    ]
  },
  {
    id: 'sk-aiml',
    name: 'AI / Machine Learning & Computer Vision',
    icon: 'Brain',
    description: 'PyTorch, Model Architecture, OCR Vision Pipelines, & Multi-Agent LLM Orchestration.',
    level: 'Intermediate',
    progressPercent: 54,
    weeklyTargetHours: 10,
    balancedHours: 7.5,
    modules: [
      { title: 'Python NumPy & Pandas Data Wrangling', completed: true, duration: '3 hrs' },
      { title: 'Computer Vision & OpenCV Image Processing', completed: true, duration: '4 hrs' },
      { title: 'PyTorch CNN & Transformer Models', completed: false, duration: '5 hrs' },
      { title: 'Building Multi-Agent AI Workflow Engines', completed: false, duration: '6 hrs' }
    ]
  },
  {
    id: 'sk-dbms',
    name: 'Advanced DBMS & Distributed Databases',
    icon: 'Database',
    description: 'Relational Database Design, SQL Query Optimization, Indexing, and NoSQL Scalability.',
    level: 'Advanced',
    progressPercent: 82,
    weeklyTargetHours: 6,
    balancedHours: 5,
    modules: [
      { title: 'Normalisation 1NF to 5NF & ER Diagrams', completed: true, duration: '3 hrs' },
      { title: 'B-Tree & Hash Indexing Internals', completed: true, duration: '3 hrs' },
      { title: 'Complex Joins & Query Execution Plans', completed: true, duration: '4 hrs' },
      { title: 'PostgreSQL ACID Transactions & Sharding', completed: false, duration: '4 hrs' }
    ]
  },
  {
    id: 'sk-dsa',
    name: 'Data Structures & Competitive Coding',
    icon: 'Code',
    description: 'Arrays, Graph Algorithms, Dynamic Programming, and High-Performance Problem Solving.',
    level: 'Advanced',
    progressPercent: 75,
    weeklyTargetHours: 8,
    balancedHours: 6,
    modules: [
      { title: 'Binary Search & Two Pointer Patterns', completed: true, duration: '4 hrs' },
      { title: 'Trees & Graph Traversal (DFS/BFS)', completed: true, duration: '5 hrs' },
      { title: 'Dynamic Programming & Memoization', completed: false, duration: '6 hrs' },
      { title: 'System Design Basics & Mock Interviews', completed: false, duration: '4 hrs' }
    ]
  }
];

export const INITIAL_NOTE_ANALYSES: NoteAnalysisResult[] = [];

export const INITIAL_HOMEWORK_QUERIES: HomeworkQuery[] = [
  {
    id: 'hq-1',
    question: 'How do you construct a B+ Tree of order 3 for keys: 10, 20, 5, 6, 12, 30?',
    subject: 'Database Systems',
    solutionSteps: [
      'Step 1: Order m=3 means max keys per node = m-1 = 2 keys.',
      'Step 2: Insert 10 and 20 into the root node: [10, 20].',
      'Step 3: Insert 5 causes node overflow [5, 10, 20]. Split middle key (10) to new root. Left child: [5], Right child: [10, 20].',
      'Step 4: Insert 6 into left child: [5, 6].',
      'Step 5: Insert 12 into right child: [10, 12, 20] split 12 to root. Final structure formed!'
    ],
    finalAnswer: 'Root node contains [10, 12]. Leaf nodes connected as [5, 6] -> [10] -> [12, 20, 30].',
    conceptualExplanation: 'In a B+ Tree, internal nodes act strictly as routing keys while leaf nodes store all data items linked sequentially.',
    quizQuestion: {
      question: 'In a B+ Tree of order 4, what is the maximum number of keys an internal node can hold?',
      options: ['2 keys', '3 keys', '4 keys', '5 keys'],
      correctIndex: 1
    }
  }
];

export const INITIAL_NEWS_ITEMS: EducationalNews[] = [
  {
    id: 'news-1',
    title: 'National AI & Workflow Innovation Challenge 2026 Announced',
    category: 'Hackathon',
    date: 'Aug 15 - Aug 18, 2026',
    source: 'TechHub National',
    summary: 'Build intelligent automation & multi-agent workflow engines to solve real-world industry bottlenecks. Cash prizes $10,000 + Incubation.',
    link: '#',
    addedToSchedule: false
  },
  {
    id: 'news-2',
    title: 'University Mid-Semester Exam Timetable Published',
    category: 'Exam Alert',
    date: 'Starts Aug 20, 2026',
    source: 'College Exam Cell',
    summary: 'Official date sheet released for CS & IT branches. Practical exams scheduled prior to theory papers.',
    link: '#',
    addedToSchedule: true
  },
  {
    id: 'news-3',
    title: 'Google & Open Source Foundation Launch Summer Student Mentorship',
    category: 'Tech Update',
    date: 'Applications open till Aug 25',
    source: 'Google Developers',
    summary: 'Mentorship program for web developers, AI engineers, and database architects.',
    link: '#',
    addedToSchedule: false
  }
];

export const INITIAL_USER_PERFORMANCE: UserPerformance = {
  streakDays: 14,
  consistencyScore: 92,
  tasksCompletedThisWeek: 18,
  attendancePercent: 89.5,
  hoursSpentOnSkills: 24.5,
  aiRecommendations: [
    '⚡ Manual mode active: Add student messages and whiteboard photos via the uploader to extract custom homework.',
    '📚 Physics mid-sem revision is recommended for 30 minutes tonight to keep your 92% consistency score.',
    '🎯 Web Development Skill Track is 68% complete. You are on track to finish the Next.js module this weekend.'
  ],
  skillRadar: [
    { domain: 'College Academic Grades', score: 88 },
    { domain: 'WhatsApp Automation', score: 96 },
    { domain: 'Full Stack Web Dev', score: 82 },
    { domain: 'AI / Machine Learning', score: 75 },
    { domain: 'DBMS & Query Tuning', score: 90 },
    { domain: 'Problem Solving (DSA)', score: 85 }
  ]
};
