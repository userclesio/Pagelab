import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { handleApiError, createUnauthorizedError } from '@/lib/utils/errors'
import { z } from 'zod'

const eventSchema = z.object({
  projectId: z.string().uuid().optional(),
  workspaceId: z.string().uuid().optional(),
  type: z.enum(['page_view', 'click', 'form_submit', 'lead_capture', 'quiz_start', 'quiz_complete', 'chatbot_start', 'conversion']),
  visitorId: z.string().optional(),
  sessionId: z.string().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()
    const event = eventSchema.safeParse(body)

    if (!event.success) {
      return NextResponse.json({ error: 'Invalid event' }, { status: 400 })
    }

    await supabase.from('analytics_events').insert({
      project_id: event.data.projectId,
      workspace_id: event.data.workspaceId,
      type: event.data.type,
      visitor_id: event.data.visitorId,
      session_id: event.data.sessionId,
      metadata: event.data.metadata || {},
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return handleApiError(error)
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return createUnauthorizedError()

    const { searchParams } = new URL(request.url)
    const workspaceId = searchParams.get('workspaceId')
    const projectId = searchParams.get('projectId')
    const days = parseInt(searchParams.get('days') || '30')

    const since = new Date()
    since.setDate(since.getDate() - days)

    let query = supabase
      .from('analytics_events')
      .select('type, created_at')
      .gte('created_at', since.toISOString())

    if (workspaceId) query = query.eq('workspace_id', workspaceId)
    if (projectId) query = query.eq('project_id', projectId)

    const { data: events } = await query

    // Aggregate
    const stats = {
      total_views: events?.filter(e => e.type === 'page_view').length || 0,
      total_leads: events?.filter(e => e.type === 'lead_capture').length || 0,
      total_conversions: events?.filter(e => e.type === 'conversion').length || 0,
      conversion_rate: 0,
    }

    if (stats.total_views > 0) {
      stats.conversion_rate = Math.round((stats.total_leads / stats.total_views) * 100 * 10) / 10
    }

    return NextResponse.json({ stats, events })
  } catch (error) {
    return handleApiError(error)
  }
}
