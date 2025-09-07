
"use client";

import { COURSES } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Circle, Lock, ArrowLeft, MoreVertical } from 'lucide-react';
import { useState, useEffect, use } from 'react';

export default function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const course = COURSES.find((c) => c.id === courseId);
  const router = useRouter();

  const [completedModules, setCompletedModules] = useState(new Set<string>());

  useEffect(() => {
    // On component mount, load completed lessons from localStorage
    try {
      const completed = localStorage.getItem(`completed_modules_${courseId}`);
      if (completed) {
        setCompletedModules(new Set(JSON.parse(completed)));
      }
    } catch (e) {
      console.error("Could not load completed modules.", e);
    }
  }, [courseId]);

  if (!course) {
    notFound();
  }

  const allLessons = course.modules.flatMap(module => module.lessons.map(lesson => lesson.id));
  
  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center justify-between p-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-xl font-bold">{course.title}</h1>
        <Button variant="ghost" size="icon">
          <MoreVertical />
        </Button>
      </header>

      <main className="flex flex-col gap-4 px-4 pb-4">
        {course.modules.map((module, index) => {
          const isCompleted = completedModules.has(module.id);
          // For simplicity, we'll just use the first lesson of the first module as the link
          const firstLesson = course.modules[0]?.lessons[0];
          if (!firstLesson) return null;

          return (
            <Link key={module.id} href={`/courses/${course.id}/${firstLesson.id}`} legacyBehavior>
              <a className="block">
                <Card className="p-4 transition-all hover:shadow-md">
                  <CardContent className="flex items-center gap-4 p-0">
                    <module.Icon />
                    <div className="flex-1">
                      <p className="font-semibold">{module.title}</p>
                      <p className="text-sm text-muted-foreground">{module.lessons.length} Lessons</p>
                    </div>
                    {isCompleted ? (
                      <CheckCircle className="h-6 w-6 text-blue-500" />
                    ) : (
                      // This is a placeholder for not-completed state, as the image does not show one.
                      // We can add a Circle icon here if needed.
                      <div className="h-6 w-6" /> 
                    )}
                  </CardContent>
                </Card>
              </a>
            </Link>
          );
        })}
      </main>
    </div>
  );
}
