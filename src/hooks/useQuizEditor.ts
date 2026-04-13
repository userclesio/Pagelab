'use client'

import { useState, useCallback } from 'react'
import { QuizJSON, QuizStep } from '@/lib/schemas/quiz.schema'

function generateId() {
  return `step-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`
}

function createDefaultStep(type: QuizStep['type'] = 'question'): QuizStep {
  const base = { id: generateId(), type, required: false }
  switch (type) {
    case 'question':
      return { ...base, type: 'question', title: 'New Question', inputType: 'single_choice', options: [
        { id: generateId(), text: 'Option A', value: 'a' },
        { id: generateId(), text: 'Option B', value: 'b' },
      ]}
    case 'info':
      return { ...base, type: 'info', title: 'Information', description: 'Add your content here.' }
    case 'loading':
      return { ...base, type: 'loading', loadingText: 'Analyzing your answers...', loadingDuration: 3000 }
    case 'lead_capture':
      return { ...base, type: 'lead_capture', title: 'Almost there!', subtitle: 'Enter your details to see your results', leadFields: ['name', 'email'] }
    case 'result':
      return { ...base, type: 'result', resultTitle: 'Your Personalized Result', resultDescription: 'Based on your answers, here is what we recommend.', resultCtaText: 'Get Started', resultCtaUrl: '#' }
    default:
      return { ...base, type: 'info', title: 'New Step' }
  }
}

interface QuizEditorState {
  quiz: QuizJSON
  selectedStepId: string | null
  isDirty: boolean
}

export function useQuizEditor(initialQuiz: QuizJSON) {
  const [state, setState] = useState<QuizEditorState>({
    quiz: initialQuiz,
    selectedStepId: initialQuiz.steps[0]?.id || null,
    isDirty: false,
  })

  const addStep = useCallback((type: QuizStep['type'] = 'question', afterIndex?: number) => {
    const newStep = createDefaultStep(type)
    setState(s => {
      const steps = [...s.quiz.steps]
      const insertAt = afterIndex !== undefined ? afterIndex + 1 : steps.length
      steps.splice(insertAt, 0, newStep)
      return { quiz: { ...s.quiz, steps }, selectedStepId: newStep.id, isDirty: true }
    })
  }, [])

  const removeStep = useCallback((id: string) => {
    setState(s => {
      const steps = s.quiz.steps.filter(step => step.id !== id)
      const newSelected = s.selectedStepId === id ? (steps[0]?.id || null) : s.selectedStepId
      return { quiz: { ...s.quiz, steps }, selectedStepId: newSelected, isDirty: true }
    })
  }, [])

  const duplicateStep = useCallback((id: string) => {
    setState(s => {
      const idx = s.quiz.steps.findIndex(step => step.id === id)
      if (idx === -1) return s
      const duplicate = { ...s.quiz.steps[idx], id: generateId() }
      const steps = [...s.quiz.steps]
      steps.splice(idx + 1, 0, duplicate)
      return { quiz: { ...s.quiz, steps }, selectedStepId: duplicate.id, isDirty: true }
    })
  }, [])

  const updateStep = useCallback((id: string, updates: Partial<QuizStep>) => {
    setState(s => {
      const steps = s.quiz.steps.map(step => step.id === id ? { ...step, ...updates } as QuizStep : step)
      return { ...s, quiz: { ...s.quiz, steps }, isDirty: true }
    })
  }, [])

  const selectStep = useCallback((id: string | null) => setState(s => ({ ...s, selectedStepId: id })), [])
  const markSaved = useCallback(() => setState(s => ({ ...s, isDirty: false })), [])

  const getSelectedStep = useCallback(() => {
    if (!state.selectedStepId) return null
    return state.quiz.steps.find(s => s.id === state.selectedStepId) || null
  }, [state.selectedStepId, state.quiz.steps])

  return {
    quiz: state.quiz, steps: state.quiz.steps, selectedStepId: state.selectedStepId,
    isDirty: state.isDirty, addStep, removeStep, duplicateStep, updateStep,
    selectStep, markSaved, getSelectedStep,
  }
}
