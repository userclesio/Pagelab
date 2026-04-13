interface ImageContent { src: string; alt?: string; caption?: string }
interface ImageBlockProps { content: ImageContent; props?: Record<string, unknown> }

export function ImageBlock({ content, props }: ImageBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 20}px`, paddingBottom: `${props?.paddingBottom ?? 20}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-4xl mx-auto">
        {content.src ? (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={content.src} alt={content.alt || ''} className="w-full rounded-xl" />
            {content.caption && <figcaption className="text-center text-zinc-500 text-sm mt-2">{content.caption}</figcaption>}
          </figure>
        ) : (
          <div className="w-full aspect-video bg-zinc-900 border-2 border-dashed border-zinc-700 rounded-xl flex items-center justify-center">
            <p className="text-zinc-600 text-sm">Add image URL</p>
          </div>
        )}
      </div>
    </div>
  )
}
