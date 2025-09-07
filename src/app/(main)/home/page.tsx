
'use client';
import { useState, useEffect } from 'react';
import { CourseCard } from '@/components/course-card';
import { COURSES } from '@/lib/data';
import type { Course } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

type User = {
    username: string;
};

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
        const userData = localStorage.getItem("user");
        if(userData) {
            setUser(JSON.parse(userData));
        }
    } catch(e) {
        console.error("Failed to parse user data", e);
    }
  }, []);
  
  const coursesByCategory = COURSES.reduce(
    (acc, course) => {
      if (!acc[course.category]) {
        acc[course.category] = [];
      }
      acc[course.category].push(course);
      return acc;
    },
    {} as Record<string, Course[]>
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Hi, {user?.username ?? 'Learner'}!
        </h1>
        <p className="text-muted-foreground">
          Welcome back. Let's get started.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {Object.entries(coursesByCategory).map(([category, courses]) => (
          <div key={category}>
            <h2 className="font-headline mb-4 text-2xl font-semibold">
              {category} Development
            </h2>
            <Carousel
              opts={{
                align: 'start',
              }}
              className="w-full"
            >
              <CarouselContent>
                {courses.map((course, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                  >
                    <CourseCard course={course} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden lg:flex" />
              <CarouselNext className="hidden lg:flex" />
            </Carousel>
          </div>
        ))}
      </div>
    </div>
  );
}
