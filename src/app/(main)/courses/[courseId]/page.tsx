
"use client";

import { COURSES } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Circle, Lock } from 'lucide-react';
import { useState, useEffect, use } from 'react';

export default function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const course = COURSES.find((c) => c.id === courseId);
  const router = useRouter();

  const [completedLessons, setCompletedLessons] = useState(new Set<string>());

  useEffect(() => {
    // On component mount, load completed lessons from localStorage
    try {
      const completed = localStorage.getItem(`completed_${courseId}`);
      if (completed) {
        setCompletedLessons(new Set(JSON.parse(completed)));
      }
    } catch (e) {
      console.error("Could not load completed lessons.", e);
    }
  }, [courseId]);

  if (!course) {
    notFound();
  }
  
  const isLessonUnlocked = (lessonIndex: number): boolean => {
    if (lessonIndex === 0) {
      return true;
    }
    const previousLesson = course.lessons[lessonIndex - 1];
    return completedLessons.has(previousLesson.id);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <course.Icon className="h-16 w-16 text-primary" style={{color: course.color}} />
          <div>
            <h1 className="font-headline text-4xl font-bold">{course.title}</h1>
            <p className="text-lg text-muted-foreground">{course.description}</p>
          </div>
        </div>
      </div>
      
      <h2 className="mb-4 font-headline text-2xl font-semibold">Lessons</h2>
      <Card>
        <CardContent className="p-0">
          <ul className="divide-y">
            {course.lessons.length > 0 ? course.lessons.map((lesson, index) => {
              const unlocked = isLessonUnlocked(index);
              const completed = completedLessons.has(lesson.id);
              return (
              <li key={lesson.id} className={`transition-opacity ${!unlocked ? 'opacity-50' : ''}`}>
                <Link 
                  href={unlocked ? `/courses/${course.id}/${lesson.id}?completed=${completed}` : '#'}
                  className={`block transition-colors ${unlocked ? 'hover:bg-muted/50' : 'cursor-not-allowed'}`}
                  aria-disabled={!unlocked}
                  tabIndex={!unlocked ? -1 : undefined}
                  onClick={(e) => {
                    if (!unlocked) {
                      e.preventDefault();
                    } else {
                      router.push(`/courses/${course.id}/${lesson.id}?completed=${completed}`);
                    }
                  }}
                >
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                       {completed ? (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      ) : unlocked ? (
                        <Circle className="h-6 w-6 text-muted-foreground" />
                      ) : (
                        <Lock className="h-6 w-6 text-muted-foreground" />
                      )}
                      <div>
                        <p className="font-medium">Lesson {index + 1}: {lesson.title}</p>
                        <p className="text-sm text-muted-foreground">{lesson.duration} min</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" disabled={!unlocked}>Start</Button>
                  </div>
                </Link>
              </li>
            )}) : (
              <li className="p-6 text-center text-muted-foreground">Lessons coming soon!</li>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
