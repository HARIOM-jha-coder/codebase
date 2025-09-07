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
        className="relative flex h-48 min-h-full flex-col justify-end overflow-hidden rounded-lg p-6 text-white transition-all hover:scale-105 hover:shadow-lg"
      >
        {course.image && (
           <Image
            src={course.image}
            alt={course.title}
            fill
            className="absolute inset-0 z-0 object-cover"
            data-ai-hint={`${course.title.toLowerCase()} abstract`}
          />
        )}
        <div
          className="absolute inset-0 z-10"
          style={{ backgroundColor: course.color, opacity: 0.6 }}
        />
        <div className="relative z-20 flex flex-col justify-end h-full">
            <course.Icon className="h-10 w-10 mb-2" />
            <div>
              <h3 className="font-headline text-xl font-bold">{course.title}</h3>
            </div>
        </div>
      </Card>
    </Link>
  );
}
