'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting a personalized learning path to users based on their existing knowledge and exercise performance.
 *
 * The flow takes in the user's current knowledge level and performance data and uses an LLM to determine the optimal learning path.
 * It exports:
 * - `suggestPersonalizedLearningPath`: An async function that triggers the flow.
 * - `PersonalizedLearningPathInput`: The input type for the flow.
 * - `PersonalizedLearningPathOutput`: The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const PersonalizedLearningPathInputSchema = z.object({
  currentKnowledge: z
    .string()
    .describe(
      'A description of the user\u2019s current knowledge across different web development technologies (HTML, CSS, JS, React, Node, etc.)'
    ),
  exercisePerformance: z
    .string()
    .describe(
      'A summary of the user\u2019s performance on coding exercises, including areas of strength and weakness.'
    ),
});
export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

// Define the output schema
const PersonalizedLearningPathOutputSchema = z.object({
  suggestedPath: z
    .string()
    .describe(
      'A list of suggested lessons and technologies to learn next, tailored to the user\u2019s current knowledge and performance.'
    ),
  reasoning: z
    .string()
    .describe(
      'An explanation of why the suggested learning path is optimal for the user, based on their strengths and weaknesses.'
    ),
});
export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

// Define the prompt
const personalizedLearningPathPrompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `Based on the user's current knowledge and exercise performance, suggest a personalized learning path. Explain your reasoning for the suggested path.

Current Knowledge: {{{currentKnowledge}}}
Exercise Performance: {{{exercisePerformance}}}

Suggested Learning Path:`,
});

// Define the flow
const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await personalizedLearningPathPrompt(input);
    return output!;
  }
);

/**
 * Suggests a personalized learning path based on the user's existing knowledge and performance in exercises.
 * @param input The input containing the user's current knowledge and exercise performance.
 * @returns The suggested learning path and reasoning.
 */
export async function suggestPersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}
