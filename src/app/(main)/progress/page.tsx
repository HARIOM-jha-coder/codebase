import { ProgressReport } from "@/components/progress-report";

export default function ProgressPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Your Progress
        </h1>
        <p className="text-muted-foreground">
          Keep up the great work! Here's a summary of your journey so far.
        </p>
      </div>
      <ProgressReport />
    </div>
  );
}
