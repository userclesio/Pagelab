import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generatePageWithAI } from '@/services/ai/generatePage'
import { refineCopyWithClaude } from '@/services/ai/refineCopy'
import { handleApiError, createUnauthorizedError, createBadRequestError } from '@/lib/utils/errors'
import { z } from 'zod'

const requestSchema = z.object({
  workspaceId: z.string().uuid(),
  projectType: z.enum(['sales_page', 'saas_page', 'lead_capture', 'webinar', 'product_page']),
  projectName: z.string().min(1),
  niche: z.string().min(1),
  product: z.string().min(1),
  targetAudience: z.string().min(1),
  objective: z.string().min(1),
  language: z.string().default('en'),
  tone: z.string().default('professional'),
  offer: z.string().min(1),
  price: z.string().optional(),
  painPoints: z.string().min(1),
  desires: z.string().min(1),
  mainCta: z.string().min(1),
  visualStyle: z.string().default('modern dark'),
  theme: z.string().default('dark'),
  desiredStructure: z.string().optional(),
  referenceLinks: z.string().optional(),
  faq: z.string().optional(),
  testimonials: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return createUnauthorizedError()
    }

    const body = await request.json()
    const input = requestSchema.safeParse(body)

    if (!input.success) {
      return createBadRequestError('Invalid request', input.error.issues)
    }

    // Generate page JSON with OpenAI
    const pageJson = await generatePageWithAI(input.data)

    // Refine copy with Claude
    const refinedJson = await refineCopyWithClaude(pageJson, 'page')

    // Save project to database
    const slug = input.data.projectName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + '-' + Math.random().toString(36).substring(2, 8)

    const { data: project, error } = await supabase
      .from('projects')
      .insert({
        workspace_id: input.data.workspaceId,
        user_id: user.id,
        type: input.data.projectType,
        name: input.data.projectName,
        slug,
        status: 'draft',
        json_content: pageJson,
        refined_json_content: refinedJson,
      })
      .select()
      .single()

    if (error) {
      return handleApiError(error)
    }

    // Save AI generation record
    await supabase.from('ai_generations').insert({
      project_id: project.id,
      workspace_id: input.data.workspaceId,
      user_id: user.id,
      type: 'page',
      prompt_input: input.data,
      openai_output: pageJson,
      claude_output: refinedJson,
      status: 'completed',
    })

    return NextResponse.json({ project, pageJson: refinedJson })
  } catch (error) {
    return handleApiError(error)
  }
}
