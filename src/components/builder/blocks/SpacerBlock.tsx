interface SpacerContent { height?: number }
interface SpacerBlockProps { content: SpacerContent; props?: Record<string, unknown> }

export function SpacerBlock({ content }: SpacerBlockProps) {
  return <div style={{ height: `${content.height || 40}px` }} className="w-full" />
}
