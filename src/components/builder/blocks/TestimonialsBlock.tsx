interface TestimonialItem {
  id: string
  quote: string
  authorName: string
  authorTitle?: string
  authorCompany?: string
  avatarUrl?: string
  rating?: number
}
interface TestimonialsContent { headline?: string; items: TestimonialItem[] }
interface TestimonialsBlockProps { content: TestimonialsContent; props?: Record<string, unknown> }

export function TestimonialsBlock({ content, props }: TestimonialsBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-5xl mx-auto">
        {content.headline && <h2 className="text-3xl font-bold text-white text-center mb-10">{content.headline}</h2>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.items.map(item => (
            <div key={item.id} className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              {item.rating && (
                <div className="flex mb-3">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
              )}
              <blockquote className="text-zinc-300 mb-4 leading-relaxed italic">&ldquo;{item.quote}&rdquo;</blockquote>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                  {item.authorName.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{item.authorName}</p>
                  {(item.authorTitle || item.authorCompany) && (
                    <p className="text-zinc-500 text-xs">{[item.authorTitle, item.authorCompany].filter(Boolean).join(' at ')}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
