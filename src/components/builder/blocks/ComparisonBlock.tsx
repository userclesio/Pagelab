import { Check, X } from 'lucide-react'

interface ComparisonRow { id: string; feature: string; ourProduct: boolean | string; competitor: boolean | string }
interface ComparisonContent {
  headline?: string
  ourProductName?: string
  competitorName?: string
  rows: ComparisonRow[]
}
interface ComparisonBlockProps { content: ComparisonContent; props?: Record<string, unknown> }

export function ComparisonBlock({ content, props }: ComparisonBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 60}px`, paddingBottom: `${props?.paddingBottom ?? 60}px` }

  const renderCell = (val: boolean | string) =>
    typeof val === 'boolean' ? (
      val
        ? <Check className="w-5 h-5 text-green-400 mx-auto" />
        : <X className="w-5 h-5 text-red-400 mx-auto" />
    ) : (
      <span className="text-zinc-300 text-sm">{val}</span>
    )

  return (
    <div style={style} className="w-full px-6">
      <div className="max-w-3xl mx-auto">
        {content.headline && <h2 className="text-3xl font-bold text-white text-center mb-10">{content.headline}</h2>}
        <div className="overflow-hidden rounded-xl border border-zinc-800">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left p-4 text-zinc-400 font-medium">Feature</th>
                <th className="text-center p-4 text-blue-400 font-semibold bg-blue-500/5">
                  {content.ourProductName || 'Our Product'}
                </th>
                <th className="text-center p-4 text-zinc-500 font-medium">
                  {content.competitorName || 'Competitor'}
                </th>
              </tr>
            </thead>
            <tbody>
              {content.rows.map((row, i) => (
                <tr key={row.id} className={i % 2 === 0 ? 'bg-zinc-950' : 'bg-zinc-900/50'}>
                  <td className="p-4 text-white text-sm">{row.feature}</td>
                  <td className="p-4 text-center bg-blue-500/5">{renderCell(row.ourProduct)}</td>
                  <td className="p-4 text-center">{renderCell(row.competitor)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
