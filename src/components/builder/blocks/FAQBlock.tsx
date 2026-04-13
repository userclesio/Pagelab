'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem { id: string; question: string; answer: string }
interface FAQContent { headline?: string; items: FAQItem[] }
interface FAQBlockProps { content: FAQContent; props?: Record<string, unknown> }

export function FAQBlock({ content, props }: FAQBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-3xl mx-auto">
        {content.headline && <h2 className="text-3xl font-bold text-white text-center mb-10">{content.headline}</h2>}
        <div className="space-y-3">
          {content.items.map(item => (
            <div key={item.id} className="border border-zinc-800 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === item.id ? null : item.id)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-900 transition-colors"
              >
                <span className="text-white font-medium">{item.question}</span>
                <ChevronDown className={`h-5 w-5 text-zinc-500 transition-transform ${open === item.id ? 'rotate-180' : ''}`} />
              </button>
              {open === item.id && (
                <div className="px-5 pb-5 text-zinc-400 text-sm leading-relaxed">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
