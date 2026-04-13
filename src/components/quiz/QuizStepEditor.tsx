'use client'

import { QuizStep, QuizOption } from '@/lib/schemas/quiz.schema'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Trash2 } from 'lucide-react'

interface QuizStepEditorProps { step: QuizStep; onUpdate: (updates: Partial<QuizStep>) => void }

function genId() { return `opt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}` }

export function QuizStepEditor({ step, onUpdate }: QuizStepEditorProps) {
  const s = step as Record<string, unknown>

  function addOption() {
    const opts = (s.options as QuizOption[]) || []
    onUpdate({ options: [...opts, { id: genId(), text: `Option ${opts.length + 1}`, value: String(opts.length + 1) }] } as Partial<QuizStep>)
  }

  function updateOption(id: string, text: string) {
    const opts = ((s.options as QuizOption[]) || []).map(o => o.id === id ? { ...o, text, value: text.toLowerCase().replace(/\s+/g, '_') } : o)
    onUpdate({ options: opts } as Partial<QuizStep>)
  }

  function removeOption(id: string) {
    onUpdate({ options: ((s.options as QuizOption[]) || []).filter(o => o.id !== id) } as Partial<QuizStep>)
  }

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-4">
      <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium">
        Step: <span className="text-blue-400">{step.type.replace('_', ' ')}</span>
      </p>

      {/* Title */}
      <div className="space-y-1.5">
        <Label className="text-zinc-400 text-xs">Title</Label>
        <Input
          value={(s.title || s.resultTitle || '') as string}
          onChange={e => onUpdate({ [s.resultTitle !== undefined ? 'resultTitle' : 'title']: e.target.value } as Partial<QuizStep>)}
          className="bg-zinc-900 border-zinc-700 text-white text-sm"
          placeholder="Step title..."
        />
      </div>

      {/* Description/Subtitle */}
      {(s.subtitle !== undefined || s.description !== undefined || s.resultDescription !== undefined) && (
        <div className="space-y-1.5">
          <Label className="text-zinc-400 text-xs">
            {s.resultDescription !== undefined ? 'Result Description' : 'Subtitle / Description'}
          </Label>
          <Textarea
            value={(s.subtitle || s.description || s.resultDescription || '') as string}
            onChange={e => {
              const key = s.resultDescription !== undefined ? 'resultDescription' : s.subtitle !== undefined ? 'subtitle' : 'description'
              onUpdate({ [key]: e.target.value } as Partial<QuizStep>)
            }}
            className="bg-zinc-900 border-zinc-700 text-white text-sm resize-none"
            rows={3}
          />
        </div>
      )}

      {/* Question input type */}
      {step.type === 'question' && (
        <div className="space-y-1.5">
          <Label className="text-zinc-400 text-xs">Input Type</Label>
          <Select value={step.inputType || 'single_choice'} onValueChange={v => { if (v) onUpdate({ inputType: v } as Partial<QuizStep>) }}>
            <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white text-sm"><SelectValue /></SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-700">
              {['single_choice','multiple_choice','text_input','email','phone','scale'].map(t => (
                <SelectItem key={t} value={t}>{t.replace('_', ' ')}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Options */}
      {step.type === 'question' && (step.inputType === 'single_choice' || step.inputType === 'multiple_choice') && (
        <div className="space-y-2">
          <Label className="text-zinc-400 text-xs">Answer Options</Label>
          {((s.options as QuizOption[]) || []).map((opt, i) => (
            <div key={opt.id} className="flex items-center gap-2">
              <span className="text-zinc-600 text-xs font-mono w-4">{i + 1}</span>
              <Input value={opt.text} onChange={e => updateOption(opt.id, e.target.value)} className="bg-zinc-900 border-zinc-700 text-white text-sm flex-1" />
              <button onClick={() => removeOption(opt.id)} disabled={(s.options as QuizOption[])?.length <= 2} className="p-1.5 text-zinc-600 hover:text-red-400 rounded disabled:opacity-30"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
          <Button variant="ghost" size="sm" onClick={addOption} className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 w-full gap-1 h-8">
            <Plus className="h-3.5 w-3.5" />Add option
          </Button>
        </div>
      )}

      {/* Loading fields */}
      {step.type === 'loading' && (
        <>
          <div className="space-y-1.5">
            <Label className="text-zinc-400 text-xs">Loading Text</Label>
            <Input value={(s.loadingText || '') as string} onChange={e => onUpdate({ loadingText: e.target.value } as Partial<QuizStep>)} className="bg-zinc-900 border-zinc-700 text-white text-sm" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-zinc-400 text-xs">Duration (ms)</Label>
            <Input type="number" value={(s.loadingDuration || 3000) as number} onChange={e => onUpdate({ loadingDuration: Number(e.target.value) } as Partial<QuizStep>)} className="bg-zinc-900 border-zinc-700 text-white text-sm" min={1000} max={10000} step={500} />
          </div>
        </>
      )}

      {/* Lead capture fields */}
      {step.type === 'lead_capture' && (
        <div className="space-y-2">
          <Label className="text-zinc-400 text-xs">Capture Fields</Label>
          {(['name','email','phone'] as const).map(field => (
            <label key={field} className="flex items-center gap-2 text-zinc-300 text-sm cursor-pointer">
              <input type="checkbox" checked={((s.leadFields as string[]) || []).includes(field)}
                onChange={e => {
                  const fields = (s.leadFields as string[]) || []
                  onUpdate({ leadFields: e.target.checked ? [...fields, field] : fields.filter(f => f !== field) } as Partial<QuizStep>)
                }}
                className="accent-blue-500"
              />
              <span className="capitalize">{field}</span>
            </label>
          ))}
        </div>
      )}

      {/* Result CTA */}
      {step.type === 'result' && (
        <>
          <div className="space-y-1.5">
            <Label className="text-zinc-400 text-xs">CTA Button Text</Label>
            <Input value={(s.resultCtaText || '') as string} onChange={e => onUpdate({ resultCtaText: e.target.value } as Partial<QuizStep>)} className="bg-zinc-900 border-zinc-700 text-white text-sm" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-zinc-400 text-xs">CTA URL</Label>
            <Input value={(s.resultCtaUrl || '') as string} onChange={e => onUpdate({ resultCtaUrl: e.target.value } as Partial<QuizStep>)} className="bg-zinc-900 border-zinc-700 text-white text-sm" placeholder="https://" />
          </div>
        </>
      )}
    </div>
  )
}
