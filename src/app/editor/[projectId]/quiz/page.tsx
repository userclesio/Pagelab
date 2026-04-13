'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useQuizEditor } from '@/hooks/useQuizEditor'
import { QuizFlowPanel } from '@/components/quiz/QuizFlowPanel'
import { QuizStepEditor } from '@/components/quiz/QuizStepEditor'
import { QuizPreview } from '@/components/quiz/QuizPreview'
import { EditorToolbar } from '@/components/builder/EditorToolbar'
import { PageLoader } from '@/components/ui/loading-spinner'
import { quizSchema, QuizJSON } from '@/lib/schemas/quiz.schema'
import { toast } from 'sonner'

const EMPTY_QUIZ = quizSchema.parse({
  quizType: 'lead_generation', title: 'New Quiz',
  steps: [
    { id: 'step-1', type: 'question', title: 'Question 1', inputType: 'single_choice', required: false, options: [{ id: 'opt-1', text: 'Option A', value: 'a' }, { id: 'opt-2', text: 'Option B', value: 'b' }] },
    { id: 'step-2', type: 'lead_capture', title: 'Almost done!', subtitle: 'Enter your details to see results', leadFields: ['name', 'email'], required: false },
    { id: 'step-3', type: 'result', resultTitle: 'Your Result', resultDescription: 'Based on your answers...', resultCtaText: 'Get Started', resultCtaUrl: '#', required: false },
  ],
}) satisfies QuizJSON

export default function QuizEditorPage() {
  const params = useParams()
  const projectId = params.projectId as string
  const [project, setProject] = useState<{ name: string; refined_json_content: unknown } | null>(null)
  const [loading, setLoading] = useState(true)
  const [isPublishing, setIsPublishing] = useState(false)

  useEffect(() => {
    fetch(`/api/projects/${projectId}`).then(r => r.json()).then(d => { if (d.project) setProject(d.project); setLoading(false) })
  }, [projectId])

  const initialQuiz = (() => {
    if (!project?.refined_json_content) return EMPTY_QUIZ
    const r = quizSchema.safeParse(project.refined_json_content)
    return r.success ? r.data : EMPTY_QUIZ
  })()

  const { quiz, steps, selectedStepId, isDirty, addStep, removeStep, duplicateStep, updateStep, selectStep, markSaved, getSelectedStep } = useQuizEditor(initialQuiz)

  useEffect(() => {
    if (!isDirty) return
    const t = setTimeout(async () => {
      await fetch(`/api/projects/${projectId}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refined_json_content: quiz }) })
      markSaved()
    }, 2000)
    return () => clearTimeout(t)
  }, [quiz, isDirty, projectId, markSaved])

  async function handlePublish() {
    setIsPublishing(true)
    const r = await fetch('/api/publish', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId }) })
    const d = await r.json()
    if (r.ok) toast.success('Published!', { description: `Live at ${d.publicUrl}` })
    setIsPublishing(false)
  }

  if (loading) return <PageLoader text="Loading quiz editor..." />
  if (!project) return <div className="min-h-screen flex items-center justify-center text-white">Project not found</div>

  const selectedStep = getSelectedStep()

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      <EditorToolbar projectName={project.name} projectId={projectId} isDirty={isDirty} canUndo={false} canRedo={false} isSaving={false} previewMode="desktop" onUndo={() => {}} onRedo={() => {}} onSetPreviewMode={() => {}} onPublish={handlePublish} isPublishing={isPublishing} />
      <div className="flex flex-1 overflow-hidden">
        <QuizFlowPanel steps={steps} selectedStepId={selectedStepId} onSelectStep={selectStep} onAddStep={addStep} onRemoveStep={removeStep} onDuplicateStep={duplicateStep} />
        <div className="flex-1 overflow-y-auto bg-zinc-900 border-r border-zinc-800">
          {selectedStep ? <QuizStepEditor step={selectedStep} onUpdate={u => updateStep(selectedStep.id, u)} /> : <div className="flex items-center justify-center h-full text-zinc-600">Select a step to edit</div>}
        </div>
        <div className="w-80 bg-zinc-950 border-l border-zinc-800 p-4 overflow-y-auto">
          <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium mb-4">Preview</p>
          <QuizPreview quiz={quiz} />
        </div>
      </div>
    </div>
  )
}
