import { cn } from '@/lib/utils'

interface ButtonContent { text: string; url?: string; variant?: string; size?: string; align?: string }
interface ButtonBlockProps { content: ButtonContent; props?: Record<string, unknown> }

export function ButtonBlock({ content, props }: ButtonBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 20}px`, paddingBottom: `${props?.paddingBottom ?? 20}px` }
  const align = content.align === 'left' ? 'justify-start' : content.align === 'right' ? 'justify-end' : content.align === 'full' ? '' : 'justify-center'
  const sizeClass = content.size === 'xl' ? 'px-10 py-4 text-xl' : content.size === 'lg' ? 'px-8 py-3.5 text-lg' : content.size === 'sm' ? 'px-4 py-2 text-sm' : 'px-6 py-3'
  const variantClass = content.variant === 'outline'
    ? 'border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white'
    : content.variant === 'secondary'
    ? 'bg-purple-600 hover:bg-purple-500 text-white'
    : content.variant === 'ghost'
    ? 'text-blue-400 hover:bg-blue-500/10'
    : 'bg-blue-600 hover:bg-blue-500 text-white'

  return (
    <div style={style} className="w-full px-6">
      <div className={cn('flex', align)}>
        <a
          href={content.url || '#'}
          className={cn(
            'rounded-lg font-semibold transition-all',
            sizeClass,
            variantClass,
            content.align === 'full' && 'w-full text-center'
          )}
        >
          {content.text}
        </a>
      </div>
    </div>
  )
}
