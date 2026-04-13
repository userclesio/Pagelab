import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { handleApiError, createUnauthorizedError, createNotFoundError } from '@/lib/utils/errors'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return createUnauthorizedError()

    const { id } = await params
    const { data: project, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !project) return createNotFoundError('Project')

    return NextResponse.json({ project })
  } catch (error) {
    return handleApiError(error)
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return createUnauthorizedError()

    const { id } = await params
    const body = await request.json()

    // Only allow updating specific fields
    const allowedFields = ['name', 'status', 'json_content', 'refined_json_content', 'theme', 'slug']
    const updateData: Record<string, unknown> = {}

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field]
      }
    }

    const { data: project, error } = await supabase
      .from('projects')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) return handleApiError(error)

    return NextResponse.json({ project })
  } catch (error) {
    return handleApiError(error)
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return createUnauthorizedError()

    const { id } = await params
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)

    if (error) return handleApiError(error)

    return NextResponse.json({ success: true })
  } catch (error) {
    return handleApiError(error)
  }
}
