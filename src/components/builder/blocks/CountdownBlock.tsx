'use client'
import { useState, useEffect } from 'react'

interface CountdownContent {
  headline?: string
  duration?: number
  expiredText?: string
  showDays?: boolean
  showHours?: boolean
  showMinutes?: boolean
  showSeconds?: boolean
}
interface CountdownBlockProps { content: CountdownContent; props?: Record<string, unknown> }

export function CountdownBlock({ content, props }: CountdownBlockProps) {
  const style = { paddingTop: `${props?.paddingTop ?? 30}px`, paddingBottom: `${props?.paddingBottom ?? 30}px` }
  const total = (content.duration || 3600) * 1000
  const [remaining, setRemaining] = useState(total)

  useEffect(() => {
    const timer = setInterval(() => setRemaining(r => Math.max(0, r - 1000)), 1000)
    return () => clearInterval(timer)
  }, [])

  const days = Math.floor(remaining / 86400000)
  const hours = Math.floor((remaining % 86400000) / 3600000)
  const minutes = Math.floor((remaining % 3600000) / 60000)
  const seconds = Math.floor((remaining % 60000) / 1000)

  const units = [
    { value: days, label: 'Days', show: content.showDays !== false },
    { value: hours, label: 'Hours', show: content.showHours !== false },
    { value: minutes, label: 'Minutes', show: content.showMinutes !== false },
    { value: seconds, label: 'Seconds', show: content.showSeconds !== false },
  ].filter(u => u.show)

  return (
    <div style={style} className="w-full px-6">
      <div className="text-center">
        {content.headline && <p className="text-zinc-300 text-lg font-medium mb-4">{content.headline}</p>}
        {remaining === 0 ? (
          <p className="text-zinc-500">{content.expiredText || 'Offer expired'}</p>
        ) : (
          <div className="flex items-center justify-center gap-3">
            {units.map((unit, i) => (
              <div key={unit.label} className="flex items-center gap-3">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 min-w-[70px] text-center">
                  <div className="text-3xl font-bold text-white font-mono">{String(unit.value).padStart(2, '0')}</div>
                  <div className="text-zinc-500 text-xs mt-1">{unit.label}</div>
                </div>
                {i < units.length - 1 && <span className="text-2xl font-bold text-zinc-600">:</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
