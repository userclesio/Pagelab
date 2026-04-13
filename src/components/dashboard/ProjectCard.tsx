'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Project, ProjectType } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  MoreVertical,
  ExternalLink,
  Copy,
  Trash2,
  FileText,
  ListChecks,
  MessageSquare,
  Globe,
  Edit3
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatDistanceToNow } from 'date-fns'

const typeConfig: Record<ProjectType, { label: string; icon: typeof FileText; color: string }> = {
  sales_page: { label: 'Sales Page', icon: FileText, color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
  saas_page: { label: 'SaaS Page', icon: Globe, color: 'text-purple-400 bg-purple-400/10 border-purple-400/20' },
  lead_capture: { label: 'Lead Capture', icon: FileText, color: 'text-green-400 bg-green-400/10 border-green-400/20' },
  webinar: { label: 'Webinar', icon: FileText, color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
  product_page: { label: 'Product Page', icon: FileText, color: 'text-orange-400 bg-orange-400/10 border-orange-400/20' },
  quiz: { label: 'Quiz', icon: ListChecks, color: 'text-pink-400 bg-pink-400/10 border-pink-400/20' },
  chatbot: { label: 'Chatbot', icon: MessageSquare, color: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20' },
}

interface ProjectCardProps {
  project: Project
  onDelete: (id: string) => void
}

function getEditorPath(project: Project): string {
  if (project.type === 'quiz') return `/editor/${project.id}/quiz`
  if (project.type === 'chatbot') return `/editor/${project.id}/chatbot`
  return `/editor/${project.id}/page`
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const router = useRouter()
  const config = typeConfig[project.type]
  const Icon = config.icon
  const isPublished = project.status === 'published'

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn('p-2 rounded-lg border', config.color)}>
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm leading-tight line-clamp-1">
              {project.name}
            </h3>
            <p className="text-zinc-500 text-xs mt-0.5">
              {formatDistanceToNow(new Date(project.updated_at), { addSuffix: true })}
            </p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="h-8 w-8 flex items-center justify-center rounded text-zinc-600 hover:text-white hover:bg-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800 w-48">
            <DropdownMenuItem
              className="text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer"
              onClick={() => router.push(getEditorPath(project))}
            >
              <Edit3 className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            {isPublished && (
              <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer">
                <ExternalLink className="mr-2 h-4 w-4" />
                View published
              </DropdownMenuItem>
            )}
            <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer">
              <Copy className="mr-2 h-4 w-4" />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-zinc-800" />
            <DropdownMenuItem
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
              onClick={() => onDelete(project.id)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <Badge variant="outline" className={cn('text-xs border', config.color)}>
          {config.label}
        </Badge>
        <Badge
          variant="outline"
          className={cn(
            'text-xs',
            isPublished
              ? 'text-green-400 bg-green-400/10 border-green-400/20'
              : 'text-zinc-500 bg-zinc-800 border-zinc-700'
          )}
        >
          {isPublished ? '● Published' : '○ Draft'}
        </Badge>
      </div>

      {/* Edit button (shows on hover) */}
      <Link href={getEditorPath(project)}>
        <Button
          className="w-full mt-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 text-sm h-9 opacity-0 group-hover:opacity-100 transition-opacity"
          variant="outline"
        >
          <Edit3 className="mr-2 h-3.5 w-3.5" />
          Open Editor
        </Button>
      </Link>
    </div>
  )
}
