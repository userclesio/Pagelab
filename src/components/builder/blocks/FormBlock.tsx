'use client'
import { useState } from 'react'

interface FormField { id: string; type: string; label: string; placeholder?: string; required?: boolean }
interface FormContent {
  headline?: string
  subheadline?: string
  fields: FormField[]
  submitText?: string
  successMessage?: string
}
interface FormBlockProps { content: FormContent; props?: Record<string, unknown> }

export function FormBlock({ content, props }: FormBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 40}px`, paddingBottom: `${props?.paddingBottom ?? 40}px` }
  const [submitted, setSubmitted] = useState(false)

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-xl mx-auto">
        {content.headline && <h2 className="text-2xl font-bold text-white text-center mb-2">{content.headline}</h2>}
        {content.subheadline && <p className="text-zinc-400 text-center mb-6">{content.subheadline}</p>}
        {submitted ? (
          <div className="text-center py-8 bg-green-500/10 border border-green-500/20 rounded-xl">
            <p className="text-green-400 font-medium">{content.successMessage || 'Thank you!'}</p>
          </div>
        ) : (
          <form className="space-y-3" onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
            {content.fields.map(field => (
              <div key={field.id}>
                <label className="block text-zinc-300 text-sm font-medium mb-1.5">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder:text-zinc-600 focus:border-blue-500 outline-none resize-none"
                    rows={3}
                  />
                ) : (
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder:text-zinc-600 focus:border-blue-500 outline-none"
                  />
                )}
              </div>
            ))}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg transition-all mt-2"
            >
              {content.submitText || 'Submit'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
