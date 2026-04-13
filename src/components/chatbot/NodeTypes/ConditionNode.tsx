import { Handle, Position } from '@xyflow/react'
import { GitBranch } from 'lucide-react'

export function ConditionNode({ data, selected }: { data: { variable: string; operator: string; value: string }; selected?: boolean }) {
  return (
    <div className={`bg-zinc-900 border rounded-xl px-4 py-3 w-56 shadow-lg ${selected ? 'border-yellow-500' : 'border-zinc-700'}`}>
      <Handle type="target" position={Position.Top} className="!bg-yellow-500 !border-yellow-700 !w-3 !h-3" />
      <div className="flex items-start gap-2">
        <div className="p-1.5 rounded-lg bg-yellow-500/20 flex-shrink-0"><GitBranch className="h-3.5 w-3.5 text-yellow-400" /></div>
        <div className="min-w-0">
          <p className="text-zinc-500 text-xs font-medium mb-0.5">Condition</p>
          <p className="text-white text-xs">${data.variable} {data.operator.replace(/_/g, ' ')} {data.value}</p>
        </div>
      </div>
      <div className="flex justify-between mt-2 text-xs px-1">
        <span className="text-green-500">Yes</span><span className="text-red-500">No</span>
      </div>
      <Handle type="source" position={Position.Bottom} id="true" style={{ left: '25%' }} className="!bg-green-500 !border-green-700 !w-3 !h-3" />
      <Handle type="source" position={Position.Bottom} id="false" style={{ left: '75%' }} className="!bg-red-500 !border-red-700 !w-3 !h-3" />
    </div>
  )
}
