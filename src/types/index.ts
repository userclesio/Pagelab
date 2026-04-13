export type ProjectType = 'sales_page' | 'saas_page' | 'lead_capture' | 'webinar' | 'product_page' | 'quiz' | 'chatbot'
export type ProjectStatus = 'draft' | 'published' | 'archived'
export type WorkspacePlan = 'free' | 'starter' | 'pro' | 'enterprise'
export type MemberRole = 'owner' | 'admin' | 'member' | 'viewer'

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  email: string | null
  created_at: string
  updated_at: string
}

export interface Workspace {
  id: string
  owner_id: string
  name: string
  slug: string
  plan: WorkspacePlan
  logo_url: string | null
  created_at: string
  updated_at: string
}

export interface WorkspaceMember {
  id: string
  workspace_id: string
  user_id: string
  role: MemberRole
  created_at: string
}

export interface Project {
  id: string
  workspace_id: string
  user_id: string
  type: ProjectType
  name: string
  slug: string
  status: ProjectStatus
  json_content: Record<string, unknown>
  refined_json_content: Record<string, unknown>
  theme: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface Template {
  id: string
  type: ProjectType
  name: string
  description: string | null
  category: string | null
  preview_url: string | null
  thumbnail_url: string | null
  json_content: Record<string, unknown>
  is_public: boolean
  created_at: string
  updated_at: string
}

export interface Publication {
  id: string
  project_id: string
  workspace_id: string
  slug: string
  custom_domain: string | null
  status: 'published' | 'unpublished'
  published_at: string | null
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  project_id: string
  workspace_id: string
  email: string | null
  name: string | null
  phone: string | null
  data: Record<string, unknown>
  source: string | null
  created_at: string
}

export interface AnalyticsEvent {
  id: string
  project_id: string | null
  workspace_id: string | null
  type: 'page_view' | 'click' | 'form_submit' | 'lead_capture' | 'quiz_start' | 'quiz_complete' | 'chatbot_start' | 'conversion'
  visitor_id: string | null
  session_id: string | null
  metadata: Record<string, unknown>
  created_at: string
}

export interface Subscription {
  id: string
  workspace_id: string
  stripe_subscription_id: string | null
  stripe_customer_id: string | null
  plan: WorkspacePlan
  status: 'active' | 'canceled' | 'past_due' | 'trialing'
  current_period_end: string | null
  created_at: string
  updated_at: string
}

export interface AiGeneration {
  id: string
  project_id: string | null
  workspace_id: string | null
  user_id: string | null
  type: 'page' | 'quiz' | 'chatbot'
  prompt_input: Record<string, unknown>
  openai_output: Record<string, unknown>
  claude_output: Record<string, unknown>
  status: 'pending' | 'completed' | 'failed'
  error_message: string | null
  created_at: string
}

// Analytics aggregates
export interface AnalyticsStats {
  total_views: number
  total_leads: number
  conversion_rate: number
  total_projects: number
  published_projects: number
}

// AI Generation input types
export interface PageGenerationInput {
  projectType: ProjectType
  projectName: string
  niche: string
  product: string
  targetAudience: string
  objective: string
  language: string
  tone: string
  offer: string
  price?: string
  painPoints: string
  desires: string
  mainCta: string
  visualStyle: string
  theme: string
  desiredStructure?: string
  referenceLinks?: string
  faq?: string
  testimonials?: string
}

export interface QuizGenerationInput {
  projectName: string
  quizGoal: string
  industry: string
  targetAudience: string
  numSteps: number
  language: string
  tone: string
  mainCta: string
}

export interface ChatbotGenerationInput {
  projectName: string
  botPurpose: string
  brandVoice: string
  faqTopics: string
  language: string
  mainCta: string
  whatsappNumber?: string
}
