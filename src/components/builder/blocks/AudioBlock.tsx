interface AudioContent { url: string; title?: string }
interface AudioBlockProps { content: AudioContent; props?: Record<string, unknown> }

export function AudioBlock({ content, props }: AudioBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 20}px`, paddingBottom: `${props?.paddingBottom ?? 20}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        {content.title && <p className="text-zinc-300 text-sm font-medium mb-3">{content.title}</p>}
        {content.url ? (
          <audio controls className="w-full" src={content.url} />
        ) : (
          <div className="h-10 bg-zinc-800 rounded-lg flex items-center justify-center">
            <p className="text-zinc-600 text-sm">Add audio URL</p>
          </div>
        )}
      </div>
    </div>
  )
}
