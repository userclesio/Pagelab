'use client'

const ANALYTICS_ENDPOINT = '/api/analytics'

function getVisitorId(): string {
  if (typeof window === 'undefined') return ''

  let visitorId = localStorage.getItem('pagelab_visitor_id')
  if (!visitorId) {
    visitorId = Math.random().toString(36).substring(2) + Date.now().toString(36)
    localStorage.setItem('pagelab_visitor_id', visitorId)
  }
  return visitorId
}

function getSessionId(): string {
  if (typeof window === 'undefined') return ''

  let sessionId = sessionStorage.getItem('pagelab_session_id')
  if (!sessionId) {
    sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36)
    sessionStorage.setItem('pagelab_session_id', sessionId)
  }
  return sessionId
}

export async function trackEvent(
  type: string,
  options: {
    projectId?: string
    workspaceId?: string
    metadata?: Record<string, unknown>
  } = {}
) {
  try {
    await fetch(ANALYTICS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type,
        projectId: options.projectId,
        workspaceId: options.workspaceId,
        visitorId: getVisitorId(),
        sessionId: getSessionId(),
        metadata: {
          url: typeof window !== 'undefined' ? window.location.href : '',
          referrer: typeof window !== 'undefined' ? document.referrer : '',
          ...options.metadata,
        },
      }),
    })
  } catch {
    // Analytics should never block the user experience
  }
}

export function trackPageView(projectId?: string, workspaceId?: string) {
  return trackEvent('page_view', { projectId, workspaceId })
}

export function trackLeadCapture(projectId?: string, workspaceId?: string, metadata?: Record<string, unknown>) {
  return trackEvent('lead_capture', { projectId, workspaceId, metadata })
}
