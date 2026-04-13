'use client'

import { useState, useCallback } from 'react'
import { ChatbotJSON, ChatbotNode, ChatbotEdge } from '@/lib/schemas/chatbot.schema'

function genId() { return `node-${Date.now()}-${Math.random().toString(36).substring(2, 8)}` }

function makeNode(type: ChatbotNode['type'], position: { x: number; y: number }): ChatbotNode {
  const id = genId()
  switch (type) {
    case 'message': return { id, type, position, data: { message: 'Hello! How can I help you today?', typingDelay: 500 } }
    case 'quick_replies': return { id, type, position, data: { message: 'What brings you here?', replies: [{ id: genId(), text: 'Option A', value: 'a' }, { id: genId(), text: 'Option B', value: 'b' }] } }
    case 'input': return { id, type, position, data: { prompt: 'What is your name?', inputType: 'name', variableName: 'name', placeholder: 'Your name' } }
    case 'condition': return { id, type, position, data: { variable: 'name', operator: 'is_set', value: '' } }
    case 'cta': return { id, type, position, data: { headline: 'Ready to get started?', buttonText: 'Click Here', buttonUrl: '#' } }
    case 'delay': return { id, type, position, data: { duration: 1000, message: '...' } }
    case 'end': return { id, type, position, data: { message: 'Thank you! Have a great day.', showRestart: true } }
    default: return { id, type: 'message', position, data: { message: 'New message', typingDelay: 500 } }
  }
}

export function useChatbotEditor(initial: ChatbotJSON) {
  const [chatbot, setChatbot] = useState<ChatbotJSON>(initial)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [isDirty, setIsDirty] = useState(false)

  const addNode = useCallback((type: ChatbotNode['type']) => {
    const node = makeNode(type, { x: 250, y: 100 + chatbot.nodes.length * 120 })
    setChatbot(c => ({ ...c, nodes: [...c.nodes, node] }))
    setSelectedNodeId(node.id); setIsDirty(true)
  }, [chatbot.nodes.length])

  const updateNode = useCallback((id: string, data: Partial<ChatbotNode['data']>) => {
    setChatbot(c => ({ ...c, nodes: c.nodes.map(n => n.id === id ? { ...n, data: { ...n.data, ...data } } as ChatbotNode : n) }))
    setIsDirty(true)
  }, [])

  const updateNodePosition = useCallback((id: string, position: { x: number; y: number }) => {
    setChatbot(c => ({ ...c, nodes: c.nodes.map(n => n.id === id ? { ...n, position } as ChatbotNode : n) }))
  }, [])

  const removeNode = useCallback((id: string) => {
    setChatbot(c => ({ ...c, nodes: c.nodes.filter(n => n.id !== id), edges: c.edges.filter(e => e.source !== id && e.target !== id) }))
    if (selectedNodeId === id) setSelectedNodeId(null); setIsDirty(true)
  }, [selectedNodeId])

  const addEdge = useCallback((edge: ChatbotEdge) => {
    setChatbot(c => ({ ...c, edges: [...c.edges.filter(e => !(e.source === edge.source && e.sourceHandle === edge.sourceHandle)), edge] }))
    setIsDirty(true)
  }, [])

  const removeEdge = useCallback((id: string) => {
    setChatbot(c => ({ ...c, edges: c.edges.filter(e => e.id !== id) })); setIsDirty(true)
  }, [])

  const selectNode = useCallback((id: string | null) => setSelectedNodeId(id), [])
  const markSaved = useCallback(() => setIsDirty(false), [])
  const getSelectedNode = useCallback(() => chatbot.nodes.find(n => n.id === selectedNodeId) || null, [selectedNodeId, chatbot.nodes])

  return { chatbot, nodes: chatbot.nodes, edges: chatbot.edges, selectedNodeId, isDirty, addNode, updateNode, updateNodePosition, removeNode, addEdge, removeEdge, selectNode, markSaved, getSelectedNode }
}
