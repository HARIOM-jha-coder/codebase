import { Dna, Braces, Database, Gem } from 'lucide-react';
import type { Course, QuizQuestion } from '@/lib/types';
import { Icons } from '@/components/icons';

export const COURSES: Course[] = [
  {
    id: 'html',
    title: 'HTML',
    description: 'Learn the fundamental building block of the web.',
    Icon: Icons.html,
    category: 'Web',
    lessons: [
      {
        id: '1',
        title: 'Introduction to HTML',
        duration: 15,
        content: `HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It can be assisted by technologies such as Cascading Style Sheets (CSS) and scripting languages such as JavaScript.`,
        exercise: {
          problem: 'Create a simple HTML page with a heading and a paragraph.',
          starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n\n  <!-- Your code here -->\n\n</body>\n</html>`,
          solution: `<h1>Hello World</h1>\n<p>This is my first HTML page.</p>`
        },
      },
      {
        id: '2',
        title: 'HTML Tags',
        duration: 25,
        content: `HTML tags are like keywords which defines that how web browser will format and display the content. With the help of tags, a web browser can distinguish between an HTML content and a simple content.`,
        exercise: {
          problem: `Add an unordered list with three items to the body.`,
          starterCode: `<ul>\n  <!-- Your list items here -->\n</ul>`,
          solution: `<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n  <li>Item 3</li>\n</ul>`
        },
      },
    ],
  },
  {
    id: 'css',
    title: 'CSS',
    description: 'Style your web pages and bring your designs to life.',
    Icon: Icons.css,
    category: 'Web',
    lessons: [
      {
        id: '1',
        title: 'Introduction to CSS',
        duration: 20,
        content: `Cascading Style Sheets (CSS) is a style sheet language used for describing the presentation of a document written in a markup language like HTML. CSS is a cornerstone technology of the World Wide Web, alongside HTML and JavaScript.`,
        exercise: {
          problem: 'Change the background color of the body to lightblue.',
          starterCode: `<style>\n  body {\n    /* Your CSS here */\n  }\n</style>`,
          solution: `background-color: lightblue;`
        },
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Add interactivity and logic to your applications.',
    Icon: Icons.javascript,
    category: 'Web',
    lessons: [
       {
        id: '1',
        title: 'Introduction to JavaScript',
        duration: 30,
        content: `JavaScript, often abbreviated as JS, is a programming language that conforms to the ECMAScript specification. JavaScript is high-level, often just-in-time compiled, and multi-paradigm. It has curly-bracket syntax, dynamic typing, prototype-based object-orientation, and first-class functions.`,
        exercise: {
          problem: `Write a JavaScript function that returns 'Hello, World!'.`,
          starterCode: `function greet() {\n  // your code here\n}`,
          solution: `return 'Hello, World!';`
        },
      },
    ],
  },
  {
    id: 'react',
    title: 'React',
    description: 'Build powerful user interfaces with this popular library.',
    Icon: Icons.react,
    category: 'Web',
    lessons: [],
  },
  {
    id: 'redux',
    title: 'Redux',
    description: "Manage your application's state with predictability.",
    Icon: Icons.redux,
    category: 'Web',
    lessons: [],
  },
  {
    id: 'node',
    title: 'Node.js',
    description: 'Build scalable network applications with JavaScript.',
    Icon: Icons.node,
    category: 'Web',
    lessons: [],
  },
  {
    id: 'express',
    title: 'Express',
    description: 'A minimal and flexible Node.js web application framework.',
    Icon: Icons.express,
    category: 'Web',
    lessons: [],
  },
  {
    id: 'nest',
    title: 'NestJS',
    description: 'A progressive Node.js framework for building efficient, reliable and scalable server-side applications.',
    Icon: Icons.nest,
    category: 'Web',
    lessons: [],
  },
  {
    id: 'python',
    title: 'Python',
    description: 'A versatile language for web, data science, and more.',
    Icon: Icons.python,
    category: 'App',
    lessons: [],
  },
  {
    id: 'mongodb',
    title: 'MongoDB',
    description: 'Master this popular NoSQL database for modern apps.',
    Icon: Database,
    category: 'Web',
    lessons: [],
  },
  {
    id: 'postgresql',
    title: 'PostgreSQL',
    description: "The world's most advanced open source relational database.",
    Icon: Icons.postgresql,
    category: 'Web',
    lessons: [],
  },
  {
    id: 'ruby',
    title: 'Ruby',
    description: 'A dynamic, open source language focused on simplicity.',
    Icon: Gem,
    category: 'Web',
    lessons: [],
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
