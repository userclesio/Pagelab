'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Undo2, Redo2, Monitor, Smartphone, Eye, Rocket,
  ArrowLeft, Loader2, Check
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface EditorToolbarProps {
  projectName: string
  projectId: string
  isDirty: boolean
  canUndo: boolean
  canRedo: boolean
  isSaving: boolean
  previewMode: 'desktop' | 'mobile'
  onUndo: () => void
  onRedo: () => void
  onSetPreviewMode: (mode: 'desktop' | 'mobile') => void
  onPublish: () => void
  isPublishing: boolean
}

export function EditorToolbar({
  projectName,
  projectId,
  isDirty,
  canUndo,
  canRedo,
  isSaving,
  previewMode,
  onUndo,
  onRedo,
  onSetPreviewMode,
  onPublish,
  isPublishing,
}: EditorToolbarProps) {
  return (
    <header className="h-14 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-4 flex-shrink-0">
      {/* Left */}
      <div className="flex items-center gap-3">
        <Link href="/projects">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-white font-semibold text-sm">{projectName}</h1>
          <div className="flex items-center gap-1">
            {isSaving ? (
              <>
                <Loader2 className="h-3 w-3 text-zinc-500 animate-spin" />
                <span className="text-zinc-600 text-xs">Saving...</span>
              </>
            ) : isDirty ? (
              <span className="text-zinc-600 text-xs">Unsaved changes</span>
            ) : (
              <>
                <Check className="h-3 w-3 text-green-500" />
                <span className="text-zinc-600 text-xs">Saved</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Center */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onUndo}
          disabled={!canUndo}
          className="h-8 w-8 text-zinc-500 hover:text-white disabled:opacity-30"
          title="Undo (⌘Z)"
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onRedo}
          disabled={!canRedo}
          className="h-8 w-8 text-zinc-500 hover:text-white disabled:opacity-30"
          title="Redo (⌘⇧Z)"
        >
          <Redo2 className="h-4 w-4" />
        </Button>

        <div className="w-px h-5 bg-zinc-800 mx-1" />

        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
          <button
            onClick={() => onSetPreviewMode('desktop')}
            className={cn('p-1.5 rounded-md transition-colors', previewMode === 'desktop' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-white')}
            title="Desktop view"
          >
            <Monitor className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => onSetPreviewMode('mobile')}
            className={cn('p-1.5 rounded-md transition-colors', previewMode === 'mobile' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-white')}
            title="Mobile view"
          >
            <Smartphone className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <Link href={`/api/preview/${projectId}`} target="_blank">
          <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white h-8 gap-1.5">
            <Eye className="h-4 w-4" />
            <span className="hidden md:inline">Preview</span>
          </Button>
        </Link>
        <Button
          onClick={onPublish}
          disabled={isPublishing}
          size="sm"
          className="bg-blue-600 hover:bg-blue-500 text-white h-8 gap-1.5"
        >
          {isPublishing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Rocket className="h-4 w-4" />
          )}
          <span>Publish</span>
        </Button>
      </div>
    </header>
  )
}
