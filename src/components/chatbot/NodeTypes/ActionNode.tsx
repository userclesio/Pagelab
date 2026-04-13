import { Handle, Position } from '@xyflow/react'
import { Zap } from 'lucide-react'

export function ActionNode({ data, selected }: { data: { action?: string; buttonText?: string; headline?: string }; selected?: boolean }) {
  return (
    <div className={`bg-zinc-900 border rounded-xl px-4 py-3 w-56 shadow-lg ${selected ? 'border-purple-500' : 'border-zinc-700'}`}>
      <Handle type="target" position={Position.Top} className="!bg-purple-500 !border-purple-700 !w-3 !h-3" />
      <div className="flex items-start gap-2">
        <div className="p-1.5 rounded-lg bg-purple-500/20 flex-shrink-0"><Zap className="h-3.5 w-3.5 text-purple-400" /></div>
        <div className="min-w-0">
          <p className="text-zinc-500 text-xs font-medium mb-0.5">{data.action ? 'Action' : 'CTA'}</p>
          <p className="text-white text-xs">{data.action ? data.action.replace(/_/g, ' ') : data.headline || data.buttonText || 'CTA'}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-purple-500 !border-purple-700 !w-3 !h-3" />
    </div>
  )
}
