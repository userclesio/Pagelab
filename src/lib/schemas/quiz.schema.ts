import { z } from 'zod'
import { themeSchema } from './theme.schema'

export const QUIZ_INPUT_TYPES = [
  'single_choice', 'multiple_choice', 'text_input', 'email', 'phone',
  'number', 'date', 'scale', 'boolean', 'age', 'weight', 'height'
] as const

export type QuizInputType = typeof QUIZ_INPUT_TYPES[number]

const quizOptionSchema = z.object({
  id: z.string(),
  text: z.string(),
  value: z.string(),
  imageUrl: z.string().optional(),
  icon: z.string().optional(),
  nextStepId: z.string().optional(), // for conditional logic
})

const conditionalRuleSchema = z.object({
  id: z.string(),
  questionId: z.string(),
  operator: z.enum(['equals', 'not_equals', 'contains', 'greater_than', 'less_than']),
  value: z.string(),
  nextStepId: z.string(),
})

export const quizStepSchema = z.object({
  id: z.string(),
  type: z.enum([
    'question', 'info', 'loading', 'result', 'lead_capture',
    'testimonial', 'metric', 'image', 'video'
  ]),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().optional(),
  videoUrl: z.string().optional(),
  inputType: z.enum(QUIZ_INPUT_TYPES).optional(),
  options: z.array(quizOptionSchema).optional(),
  required: z.boolean().default(false),
  conditionalRules: z.array(conditionalRuleSchema).optional(),
  defaultNextStepId: z.string().optional(),
  // For loading step
  loadingDuration: z.number().optional(),
  loadingText: z.string().optional(),
  // For lead capture
  leadFields: z.array(z.enum(['name', 'email', 'phone'])).optional(),
  // For result step
  resultTitle: z.string().optional(),
  resultDescription: z.string().optional(),
  resultCtaText: z.string().optional(),
  resultCtaUrl: z.string().optional(),
  // For metric/chart steps
  metrics: z.array(z.object({
    label: z.string(),
    value: z.number(),
    unit: z.string().optional(),
    color: z.string().optional(),
  })).optional(),
})

const quizSettingsSchema = z.object({
  showProgressBar: z.boolean().default(true),
  progressBarStyle: z.enum(['bar', 'dots', 'steps']).default('bar'),
  allowBack: z.boolean().default(true),
  animationStyle: z.enum(['slide', 'fade', 'scale']).default('slide'),
  submitLeadOnStep: z.string().optional(),
  redirectUrl: z.string().optional(),
  successMessage: z.string().optional(),
})

export const quizSchema = z.object({
  quizType: z.enum(['lead_generation', 'product_recommendation', 'assessment', 'scorecard']),
  title: z.string(),
  description: z.string().optional(),
  theme: themeSchema.optional(),
  settings: quizSettingsSchema.optional(),
  steps: z.array(quizStepSchema).min(1),
  metadata: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
  }).optional(),
})

export type QuizStep = z.infer<typeof quizStepSchema>
export type QuizJSON = z.infer<typeof quizSchema>
export type QuizSettings = z.infer<typeof quizSettingsSchema>
export type QuizOption = z.infer<typeof quizOptionSchema>
