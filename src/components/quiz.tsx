"use client";

import { useState } from "react";
import { QUIZ_QUESTIONS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Award, RotateCcw } from "lucide-react";

type QuizState = "not-started" | "in-progress" | "finished";

export function Quiz() {
  const [quizState, setQuizState] = useState<QuizState>("not-started");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    setQuizState("in-progress");
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setScore(0);
  };
  
  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    let finalScore = 0;
    const newAnswers = [...selectedAnswers];
    QUIZ_QUESTIONS.forEach((q, index) => {
      if (q.correctAnswer === newAnswers[index]) {
        finalScore++;
      }
    });
    setScore(finalScore);
    setQuizState("finished");
  };

  const progress = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;
  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  if (quizState === "not-started") {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <CardHeader>
          <Award className="mx-auto h-12 w-12 text-accent"/>
          <CardTitle className="font-headline text-2xl">General Knowledge Quiz</CardTitle>
          <CardDescription>
            Ready to test your skills? This quiz covers fundamentals from various technologies.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button onClick={startQuiz} className="w-full">
            Start Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  if (quizState === "finished") {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Quiz Complete!</CardTitle>
          <CardDescription>
            You've completed the quiz. Here are your results.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">
            {score} / {QUIZ_QUESTIONS.length}
          </p>
          <p className="mt-2 text-lg text-muted-foreground">
            You scored {((score / QUIZ_QUESTIONS.length) * 100).toFixed(0)}%
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={startQuiz} className="w-full">
            <RotateCcw className="mr-2 h-4 w-4" />
            Retake Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <Progress value={progress} className="mb-4"/>
        <CardTitle className="font-headline text-xl">Question {currentQuestionIndex + 1}</CardTitle>
        <CardDescription className="text-lg">{currentQuestion.question}</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup onValueChange={(value) => handleAnswerSelect(parseInt(value))} value={selectedAnswers[currentQuestionIndex]?.toString()}>
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2 rounded-md border p-4 transition-colors has-[:checked]:border-primary">
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`} className="w-full cursor-pointer text-base">{option}</Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter>
        <Button onClick={handleNextQuestion} disabled={selectedAnswers[currentQuestionIndex] === undefined} className="ml-auto">
          {currentQuestionIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
        </Button>
      </CardFooter>
    </Card>
  );
}
