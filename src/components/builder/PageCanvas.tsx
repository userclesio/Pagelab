'use client'

import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '@/lib/utils'
import { PageJSON } from '@/lib/schemas/page.schema'
import { GripVertical, Copy, Trash2, Plus } from 'lucide-react'
import { BLOCK_COMPONENTS } from './PageRenderer'

interface PageCanvasProps {
  page: PageJSON
  selectedBlockId: string | null
  onSelectBlock: (id: string) => void
  onMoveBlock: (from: number, to: number) => void
  onDuplicateBlock: (id: string) => void
  onRemoveBlock: (id: string) => void
  onAddBlockAfter: (id: string) => void
  previewMode: 'desktop' | 'mobile'
}

interface SortableBlockProps {
  section: PageJSON['sections'][number]
  isSelected: boolean
  onSelect: () => void
  onDuplicate: () => void
  onRemove: () => void
  onAddAfter: () => void
}

function SortableBlock({ section, isSelected, onSelect, onDuplicate, onRemove, onAddAfter }: SortableBlockProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const BlockComponent = BLOCK_COMPONENTS[section.type as keyof typeof BLOCK_COMPONENTS]

  return (
    <div ref={setNodeRef} style={style} className="relative group">
      {/* Block wrapper */}
      <div
        onClick={onSelect}
        className={cn(
          'relative transition-all cursor-pointer',
          isSelected && 'outline outline-2 outline-blue-500',
          !isSelected && 'hover:outline hover:outline-1 hover:outline-zinc-600'
        )}
      >
        {/* Block content */}
        <div className="pointer-events-none">
          {BlockComponent ? (
            <BlockComponent
              content={section.content as Record<string, unknown>}
              props={section.props as Record<string, unknown>}
            />
          ) : (
            <div className="p-8 text-center text-zinc-600">Unknown block: {section.type}</div>
          )}
        </div>

        {/* Block label */}
        {isSelected && (
          <div className="absolute top-0 left-0 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-br-md font-medium z-10">
            {section.type.replace('_', ' ')}
          </div>
        )}

        {/* Block actions (visible on hover/select) */}
        <div className={cn(
          'absolute top-2 right-2 flex items-center gap-1 bg-zinc-900 border border-zinc-700 rounded-lg p-1 shadow-lg transition-opacity z-10',
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        )}>
          {/* Drag handle */}
          <button
            {...attributes}
            {...listeners}
            className="p-1.5 text-zinc-500 hover:text-white cursor-grab active:cursor-grabbing rounded"
            title="Drag to reorder"
          >
            <GripVertical className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={e => { e.stopPropagation(); onAddAfter() }}
            className="p-1.5 text-zinc-500 hover:text-white rounded"
            title="Add block after"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={e => { e.stopPropagation(); onDuplicate() }}
            className="p-1.5 text-zinc-500 hover:text-white rounded"
            title="Duplicate"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={e => { e.stopPropagation(); onRemove() }}
            className="p-1.5 text-zinc-500 hover:text-red-400 rounded"
            title="Delete"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function PageCanvas({
  page,
  selectedBlockId,
  onSelectBlock,
  onMoveBlock,
  onDuplicateBlock,
  onRemoveBlock,
  onAddBlockAfter,
  previewMode,
}: PageCanvasProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor)
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = page.sections.findIndex(s => s.id === active.id)
    const newIndex = page.sections.findIndex(s => s.id === over.id)
    if (oldIndex !== -1 && newIndex !== -1) {
      onMoveBlock(oldIndex, newIndex)
    }
  }

  return (
    <div
      className={cn(
        'min-h-screen bg-zinc-900 transition-all',
        previewMode === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'
      )}
      onClick={() => onSelectBlock('')}
    >
      {page.sections.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8">
          <div className="w-16 h-16 rounded-2xl bg-zinc-800 border-2 border-dashed border-zinc-600 flex items-center justify-center mb-4">
            <Plus className="w-8 h-8 text-zinc-600" />
          </div>
          <p className="text-zinc-500 font-medium">Add blocks to start building</p>
          <p className="text-zinc-700 text-sm mt-1">Use the sidebar to add blocks</p>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={page.sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            {page.sections.map((section) => (
              <SortableBlock
                key={section.id}
                section={section}
                isSelected={selectedBlockId === section.id}
                onSelect={() => onSelectBlock(section.id)}
                onDuplicate={() => onDuplicateBlock(section.id)}
                onRemove={() => onRemoveBlock(section.id)}
                onAddAfter={() => onAddBlockAfter(section.id)}
              />
            ))}
          </SortableContext>
        </DndContext>
      )}
    </div>
  )
}
