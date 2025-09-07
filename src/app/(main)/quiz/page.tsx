import { Quiz } from "@/components/quiz";

export default function QuizPage() {
  return (
     <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Certification Quiz
        </h1>
        <p className="text-muted-foreground">
          Test your knowledge and earn your certification.
        </p>
      </div>
      <Quiz />
    </div>
  );
}
