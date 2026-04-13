interface HeadlineContent { text: string; level?: 'h1' | 'h2' | 'h3' | 'h4'; align?: 'left' | 'center' | 'right' }
interface HeadlineBlockProps { content: HeadlineContent; props?: Record<string, unknown> }

export function HeadlineBlock({ content, props }: HeadlineBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 40}px`, paddingBottom: `${props?.paddingBottom ?? 20}px` }
  const level = content.level || 'h2'
  const alignClass = content.align === 'left' ? 'text-left' : content.align === 'right' ? 'text-right' : 'text-center'
  const sizeClass = level === 'h1' ? 'text-4xl md:text-5xl' : level === 'h2' ? 'text-3xl md:text-4xl' : level === 'h3' ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
  const className = `font-bold text-white ${sizeClass} ${alignClass}`

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-4xl mx-auto">
        {level === 'h1' && <h1 className={className}>{content.text}</h1>}
        {level === 'h2' && <h2 className={className}>{content.text}</h2>}
        {level === 'h3' && <h3 className={className}>{content.text}</h3>}
        {level === 'h4' && <h4 className={className}>{content.text}</h4>}
      </div>
    </div>
  )
}
