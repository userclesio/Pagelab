'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { ProjectCard } from '@/components/dashboard/ProjectCard'
import { CreateProjectWizard } from '@/components/dashboard/CreateProjectWizard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Search } from 'lucide-react'
import { Project, ProjectType } from '@/types'
import { EmptyState } from '@/components/ui/empty-state'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { createClient } from '@/lib/supabase/client'
import { FolderOpen } from 'lucide-react'

const typeFilters: { label: string; value: string }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pages', value: 'sales_page' },
  { label: 'SaaS', value: 'saas_page' },
  { label: 'Lead Capture', value: 'lead_capture' },
  { label: 'Quiz', value: 'quiz' },
  { label: 'Chatbot', value: 'chatbot' },
]

export default function ProjectsPage() {
  const searchParams = useSearchParams()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showWizard, setShowWizard] = useState(searchParams.get('create') === 'true')
  const [initialType, setInitialType] = useState<ProjectType | null>(
    (searchParams.get('type') as ProjectType) || null
  )

  const loadProjects = useCallback(async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: workspaces } = await supabase
      .from('workspaces')
      .select('id')
      .eq('owner_id', user.id)

    if (!workspaces?.length) {
      setLoading(false)
      return
    }

    let query = supabase
      .from('projects')
      .select('*')
      .in('workspace_id', workspaces.map(w => w.id))
      .order('updated_at', { ascending: false })

    if (typeFilter !== 'all') query = query.eq('type', typeFilter)

    const { data } = await query
    setProjects(data as Project[] || [])
    setLoading(false)
  }, [typeFilter])

  useEffect(() => { loadProjects() }, [loadProjects])

  const filteredProjects = projects.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  async function handleDelete(id: string) {
    if (!confirm('Delete this project? This cannot be undone.')) return
    const supabase = createClient()
    await supabase.from('projects').delete().eq('id', id)
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-zinc-400 text-sm mt-1">{projects.length} total projects</p>
        </div>
        <Button
          onClick={() => { setInitialType(null); setShowWizard(true) }}
          className="bg-blue-600 hover:bg-blue-500 text-white gap-2"
        >
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {typeFilters.map(f => (
            <button
              key={f.value}
              onClick={() => setTypeFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                typeFilter === f.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      {loading ? (
        <div className="flex justify-center py-24">
          <LoadingSpinner text="Loading projects..." />
        </div>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title={search ? 'No projects found' : 'No projects yet'}
          description={search ? 'Try a different search term' : 'Create your first project to get started'}
          action={!search ? { label: 'Create project', onClick: () => setShowWizard(true) } : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Create wizard */}
      {showWizard && (
        <CreateProjectWizard
          initialType={initialType}
          onClose={() => setShowWizard(false)}
          onSuccess={() => { setShowWizard(false); loadProjects() }}
        />
      )}
    </div>
  )
}
