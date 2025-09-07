import Link from 'next/link';
import type { Course } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`}>
      <Card
        className="group flex h-40 flex-col items-center justify-center overflow-hidden rounded-lg p-6 text-card-foreground transition-all hover:scale-105 hover:shadow-lg"
        style={{ backgroundColor: course.color ? `${course.color}20` : undefined }}
      >
        <course.Icon className="h-16 w-16 text-primary transition-transform group-hover:scale-110" style={{color: course.color}}/>
        <h3 className="mt-4 text-center font-headline text-lg font-bold">
            {course.title}
        </h3>
      </Card>
    </Link>
  );
}
