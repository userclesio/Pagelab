interface SocialProofItem { id: string; text: string; platform?: string; avatarUrl?: string; name?: string }
interface SocialProofContent { headline?: string; items: SocialProofItem[] }
interface SocialProofBlockProps { content: SocialProofContent; props?: Record<string, unknown> }

export function SocialProofBlock({ content, props }: SocialProofBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 40}px`, paddingBottom: `${props?.paddingBottom ?? 40}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-5xl mx-auto">
        {content.headline && <h2 className="text-2xl font-bold text-white text-center mb-8">{content.headline}</h2>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {content.items.map(item => (
            <div key={item.id} className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
              <p className="text-zinc-300 text-sm leading-relaxed mb-3">&ldquo;{item.text}&rdquo;</p>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                  {item.name?.charAt(0) || '?'}
                </div>
                <div>
                  {item.name && <p className="text-zinc-400 text-xs font-medium">{item.name}</p>}
                  {item.platform && <p className="text-zinc-600 text-xs">{item.platform}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
