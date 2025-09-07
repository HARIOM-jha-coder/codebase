
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating lesson content based on a course and lesson title.
 *
 * It exports:
 * - `generateLessonContent`: An async function that triggers the flow.
 * - `GenerateLessonContentInput`: The input type for the flow.
 * - `GenerateLessonContentOutput`: The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

// Define the input schema
const GenerateLessonContentInputSchema = z.object({
  courseTitle: z.string().describe('The title of the course.'),
  lessonTitle: z.string().describe('The title of the lesson.'),
});
export type GenerateLessonContentInput = z.infer<
  typeof GenerateLessonContentInputSchema
>;

// Define the output schema for the exercise
const ExerciseSchema = z.object({
  problem: z
    .string()
    .describe('A problem statement for a coding exercise related to the lesson.'),
  starterCode: z.string().describe('Starter code for the exercise.'),
  solution: z.string().describe('The correct solution for the exercise.'),
});

const GenerateLessonContentOutputSchema = z.object({
  content: z
    .string()
    .describe(
      'The full educational content for the lesson, formatted in Markdown.'
    ),
  exercise: ExerciseSchema.describe(
    "An interactive exercise to test the user's understanding."
  ),
  duration: z
    .number()
    .describe('An estimated duration in minutes to complete the lesson.'),
});
export type GenerateLessonContentOutput = z.infer<
  typeof GenerateLessonContentOutputSchema
>;

// Define the prompt
const lessonGeneratorPrompt = ai.definePrompt({
  name: 'lessonGeneratorPrompt',
  input: {schema: GenerateLessonContentInputSchema},
  output: {schema: GenerateLessonContentOutputSchema},
  model: googleAI.model('gemini-1.5-flash'),
  prompt: `You are an expert curriculum developer for a software engineering learning platform. Your task is to generate the content for a specific lesson within a course.

Generate the lesson content, an interactive exercise, and an estimated duration for the following lesson:

Course: {{{courseTitle}}}
Lesson: {{{lessonTitle}}}

The lesson content should be comprehensive, easy to understand, and include code examples where appropriate. The content should be in Markdown format.
The exercise should be a practical problem that allows the user to apply what they've learned. Provide a clear problem statement, some starter code, and the final solution.
The duration should be a reasonable estimate of how long it would take an average learner to complete the lesson and exercise.
`,
});

// Define the flow
const generateLessonContentFlow = ai.defineFlow(
  {
    name: 'generateLessonContentFlow',
    inputSchema: GenerateLessonContentInputSchema,
    outputSchema: GenerateLessonContentOutputSchema,
  },
  async input => {
    const {output} = await lessonGeneratorPrompt(input);
    return output!;
  }
);

/**
 * Generates lesson content, including an exercise, based on the course and lesson title.
 * @param input The input containing the course and lesson titles.
 * @returns The generated lesson content, exercise, and duration.
 */
export async function generateLessonContent(
  input: GenerateLessonContentInput
): Promise<GenerateLessonContentOutput> {
  return generateLessonContentFlow(input);
}
