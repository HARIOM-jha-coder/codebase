import { Dna, Braces, Database, Gem } from 'lucide-react';
import type { Course, LessonModule, QuizQuestion } from '@/lib/types';
import { Icons } from '@/components/icons';

const generateLessons = (moduleId: string, count: number) => {
  const lessons = [];
  for (let i = 1; i <= count; i++) {
    lessons.push({
      id: `${moduleId}-lesson-${i}`,
      title: `Lesson ${i}`,
      duration: 15 + ((i-1) * 3) % 15, // Deterministic duration
    });
  }
  return lessons;
};

const htmlModules: LessonModule[] = [
  { id: 'html-1', title: 'Getting Started', Icon: Icons.gettingStarted, lessons: [
      {id: 'html-1-lesson-1', title: 'Introduction to HTML', duration: 10},
      {id: 'html-1-lesson-2', title: 'Basic HTML Structure', duration: 15},
      {id: 'html-1-lesson-3', title: 'HTML Tags and Elements', duration: 20},
      {id: 'html-1-lesson-4', title: 'Best Practices', duration: 15},
  ] },
  { id: 'html-2', title: 'Formatting', Icon: Icons.formatting, lessons: [
        {id: 'html-2-lesson-1', title: 'Text Formatting', duration: 15},
        {id: 'html-2-lesson-2', title: 'Lists (Ordered & Unordered)', duration: 18},
        {id: 'html-2-lesson-3', title: 'Links and Anchors', duration: 20},
        {id: 'html-2-lesson-4', title: 'Quotations and Citations', duration: 12},
        {id: 'html-2-lesson-5', title: 'Code and Preformatted Text', duration: 15},
  ] },
  { id: 'html-3', title: 'Attributes', Icon: Icons.attributes, lessons: generateLessons('html-3', 6) },
  { id: 'html-4', title: 'Elements', Icon: Icons.elements, lessons: generateLessons('html-4', 4) },
  { id: 'html-5', title: 'Layout', Icon: Icons.layout, lessons: generateLessons('html-5', 5) },
  { id: 'html-6', title: 'Multimedia', Icon: Icons.multimedia, lessons: generateLessons('html-6', 6) },
];


const createGenericModules = (courseId: string, moduleCount: number): LessonModule[] => {
  const titles = ['Getting Started', 'Core Concepts', 'Advanced Techniques', 'Building a Project', 'Best Practices', 'Advanced Topics'];
  const icons = [Icons.gettingStarted, Icons.formatting, Icons.attributes, Icons.elements, Icons.layout, Icons.multimedia];
  const modules: LessonModule[] = [];
  for (let i = 1; i <= moduleCount; i++) {
    const moduleId = `${courseId}-${i}`;
    modules.push({
      id: moduleId,
      title: titles[(i-1)%titles.length],
      Icon: icons[(i-1)%icons.length],
      lessons: generateLessons(moduleId, 5), // Deterministic lesson count
    });
  }
  return modules;
};


export const COURSES: Course[] = [
  {
    id: 'html',
    title: 'HTML',
    description: 'Learn the fundamental building block of the web.',
    Icon: Icons.html,
    category: 'Web',
    modules: htmlModules,
    color: '#E44D26',
  },
  {
    id: 'css',
    title: 'CSS',
    description: 'Style your web pages and bring your designs to life.',
    Icon: Icons.css,
    category: 'Web',
    modules: createGenericModules('css', 6),
    color: '#1572B6',
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Add interactivity and logic to your applications.',
    Icon: Icons.javascript,
    category: 'Web',
    modules: createGenericModules('javascript', 6),
    color: '#F0DB4F',
  },
  {
    id: 'react',
    title: 'React',
    description: 'Build powerful user interfaces with this popular library.',
    Icon: Icons.react,
    category: 'Web',
    modules: createGenericModules('react', 6),
    color: '#61DAFB',
  },
    {
    id: 'vue',
    title: 'Vue.js',
    description: 'The progressive framework for building user interfaces.',
    Icon: Icons.vue,
    category: 'Web',
    modules: createGenericModules('vue', 6),
    color: '#4FC08D',
  },
  {
    id: 'redux',
    title: 'Redux',
    description: "Manage your application's state with predictability.",
    Icon: Icons.redux,
    category: 'Web',
    modules: createGenericModules('redux', 6),
    color: '#764ABC',
  },
  {
    id: 'node',
    title: 'Node.js',
    description: 'Build scalable network applications with JavaScript.',
    Icon: Icons.node,
    category: 'Web',
    modules: createGenericModules('node', 6),
    color: '#339933',
  },
  {
    id: 'express',
    title: 'Express',
    description: 'A minimal and flexible Node.js web application framework.',
    Icon: Icons.express,
    category: 'Web',
    modules: createGenericModules('express', 6),
    color: '#000000',
  },
  {
    id: 'nest',
    title: 'NestJS',
    description: 'A progressive Node.js framework for building efficient, reliable and scalable server-side applications.',
    Icon: Icons.nest,
    category: 'Web',
    modules: createGenericModules('nest', 6),
    color: '#E0234E',
  },
  {
    id: 'python',
    title: 'Python',
    description: 'A versatile language for web, data science, and more.',
    Icon: Icons.python,
    category: 'App',
    modules: createGenericModules('python', 6),
    color: '#3776AB',
  },
  {
    id: 'mongodb',
    title: 'MongoDB',
    description: 'Master this popular NoSQL database for modern apps.',
    Icon: Database,
    category: 'Database',
    modules: createGenericModules('mongodb', 6),
    color: '#47A248',
  },
  {
    id: 'postgresql',
    title: 'PostgreSQL',
    description: "The world's most advanced open source relational database.",
    Icon: Icons.postgresql,
    category: 'Database',
    modules: createGenericModules('postgresql', 6),
    color: '#336791',
  },
  {
    id: 'ruby',
    title: 'Ruby',
    description: 'A dynamic, open source language focused on simplicity.',
    Icon: Gem,
    category: 'App',
    modules: createGenericModules('ruby', 6),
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
