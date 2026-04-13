'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { BarChart2, Eye, Users, TrendingUp, ArrowUpRight } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Stats { total_views: number; total_leads: number; total_conversions: number; conversion_rate: number }

export default function AnalyticsPage() {
  const [workspaceId, setWorkspaceId] = useState<string | null>(null)
  const [stats, setStats] = useState<Stats>({ total_views: 0, total_leads: 0, total_conversions: 0, conversion_rate: 0 })
  const [chartData, setChartData] = useState<{ date: string; views: number; leads: number }[]>([])
  const [days, setDays] = useState('30')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: ws } = await supabase.from('workspaces').select('id').eq('owner_id', user.id).single()
      if (ws) setWorkspaceId(ws.id)
    }
    load()
  }, [])

  useEffect(() => {
    if (!workspaceId) return
    async function loadStats() {
      setLoading(true)
      const res = await fetch(`/api/analytics?workspaceId=${workspaceId}&days=${days}`)
      const data = await res.json()
      if (data.stats) setStats(data.stats)

      // Build chart data from events
      if (data.events) {
        const byDate: Record<string, { views: number; leads: number }> = {}
        data.events.forEach((e: { created_at: string; type: string }) => {
          const date = e.created_at.substring(0, 10)
          if (!byDate[date]) byDate[date] = { views: 0, leads: 0 }
          if (e.type === 'page_view') byDate[date].views++
          if (e.type === 'lead_capture') byDate[date].leads++
        })
        const sorted = Object.entries(byDate).sort(([a], [b]) => a.localeCompare(b)).map(([date, v]) => ({ date: date.substring(5), ...v }))
        setChartData(sorted)
      }
      setLoading(false)
    }
    loadStats()
  }, [workspaceId, days])

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-zinc-400 text-sm mt-1">Track your pages, leads, and conversions</p>
        </div>
        <Select value={days} onValueChange={(v) => { if (v) setDays(v) }}>
          <SelectTrigger className="w-36 bg-zinc-950 border-zinc-800 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-800">
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="90">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Views" value={stats.total_views.toLocaleString()} icon={Eye} iconColor="text-blue-400" />
        <StatsCard title="Total Leads" value={stats.total_leads.toLocaleString()} icon={Users} iconColor="text-green-400" />
        <StatsCard title="Conversions" value={stats.total_conversions.toLocaleString()} icon={TrendingUp} iconColor="text-purple-400" />
        <StatsCard title="Conversion Rate" value={`${stats.conversion_rate}%`} icon={ArrowUpRight} iconColor="text-yellow-400" />
      </div>

      {/* Chart */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-white font-semibold mb-6">Views & Leads Over Time</h2>
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <p className="text-zinc-600 text-sm">Loading chart...</p>
          </div>
        ) : chartData.length === 0 ? (
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <BarChart2 className="w-12 h-12 text-zinc-800 mx-auto mb-3" />
              <p className="text-zinc-600 text-sm">No data yet. Publish a page to start tracking.</p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="date" stroke="#71717a" tick={{ fontSize: 11 }} />
              <YAxis stroke="#71717a" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', color: '#fff' }} />
              <Bar dataKey="views" fill="#3B82F6" radius={[4,4,0,0]} name="Views" />
              <Bar dataKey="leads" fill="#8B5CF6" radius={[4,4,0,0]} name="Leads" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
