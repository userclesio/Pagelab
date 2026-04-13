import { z } from 'zod'

export const NODE_TYPES = [
  'message', 'quick_replies', 'input', 'condition', 'action',
  'image', 'video', 'delay', 'cta', 'end'
] as const

export type NodeType = typeof NODE_TYPES[number]

const messageNodeDataSchema = z.object({
  message: z.string(),
  typingDelay: z.number().default(500),
})

const quickRepliesNodeDataSchema = z.object({
  message: z.string(),
  replies: z.array(z.object({
    id: z.string(),
    text: z.string(),
    value: z.string(),
    nextNodeId: z.string().optional(),
  })),
})

const inputNodeDataSchema = z.object({
  prompt: z.string(),
  inputType: z.enum(['text', 'email', 'phone', 'number', 'name']),
  variableName: z.string(),
  placeholder: z.string().optional(),
  validation: z.object({
    required: z.boolean().default(true),
    pattern: z.string().optional(),
    minLength: z.number().optional(),
    maxLength: z.number().optional(),
  }).optional(),
})

const conditionNodeDataSchema = z.object({
  variable: z.string(),
  operator: z.enum(['equals', 'not_equals', 'contains', 'greater_than', 'less_than', 'is_set']),
  value: z.string(),
  trueBranchNodeId: z.string().optional(),
  falseBranchNodeId: z.string().optional(),
})

const actionNodeDataSchema = z.object({
  action: z.enum(['send_email', 'capture_lead', 'redirect', 'redirect_whatsapp', 'webhook', 'tag_contact']),
  config: z.record(z.string(), z.unknown()),
})

const imageNodeDataSchema = z.object({
  imageUrl: z.string(),
  alt: z.string().optional(),
  caption: z.string().optional(),
})

const videoNodeDataSchema = z.object({
  videoUrl: z.string(),
  thumbnail: z.string().optional(),
})

const delayNodeDataSchema = z.object({
  duration: z.number().default(1000),
  message: z.string().optional(),
})

const ctaNodeDataSchema = z.object({
  headline: z.string().optional(),
  buttonText: z.string(),
  buttonUrl: z.string().optional(),
  whatsappNumber: z.string().optional(),
  description: z.string().optional(),
})

const endNodeDataSchema = z.object({
  message: z.string().optional(),
  showRestart: z.boolean().default(true),
})

export const chatbotNodeSchema = z.discriminatedUnion('type', [
  z.object({
    id: z.string(),
    type: z.literal('message'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: messageNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('quick_replies'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: quickRepliesNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('input'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: inputNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('condition'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: conditionNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('action'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: actionNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('image'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: imageNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('video'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: videoNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('delay'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: delayNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('cta'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: ctaNodeDataSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal('end'),
    position: z.object({ x: z.number(), y: z.number() }),
    data: endNodeDataSchema,
  }),
])

export const chatbotEdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  sourceHandle: z.string().optional(),
  targetHandle: z.string().optional(),
  label: z.string().optional(),
  type: z.string().optional(),
})

const chatbotSettingsSchema = z.object({
  botName: z.string().default('Assistant'),
  botAvatarUrl: z.string().optional(),
  primaryColor: z.string().default('#3B82F6'),
  welcomeDelay: z.number().default(500),
  position: z.enum(['bottom-right', 'bottom-left']).default('bottom-right'),
  showTypingIndicator: z.boolean().default(true),
  persistSession: z.boolean().default(false),
  language: z.string().default('en'),
})

export const chatbotSchema = z.object({
  botName: z.string(),
  description: z.string().optional(),
  settings: chatbotSettingsSchema.optional(),
  nodes: z.array(chatbotNodeSchema).min(1),
  edges: z.array(chatbotEdgeSchema),
  metadata: z.object({
    title: z.string().optional(),
  }).optional(),
})

export type ChatbotNode = z.infer<typeof chatbotNodeSchema>
export type ChatbotEdge = z.infer<typeof chatbotEdgeSchema>
export type ChatbotJSON = z.infer<typeof chatbotSchema>
export type ChatbotSettings = z.infer<typeof chatbotSettingsSchema>
