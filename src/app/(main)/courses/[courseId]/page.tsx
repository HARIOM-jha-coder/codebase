
"use client";

import { COURSES } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, MoreVertical, PlayCircle, Loader2 } from 'lucide-react';
import { useState, useEffect, use } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { LoadingOverlay } from '@/components/loading-overlay';

export default function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const course = COURSES.find((c) => c.id === courseId);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [loadingLesson, setLoadingLesson] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [courseId]);


  if (!course) {
    notFound();
  }
  
  const handleLessonClick = (lessonId: string) => {
    setLoadingLesson(lessonId);
  };


  if (loading) {
    return <LoadingOverlay />;
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <div className="flex-1 text-center">
            <h1 className="font-headline text-3xl font-bold">{course.title}</h1>
            <p className="text-muted-foreground">{course.description}</p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreVertical />
        </Button>
      </header>

      <main className="flex flex-col gap-4">
        <Accordion type="single" collapsible className="w-full" defaultValue={course.modules[0]?.id}>
            {course.modules.map((module) => (
                <AccordionItem value={module.id} key={module.id}>
                    <AccordionTrigger>
                        <div className="flex items-center gap-4">
                            <module.Icon className="h-10 w-10" />
                            <div className="text-left">
                                <p className="font-semibold">{module.title}</p>
                                <p className="text-sm text-muted-foreground">{module.lessons.length} Lessons</p>
                            </div>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="flex flex-col gap-2 pl-14">
                            {module.lessons.map((lesson) => (
                                <li key={lesson.id}>
                                    <Link 
                                        href={`/courses/${course.id}/${lesson.id}`} 
                                        className="flex items-center justify-between rounded-md p-2 transition-colors hover:bg-muted"
                                        onClick={() => handleLessonClick(lesson.id)}
                                    >
                                        <div className="flex items-center gap-3">
                                             {loadingLesson === lesson.id ? <Loader2 className="h-5 w-5 animate-spin text-muted-foreground"/> : <PlayCircle className="h-5 w-5 text-muted-foreground"/>}
                                             <span>{lesson.title}</span>
                                        </div>
                                        <span className="text-sm text-muted-foreground">{lesson.duration} min</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </main>
    </div>
  );
}
