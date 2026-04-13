'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams } from 'next/navigation'
import { usePageEditor } from '@/hooks/usePageEditor'
import { useAutoSave } from '@/hooks/useAutoSave'
import { PageCanvas } from '@/components/builder/PageCanvas'
import { EditorSidebar } from '@/components/builder/EditorSidebar'
import { EditorToolbar } from '@/components/builder/EditorToolbar'
import { PageLoader } from '@/components/ui/loading-spinner'
import { pageSchema, PageJSON, SectionType } from '@/lib/schemas/page.schema'
import { toast } from 'sonner'

const EMPTY_PAGE = {
  projectType: 'sales_page' as const,
  pageVariant: 'default',
  sections: [],
  metadata: {},
} as unknown as PageJSON

export default function PageEditorPage() {
  const params = useParams()
  const projectId = params.projectId as string
  const [project, setProject] = useState<{ name: string; refined_json_content: unknown } | null>(null)
  const [loading, setLoading] = useState(true)
  const [initialPage, setInitialPage] = useState<PageJSON>(EMPTY_PAGE)
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop')
  const [isPublishing, setIsPublishing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    async function loadProject() {
      try {
        const res = await fetch(`/api/projects/${projectId}`)
        const data = await res.json()
        if (data.project) {
          setProject(data.project)
          const result = pageSchema.safeParse(data.project.refined_json_content)
          if (result.success) {
            setInitialPage(result.data)
          }
        }
      } finally {
        setLoading(false)
      }
    }
    loadProject()
  }, [projectId])

  const {
    page,
    sections,
    selectedBlockId,
    isDirty,
    canUndo,
    canRedo,
    undo,
    redo,
    addBlock,
    removeBlock,
    duplicateBlock,
    moveBlock,
    updateBlockContent,
    updateBlockProps,
    selectBlock,
    markSaved,
    getSelectedBlock,
  } = usePageEditor(initialPage)

  useAutoSave({
    projectId,
    data: page,
    isDirty,
    onSaved: () => {
      setIsSaving(false)
      markSaved()
    },
    delay: 2000,
  })

  const handleAddBlock = useCallback((type: SectionType) => {
    if (selectedBlockId) {
      const selectedIndex = sections.findIndex(s => s.id === selectedBlockId)
      addBlock(type, selectedIndex)
    } else {
      addBlock(type)
    }
  }, [selectedBlockId, sections, addBlock])

  const handleAddBlockAfter = useCallback((afterId: string) => {
    const index = sections.findIndex(s => s.id === afterId)
    addBlock('cta', index)
  }, [sections, addBlock])

  async function handlePublish() {
    setIsPublishing(true)
    try {
      const res = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId }),
      })
      const data = await res.json()
      if (res.ok) {
        toast.success('Published!', {
          description: `Your page is live at ${data.publicUrl}`,
          action: { label: 'View', onClick: () => window.open(data.publicUrl, '_blank') },
        })
      } else {
        toast.error('Failed to publish', { description: data.error })
      }
    } finally {
      setIsPublishing(false)
    }
  }

  if (loading) return <PageLoader text="Loading editor..." />
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Project not found
      </div>
    )
  }

  const selectedBlock = getSelectedBlock()

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      <EditorToolbar
        projectName={project.name}
        projectId={projectId}
        isDirty={isDirty}
        canUndo={canUndo}
        canRedo={canRedo}
        isSaving={isSaving}
        previewMode={previewMode}
        onUndo={undo}
        onRedo={redo}
        onSetPreviewMode={setPreviewMode}
        onPublish={handlePublish}
        isPublishing={isPublishing}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Canvas */}
        <div className="flex-1 overflow-y-auto">
          <PageCanvas
            page={page}
            selectedBlockId={selectedBlockId}
            onSelectBlock={(id) => selectBlock(id || null)}
            onMoveBlock={moveBlock}
            onDuplicateBlock={duplicateBlock}
            onRemoveBlock={removeBlock}
            onAddBlockAfter={handleAddBlockAfter}
            previewMode={previewMode}
          />
        </div>

        {/* Sidebar */}
        <EditorSidebar
          selectedBlock={selectedBlock}
          onAddBlock={handleAddBlock}
          onUpdateContent={(id, content) => { setIsSaving(true); updateBlockContent(id, content) }}
          onUpdateProps={(id, props) => { setIsSaving(true); updateBlockProps(id, props) }}
        />
      </div>
    </div>
  )
}
