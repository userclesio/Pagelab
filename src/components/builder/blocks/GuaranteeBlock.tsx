import { Shield } from 'lucide-react'

interface GuaranteeContent { headline: string; description: string; duration?: string; badgeText?: string }
interface GuaranteeBlockProps { content: GuaranteeContent; props?: Record<string, unknown> }

export function GuaranteeBlock({ content, props }: GuaranteeBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 40}px`, paddingBottom: `${props?.paddingBottom ?? 40}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-zinc-900 border border-zinc-700 rounded-2xl text-center sm:text-left">
          <div className="flex-shrink-0">
            <div className="w-20 h-20 rounded-full border-4 border-green-500/30 bg-green-500/10 flex items-center justify-center">
              <Shield className="w-10 h-10 text-green-400" />
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold text-xl mb-2">{content.headline}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{content.description}</p>
            {content.badgeText && (
              <span className="inline-block mt-2 text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full border border-green-500/30">
                {content.badgeText}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
