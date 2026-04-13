interface FeatureItem { icon?: string; title: string; description: string; imageUrl?: string }
interface FeaturesContent { headline?: string; subheadline?: string; items: FeatureItem[]; layout?: string }
interface FeaturesBlockProps { content: FeaturesContent; props?: Record<string, unknown> }

export function FeaturesBlock({ content, props }: FeaturesBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-5xl mx-auto">
        {content.headline && <h2 className="text-3xl font-bold text-white text-center mb-2">{content.headline}</h2>}
        {content.subheadline && <p className="text-zinc-400 text-center mb-10">{content.subheadline}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.items.map((item, i) => (
            <div key={i} className="p-6 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl transition-all">
              {item.icon && <div className="text-3xl mb-3">{item.icon}</div>}
              <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
