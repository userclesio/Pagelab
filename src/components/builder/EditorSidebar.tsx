'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { BLOCK_REGISTRY, BlockDefinition } from './BlockRegistry'
import { PageJSON } from '@/lib/schemas/page.schema'
import { SectionType } from '@/lib/schemas/page.schema'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Search, Plus } from 'lucide-react'

interface EditorSidebarProps {
  selectedBlock: PageJSON['sections'][number] | null
  onAddBlock: (type: SectionType) => void
  onUpdateContent: (id: string, content: Record<string, unknown>) => void
  onUpdateProps: (id: string, props: Record<string, unknown>) => void
}

const categories = [
  { key: 'layout', label: 'Layout' },
  { key: 'content', label: 'Content' },
  { key: 'conversion', label: 'Conversion' },
  { key: 'media', label: 'Media' },
  { key: 'social', label: 'Social' },
]

function BlockButton({ block, onAdd }: { block: BlockDefinition; onAdd: () => void }) {
  return (
    <button
      onClick={onAdd}
      className="flex items-center gap-3 w-full p-2.5 rounded-lg hover:bg-zinc-800 text-left transition-colors group"
    >
      <div className="w-8 h-8 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 border border-zinc-700 flex items-center justify-center flex-shrink-0">
        <block.icon className="h-4 w-4 text-zinc-400" />
      </div>
      <span className="text-zinc-300 text-sm font-medium group-hover:text-white">{block.label}</span>
      <Plus className="h-4 w-4 text-zinc-600 group-hover:text-blue-400 ml-auto flex-shrink-0" />
    </button>
  )
}

function SimpleContentEditor({
  block,
  onUpdate,
}: {
  block: PageJSON['sections'][number]
  onUpdate: (key: string, value: unknown) => void
}) {
  const content = block.content as Record<string, unknown>

  return (
    <div className="space-y-3">
      {Object.entries(content).map(([key, value]) => {
        if (typeof value === 'string' && key !== 'html') {
          return (
            <div key={key} className="space-y-1.5">
              <Label className="text-zinc-400 text-xs capitalize">
                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
              </Label>
              {value.length > 80 ? (
                <textarea
                  value={value}
                  onChange={e => onUpdate(key, e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm focus:border-blue-500 outline-none resize-none"
                  rows={3}
                />
              ) : (
                <Input
                  value={value}
                  onChange={e => onUpdate(key, e.target.value)}
                  className="bg-zinc-900 border-zinc-700 text-white text-sm focus:border-blue-500"
                />
              )}
            </div>
          )
        }
        if (typeof value === 'number') {
          return (
            <div key={key} className="space-y-1.5">
              <Label className="text-zinc-400 text-xs capitalize">
                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
              </Label>
              <Input
                type="number"
                value={value}
                onChange={e => onUpdate(key, Number(e.target.value))}
                className="bg-zinc-900 border-zinc-700 text-white text-sm"
              />
            </div>
          )
        }
        return null
      })}
    </div>
  )
}

export function EditorSidebar({ selectedBlock, onAddBlock, onUpdateContent, onUpdateProps }: EditorSidebarProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredBlocks = BLOCK_REGISTRY.filter(block => {
    const matchSearch = block.label.toLowerCase().includes(search.toLowerCase())
    const matchCategory = activeCategory === 'all' || block.category === activeCategory
    return matchSearch && matchCategory
  })

  return (
    <aside className="w-72 bg-zinc-950 border-l border-zinc-800 flex flex-col h-full overflow-hidden">
      <Tabs defaultValue="blocks" className="flex flex-col h-full">
        <TabsList className="bg-zinc-900 border-b border-zinc-800 rounded-none p-0 h-auto">
          <TabsTrigger
            value="blocks"
            className="flex-1 rounded-none py-3 text-sm data-[state=active]:bg-zinc-950 data-[state=active]:text-white text-zinc-500"
          >
            Blocks
          </TabsTrigger>
          <TabsTrigger
            value="properties"
            className="flex-1 rounded-none py-3 text-sm data-[state=active]:bg-zinc-950 data-[state=active]:text-white text-zinc-500"
          >
            Properties
          </TabsTrigger>
        </TabsList>

        {/* Blocks tab */}
        <TabsContent value="blocks" className="flex-1 overflow-y-auto m-0 p-0">
          <div className="p-3">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600" />
              <Input
                placeholder="Search blocks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-8 bg-zinc-900 border-zinc-800 text-white text-sm h-8 placeholder:text-zinc-600"
              />
            </div>
            <div className="flex gap-1.5 flex-wrap mb-3">
              <button
                onClick={() => setActiveCategory('all')}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                  activeCategory === 'all' ? 'bg-blue-600 text-white' : 'text-zinc-500 hover:text-white'
                )}
              >
                All
              </button>
              {categories.map(c => (
                <button
                  key={c.key}
                  onClick={() => setActiveCategory(c.key)}
                  className={cn(
                    'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                    activeCategory === c.key ? 'bg-blue-600 text-white' : 'text-zinc-500 hover:text-white'
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="space-y-0.5">
              {filteredBlocks.map(block => (
                <BlockButton key={block.type} block={block} onAdd={() => onAddBlock(block.type)} />
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Properties tab */}
        <TabsContent value="properties" className="flex-1 overflow-y-auto m-0 p-0">
          <div className="p-4">
            {selectedBlock ? (
              <div className="space-y-5">
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium mb-3">Content</p>
                  <SimpleContentEditor
                    block={selectedBlock}
                    onUpdate={(key, value) => onUpdateContent(selectedBlock.id, { [key]: value })}
                  />
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium mb-3">Layout</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-zinc-400 text-xs">Padding Top</Label>
                      <Input
                        type="number"
                        value={(selectedBlock.props as Record<string, unknown>)?.paddingTop as number ?? 40}
                        onChange={e => onUpdateProps(selectedBlock.id, { paddingTop: Number(e.target.value) })}
                        className="bg-zinc-900 border-zinc-700 text-white text-sm h-8"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-zinc-400 text-xs">Padding Bottom</Label>
                      <Input
                        type="number"
                        value={(selectedBlock.props as Record<string, unknown>)?.paddingBottom as number ?? 40}
                        onChange={e => onUpdateProps(selectedBlock.id, { paddingBottom: Number(e.target.value) })}
                        className="bg-zinc-900 border-zinc-700 text-white text-sm h-8"
                      />
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <Label className="text-zinc-400 text-xs">Background Color</Label>
                    <Input
                      value={(selectedBlock.props as Record<string, unknown>)?.backgroundColor as string ?? ''}
                      onChange={e => onUpdateProps(selectedBlock.id, { backgroundColor: e.target.value })}
                      placeholder="#000000 or rgba(...)"
                      className="bg-zinc-900 border-zinc-700 text-white text-sm h-8 placeholder:text-zinc-700"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-zinc-600 text-sm">Select a block to edit its properties</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </aside>
  )
}
