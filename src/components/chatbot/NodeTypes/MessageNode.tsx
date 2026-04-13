import { Handle, Position } from '@xyflow/react'
import { MessageSquare } from 'lucide-react'

export function MessageNode({ data, selected }: { data: { message: string }; selected?: boolean }) {
  return (
    <div className={`bg-zinc-900 border rounded-xl px-4 py-3 w-56 shadow-lg ${selected ? 'border-blue-500' : 'border-zinc-700'}`}>
      <Handle type="target" position={Position.Top} className="!bg-blue-500 !border-blue-700 !w-3 !h-3" />
      <div className="flex items-start gap-2">
        <div className="p-1.5 rounded-lg bg-blue-500/20 flex-shrink-0"><MessageSquare className="h-3.5 w-3.5 text-blue-400" /></div>
        <div className="min-w-0">
          <p className="text-zinc-500 text-xs font-medium mb-0.5">Message</p>
          <p className="text-white text-xs leading-relaxed line-clamp-3">{data.message}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-blue-500 !border-blue-700 !w-3 !h-3" />
    </div>
  )
}
