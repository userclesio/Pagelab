import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateQuizWithAI } from '@/services/ai/generateQuiz'
import { refineCopyWithClaude } from '@/services/ai/refineCopy'
import { handleApiError, createUnauthorizedError, createBadRequestError } from '@/lib/utils/errors'
import { z } from 'zod'

const requestSchema = z.object({
  workspaceId: z.string().uuid(),
  projectName: z.string().min(1),
  quizGoal: z.string().min(1),
  industry: z.string().min(1),
  targetAudience: z.string().min(1),
  numSteps: z.number().min(3).max(10).default(5),
  language: z.string().default('en'),
  tone: z.string().default('conversational'),
  mainCta: z.string().min(1),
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

    const quizJson = await generateQuizWithAI(input.data)
    const refinedJson = await refineCopyWithClaude(quizJson, 'quiz')

    const slug = input.data.projectName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + '-' + Math.random().toString(36).substring(2, 8)

    const { data: project, error } = await supabase
      .from('projects')
      .insert({
        workspace_id: input.data.workspaceId,
        user_id: user.id,
        type: 'quiz',
        name: input.data.projectName,
        slug,
        status: 'draft',
        json_content: quizJson,
        refined_json_content: refinedJson,
      })
      .select()
      .single()

    if (error) return handleApiError(error)

    await supabase.from('ai_generations').insert({
      project_id: project.id,
      workspace_id: input.data.workspaceId,
      user_id: user.id,
      type: 'quiz',
      prompt_input: input.data,
      openai_output: quizJson,
      claude_output: refinedJson,
      status: 'completed',
    })

    return NextResponse.json({ project, quizJson: refinedJson })
  } catch (error) {
    return handleApiError(error)
  }
}
