
"use client";

import { COURSES } from '@/lib/data';
import { notFound, useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CodeEditor } from '@/components/code-editor';
import { useState, useEffect, use } from 'react';
import { useToast } from '@/hooks/use-toast';
import { generateLessonContent } from '@/ai/flows/lesson-generator';
import type { GenerateLessonContentOutput } from '@/ai/flows/lesson-generator';
import { Skeleton } from '@/components/ui/skeleton';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Lesson } from '@/lib/types';
import { LoadingOverlay } from '@/components/loading-overlay';


export default function LessonPage({ params }: { params: Promise<{ courseId: string; lessonId: string }> }) {
  const { courseId, lessonId } = use(params);
  const course = COURSES.find((c) => c.id === courseId);
  const allLessons = course?.modules.flatMap(m => m.lessons) ?? [];
  const lessonInfo = allLessons.find(l => l.id === lessonId);
  const lessonIndex = allLessons.findIndex(l => l.id === lessonId);
  
  const router = useRouter();
  const { toast } = useToast();

  const [code, setCode] = useState('');
  const [lessonContent, setLessonContent] = useState<GenerateLessonContentOutput | null>(null);
  const [loading, setLoading] = useState(true);

  
  // Lesson completion state
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Check initial completion status from localStorage
    if (course?.id && lessonInfo?.id) {
        try {
            const completed = new Set(JSON.parse(localStorage.getItem(`completed_lessons_${course.id}`) || '[]'));
            if (completed.has(lessonInfo.id)) {
                setIsCompleted(true);
            } else {
                setIsCompleted(false);
            }
        } catch (e) {
            console.error("Could not read lesson completion status.", e);
        }
    }
  }, [course?.id, lessonInfo?.id]);


  useEffect(() => {
    if(course && lessonInfo) {
      setLoading(true);
      setLessonContent(null);
      
      generateLessonContent({courseTitle: course.title, lessonTitle: lessonInfo.title})
        .then((data) => {
            setLessonContent(data);
            if (data.exercise?.starterCode) {
              setCode(data.exercise.starterCode);
            }
        })
        .catch((err) => {
            toast({
                title: "Error Generating Lesson",
                description: "There was an issue creating your lesson content. Please try again.",
                variant: "destructive"
            });
            console.error(err);
        })
        .finally(() => {
            setLoading(false);
        });
    }
  }, [course?.id, lessonInfo?.id, toast]);


  if (!course || !lessonInfo || lessonIndex === -1) {
    notFound();
  }

  const handleRunCode = () => {
    if (!lessonContent) return;
    // simple check for simulation
    const solution = lessonContent.exercise.solution.trim();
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
    if (isCompleted || !course?.id || !lessonInfo?.id) return;

    setIsCompleted(true);
    try {
        const completed = new Set(JSON.parse(localStorage.getItem(`completed_lessons_${course.id}`) || '[]'));
        completed.add(lessonInfo.id);
        localStorage.setItem(`completed_lessons_${course.id}`, JSON.stringify(Array.from(completed)));
        toast({
            title: "Lesson Completed!",
            description: "You've marked this lesson as complete. The next lesson is unlocked.",
        });
    } catch (e) {
        console.error("Could not update lesson completion status.", e);
        toast({
            title: "Error",
            description: "Could not save your progress. Please try again.",
            variant: 'destructive'
        });
        setIsCompleted(false); // Revert state if saving fails
    }
  };
  
  const goToNextLesson = () => {
    if (lessonIndex < allLessons.length - 1) {
      const nextLesson = allLessons[lessonIndex + 1];
      router.push(`/courses/${course.id}/${nextLesson.id}`);
    }
  };

  const goToPrevLesson = () => {
    if (lessonIndex > 0) {
      const prevLesson = allLessons[lessonIndex - 1];
      router.push(`/courses/${course.id}/${prevLesson.id}`);
    }
  };


  return (
    <div className="flex flex-col gap-8">
       {loading && <LoadingOverlay />}
       <div className="flex items-center justify-between">
        <div>
            <p className="text-sm font-medium text-primary">{course.title}</p>
            <h1 className="font-headline text-4xl font-bold">{lessonInfo.title}</h1>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={goToPrevLesson} disabled={lessonIndex === 0}>
                <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={goToNextLesson} disabled={lessonIndex === allLessons.length - 1 || !isCompleted}>
                <ArrowRight className="h-4 w-4" />
            </Button>
        </div>
       </div>

      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Lesson Content</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm dark:prose-invert max-w-none prose-pre:bg-muted prose-pre:text-foreground">
             {lessonContent?.content ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{lessonContent.content}</ReactMarkdown>
            ) : (
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-[75%]" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-[50%]" />
                </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Interactive Exercise</CardTitle>
            {lessonContent?.exercise.problem ? (
                <CardDescription>{lessonContent.exercise.problem}</CardDescription>
            ): (
                <Skeleton className="h-4 w-full mt-2" />
            )}
          </CardHeader>
          <CardContent>
            {lessonContent?.exercise.starterCode ? (
                <CodeEditor value={code} onChange={setCode} />
            ): (
                <Skeleton className="h-64 w-full" />
            )}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
                <Button onClick={handleRunCode} className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Run Code
                </Button>
                <Button onClick={handleMarkAsComplete} variant={isCompleted ? "default" : "outline"} disabled={isCompleted || loading}>
                    {isCompleted ? <><CheckCircle className="mr-2 h-4 w-4"/> Completed</> : "Mark as Complete"}
                </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
