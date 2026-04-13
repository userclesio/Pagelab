import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateChatbotWithAI } from '@/services/ai/generateChatbot'
import { refineCopyWithClaude } from '@/services/ai/refineCopy'
import { handleApiError, createUnauthorizedError, createBadRequestError } from '@/lib/utils/errors'
import { z } from 'zod'

const requestSchema = z.object({
  workspaceId: z.string().uuid(),
  projectName: z.string().min(1),
  botPurpose: z.string().min(1),
  brandVoice: z.string().default('friendly and professional'),
  faqTopics: z.string().min(1),
  language: z.string().default('en'),
  mainCta: z.string().min(1),
  whatsappNumber: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return createUnauthorizedError()

    const body = await request.json()
    const input = requestSchema.safeParse(body)

    if (!input.success) {
      return createBadRequestError('Invalid request', input.error.issues)
    }

    const chatbotJson = await generateChatbotWithAI(input.data)
    const refinedJson = await refineCopyWithClaude(chatbotJson, 'chatbot')

    const slug = input.data.projectName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + '-' + Math.random().toString(36).substring(2, 8)

    const { data: project, error } = await supabase
      .from('projects')
      .insert({
        workspace_id: input.data.workspaceId,
        user_id: user.id,
        type: 'chatbot',
        name: input.data.projectName,
        slug,
        status: 'draft',
        json_content: chatbotJson,
        refined_json_content: refinedJson,
      })
      .select()
      .single()

    if (error) return handleApiError(error)

    return NextResponse.json({ project, chatbotJson: refinedJson })
  } catch (error) {
    return handleApiError(error)
  }
}
