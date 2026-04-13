'use client'

import { useState } from 'react'
import { QuizJSON, QuizStep } from '@/lib/schemas/quiz.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { CheckCircle2, ArrowRight } from 'lucide-react'

export function QuizPreview({ quiz }: { quiz: QuizJSON }) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, unknown>>({})
  const [isLoading, setIsLoading] = useState(false)

  const step = quiz.steps[currentIdx]
  if (!step) return null

  const progress = (currentIdx / quiz.steps.length) * 100

  function goNext() {
    if (step.type === 'loading') {
      setIsLoading(true)
      setTimeout(() => { setIsLoading(false); setCurrentIdx(i => Math.min(i + 1, quiz.steps.length - 1)) }, (step.loadingDuration || 3000))
    } else {
      setCurrentIdx(i => Math.min(i + 1, quiz.steps.length - 1))
    }
  }

  function goBack() { setCurrentIdx(i => Math.max(i - 1, 0)) }

  function renderStep(s: QuizStep) {
    const sAny = s as Record<string, unknown>
    if (s.type === 'loading' || isLoading) {
      return (
        <div className="flex flex-col items-center justify-center py-12 gap-6">
          <div className="relative w-20 h-20">
            <div className="w-20 h-20 rounded-full border-4 border-zinc-800 absolute" />
            <div className="w-20 h-20 rounded-full border-4 border-t-blue-500 animate-spin absolute" />
          </div>
          <p className="text-white font-medium text-lg">{(sAny.loadingText || 'Analyzing...') as string}</p>
        </div>
      )
    }
    if (s.type === 'result') {
      return (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">{(sAny.resultTitle || 'Your Result') as string}</h2>
          <p className="text-zinc-400 text-sm">{(sAny.resultDescription || '') as string}</p>
          {!!sAny.resultCtaText && <a href={(sAny.resultCtaUrl || '#') as string} className="inline-block px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-xl">{String(sAny.resultCtaText)}</a>}
        </div>
      )
    }
    if (s.type === 'lead_capture') {
      return (
        <div className="space-y-4">
          {!!sAny.title && <h2 className="text-xl font-bold text-white text-center">{sAny.title as string}</h2>}
          {!!sAny.subtitle && <p className="text-zinc-400 text-center text-sm">{sAny.subtitle as string}</p>}
          <div className="space-y-3 mt-4">
            {((sAny.leadFields as string[]) || ['name', 'email']).map(field => (
              <div key={field}>
                <label className="text-zinc-300 text-sm font-medium block mb-1.5 capitalize">{field}</label>
                <Input type={field === 'email' ? 'email' : 'text'} className="bg-zinc-800 border-zinc-700 text-white" placeholder={field === 'email' ? 'you@example.com' : field} />
              </div>
            ))}
          </div>
          <Button onClick={goNext} className="w-full bg-blue-600 hover:bg-blue-500 text-white mt-2">See My Results <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </div>
      )
    }
    if (s.type === 'info') {
      return (
        <div className="text-center space-y-4">
          {!!sAny.title && <h2 className="text-2xl font-bold text-white">{sAny.title as string}</h2>}
          {!!sAny.description && <p className="text-zinc-400">{sAny.description as string}</p>}
          <Button onClick={goNext} className="bg-blue-600 hover:bg-blue-500 text-white mt-4">Continue <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </div>
      )
    }
    if (s.type === 'question') {
      const isChoice = s.inputType === 'single_choice' || s.inputType === 'multiple_choice'
      const current = answers[s.id]
      return (
        <div className="space-y-4">
          {!!sAny.title && <h2 className="text-xl font-bold text-white">{sAny.title as string}</h2>}
          {isChoice && (
            <div className="space-y-2 mt-3">
              {(s.options || []).map(opt => {
                const isSelected = s.inputType === 'single_choice' ? current === opt.value : Array.isArray(current) && (current as string[]).includes(opt.value)
                return (
                  <button key={opt.id}
                    onClick={() => {
                      if (s.inputType === 'single_choice') { setAnswers(a => ({ ...a, [s.id]: opt.value })); setTimeout(goNext, 400) }
                      else {
                        const arr = Array.isArray(current) ? current as string[] : []
                        setAnswers(a => ({ ...a, [s.id]: isSelected ? arr.filter(v => v !== opt.value) : [...arr, opt.value] }))
                      }
                    }}
                    className={cn('w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all',
                      isSelected ? 'border-blue-500 bg-blue-500/15 text-white' : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
                    )}
                  >
                    <div className={cn('w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center', isSelected ? 'border-blue-500 bg-blue-500' : 'border-zinc-600')}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <span className="text-sm font-medium">{opt.text}</span>
                  </button>
                )
              })}
              {s.inputType === 'multiple_choice' && <Button onClick={goNext} disabled={!Array.isArray(current) || (current as string[]).length === 0} className="w-full bg-blue-600 hover:bg-blue-500 text-white mt-2">Continue</Button>}
            </div>
          )}
          {!isChoice && (
            <div className="space-y-3">
              <Input type={s.inputType === 'email' ? 'email' : 'text'} className="bg-zinc-900 border-zinc-700 text-white" onChange={e => setAnswers(a => ({ ...a, [s.id]: e.target.value }))} />
              <Button onClick={goNext} disabled={!answers[s.id]} className="w-full bg-blue-600 text-white">Next</Button>
            </div>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <div className="flex flex-col bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden max-w-sm mx-auto">
      <div className="h-1 bg-zinc-800"><div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${progress}%` }} /></div>
      <div className="flex-1 p-6">{renderStep(step)}</div>
      {step.type !== 'lead_capture' && step.type !== 'result' && step.type !== 'info' && !isLoading && (
        <div className="p-4 border-t border-zinc-800 flex items-center justify-between">
          <button onClick={goBack} disabled={currentIdx === 0} className="text-zinc-500 hover:text-white text-sm disabled:opacity-30">← Back</button>
          <span className="text-zinc-600 text-xs">{currentIdx + 1} / {quiz.steps.length}</span>
        </div>
      )}
    </div>
  )
}
