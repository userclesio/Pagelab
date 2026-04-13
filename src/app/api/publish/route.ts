import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { handleApiError, createUnauthorizedError } from '@/lib/utils/errors'
import { generateSlug } from '@/lib/utils/slug'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return createUnauthorizedError()

    const { projectId } = await request.json()
    if (!projectId) {
      return NextResponse.json({ error: 'projectId is required' }, { status: 400 })
    }

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .single()

    if (projectError || !project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    // Generate publication slug
    const pubSlug = generateSlug(project.name) + '-' + Math.random().toString(36).substring(2, 8)

    // Get workspace slug
    const { data: workspace } = await supabase
      .from('workspaces')
      .select('slug')
      .eq('id', project.workspace_id)
      .single()

    // Create or update publication
    const { data: existing } = await supabase
      .from('publications')
      .select('id')
      .eq('project_id', projectId)
      .single()

    let publication
    if (existing) {
      const { data } = await supabase
        .from('publications')
        .update({ status: 'published', published_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select()
        .single()
      publication = data
    } else {
      const { data } = await supabase
        .from('publications')
        .insert({
          project_id: projectId,
          workspace_id: project.workspace_id,
          slug: pubSlug,
          status: 'published',
        })
        .select()
        .single()
      publication = data
    }

    // Update project status
    await supabase
      .from('projects')
      .update({ status: 'published' })
      .eq('id', projectId)

    const publicUrl = `${process.env.NEXT_PUBLIC_APP_URL}/p/${workspace?.slug}/${publication?.slug}`

    return NextResponse.json({ publication, publicUrl })
  } catch (error) {
    return handleApiError(error)
  }
}
