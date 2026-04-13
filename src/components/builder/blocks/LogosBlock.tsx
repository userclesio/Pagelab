interface LogoItem { id: string; imageUrl: string; alt?: string; url?: string }
interface LogosContent { headline?: string; items: LogoItem[] }
interface LogosBlockProps { content: LogosContent; props?: Record<string, unknown> }

export function LogosBlock({ content, props }: LogosBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 40}px`, paddingBottom: `${props?.paddingBottom ?? 40}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-4xl mx-auto text-center">
        {content.headline && (
          <p className="text-zinc-500 text-sm uppercase tracking-wider font-medium mb-6">{content.headline}</p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-8">
          {content.items.map(item => (
            <div key={item.id} className="opacity-50 hover:opacity-100 transition-opacity">
              {item.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.imageUrl} alt={item.alt || ''} className="h-8 object-contain grayscale" />
              ) : (
                <div className="h-8 w-24 bg-zinc-800 rounded flex items-center justify-center">
                  <span className="text-zinc-600 text-xs">{item.alt || 'Logo'}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
