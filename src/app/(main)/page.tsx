import { CourseCard } from "@/components/course-card";
import { COURSES } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Welcome to Code Conqueror
        </h1>
        <p className="text-muted-foreground">
          Your ultimate journey to mastering code. Start with a course below.
        </p>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        {COURSES.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
