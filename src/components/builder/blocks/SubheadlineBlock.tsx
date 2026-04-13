interface SubheadlineContent { text: string; align?: 'left' | 'center' | 'right' }
interface SubheadlineBlockProps { content: SubheadlineContent; props?: Record<string, unknown> }

export function SubheadlineBlock({ content, props }: SubheadlineBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 0}px`, paddingBottom: `${props?.paddingBottom ?? 40}px` }
  const alignClass = content.align === 'left' ? 'text-left' : content.align === 'right' ? 'text-right' : 'text-center'

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-3xl mx-auto">
        <p className={`text-xl text-zinc-300 leading-relaxed ${alignClass}`}>{content.text}</p>
      </div>
    </div>
  )
}
