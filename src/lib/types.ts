import type { LucideIcon } from 'lucide-react';

export interface Lesson {
  id: string;
  title: string;
  duration?: number; // in minutes
  content?: string;
  exercise?: {
    problem: string;
    starterCode: string;
    solution: string;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon | ((props: any) => JSX.Element);
  lessons: Lesson[];
  category: 'Web' | 'App' | 'Database';
  color?: string;
  image?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}
