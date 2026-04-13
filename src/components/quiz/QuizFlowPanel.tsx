'use client'

import { QuizStep } from '@/lib/schemas/quiz.schema'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Plus, Trash2, Copy, GripVertical, HelpCircle, Info, Loader2, Mail, Trophy } from 'lucide-react'

const stepTypeConfig: Record<string, { icon: typeof HelpCircle; label: string; color: string }> = {
  question: { icon: HelpCircle, label: 'Question', color: 'text-blue-400' },
  info: { icon: Info, label: 'Info', color: 'text-zinc-400' },
  loading: { icon: Loader2, label: 'Loading', color: 'text-yellow-400' },
  lead_capture: { icon: Mail, label: 'Lead Capture', color: 'text-green-400' },
  result: { icon: Trophy, label: 'Result', color: 'text-purple-400' },
}

interface QuizFlowPanelProps {
  steps: QuizStep[]
  selectedStepId: string | null
  onSelectStep: (id: string) => void
  onAddStep: (type: QuizStep['type'], afterIndex?: number) => void
  onRemoveStep: (id: string) => void
  onDuplicateStep: (id: string) => void
}

export function QuizFlowPanel({ steps, selectedStepId, onSelectStep, onAddStep, onRemoveStep, onDuplicateStep }: QuizFlowPanelProps) {
  return (
    <div className="w-56 bg-zinc-950 border-r border-zinc-800 flex flex-col h-full overflow-hidden">
      <div className="p-3 border-b border-zinc-800 flex items-center justify-between">
        <span className="text-zinc-400 text-xs font-medium uppercase tracking-wider">Steps</span>
        <Button size="sm" onClick={() => onAddStep('question')} className="h-6 px-2 text-xs bg-blue-600 hover:bg-blue-500 text-white">
          <Plus className="h-3 w-3 mr-1" />Add
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {steps.map((step, index) => {
          const config = stepTypeConfig[step.type] || stepTypeConfig.question
          const Icon = config.icon
          const isSelected = step.id === selectedStepId
          return (
            <div key={step.id} className="group">
              <button
                onClick={() => onSelectStep(step.id)}
                className={cn('w-full flex items-start gap-2 p-2.5 rounded-lg text-left transition-all',
                  isSelected ? 'bg-blue-600/20 border border-blue-600/30 text-blue-300' : 'hover:bg-zinc-900 text-zinc-400 border border-transparent'
                )}
              >
                <GripVertical className="h-4 w-4 mt-0.5 flex-shrink-0 text-zinc-700 cursor-grab" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-zinc-600 text-xs font-mono">{String(index + 1).padStart(2, '0')}</span>
                    <Icon className={cn('h-3 w-3', config.color)} />
                    <span className={cn('text-xs font-medium', config.color)}>{config.label}</span>
                  </div>
                  <p className={cn('text-xs truncate', isSelected ? 'text-white' : 'text-zinc-500')}>
                    {step.title || (step as {resultTitle?: string}).resultTitle || 'Untitled step'}
                  </p>
                </div>
              </button>
              {isSelected && (
                <div className="flex gap-1 px-2 pb-1">
                  <button onClick={() => onDuplicateStep(step.id)} className="p-1 text-zinc-600 hover:text-zinc-300 rounded" title="Duplicate"><Copy className="h-3 w-3" /></button>
                  <button onClick={() => steps.length > 1 && onRemoveStep(step.id)} className="p-1 text-zinc-600 hover:text-red-400 rounded" title="Delete" disabled={steps.length === 1}><Trash2 className="h-3 w-3" /></button>
                  <button onClick={() => onAddStep('question', index)} className="p-1 text-zinc-600 hover:text-blue-400 rounded" title="Add after"><Plus className="h-3 w-3" /></button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
