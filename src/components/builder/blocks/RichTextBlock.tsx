interface RichTextContent { html: string }
interface RichTextBlockProps { content: RichTextContent; props?: Record<string, unknown> }

export function RichTextBlock({ content, props }: RichTextBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 20}px`, paddingBottom: `${props?.paddingBottom ?? 20}px` }
  return (
    <div style={style} className="w-full px-6">
      <div
        className="max-w-3xl mx-auto prose prose-invert prose-zinc max-w-none"
        dangerouslySetInnerHTML={{ __html: content.html }}
      />
    </div>
  )
}
