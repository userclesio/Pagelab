interface DividerContent { style?: string; color?: string; thickness?: number }
interface DividerBlockProps { content: DividerContent; props?: Record<string, unknown> }

export function DividerBlock({ content, props }: DividerBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 20}px`, paddingBottom: `${props?.paddingBottom ?? 20}px` }
  const color = content.color || '#27272A'
  const thickness = content.thickness || 1

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-4xl mx-auto">
        {content.style === 'dots' ? (
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            ))}
          </div>
        ) : (
          <hr style={{ borderColor: color, borderTopWidth: thickness }} />
        )}
      </div>
    </div>
  )
}
