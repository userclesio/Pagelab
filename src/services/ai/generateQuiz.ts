import { getOpenAIClient } from '@/lib/openai/client'
import { quizSchema, QuizJSON } from '@/lib/schemas/quiz.schema'
import { QuizGenerationInput } from '@/types'

const SYSTEM_PROMPT = `You are a quiz builder AI. Generate structured JSON for an interactive quiz funnel.

CRITICAL RULES:
1. Return ONLY valid JSON - no markdown, no explanation
2. Generate engaging quiz steps that lead to lead capture
3. Use conditional logic for personalization
4. Always include: info/intro step, 3-7 question steps, a loading step, lead capture step, result step
5. Step types: question, info, loading, result, lead_capture
6. Input types for questions: single_choice, multiple_choice, text_input, email, phone, scale, boolean`

export async function generateQuizWithAI(input: QuizGenerationInput): Promise<QuizJSON> {
  const openai = getOpenAIClient()

  const userPrompt = `Generate a complete quiz JSON with these specifications:

Quiz Name: ${input.projectName}
Goal: ${input.quizGoal}
Industry: ${input.industry}
Target Audience: ${input.targetAudience}
Number of Steps: ${input.numSteps}
Language: ${input.language}
Tone: ${input.tone}
Main CTA: ${input.mainCta}

Generate a highly engaging quiz with:
- A compelling intro/info step
- ${input.numSteps} question steps with single_choice or multiple_choice options
- A dramatic loading step (3 seconds)
- A lead capture step (name + email)
- A personalized result step with strong CTA

All text must be in ${input.language}.
Return ONLY the JSON object.`

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.7,
    max_tokens: 4000,
  })

  const rawJson = response.choices[0]?.message?.content
  if (!rawJson) throw new Error('OpenAI returned empty response')

  const parsed = JSON.parse(rawJson)
  return quizSchema.parse(parsed)
}
