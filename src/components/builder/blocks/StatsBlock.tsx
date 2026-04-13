interface StatItem { id: string; value: string; label: string; description?: string; icon?: string }
interface StatsContent { headline?: string; items: StatItem[] }
interface StatsBlockProps { content: StatsContent; props?: Record<string, unknown> }

export function StatsBlock({ content, props }: StatsBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 40}px`, paddingBottom: `${props?.paddingBottom ?? 40}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-4xl mx-auto">
        {content.headline && <h2 className="text-3xl font-bold text-white text-center mb-10">{content.headline}</h2>}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {content.items.map(item => (
            <div key={item.id} className="text-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              {item.icon && <div className="text-2xl mb-2">{item.icon}</div>}
              <div className="text-4xl font-bold text-white mb-1">{item.value}</div>
              <div className="text-zinc-400 text-sm font-medium">{item.label}</div>
              {item.description && <div className="text-zinc-600 text-xs mt-1">{item.description}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
