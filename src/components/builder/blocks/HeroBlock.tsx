interface HeroContent {
  headline: string
  subheadline?: string
  description?: string
  primaryCta?: { text: string; url?: string }
  secondaryCta?: { text: string; url?: string }
  badge?: string
  imageUrl?: string
}

interface HeroBlockProps {
  content: HeroContent
  props?: Record<string, unknown>
  isEditing?: boolean
}

export function HeroBlock({ content, props }: HeroBlockProps) {
  const style = {
    paddingTop: `${props?.paddingTop ?? 80}px`,
    paddingBottom: `${props?.paddingBottom ?? 80}px`,
    backgroundColor: props?.backgroundColor as string || undefined,
  }

  return (
    <section style={style} className="relative w-full">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {content.badge && (
          <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30">
            {content.badge}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
          {content.headline}
        </h1>
        {content.subheadline && (
          <p className="text-xl text-zinc-300 mb-4 max-w-2xl mx-auto">
            {content.subheadline}
          </p>
        )}
        {content.description && (
          <p className="text-base text-zinc-400 mb-8 max-w-xl mx-auto">
            {content.description}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {content.primaryCta && (
            <a
              href={content.primaryCta.url || '#'}
              className="px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg transition-all"
            >
              {content.primaryCta.text}
            </a>
          )}
          {content.secondaryCta && (
            <a
              href={content.secondaryCta.url || '#'}
              className="px-8 py-3.5 rounded-lg border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 font-medium text-lg transition-all"
            >
              {content.secondaryCta.text}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
