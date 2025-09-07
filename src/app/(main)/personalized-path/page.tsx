import { PersonalizedPathForm } from "@/components/personalized-path-form";

export default function PersonalizedPathPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          AI Personalized Learning Path
        </h1>
        <p className="text-muted-foreground">
          Let our AI analyze your skills and suggest the best learning path for you.
        </p>
      </div>
      <PersonalizedPathForm />
    </div>
  );
}
