'use client'

import { useCallback } from 'react'
import { ReactFlow, Background, Controls, MiniMap, Connection, Edge, BackgroundVariant } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { ChatbotNode, ChatbotEdge } from '@/lib/schemas/chatbot.schema'
import { MessageNode } from './NodeTypes/MessageNode'
import { InputNode } from './NodeTypes/InputNode'
import { ConditionNode } from './NodeTypes/ConditionNode'
import { ActionNode } from './NodeTypes/ActionNode'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nodeTypes: Record<string, any> = {
  message: MessageNode, quick_replies: MessageNode, input: InputNode,
  condition: ConditionNode, action: ActionNode, delay: MessageNode,
  cta: ActionNode, end: MessageNode, image: MessageNode, video: MessageNode,
}

interface FlowCanvasProps {
  nodes: ChatbotNode[]; edges: ChatbotEdge[]; selectedNodeId: string | null
  onSelectNode: (id: string | null) => void
  onUpdatePosition: (id: string, pos: { x: number; y: number }) => void
  onAddEdge: (edge: ChatbotEdge) => void
  onRemoveEdge: (id: string) => void
}

export function FlowCanvas({ nodes, edges, selectedNodeId, onSelectNode, onUpdatePosition, onAddEdge }: FlowCanvasProps) {
  const rfNodes = nodes.map(n => ({ ...n, selected: n.id === selectedNodeId }))

  const handleConnect = useCallback((conn: Connection) => {
    onAddEdge({ id: `edge-${Date.now()}`, source: conn.source!, target: conn.target!, sourceHandle: conn.sourceHandle || undefined, targetHandle: conn.targetHandle || undefined })
  }, [onAddEdge])

  return (
    <ReactFlow
      nodes={rfNodes} edges={edges as Edge[]} nodeTypes={nodeTypes}
      onConnect={handleConnect}
      onNodeClick={(_, n) => onSelectNode(n.id)}
      onPaneClick={() => onSelectNode(null)}
      onNodeDragStop={(_, n) => onUpdatePosition(n.id, n.position)}
      fitView className="bg-zinc-950"
    >
      <Background variant={BackgroundVariant.Dots} color="#27272a" gap={20} />
      <Controls className="!bg-zinc-900 !border-zinc-700" />
      <MiniMap nodeColor={(n) => ({ message: '#3B82F6', quick_replies: '#3B82F6', input: '#22C55E', condition: '#EAB308', cta: '#A855F7' }[n.type as string] || '#71717A')} className="!bg-zinc-900 !border-zinc-700" />
    </ReactFlow>
  )
}
