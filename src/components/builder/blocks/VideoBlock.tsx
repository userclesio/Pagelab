interface VideoContent { url: string; title?: string; controls?: boolean }
interface VideoBlockProps { content: VideoContent; props?: Record<string, unknown> }

function getEmbedUrl(url: string) {
  if (url.includes('youtube.com/watch')) {
    const id = new URL(url).searchParams.get('v')
    return `https://www.youtube.com/embed/${id}`
  }
  if (url.includes('youtu.be/')) {
    const id = url.split('youtu.be/')[1]?.split('?')[0]
    return `https://www.youtube.com/embed/${id}`
  }
  if (url.includes('vimeo.com/')) {
    const id = url.split('vimeo.com/')[1]?.split('?')[0]
    return `https://player.vimeo.com/video/${id}`
  }
  return url
}

export function VideoBlock({ content, props }: VideoBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 40}px`, paddingBottom: `${props?.paddingBottom ?? 40}px` }
  const embedUrl = content.url ? getEmbedUrl(content.url) : null

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-4xl mx-auto">
        {embedUrl ? (
          <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-900">
            <iframe src={embedUrl} title={content.title || 'Video'} className="w-full h-full" allowFullScreen />
          </div>
        ) : (
          <div className="aspect-video bg-zinc-900 border-2 border-dashed border-zinc-700 rounded-xl flex items-center justify-center">
            <p className="text-zinc-600 text-sm">Add video URL (YouTube or Vimeo)</p>
          </div>
        )}
      </div>
    </div>
  )
}
