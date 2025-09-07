"use client";

import { useFlow } from "@genkit-ai/next/client";
import { useState } from "react";
import { z } from "zod";
import { suggestPersonalizedLearningPath } from "@/ai/flows/personalized-learning-path";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { BrainCircuit, Lightbulb, Loader2 } from "lucide-react";

const formSchema = z.object({
  currentKnowledge: z.string().min(20, "Please describe your knowledge in more detail."),
  exercisePerformance: z.string().min(20, "Please describe your performance in more detail."),
});

type FormData = z.infer<typeof formSchema>;

export function PersonalizedPathForm() {
  const { toast } = useToast();
  const [formState, setFormState] = useState<FormData>({
    currentKnowledge: "",
    exercisePerformance: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  
  const [suggest, { data, loading, error }] = useFlow(suggestPersonalizedLearningPath);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = formSchema.safeParse(formState);
    if (!validation.success) {
      const fieldErrors: Partial<Record<keyof FormData, string>> = {};
      validation.error.errors.forEach(err => {
        if(err.path[0]) {
            fieldErrors[err.path[0] as keyof FormData] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    await suggest(formState);
  };
  
  if (error) {
     toast({
        title: "An error occurred",
        description: "Failed to generate a learning path. Please try again.",
        variant: "destructive",
      });
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Describe Your Skills</CardTitle>
          <CardDescription>
            Provide details about your current knowledge and how you've performed in exercises. The more detail, the better the recommendation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid w-full gap-2">
              <Label htmlFor="currentKnowledge">Current Knowledge</Label>
              <Textarea
                id="currentKnowledge"
                placeholder="e.g., 'I am comfortable with HTML and basic CSS, but struggle with Flexbox. I have some experience with JavaScript variables and functions but not with async/await.'"
                value={formState.currentKnowledge}
                onChange={(e) => setFormState({ ...formState, currentKnowledge: e.target.value })}
                className="min-h-[100px]"
              />
              {errors.currentKnowledge && <p className="text-sm text-destructive">{errors.currentKnowledge}</p>}
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="exercisePerformance">Exercise Performance</Label>
              <Textarea
                id="exercisePerformance"
                placeholder="e.g., 'I completed the HTML form exercises easily but took a long time on the CSS selector challenges. I often get confused by JavaScript array methods in the exercises.'"
                value={formState.exercisePerformance}
                onChange={(e) => setFormState({ ...formState, exercisePerformance: e.target.value })}
                className="min-h-[100px]"
              />
              {errors.exercisePerformance && <p className="text-sm text-destructive">{errors.exercisePerformance}</p>}
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
              Generate Path
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <Card className="mt-8">
            <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center gap-4 text-center">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p className="font-medium">Generating your personalized path...</p>
                    <p className="text-sm text-muted-foreground">Our AI is crafting the perfect next steps for you.</p>
                </div>
            </CardContent>
        </Card>
      )}

      {data && (
        <div className="mt-8 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                        <Lightbulb className="h-6 w-6 text-accent"/>
                        Suggested Learning Path
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap">{data.suggestedPath}</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                        <BrainCircuit className="h-6 w-6 text-primary"/>
                        Reasoning
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap">{data.reasoning}</p>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
