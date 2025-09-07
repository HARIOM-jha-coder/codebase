import Link from 'next/link';
import type { Course } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const completedLessons = 0; // Static for now
  const totalLessons = course.lessons.length > 0 ? course.lessons.length : 30; // Use 30 as default if no lessons are defined yet.
  const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  return (
    <Card className="flex h-full flex-col transition-all hover:shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4">
        <course.Icon className="h-10 w-10 text-primary" />
        <div>
          <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
          <CardDescription>{course.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
         {totalLessons > 0 && (
            <div className="flex flex-col gap-2">
                <Progress value={progress} aria-label={`${progress.toFixed(0)}% complete`} />
                <p className="text-sm text-muted-foreground">
                    {completedLessons} / {totalLessons} lessons
                </p>
            </div>
         )}
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/courses/${course.id}`}>
            Start Learning <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
