interface CTAContent { headline?: string; subheadline?: string; buttonText: string; buttonUrl?: string; supportText?: string }
interface CTABlockProps { content: CTAContent; props?: Record<string, unknown> }

export function CTABlock({ content, props }: CTABlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }
  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-2xl mx-auto text-center">
        {content.headline && <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.headline}</h2>}
        {content.subheadline && <p className="text-zinc-300 text-lg mb-8">{content.subheadline}</p>}
        <a
          href={content.buttonUrl || '#'}
          className="inline-block px-10 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xl transition-all shadow-lg shadow-blue-500/20"
        >
          {content.buttonText}
        </a>
        {content.supportText && <p className="text-zinc-500 text-sm mt-4">{content.supportText}</p>}
      </div>
    </div>
  )
}
