import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { handleApiError, createUnauthorizedError } from '@/lib/utils/errors'
import { generateSlug } from '@/lib/utils/slug'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return createUnauthorizedError()

    const { searchParams } = new URL(request.url)
    const workspaceId = searchParams.get('workspaceId')
    const type = searchParams.get('type')
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    let query = supabase
      .from('projects')
      .select('*', { count: 'exact' })
      .order('updated_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (workspaceId) query = query.eq('workspace_id', workspaceId)
    if (type) query = query.eq('type', type)
    if (status) query = query.eq('status', status)

    const { data, error, count } = await query
    if (error) return handleApiError(error)

    return NextResponse.json({ projects: data, total: count })
  } catch (error) {
    return handleApiError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return createUnauthorizedError()

    const body = await request.json()
    const { workspaceId, type, name, templateId } = body

    if (!workspaceId || !type || !name) {
      return NextResponse.json({ error: 'workspaceId, type, and name are required' }, { status: 400 })
    }

    let initialContent = {}

    // Load from template if specified
    if (templateId) {
      const { data: template } = await supabase
        .from('templates')
        .select('json_content')
        .eq('id', templateId)
        .single()

      if (template) {
        initialContent = template.json_content
      }
    }

    const slug = generateSlug(name) + '-' + Math.random().toString(36).substring(2, 8)

    const { data: project, error } = await supabase
      .from('projects')
      .insert({
        workspace_id: workspaceId,
        user_id: user.id,
        type,
        name,
        slug,
        status: 'draft',
        json_content: initialContent,
        refined_json_content: initialContent,
      })
      .select()
      .single()

    if (error) return handleApiError(error)

    return NextResponse.json({ project }, { status: 201 })
  } catch (error) {
    return handleApiError(error)
  }
}
