'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Workspace } from '@/types'

export function useWorkspace() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([])
  const [currentWorkspace, setCurrentWorkspace] = useState<Workspace | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadWorkspaces() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        setLoading(false)
        return
      }

      const { data } = await supabase
        .from('workspaces')
        .select('*')
        .order('created_at', { ascending: true })

      if (data && data.length > 0) {
        setWorkspaces(data)

        // Use stored workspace or first one
        const stored = localStorage.getItem('pagelab_workspace_id')
        const found = stored ? data.find(w => w.id === stored) : null
        setCurrentWorkspace(found || data[0])
      }

      setLoading(false)
    }

    loadWorkspaces()
  }, [])

  function switchWorkspace(workspace: Workspace) {
    setCurrentWorkspace(workspace)
    localStorage.setItem('pagelab_workspace_id', workspace.id)
  }

  return { workspaces, currentWorkspace, loading, switchWorkspace }
}
