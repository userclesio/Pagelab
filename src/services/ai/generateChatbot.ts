import { getOpenAIClient } from '@/lib/openai/client'
import { chatbotSchema, ChatbotJSON } from '@/lib/schemas/chatbot.schema'
import { ChatbotGenerationInput } from '@/types'

const SYSTEM_PROMPT = `You are a chatbot flow builder AI. Generate structured JSON for a conversational sales/support chatbot.

CRITICAL RULES:
1. Return ONLY valid JSON - no markdown, no explanation
2. Node types: message, quick_replies, input, condition, action, delay, cta, end
3. Each node must have: id, type, position ({x, y}), data
4. Edges connect nodes via source and target node IDs
5. Start with a welcome message node (id: "start")
6. Include qualification questions, objection handling, and a strong CTA
7. Position nodes in a logical flow (top to bottom, x: 250 steps)`

export async function generateChatbotWithAI(input: ChatbotGenerationInput): Promise<ChatbotJSON> {
  const openai = getOpenAIClient()

  const userPrompt = `Generate a complete chatbot flow JSON with these specifications:

Bot Name: ${input.projectName}
Purpose: ${input.botPurpose}
Brand Voice: ${input.brandVoice}
FAQ Topics: ${input.faqTopics}
Language: ${input.language}
Main CTA: ${input.mainCta}
${input.whatsappNumber ? `WhatsApp: ${input.whatsappNumber}` : ''}

Generate a chatbot flow that:
1. Greets warmly and qualifies the visitor
2. Asks 2-3 key questions via quick_replies
3. Captures name and email via input nodes
4. Handles common objections
5. Presents a strong CTA (button or WhatsApp redirect)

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
    max_tokens: 3000,
  })

  const rawJson = response.choices[0]?.message?.content
  if (!rawJson) throw new Error('OpenAI returned empty response')

  const parsed = JSON.parse(rawJson)
  return chatbotSchema.parse(parsed)
}
