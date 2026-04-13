import { Check } from 'lucide-react'

interface OfferBoxContent {
  headline: string
  subheadline?: string
  price: string
  originalPrice?: string
  savingsText?: string
  items: string[]
  ctaText: string
  ctaUrl?: string
  guarantee?: string
  urgencyText?: string
}
interface OfferBoxBlockProps { content: OfferBoxContent; props?: Record<string, unknown> }

export function OfferBoxBlock({ content, props }: OfferBoxBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-xl mx-auto bg-zinc-900 border-2 border-blue-500/30 rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-center">
          {content.urgencyText && <p className="text-white/80 text-sm font-medium">{content.urgencyText}</p>}
        </div>
        <div className="p-8">
          <h2 className="text-2xl font-bold text-white text-center mb-1">{content.headline}</h2>
          {content.subheadline && <p className="text-zinc-400 text-center text-sm mb-6">{content.subheadline}</p>}
          <div className="text-center mb-6">
            <div className="text-5xl font-bold text-white">{content.price}</div>
            {content.originalPrice && (
              <p className="text-zinc-500 text-sm mt-1">
                Was <span className="line-through">{content.originalPrice}</span>
              </p>
            )}
            {content.savingsText && (
              <span className="inline-block mt-2 bg-green-500/20 text-green-400 text-sm px-3 py-1 rounded-full border border-green-500/30">
                {content.savingsText}
              </span>
            )}
          </div>
          <ul className="space-y-2 mb-8">
            {content.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm">
                <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={content.ctaUrl || '#'}
            className="block w-full text-center py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xl transition-all"
          >
            {content.ctaText}
          </a>
          {content.guarantee && <p className="text-zinc-500 text-xs text-center mt-3">{content.guarantee}</p>}
        </div>
      </div>
    </div>
  )
}
