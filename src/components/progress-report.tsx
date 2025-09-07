import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { PROGRESS_STATS } from "@/lib/data";
import { BookOpen, Award, CheckSquare } from "lucide-react";

const stats = [
  {
    title: "Technologies",
    value: PROGRESS_STATS.technologies,
    Icon: BookOpen,
    description: "Total courses available",
  },
  {
    title: "Lessons Complete",
    value: PROGRESS_STATS.lessonsCompleted,
    Icon: CheckSquare,
    description: "Across all courses",
  },
  {
    title: "Certifications",
    value: PROGRESS_STATS.certifications,
    Icon: Award,
    description: "Official certifications earned",
  },
];

export function ProgressReport() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.Icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
