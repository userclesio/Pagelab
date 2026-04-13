import { Handle, Position } from '@xyflow/react'
import { FormInput } from 'lucide-react'

export function InputNode({ data, selected }: { data: { prompt: string; inputType: string; variableName: string }; selected?: boolean }) {
  return (
    <div className={`bg-zinc-900 border rounded-xl px-4 py-3 w-56 shadow-lg ${selected ? 'border-green-500' : 'border-zinc-700'}`}>
      <Handle type="target" position={Position.Top} className="!bg-green-500 !border-green-700 !w-3 !h-3" />
      <div className="flex items-start gap-2">
        <div className="p-1.5 rounded-lg bg-green-500/20 flex-shrink-0"><FormInput className="h-3.5 w-3.5 text-green-400" /></div>
        <div className="min-w-0">
          <p className="text-zinc-500 text-xs font-medium mb-0.5">Input: {data.inputType}</p>
          <p className="text-white text-xs line-clamp-2">{data.prompt}</p>
          <p className="text-zinc-600 text-xs mt-0.5">→ ${data.variableName}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-green-500 !border-green-700 !w-3 !h-3" />
    </div>
  )
}
