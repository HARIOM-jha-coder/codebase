import { COURSES } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Circle } from 'lucide-react';

export default function CoursePage({ params }: { params: { courseId: string } }) {
  const course = COURSES.find((c) => c.id === params.courseId);

  if (!course) {
    notFound();
  }
  
  // Mock completed lessons
  const completedLessons = new Set(['1']);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <course.Icon className="h-16 w-16 text-primary" />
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
            {course.lessons.length > 0 ? course.lessons.map((lesson, index) => (
              <li key={lesson.id}>
                <Link href={`/courses/${course.id}/${lesson.id}`} className="block transition-colors hover:bg-muted/50">
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                       {completedLessons.has(lesson.id) ? (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      ) : (
                        <Circle className="h-6 w-6 text-muted-foreground" />
                      )}
                      <div>
                        <p className="font-medium">Lesson {index + 1}: {lesson.title}</p>
                        <p className="text-sm text-muted-foreground">{lesson.duration} min</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Start</Button>
                  </div>
                </Link>
              </li>
            )) : (
              <li className="p-6 text-center text-muted-foreground">30 lessons coming soon!</li>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
