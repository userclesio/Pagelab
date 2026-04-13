interface BenefitItem { icon?: string; title: string; description: string }
interface BenefitsContent { headline?: string; subheadline?: string; items: BenefitItem[]; columns?: number }
interface BenefitsBlockProps { content: BenefitsContent; props?: Record<string, unknown> }

export function BenefitsBlock({ content, props }: BenefitsBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }
  const cols = content.columns || 3
  const gridClass = cols === 1
    ? 'grid-cols-1'
    : cols === 2
    ? 'grid-cols-1 sm:grid-cols-2'
    : cols === 4
    ? 'grid-cols-2 lg:grid-cols-4'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-5xl mx-auto">
        {content.headline && <h2 className="text-3xl font-bold text-white text-center mb-2">{content.headline}</h2>}
        {content.subheadline && <p className="text-zinc-400 text-center mb-10">{content.subheadline}</p>}
        <div className={`grid ${gridClass} gap-6`}>
          {content.items.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
              {item.icon && <span className="text-2xl flex-shrink-0">{item.icon}</span>}
              <div>
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
