'use client'

import { useState, useCallback } from 'react'
import { PageJSON } from '@/lib/schemas/page.schema'
import { SectionType } from '@/lib/schemas/page.schema'
import { createDefaultSection } from '@/components/builder/BlockRegistry'

const MAX_HISTORY = 50

interface EditorState {
  present: PageJSON
  past: PageJSON[]
  future: PageJSON[]
  selectedBlockId: string | null
  isDirty: boolean
}

export function usePageEditor(initialPage: PageJSON) {
  const [state, setState] = useState<EditorState>({
    present: initialPage,
    past: [],
    future: [],
    selectedBlockId: null,
    isDirty: false,
  })

  const pushToHistory = useCallback((currentState: EditorState, newPresent: PageJSON): EditorState => {
    return {
      present: newPresent,
      past: [...currentState.past.slice(-MAX_HISTORY + 1), currentState.present],
      future: [],
      selectedBlockId: currentState.selectedBlockId,
      isDirty: true,
    }
  }, [])

  const undo = useCallback(() => {
    setState(s => {
      if (s.past.length === 0) return s
      const previous = s.past[s.past.length - 1]
      return {
        present: previous,
        past: s.past.slice(0, -1),
        future: [s.present, ...s.future],
        selectedBlockId: null,
        isDirty: true,
      }
    })
  }, [])

  const redo = useCallback(() => {
    setState(s => {
      if (s.future.length === 0) return s
      const next = s.future[0]
      return {
        present: next,
        past: [...s.past, s.present],
        future: s.future.slice(1),
        selectedBlockId: null,
        isDirty: true,
      }
    })
  }, [])

  const addBlock = useCallback((type: SectionType, afterIndex?: number) => {
    const newSection = createDefaultSection(type)
    setState(s => {
      const sections = [...s.present.sections]
      const insertIndex = afterIndex !== undefined ? afterIndex + 1 : sections.length
      sections.splice(insertIndex, 0, newSection as PageJSON['sections'][number])
      const newPresent = { ...s.present, sections }
      return { ...pushToHistory(s, newPresent), selectedBlockId: newSection.id }
    })
  }, [pushToHistory])

  const removeBlock = useCallback((id: string) => {
    setState(s => {
      const sections = s.present.sections.filter(sec => sec.id !== id)
      const newPresent = { ...s.present, sections }
      return { ...pushToHistory(s, newPresent), selectedBlockId: null }
    })
  }, [pushToHistory])

  const duplicateBlock = useCallback((id: string) => {
    setState(s => {
      const index = s.present.sections.findIndex(sec => sec.id === id)
      if (index === -1) return s
      const original = s.present.sections[index]
      const duplicate = {
        ...original,
        id: `section-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
        content: { ...original.content },
        props: { ...original.props },
      }
      const sections = [...s.present.sections]
      sections.splice(index + 1, 0, duplicate as PageJSON['sections'][number])
      const newPresent = { ...s.present, sections }
      return { ...pushToHistory(s, newPresent), selectedBlockId: duplicate.id }
    })
  }, [pushToHistory])

  const moveBlock = useCallback((fromIndex: number, toIndex: number) => {
    setState(s => {
      const sections = [...s.present.sections]
      const [removed] = sections.splice(fromIndex, 1)
      sections.splice(toIndex, 0, removed)
      const newPresent = { ...s.present, sections }
      return pushToHistory(s, newPresent)
    })
  }, [pushToHistory])

  const updateBlockContent = useCallback((id: string, content: Record<string, unknown>) => {
    setState(s => {
      const sections = s.present.sections.map(sec =>
        sec.id === id ? { ...sec, content: { ...sec.content, ...content } } : sec
      ) as PageJSON['sections']
      const newPresent = { ...s.present, sections }
      return pushToHistory(s, newPresent)
    })
  }, [pushToHistory])

  const updateBlockProps = useCallback((id: string, props: Record<string, unknown>) => {
    setState(s => {
      const sections = s.present.sections.map(sec =>
        sec.id === id ? { ...sec, props: { ...sec.props, ...props } } : sec
      ) as PageJSON['sections']
      const newPresent = { ...s.present, sections }
      return pushToHistory(s, newPresent)
    })
  }, [pushToHistory])

  const selectBlock = useCallback((id: string | null) => {
    setState(s => ({ ...s, selectedBlockId: id }))
  }, [])

  const markSaved = useCallback(() => {
    setState(s => ({ ...s, isDirty: false }))
  }, [])

  const getSelectedBlock = useCallback(() => {
    if (!state.selectedBlockId) return null
    return state.present.sections.find(s => s.id === state.selectedBlockId) || null
  }, [state.selectedBlockId, state.present.sections])

  return {
    page: state.present,
    sections: state.present.sections,
    selectedBlockId: state.selectedBlockId,
    isDirty: state.isDirty,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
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
  }
}
