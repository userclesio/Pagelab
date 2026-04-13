import { createClient } from '@/lib/supabase/server'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { ProjectCard } from '@/components/dashboard/ProjectCard'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Plus, FileText, BarChart3, MessageSquare, ListChecks, Zap, ArrowRight } from 'lucide-react'
import { Project } from '@/types'

async function getDashboardData(userId: string) {
  const supabase = await createClient()

  // Get user's workspaces
  const { data: workspaces } = await supabase
    .from('workspaces')
    .select('id')
    .eq('owner_id', userId)

  const workspaceIds = workspaces?.map(w => w.id) || []

  if (workspaceIds.length === 0) {
    return { projects: [], stats: { total: 0, published: 0, leads: 0, views: 0 } }
  }

  // Get recent projects
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .in('workspace_id', workspaceIds)
    .order('updated_at', { ascending: false })
    .limit(6)

  // Get all projects for stats
  const { count: totalProjects } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })
    .in('workspace_id', workspaceIds)

  const { count: publishedProjects } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })
    .in('workspace_id', workspaceIds)
    .eq('status', 'published')

  const { count: totalLeads } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })
    .in('workspace_id', workspaceIds)

  return {
    projects: projects || [],
    stats: {
      total: totalProjects || 0,
      published: publishedProjects || 0,
      leads: totalLeads || 0,
      views: 0, // would come from analytics
    }
  }
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { projects, stats } = await getDashboardData(user.id)

  const quickActions = [
    { label: 'Sales Page', icon: FileText, type: 'sales_page', color: 'from-blue-500 to-blue-700' },
    { label: 'Quiz', icon: ListChecks, type: 'quiz', color: 'from-pink-500 to-purple-600' },
    { label: 'Chatbot', icon: MessageSquare, type: 'chatbot', color: 'from-cyan-500 to-blue-600' },
    { label: 'SaaS Page', icon: Zap, type: 'saas_page', color: 'from-purple-500 to-purple-700' },
  ]

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-zinc-400 text-sm mt-1">
            Welcome back, {user.user_metadata?.full_name?.split(' ')[0] || 'there'}
          </p>
        </div>
        <Link href="/projects?create=true">
          <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Projects"
          value={stats.total}
          icon={FileText}
          iconColor="text-blue-400"
        />
        <StatsCard
          title="Published"
          value={stats.published}
          icon={Zap}
          iconColor="text-green-400"
        />
        <StatsCard
          title="Total Leads"
          value={stats.leads}
          icon={BarChart3}
          iconColor="text-purple-400"
        />
        <StatsCard
          title="Page Views"
          value={stats.views}
          icon={BarChart3}
          iconColor="text-yellow-400"
        />
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Quick Start</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map(({ label, icon: Icon, type, color }) => (
            <Link key={type} href={`/projects?create=true&type=${type}`}>
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 hover:border-zinc-600 transition-all cursor-pointer group text-center">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                  {label}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Recent Projects</h2>
          <Link href="/projects" className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm transition-colors">
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-xl p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-zinc-700" />
            </div>
            <h3 className="text-white font-semibold mb-2">No projects yet</h3>
            <p className="text-zinc-500 text-sm mb-6 max-w-xs mx-auto">
              Create your first project using AI or start from a template
            </p>
            <Link href="/projects?create=true">
              <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
                <Plus className="h-4 w-4" />
                Create project
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project as Project}
                onDelete={async () => {}} // handled client-side on projects page
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
