import { getAnthropicClient } from '@/lib/anthropic/client'
import { pageSchema, PageJSON } from '@/lib/schemas/page.schema'
import { quizSchema, QuizJSON } from '@/lib/schemas/quiz.schema'
import { chatbotSchema, ChatbotJSON } from '@/lib/schemas/chatbot.schema'

const SYSTEM_PROMPT = `You are an elite direct response copywriter. You will receive a JSON object for a marketing page, quiz, or chatbot.

YOUR ONLY JOB is to improve the quality of text-based copy within the JSON:
- Headlines: Make them more compelling, benefit-driven, and emotionally resonant
- Subheadlines: Make them clarify and amplify the headline
- Body text: Make it more persuasive, clear, and engaging
- CTAs: Make them more action-oriented and urgent
- Feature/benefit descriptions: More specific and outcome-focused
- FAQ answers: More helpful and trust-building

ABSOLUTE RULES - NEVER BREAK THESE:
1. Return ONLY the JSON object - no explanation, no markdown, no code blocks
2. Keep the EXACT same JSON structure, keys, and hierarchy
3. Do not add new keys or remove existing keys
4. Do not change numbers, booleans, URLs, IDs, or enum values
5. Do not change array lengths - keep the same number of items
6. Only modify string values that are human-readable copy text
7. The output JSON must be parseable and pass the same schema validation`

export async function refineCopyWithClaude(
  json: PageJSON | QuizJSON | ChatbotJSON,
  projectType: 'page' | 'quiz' | 'chatbot'
): Promise<PageJSON | QuizJSON | ChatbotJSON> {
  const anthropic = getAnthropicClient()

  const message = await anthropic.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 4000,
    messages: [
      {
        role: 'user',
        content: `${SYSTEM_PROMPT}\n\nRefine the copy in this ${projectType} JSON. Return the complete JSON with improved copy:\n\n${JSON.stringify(json, null, 2)}`,
      },
    ],
  })

  const rawText = message.content[0]?.type === 'text' ? message.content[0].text : ''
  if (!rawText) {
    console.warn('[refineCopy] Claude returned empty response, using original JSON')
    return json
  }

  // Extract JSON from response (Claude might add explanation despite instructions)
  let jsonText = rawText.trim()
  const jsonMatch = jsonText.match(/\{[\s\S]*\}/)
  if (jsonMatch) {
    jsonText = jsonMatch[0]
  }

  let refined: unknown
  try {
    refined = JSON.parse(jsonText)
  } catch {
    console.warn('[refineCopy] Claude returned invalid JSON, using original')
    return json
  }

  // Validate the refined JSON against the original schema
  if (projectType === 'page') {
    const result = pageSchema.safeParse(refined)
    if (result.success) return result.data
    console.warn('[refineCopy] Refined page JSON failed validation, using original')
    return json
  } else if (projectType === 'quiz') {
    const result = quizSchema.safeParse(refined)
    if (result.success) return result.data
    console.warn('[refineCopy] Refined quiz JSON failed validation, using original')
    return json
  } else {
    const result = chatbotSchema.safeParse(refined)
    if (result.success) return result.data
    console.warn('[refineCopy] Refined chatbot JSON failed validation, using original')
    return json
  }
}
