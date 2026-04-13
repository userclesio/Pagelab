'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  FileText, ListChecks, MessageSquare, Globe, Zap,
  Video, Package, ArrowLeft, ArrowRight, Wand2,
  Layout
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ProjectType } from '@/types'
import { createClient } from '@/lib/supabase/client'

interface CreateProjectWizardProps {
  initialType?: ProjectType | null
  onClose: () => void
  onSuccess: (projectId: string) => void
}

const projectTypes = [
  { type: 'sales_page' as ProjectType, label: 'Sales Page', icon: FileText, desc: 'High-converting direct response', color: 'blue' },
  { type: 'saas_page' as ProjectType, label: 'SaaS Page', icon: Globe, desc: 'Software product landing page', color: 'purple' },
  { type: 'lead_capture' as ProjectType, label: 'Lead Capture', icon: Zap, desc: 'Capture emails and leads', color: 'green' },
  { type: 'webinar' as ProjectType, label: 'Webinar Page', icon: Video, desc: 'Webinar registration page', color: 'yellow' },
  { type: 'product_page' as ProjectType, label: 'Product Page', icon: Package, desc: 'Showcase your product', color: 'orange' },
  { type: 'quiz' as ProjectType, label: 'Quiz', icon: ListChecks, desc: 'Interactive lead generation quiz', color: 'pink' },
  { type: 'chatbot' as ProjectType, label: 'Chatbot', icon: MessageSquare, desc: 'Sales and support chatbot', color: 'cyan' },
]

const colorMap: Record<string, string> = {
  blue: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
  purple: 'border-purple-500/50 bg-purple-500/10 text-purple-400',
  green: 'border-green-500/50 bg-green-500/10 text-green-400',
  yellow: 'border-yellow-500/50 bg-yellow-500/10 text-yellow-400',
  orange: 'border-orange-500/50 bg-orange-500/10 text-orange-400',
  pink: 'border-pink-500/50 bg-pink-500/10 text-pink-400',
  cyan: 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400',
}

export function CreateProjectWizard({ initialType, onClose, onSuccess }: CreateProjectWizardProps) {
  const router = useRouter()
  const [step, setStep] = useState<'type' | 'method' | 'blank' | 'ai'>(initialType ? 'method' : 'type')
  const [selectedType, setSelectedType] = useState<ProjectType | null>(initialType || null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Blank form
  const [projectName, setProjectName] = useState('')

  // AI form fields
  const [aiForm, setAiForm] = useState({
    projectName: '',
    niche: '',
    product: '',
    targetAudience: '',
    objective: '',
    language: 'en',
    tone: 'professional',
    offer: '',
    price: '',
    painPoints: '',
    desires: '',
    mainCta: '',
    visualStyle: 'modern dark',
    // Quiz-specific
    quizGoal: '',
    industry: '',
    numSteps: '5',
    // Chatbot-specific
    botPurpose: '',
    brandVoice: 'friendly and professional',
    faqTopics: '',
  })

  async function getWorkspaceId(): Promise<string | null> {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data: workspace } = await supabase
      .from('workspaces')
      .select('id')
      .eq('owner_id', user.id)
      .single()

    return workspace?.id || null
  }

  async function handleCreateBlank() {
    if (!projectName.trim() || !selectedType) return
    setLoading(true)
    setError(null)

    try {
      const workspaceId = await getWorkspaceId()
      if (!workspaceId) throw new Error('No workspace found')

      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workspaceId, type: selectedType, name: projectName }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to create project')

      const editorPath = selectedType === 'quiz'
        ? `/editor/${data.project.id}/quiz`
        : selectedType === 'chatbot'
        ? `/editor/${data.project.id}/chatbot`
        : `/editor/${data.project.id}/page`

      onSuccess(data.project.id)
      router.push(editorPath)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  async function handleGenerateWithAI() {
    if (!selectedType) return
    setLoading(true)
    setError(null)

    try {
      const workspaceId = await getWorkspaceId()
      if (!workspaceId) throw new Error('No workspace found')

      let endpoint = '/api/ai/generate-page'
      let body: Record<string, unknown> = {
        workspaceId,
        projectType: selectedType,
        projectName: aiForm.projectName,
        niche: aiForm.niche,
        product: aiForm.product,
        targetAudience: aiForm.targetAudience,
        objective: aiForm.objective,
        language: aiForm.language,
        tone: aiForm.tone,
        offer: aiForm.offer,
        price: aiForm.price,
        painPoints: aiForm.painPoints,
        desires: aiForm.desires,
        mainCta: aiForm.mainCta,
        visualStyle: aiForm.visualStyle,
      }

      if (selectedType === 'quiz') {
        endpoint = '/api/ai/generate-quiz'
        body = {
          workspaceId,
          projectName: aiForm.projectName,
          quizGoal: aiForm.quizGoal,
          industry: aiForm.industry,
          targetAudience: aiForm.targetAudience,
          numSteps: parseInt(aiForm.numSteps),
          language: aiForm.language,
          tone: aiForm.tone,
          mainCta: aiForm.mainCta,
        }
      } else if (selectedType === 'chatbot') {
        endpoint = '/api/ai/generate-chatbot'
        body = {
          workspaceId,
          projectName: aiForm.projectName,
          botPurpose: aiForm.botPurpose,
          brandVoice: aiForm.brandVoice,
          faqTopics: aiForm.faqTopics,
          language: aiForm.language,
          mainCta: aiForm.mainCta,
        }
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'AI generation failed')

      const editorPath = selectedType === 'quiz'
        ? `/editor/${data.project.id}/quiz`
        : selectedType === 'chatbot'
        ? `/editor/${data.project.id}/chatbot`
        : `/editor/${data.project.id}/page`

      onSuccess(data.project.id)
      router.push(editorPath)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setLoading(false)
    }
  }

  const selectedTypeConfig = selectedType ? projectTypes.find(t => t.type === selectedType) : null

  if (loading) {
    return (
      <Dialog open onOpenChange={onClose}>
        <DialogContent className="bg-zinc-950 border-zinc-800 max-w-md">
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Wand2 className="w-8 h-8 text-blue-400 animate-pulse" />
            </div>
            <div className="text-center">
              <h3 className="text-white font-semibold text-lg">Generating with AI</h3>
              <p className="text-zinc-400 text-sm mt-1">This may take 15-30 seconds...</p>
            </div>
            <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse" style={{ width: '60%' }} />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="bg-zinc-950 border-zinc-800 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white text-xl font-bold">
            {step === 'type' && 'Choose project type'}
            {step === 'method' && `Create ${selectedTypeConfig?.label || 'project'}`}
            {step === 'blank' && 'Name your project'}
            {step === 'ai' && 'Generate with AI'}
          </DialogTitle>
        </DialogHeader>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Step: Type selection */}
        {step === 'type' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-2">
            {projectTypes.map(({ type, label, icon: Icon, desc, color }) => (
              <button
                key={type}
                onClick={() => { setSelectedType(type); setStep('method') }}
                className="p-4 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900 text-left transition-all hover:bg-zinc-800 group"
              >
                <div className={cn('w-10 h-10 rounded-lg border flex items-center justify-center mb-3', colorMap[color])}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-white font-semibold text-sm">{label}</p>
                <p className="text-zinc-500 text-xs mt-1 leading-relaxed">{desc}</p>
              </button>
            ))}
          </div>
        )}

        {/* Step: Method selection */}
        {step === 'method' && (
          <div className="space-y-3 py-2">
            <button
              onClick={() => setStep('ai')}
              className="w-full p-4 rounded-xl border border-blue-500/30 hover:border-blue-500/60 bg-blue-500/5 hover:bg-blue-500/10 text-left transition-all flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                <Wand2 className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-white font-semibold">Generate with AI</p>
                <p className="text-zinc-400 text-sm mt-0.5">Answer a few questions and let AI build your project</p>
                <span className="inline-block mt-2 text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30">Recommended</span>
              </div>
            </button>

            <button
              onClick={() => setStep('blank')}
              className="w-full p-4 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900 hover:bg-zinc-800 text-left transition-all flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0">
                <Layout className="h-5 w-5 text-zinc-400" />
              </div>
              <div>
                <p className="text-white font-semibold">Start from scratch</p>
                <p className="text-zinc-400 text-sm mt-0.5">Begin with a blank canvas and build your own</p>
              </div>
            </button>

            <div className="flex justify-start pt-2">
              <Button
                variant="ghost"
                onClick={() => setStep('type')}
                className="text-zinc-400 hover:text-white gap-1"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </div>
          </div>
        )}

        {/* Step: Blank project */}
        {step === 'blank' && (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label className="text-zinc-300">Project name</Label>
              <Input
                placeholder="e.g. My Awesome Sales Page"
                value={projectName}
                onChange={e => setProjectName(e.target.value)}
                className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                autoFocus
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="ghost"
                onClick={() => setStep('method')}
                className="text-zinc-400 hover:text-white gap-1"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={handleCreateBlank}
                disabled={!projectName.trim()}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white"
              >
                Create Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step: AI generation */}
        {step === 'ai' && (
          <div className="space-y-4 py-2">
            {/* Common fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Project name *</Label>
                <Input
                  placeholder="My Amazing Page"
                  value={aiForm.projectName}
                  onChange={e => setAiForm(p => ({ ...p, projectName: e.target.value }))}
                  className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">Language</Label>
                <Select value={aiForm.language} onValueChange={v => { if (v) setAiForm(p => ({ ...p, language: v })) }}>
                  <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-700">
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="pt">Portuguese</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Page-specific fields */}
            {selectedType !== 'quiz' && selectedType !== 'chatbot' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Niche/Industry *</Label>
                    <Input
                      placeholder="e.g. Digital Marketing"
                      value={aiForm.niche}
                      onChange={e => setAiForm(p => ({ ...p, niche: e.target.value }))}
                      className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Product/Service *</Label>
                    <Input
                      placeholder="e.g. Online Course"
                      value={aiForm.product}
                      onChange={e => setAiForm(p => ({ ...p, product: e.target.value }))}
                      className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Target audience *</Label>
                  <Input
                    placeholder="e.g. Entrepreneurs 25-45 who want to scale their business"
                    value={aiForm.targetAudience}
                    onChange={e => setAiForm(p => ({ ...p, targetAudience: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Main offer *</Label>
                    <Input
                      placeholder="What are you selling?"
                      value={aiForm.offer}
                      onChange={e => setAiForm(p => ({ ...p, offer: e.target.value }))}
                      className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Price (optional)</Label>
                    <Input
                      placeholder="e.g. $997"
                      value={aiForm.price}
                      onChange={e => setAiForm(p => ({ ...p, price: e.target.value }))}
                      className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Pain points *</Label>
                  <Textarea
                    placeholder="What problems does your audience face?"
                    value={aiForm.painPoints}
                    onChange={e => setAiForm(p => ({ ...p, painPoints: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600 resize-none"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Main CTA *</Label>
                  <Input
                    placeholder="e.g. Get Instant Access"
                    value={aiForm.mainCta}
                    onChange={e => setAiForm(p => ({ ...p, mainCta: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                  />
                </div>
              </>
            )}

            {/* Quiz-specific fields */}
            {selectedType === 'quiz' && (
              <>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Quiz goal *</Label>
                  <Input
                    placeholder="e.g. Qualify leads for my coaching program"
                    value={aiForm.quizGoal}
                    onChange={e => setAiForm(p => ({ ...p, quizGoal: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Industry *</Label>
                    <Input
                      placeholder="e.g. Health & Wellness"
                      value={aiForm.industry}
                      onChange={e => setAiForm(p => ({ ...p, industry: e.target.value }))}
                      className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Number of questions</Label>
                    <Select value={aiForm.numSteps} onValueChange={v => { if (v) setAiForm(p => ({ ...p, numSteps: v })) }}>
                      <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-700">
                        {[3,4,5,6,7,8].map(n => (
                          <SelectItem key={n} value={String(n)}>{n} questions</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Target audience *</Label>
                  <Input
                    placeholder="Who is this quiz for?"
                    value={aiForm.targetAudience}
                    onChange={e => setAiForm(p => ({ ...p, targetAudience: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Main CTA *</Label>
                  <Input
                    placeholder="e.g. Get your personalized plan"
                    value={aiForm.mainCta}
                    onChange={e => setAiForm(p => ({ ...p, mainCta: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                  />
                </div>
              </>
            )}

            {/* Chatbot-specific fields */}
            {selectedType === 'chatbot' && (
              <>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Bot purpose *</Label>
                  <Input
                    placeholder="e.g. Qualify leads and schedule sales calls"
                    value={aiForm.botPurpose}
                    onChange={e => setAiForm(p => ({ ...p, botPurpose: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">FAQ topics *</Label>
                  <Textarea
                    placeholder="List common questions your visitors ask..."
                    value={aiForm.faqTopics}
                    onChange={e => setAiForm(p => ({ ...p, faqTopics: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600 resize-none"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Main CTA *</Label>
                  <Input
                    placeholder="e.g. Book a free call"
                    value={aiForm.mainCta}
                    onChange={e => setAiForm(p => ({ ...p, mainCta: e.target.value }))}
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
                  />
                </div>
              </>
            )}

            <div className="flex gap-3 pt-2">
              <Button
                variant="ghost"
                onClick={() => setStep('method')}
                className="text-zinc-400 hover:text-white gap-1"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={handleGenerateWithAI}
                disabled={!aiForm.projectName.trim()}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold gap-2"
              >
                <Wand2 className="h-4 w-4" />
                Generate with AI
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
