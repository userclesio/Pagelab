import { getOpenAIClient } from '@/lib/openai/client'
import { pageSchema, PageJSON, SECTION_TYPES } from '@/lib/schemas/page.schema'
import { PageGenerationInput } from '@/types'

const SYSTEM_PROMPT = `You are a conversion-focused page builder AI. Your ONLY job is to generate structured JSON for a visual page builder.

CRITICAL RULES:
1. Return ONLY valid JSON - no markdown, no explanation, no code blocks
2. Use ONLY these section types: ${SECTION_TYPES.join(', ')}
3. Never include HTML tags in any text value
4. Every section must have: id (unique string), type, props (object), content (object)
5. The JSON must exactly match the schema structure provided
6. Generate compelling, conversion-focused copy in the specified language and tone
7. Generate between 6-12 sections for a complete page

SCHEMA STRUCTURE:
{
  "projectType": "sales_page|saas_page|lead_capture|webinar|product_page",
  "pageVariant": "default",
  "theme": { "mode": "dark", "colors": {...}, "fonts": {...} },
  "sections": [
    {
      "id": "section-1",
      "type": "<section_type>",
      "props": { "backgroundColor": "#optional", "paddingTop": 80, "paddingBottom": 80 },
      "content": { ...type-specific content... }
    }
  ]
}`

export async function generatePageWithAI(input: PageGenerationInput): Promise<PageJSON> {
  const openai = getOpenAIClient()

  const userPrompt = `Generate a complete ${input.projectType.replace('_', ' ')} page JSON with these specifications:

Project Name: ${input.projectName}
Niche/Industry: ${input.niche}
Product/Service: ${input.product}
Target Audience: ${input.targetAudience}
Objective: ${input.objective}
Language: ${input.language}
Tone of Voice: ${input.tone}
Main Offer: ${input.offer}
${input.price ? `Price: ${input.price}` : ''}
Pain Points: ${input.painPoints}
Desires: ${input.desires}
Main CTA: ${input.mainCta}
Visual Style: ${input.visualStyle}
${input.desiredStructure ? `Desired Structure: ${input.desiredStructure}` : ''}
${input.faq ? `FAQ: ${input.faq}` : ''}
${input.testimonials ? `Testimonials: ${input.testimonials}` : ''}

Generate a high-converting page with hero, benefits, features, testimonials, FAQ, and strong CTA sections.
All text must be in ${input.language}.
Return ONLY the JSON object, nothing else.`

  async function attemptGeneration(attempt: number): Promise<PageJSON> {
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
    if (!rawJson) {
      throw new Error('OpenAI returned empty response')
    }

    let parsed: unknown
    try {
      parsed = JSON.parse(rawJson)
    } catch {
      throw new Error('OpenAI returned invalid JSON')
    }

    const result = pageSchema.safeParse(parsed)
    if (result.success) {
      return result.data
    }

    if (attempt < 2) {
      // Retry with the error context
      const errorMsg = result.error.issues.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')
      const retryPrompt = `The previous JSON had validation errors: ${errorMsg}. Fix them and return corrected JSON only.`

      const retryResponse = await openai.chat.completions.create({
        model: 'gpt-4o',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
          { role: 'assistant', content: rawJson },
          { role: 'user', content: retryPrompt },
        ],
        temperature: 0.3,
        max_tokens: 4000,
      })

      const retryRaw = retryResponse.choices[0]?.message?.content
      if (!retryRaw) throw new Error('Retry returned empty response')

      const retryParsed = JSON.parse(retryRaw)
      return pageSchema.parse(retryParsed)
    }

    throw new Error(`Page JSON validation failed: ${result.error.issues[0]?.message}`)
  }

  return attemptGeneration(1)
}
