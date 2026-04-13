'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, Zap, Shield, CreditCard, Trash2, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Profile, Workspace } from '@/types'

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [fullName, setFullName] = useState('')
  const [workspaceName, setWorkspaceName] = useState('')

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const [{ data: p }, { data: w }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('workspaces').select('*').eq('owner_id', user.id).single(),
      ])

      if (p) { setProfile(p as Profile); setFullName(p.full_name || '') }
      if (w) { setWorkspace(w as Workspace); setWorkspaceName(w.name) }
      setLoading(false)
    }
    load()
  }, [])

  async function saveProfile() {
    setSaving(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { error } = await supabase.from('profiles').update({ full_name: fullName }).eq('id', user.id)
    await supabase.auth.updateUser({ data: { full_name: fullName } })
    setSaving(false)
    if (error) toast.error('Failed to save'); else toast.success('Profile updated!')
  }

  async function saveWorkspace() {
    if (!workspace) return
    setSaving(true)
    const supabase = createClient()
    const { error } = await supabase.from('workspaces').update({ name: workspaceName }).eq('id', workspace.id)
    setSaving(false)
    if (error) toast.error('Failed to save'); else toast.success('Workspace updated!')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    )
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-zinc-400 text-sm mt-1">Manage your account and workspace settings</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="profile" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white text-zinc-400">Profile</TabsTrigger>
          <TabsTrigger value="workspace" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white text-zinc-400">Workspace</TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white text-zinc-400">Billing</TabsTrigger>
          <TabsTrigger value="danger" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white text-zinc-400">Danger Zone</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white">Profile Information</CardTitle>
              <CardDescription className="text-zinc-500">Update your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Full Name</Label>
                <Input value={fullName} onChange={e => setFullName(e.target.value)} className="bg-zinc-900 border-zinc-700 text-white" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">Email</Label>
                <Input value={profile?.email || ''} disabled className="bg-zinc-900 border-zinc-700 text-zinc-500" />
                <p className="text-zinc-600 text-xs">Email cannot be changed</p>
              </div>
              <Button onClick={saveProfile} disabled={saving} className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
                {saving ? <><Loader2 className="h-4 w-4 animate-spin" />Saving...</> : <><Check className="h-4 w-4" />Save Changes</>}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workspace" className="mt-6">
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white">Workspace Settings</CardTitle>
              <CardDescription className="text-zinc-500">Manage your workspace configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Workspace Name</Label>
                <Input value={workspaceName} onChange={e => setWorkspaceName(e.target.value)} className="bg-zinc-900 border-zinc-700 text-white" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">Workspace Slug</Label>
                <Input value={workspace?.slug || ''} disabled className="bg-zinc-900 border-zinc-700 text-zinc-500 font-mono text-sm" />
                <p className="text-zinc-600 text-xs">Used in your public URLs: /p/{workspace?.slug}/...</p>
              </div>
              <Button onClick={saveWorkspace} disabled={saving} className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
                {saving ? <><Loader2 className="h-4 w-4 animate-spin" />Saving...</> : <><Check className="h-4 w-4" />Save Changes</>}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="mt-6">
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white">Billing & Plan</CardTitle>
              <CardDescription className="text-zinc-500">Manage your subscription</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/20"><Zap className="h-5 w-5 text-blue-400" /></div>
                  <div>
                    <p className="text-white font-semibold capitalize">{workspace?.plan || 'Free'} Plan</p>
                    <p className="text-zinc-500 text-sm">Current plan</p>
                  </div>
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Starter', price: '$29', features: ['10 projects', 'AI generation', 'Custom domain'] },
                  { name: 'Pro', price: '$79', features: ['Unlimited projects', 'Priority AI', 'Analytics', 'White label'] },
                  { name: 'Enterprise', price: 'Custom', features: ['Everything in Pro', 'Team seats', 'SLA', 'Onboarding'] },
                ].map(plan => (
                  <div key={plan.name} className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-center">
                    <p className="text-white font-semibold">{plan.name}</p>
                    <p className="text-blue-400 text-2xl font-bold mt-1 mb-3">{plan.price}<span className="text-zinc-500 text-sm font-normal">/mo</span></p>
                    <ul className="text-zinc-500 text-xs space-y-1 text-left mb-4">
                      {plan.features.map(f => <li key={f} className="flex items-center gap-1"><Check className="h-3 w-3 text-green-400" />{f}</li>)}
                    </ul>
                    <Button variant="outline" size="sm" className="w-full border-zinc-700 text-zinc-300 hover:bg-zinc-800 text-xs">
                      <CreditCard className="h-3 w-3 mr-1" />Upgrade
                    </Button>
                  </div>
                ))}
              </div>

              <p className="text-zinc-600 text-xs text-center">Stripe integration coming soon. Contact us to upgrade.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="danger" className="mt-6">
          <Card className="bg-zinc-950 border-red-900/50">
            <CardHeader>
              <CardTitle className="text-red-400 flex items-center gap-2"><Shield className="h-5 w-5" />Danger Zone</CardTitle>
              <CardDescription className="text-zinc-500">Irreversible and destructive actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 border border-red-900/30 rounded-xl bg-red-500/5">
                <div>
                  <p className="text-white font-medium">Delete Account</p>
                  <p className="text-zinc-500 text-sm mt-0.5">Permanently delete your account and all data</p>
                </div>
                <Button variant="outline" className="border-red-900 text-red-400 hover:bg-red-500/10 gap-2">
                  <Trash2 className="h-4 w-4" />Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
