'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useChatbotEditor } from '@/hooks/useChatbotEditor'
import { FlowCanvas } from '@/components/chatbot/FlowCanvas'
import { NodeProperties } from '@/components/chatbot/NodeProperties'
import { EditorToolbar } from '@/components/builder/EditorToolbar'
import { PageLoader } from '@/components/ui/loading-spinner'
import { chatbotSchema, ChatbotJSON } from '@/lib/schemas/chatbot.schema'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'

const EMPTY_CHATBOT = chatbotSchema.parse({
  botName: 'Assistant',
  nodes: [
    { id: 'start', type: 'message', position: { x: 250, y: 50 }, data: { message: 'Hello! How can I help you today?', typingDelay: 500 } },
    { id: 'node-2', type: 'quick_replies', position: { x: 250, y: 200 }, data: { message: 'What brings you here?', replies: [{ id: 'r1', text: 'Learn more', value: 'learn' }, { id: 'r2', text: 'Get a quote', value: 'quote' }] } },
    { id: 'node-end', type: 'cta', position: { x: 250, y: 380 }, data: { headline: 'Ready to get started?', buttonText: 'Book a Call', buttonUrl: '#' } },
  ],
  edges: [{ id: 'e1', source: 'start', target: 'node-2' }, { id: 'e2', source: 'node-2', target: 'node-end' }],
}) satisfies ChatbotJSON

const nodeOptions = [
  { type: 'message' as const, label: 'Message' }, { type: 'quick_replies' as const, label: 'Quick Replies' },
  { type: 'input' as const, label: 'Input Field' }, { type: 'condition' as const, label: 'Condition' },
  { type: 'cta' as const, label: 'CTA' }, { type: 'delay' as const, label: 'Delay' }, { type: 'end' as const, label: 'End' },
]

export default function ChatbotEditorPage() {
  const params = useParams()
  const projectId = params.projectId as string
  const [project, setProject] = useState<{ name: string; refined_json_content: unknown } | null>(null)
  const [loading, setLoading] = useState(true)
  const [isPublishing, setIsPublishing] = useState(false)

  useEffect(() => {
    fetch(`/api/projects/${projectId}`).then(r => r.json()).then(d => { if (d.project) setProject(d.project); setLoading(false) })
  }, [projectId])

  const initialChatbot = (() => {
    if (!project?.refined_json_content) return EMPTY_CHATBOT
    const r = chatbotSchema.safeParse(project.refined_json_content)
    return r.success ? r.data : EMPTY_CHATBOT
  })()

  const { chatbot, nodes, edges, selectedNodeId, isDirty, addNode, updateNode, updateNodePosition, removeNode, addEdge, removeEdge, selectNode, markSaved, getSelectedNode } = useChatbotEditor(initialChatbot)

  useEffect(() => {
    if (!isDirty) return
    const t = setTimeout(async () => {
      await fetch(`/api/projects/${projectId}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refined_json_content: chatbot }) })
      markSaved()
    }, 2000)
    return () => clearTimeout(t)
  }, [chatbot, isDirty, projectId, markSaved])

  async function handlePublish() {
    setIsPublishing(true)
    const r = await fetch('/api/publish', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId }) })
    const d = await r.json()
    if (r.ok) toast.success('Published!', { description: `Live at ${d.publicUrl}` })
    setIsPublishing(false)
  }

  if (loading) return <PageLoader text="Loading chatbot editor..." />
  if (!project) return <div className="min-h-screen flex items-center justify-center text-white">Project not found</div>

  const selectedNode = getSelectedNode()

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      <EditorToolbar projectName={project.name} projectId={projectId} isDirty={isDirty} canUndo={false} canRedo={false} isSaving={false} previewMode="desktop" onUndo={() => {}} onRedo={() => {}} onSetPreviewMode={() => {}} onPublish={handlePublish} isPublishing={isPublishing} />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-48 bg-zinc-950 border-r border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-zinc-800"><p className="text-zinc-500 text-xs uppercase tracking-wider font-medium">Add Node</p></div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {nodeOptions.map(({ type, label }) => (
              <Button key={type} variant="ghost" size="sm" onClick={() => addNode(type)} className="w-full justify-start text-zinc-400 hover:text-white hover:bg-zinc-800 h-8 text-xs gap-2">
                <Plus className="h-3 w-3" />{label}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          <FlowCanvas nodes={nodes} edges={edges} selectedNodeId={selectedNodeId} onSelectNode={selectNode} onUpdatePosition={updateNodePosition} onAddEdge={addEdge} onRemoveEdge={removeEdge} />
        </div>
        <div className="w-64 bg-zinc-950 border-l border-zinc-800 overflow-y-auto">
          {selectedNode ? <NodeProperties node={selectedNode} onUpdate={d => updateNode(selectedNode.id, d)} /> : <div className="flex items-center justify-center h-full p-4 text-center"><p className="text-zinc-600 text-sm">Click a node to edit its properties</p></div>}
        </div>
      </div>
    </div>
  )
}
