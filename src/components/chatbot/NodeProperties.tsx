'use client'

import { ChatbotNode } from '@/lib/schemas/chatbot.schema'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Trash2 } from 'lucide-react'

interface NodePropertiesProps { node: ChatbotNode; onUpdate: (data: Partial<ChatbotNode['data']>) => void }

export function NodeProperties({ node, onUpdate }: NodePropertiesProps) {
  const d = node.data as Record<string, unknown>

  const tf = (key: string, label: string, multiline = false) => (
    <div key={key} className="space-y-1.5">
      <Label className="text-zinc-400 text-xs">{label}</Label>
      {multiline
        ? <Textarea value={(d[key] || '') as string} onChange={e => onUpdate({ [key]: e.target.value })} className="bg-zinc-900 border-zinc-700 text-white text-sm resize-none" rows={3} />
        : <Input value={(d[key] || '') as string} onChange={e => onUpdate({ [key]: e.target.value })} className="bg-zinc-900 border-zinc-700 text-white text-sm" />
      }
    </div>
  )

  return (
    <div className="p-4 space-y-4 overflow-y-auto">
      <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium">{node.type.replace('_', ' ')} Node</p>

      {node.type === 'message' && <>{tf('message', 'Message', true)}<div className="space-y-1.5"><Label className="text-zinc-400 text-xs">Typing Delay (ms)</Label><Input type="number" value={(d.typingDelay || 500) as number} onChange={e => onUpdate({ typingDelay: Number(e.target.value) })} className="bg-zinc-900 border-zinc-700 text-white text-sm" /></div></>}

      {node.type === 'quick_replies' && (
        <>{tf('message', 'Message', true)}
        <div className="space-y-2">
          <Label className="text-zinc-400 text-xs">Quick Replies</Label>
          {((d.replies as Array<{id: string; text: string; value: string}>) || []).map((r, i) => (
            <div key={r.id} className="flex gap-2">
              <Input value={r.text} onChange={e => { const reps = [...(d.replies as Array<{id: string; text: string; value: string}>)]; reps[i] = { ...reps[i], text: e.target.value, value: e.target.value.toLowerCase().replace(/\s+/g, '_') }; onUpdate({ replies: reps }) }} className="bg-zinc-900 border-zinc-700 text-white text-sm flex-1" />
              <button onClick={() => onUpdate({ replies: (d.replies as Array<{id: string; text: string; value: string}>).filter((_, idx) => idx !== i) })} className="p-1.5 text-zinc-600 hover:text-red-400 rounded"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
          <Button variant="ghost" size="sm" onClick={() => { const reps = [...((d.replies as Array<{id: string; text: string; value: string}>) || [])]; reps.push({ id: `opt-${Date.now()}`, text: `Option ${reps.length + 1}`, value: `opt_${reps.length + 1}` }); onUpdate({ replies: reps }) }} className="text-blue-400 hover:text-blue-300 w-full gap-1 h-7 text-xs"><Plus className="h-3 w-3" />Add reply</Button>
        </div></>
      )}

      {node.type === 'input' && (
        <>{tf('prompt', 'Prompt', true)}
        <div className="space-y-1.5"><Label className="text-zinc-400 text-xs">Input Type</Label>
          <Select value={(d.inputType || 'text') as string} onValueChange={v => { if (v) onUpdate({ inputType: v as 'text' | 'email' | 'phone' | 'number' | 'name' }) }}>
            <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white text-sm"><SelectValue /></SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-700">{['text','email','phone','number','name'].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        {tf('variableName', 'Save to variable')}
        {tf('placeholder', 'Placeholder')}</>
      )}

      {node.type === 'cta' && <>{tf('headline', 'Headline')}{tf('buttonText', 'Button Text')}{tf('buttonUrl', 'Button URL')}{tf('description', 'Description', true)}</>}
      {node.type === 'delay' && <><div className="space-y-1.5"><Label className="text-zinc-400 text-xs">Delay (ms)</Label><Input type="number" value={(d.duration || 1000) as number} onChange={e => onUpdate({ duration: Number(e.target.value) })} className="bg-zinc-900 border-zinc-700 text-white text-sm" /></div>{tf('message', 'Typing indicator')}</>}
      {node.type === 'end' && tf('message', 'Closing message', true)}
      {node.type === 'condition' && <>{tf('variable', 'Variable name')}{tf('value', 'Value to compare')}</>}
    </div>
  )
}
