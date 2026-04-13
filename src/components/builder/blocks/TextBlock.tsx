interface TextContent { text: string; align?: 'left' | 'center' | 'right' }
interface TextBlockProps { content: TextContent; props?: Record<string, unknown> }

export function TextBlock({ content, props }: TextBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 20}px`, paddingBottom: `${props?.paddingBottom ?? 20}px` }
  const alignClass = content.align === 'center' ? 'text-center' : content.align === 'right' ? 'text-right' : 'text-left'

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-3xl mx-auto">
        <p className={`text-base text-zinc-300 leading-relaxed ${alignClass}`}>{content.text}</p>
      </div>
    </div>
  )
}
