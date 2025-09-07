
"use client";

import { COURSES } from '@/lib/data';
import { notFound, useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CodeEditor } from '@/components/code-editor';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function LessonPage({ params }: { params: { courseId: string; lessonId: string } }) {
  const course = COURSES.find((c) => c.id === params.courseId);
  const lesson = course?.lessons.find((l) => l.id === params.lessonId);
  const lessonIndex = course?.lessons.findIndex((l) => l.id === params.lessonId);
  
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [code, setCode] = useState(lesson?.exercise.starterCode || '');
  
  // Lesson completion state
  const completedParam = searchParams.get('completed');
  const [isCompleted, setIsCompleted] = useState(completedParam === 'true');

  useEffect(() => {
    setIsCompleted(completedParam === 'true');
  }, [completedParam]);


  if (!course || !lesson || lessonIndex === undefined) {
    notFound();
  }

  const handleRunCode = () => {
    // simple check for simulation
    const solution = lesson.exercise.solution.trim();
    if (code.trim().includes(solution)) {
      toast({
        title: "Correct!",
        description: "Your solution is correct. Great job!",
      });
    } else {
       toast({
        title: "Almost there!",
        description: "Your code isn't quite right. Keep trying!",
        variant: "destructive",
      });
    }
  };

  const handleMarkAsComplete = () => {
    if (!isCompleted) {
      setIsCompleted(true);
      toast({
          title: "Lesson Completed!",
          description: "You've marked this lesson as complete. The next lesson is unlocked.",
      });
      
      const newSearchParams = new URLSearchParams(searchParams.toString());
      newSearchParams.set('completed', 'true');
      router.replace(`${pathname}?${newSearchParams.toString()}`);
      
      // In a real app, you would save this state to a database
      // For this prototype, we'll use a simple client-side mechanism.
      // We'll add the completed lesson ID to localStorage
      try {
        const completed = new Set(JSON.parse(localStorage.getItem(`completed_${course.id}`) || '[]'));
        completed.add(lesson.id);
        localStorage.setItem(`completed_${course.id}`, JSON.stringify(Array.from(completed)));
      } catch (e) {
        console.error("Could not update lesson completion status.", e);
      }
    }
  };
  
  const goToNextLesson = () => {
    if (lessonIndex < course.lessons.length - 1) {
      const nextLesson = course.lessons[lessonIndex + 1];
      router.push(`/courses/${course.id}/${nextLesson.id}`);
    }
  };

  const goToPrevLesson = () => {
    if (lessonIndex > 0) {
      const prevLesson = course.lessons[lessonIndex - 1];
      router.push(`/courses/${course.id}/${prevLesson.id}`);
    }
  };


  return (
    <div className="flex flex-col gap-8">
       <div className="flex items-center justify-between">
        <div>
            <p className="text-sm font-medium text-primary">{course.title}</p>
            <h1 className="font-headline text-4xl font-bold">{lesson.title}</h1>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={goToPrevLesson} disabled={lessonIndex === 0}>
                <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={goToNextLesson} disabled={lessonIndex === course.lessons.length - 1}>
                <ArrowRight className="h-4 w-4" />
            </Button>
        </div>
       </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <Card className="lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle>Lesson Content</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none text-foreground">
            <p>{lesson.content}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Interactive Exercise</CardTitle>
            <CardDescription>{lesson.exercise.problem}</CardDescription>
          </CardHeader>
          <CardContent>
            <CodeEditor value={code} onChange={setCode} />
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
                <Button onClick={handleRunCode} className="bg-accent hover:bg-accent/90 text-accent-foreground">Run Code</Button>
                <Button onClick={handleMarkAsComplete} variant={isCompleted ? "default" : "outline"} disabled={isCompleted}>
                    {isCompleted ? <><CheckCircle className="mr-2 h-4 w-4"/> Completed</> : "Mark as Complete"}
                </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

