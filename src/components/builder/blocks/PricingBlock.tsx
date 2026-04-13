import { Check } from 'lucide-react'

interface PricingTier {
  id: string
  name: string
  price: string
  period?: string
  description?: string
  features: string[]
  isPopular?: boolean
  ctaText: string
  ctaUrl?: string
}
interface PricingContent { headline?: string; tiers: PricingTier[] }
interface PricingBlockProps { content: PricingContent; props?: Record<string, unknown> }

export function PricingBlock({ content, props }: PricingBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-5xl mx-auto">
        {content.headline && <h2 className="text-3xl font-bold text-white text-center mb-12">{content.headline}</h2>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.tiers.map(tier => (
            <div key={tier.id} className={`relative p-6 rounded-2xl border ${tier.isPopular ? 'border-blue-500 bg-blue-500/5' : 'border-zinc-800 bg-zinc-900'}`}>
              {tier.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
              )}
              <h3 className="text-white font-bold text-xl mb-1">{tier.name}</h3>
              {tier.description && <p className="text-zinc-500 text-sm mb-4">{tier.description}</p>}
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{tier.price}</span>
                {tier.period && <span className="text-zinc-500 text-sm ml-1">{tier.period}</span>}
              </div>
              <ul className="space-y-2 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-zinc-300 text-sm">
                    <Check className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={tier.ctaUrl || '#'}
                className={`block text-center py-3 rounded-lg font-semibold transition-all ${tier.isPopular ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'}`}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
