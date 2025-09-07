import { Dna, Braces, Database, Gem } from 'lucide-react';
import type { Course, Lesson } from '@/lib/types';
import { Icons } from '@/components/icons';

const generateLessons = (courseTitle: string, count: number): Lesson[] => {
  const lessons: Lesson[] = [];
  const lessonTitles = [
    'Getting Started', 'Core Concepts', 'Advanced Techniques', 'Building a Project', 'Best Practices',
    'Syntax and Basic Constructs', 'Data Structures', 'Functions and Modules', 'Object-Oriented Programming', 'Error Handling and Debugging',
    'DOM Manipulation', 'Events', 'Asynchronous JavaScript', 'ES6+ Features', 'Working with APIs',
    'Component Basics', 'State and Props', 'Lifecycle Methods', 'Hooks', 'Styling in React',
    'State Management', 'Middleware', 'Async Actions', 'Redux Toolkit', 'Connecting with React',
    'Setting up a Server', 'Routing', 'Middleware', 'Working with Databases', 'Deployment',
    'Framework Introduction', 'Controllers and Routing', 'Services and Dependency Injection', 'Database Integration', 'Authentication',
    'Data Modeling', 'CRUD Operations', 'Querying Data', 'Indexing and Performance', 'Aggregation Framework',
    'Relational Database Concepts', 'SQL Fundamentals', 'Advanced Queries', 'Transactions', 'Database Design'
  ];

  for (let i = 1; i <= count; i++) {
    lessons.push({
      id: `${i}`,
      title: `${lessonTitles[(i - 1) % lessonTitles.length]} - Part ${Math.ceil(i / lessonTitles.length)}`,
      duration: Math.floor(Math.random() * 16) + 5, // Random duration between 5 and 20
    });
  }
  return lessons;
};

export const COURSES: Course[] = [
  {
    id: 'html',
    title: 'HTML',
    description: 'Learn the fundamental building block of the web.',
    Icon: Icons.html,
    category: 'Web',
    lessons: generateLessons('HTML', 30),
    color: '#E44D26',
  },
  {
    id: 'css',
    title: 'CSS',
    description: 'Style your web pages and bring your designs to life.',
    Icon: Icons.css,
    category: 'Web',
    lessons: generateLessons('CSS', 30),
    color: '#1572B6',
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Add interactivity and logic to your applications.',
    Icon: Icons.javascript,
    category: 'Web',
    lessons: generateLessons('JavaScript', 30),
    color: '#F0DB4F',
  },
  {
    id: 'react',
    title: 'React',
    description: 'Build powerful user interfaces with this popular library.',
    Icon: Icons.react,
    category: 'Web',
    lessons: generateLessons('React', 30),
    color: '#61DAFB',
  },
    {
    id: 'vue',
    title: 'Vue.js',
    description: 'The progressive framework for building user interfaces.',
    Icon: Icons.vue,
    category: 'Web',
    lessons: generateLessons('Vue.js', 30),
    color: '#4FC08D',
  },
  {
    id: 'redux',
    title: 'Redux',
    description: "Manage your application's state with predictability.",
    Icon: Icons.redux,
    category: 'Web',
    lessons: generateLessons('Redux', 30),
    color: '#764ABC',
  },
  {
    id: 'node',
    title: 'Node.js',
    description: 'Build scalable network applications with JavaScript.',
    Icon: Icons.node,
    category: 'Web',
    lessons: generateLessons('Node.js', 30),
    color: '#339933',
  },
  {
    id: 'express',
    title: 'Express',
    description: 'A minimal and flexible Node.js web application framework.',
    Icon: Icons.express,
    category: 'Web',
    lessons: generateLessons('Express', 30),
    color: '#000000',
  },
  {
    id: 'nest',
    title: 'NestJS',
    description: 'A progressive Node.js framework for building efficient, reliable and scalable server-side applications.',
    Icon: Icons.nest,
    category: 'Web',
    lessons: generateLessons('NestJS', 30),
    color: '#E0234E',
  },
  {
    id: 'python',
    title: 'Python',
    description: 'A versatile language for web, data science, and more.',
    Icon: Icons.python,
    category: 'App',
    lessons: generateLessons('Python', 30),
    color: '#3776AB',
  },
  {
    id: 'mongodb',
    title: 'MongoDB',
    description: 'Master this popular NoSQL database for modern apps.',
    Icon: Database,
    category: 'Database',
    lessons: generateLessons('MongoDB', 30),
    color: '#47A248',
  },
  {
    id: 'postgresql',
    title: 'PostgreSQL',
    description: "The world's most advanced open source relational database.",
    Icon: Icons.postgresql,
    category: 'Database',
    lessons: generateLessons('PostgreSQL', 30),
    color: '#336791',
  },
  {
    id: 'ruby',
    title: 'Ruby',
    description: 'A dynamic, open source language focused on simplicity.',
    Icon: Gem,
    category: 'App',
    lessons: generateLessons('Ruby', 30),
    color: '#CC342D',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'What does HTML stand for?',
    options: [
      'HyperText Markup Language',
      'HighText Machine Language',
      'HyperText and links Markup Language',
      'None of these',
    ],
    correctAnswer: 0,
  },
  {
    question: 'Which CSS property is used to change the text color of an element?',
    options: [
      'bgcolor',
      'color',
      'text-color',
      'font-color',
    ],
    correctAnswer: 1,
  },
  {
    question: 'Which of the following is a JavaScript framework?',
    options: [
      'Laravel',
      'Django',
      'React',
      'Spring',
    ],
    correctAnswer: 2,
  },
  {
    question: 'What is the correct way to write a comment in Python?',
    options: [
      '// This is a comment',
      '/* This is a comment */',
      '# This is a comment',
      '<!-- This is a comment -->',
    ],
    correctAnswer: 2,
  },
];

export const PROGRESS_STATS = {
    technologies: COURSES.length,
    certifications: 0,
    lessonsCompleted: 5,
};
