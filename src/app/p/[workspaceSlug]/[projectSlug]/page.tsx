import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { PageRenderer } from '@/components/builder/PageRenderer'
import { pageSchema } from '@/lib/schemas/page.schema'
import { quizSchema } from '@/lib/schemas/quiz.schema'

export const revalidate = 60

interface PageProps {
  params: Promise<{ workspaceSlug: string; projectSlug: string }>
}

export default async function PublicPage({ params }: PageProps) {
  const { workspaceSlug, projectSlug } = await params
  const supabase = await createClient()

  // Find workspace
  const { data: workspace } = await supabase
    .from('workspaces')
    .select('id')
    .eq('slug', workspaceSlug)
    .single()

  if (!workspace) notFound()

  // Find publication
  const { data: publication } = await supabase
    .from('publications')
    .select('*, projects(*)')
    .eq('workspace_id', workspace.id)
    .eq('slug', projectSlug)
    .eq('status', 'published')
    .single()

  if (!publication || !publication.projects) notFound()

  const project = publication.projects as Record<string, unknown>
  const content = project.refined_json_content || project.json_content

  // Try page schema first
  const pageResult = pageSchema.safeParse(content)
  if (pageResult.success) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>
        <PageRenderer page={pageResult.data} />
      </div>
    )
  }

  // Try quiz schema
  const quizResult = quizSchema.safeParse(content)
  if (quizResult.success) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <p className="text-zinc-400 text-center text-sm">Quiz preview — open in editor to interact</p>
        </div>
      </div>
    )
  }

  notFound()
}
