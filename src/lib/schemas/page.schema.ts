import { z } from 'zod'
import { themeSchema } from './theme.schema'

// ==========================================
// BLOCK CONTENT SCHEMAS
// ==========================================

const heroContentSchema = z.object({
  headline: z.string(),
  subheadline: z.string().optional(),
  description: z.string().optional(),
  primaryCta: z.object({
    text: z.string(),
    url: z.string().optional(),
  }).optional(),
  secondaryCta: z.object({
    text: z.string(),
    url: z.string().optional(),
  }).optional(),
  imageUrl: z.string().optional(),
  videoUrl: z.string().optional(),
  badge: z.string().optional(),
})

const headlineContentSchema = z.object({
  text: z.string(),
  level: z.enum(['h1', 'h2', 'h3', 'h4']).default('h2'),
  align: z.enum(['left', 'center', 'right']).default('center'),
})

const subheadlineContentSchema = z.object({
  text: z.string(),
  align: z.enum(['left', 'center', 'right']).default('center'),
})

const textContentSchema = z.object({
  text: z.string(),
  align: z.enum(['left', 'center', 'right']).default('left'),
})

const richTextContentSchema = z.object({
  html: z.string(),
})

const imageContentSchema = z.object({
  src: z.string(),
  alt: z.string().optional(),
  caption: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
})

const videoContentSchema = z.object({
  url: z.string(),
  thumbnail: z.string().optional(),
  autoplay: z.boolean().default(false),
  controls: z.boolean().default(true),
  title: z.string().optional(),
})

const audioContentSchema = z.object({
  url: z.string(),
  title: z.string().optional(),
  controls: z.boolean().default(true),
})

const buttonContentSchema = z.object({
  text: z.string(),
  url: z.string().optional(),
  variant: z.enum(['primary', 'secondary', 'outline', 'ghost']).default('primary'),
  size: z.enum(['sm', 'md', 'lg', 'xl']).default('lg'),
  align: z.enum(['left', 'center', 'right', 'full']).default('center'),
  icon: z.string().optional(),
})

const ctaContentSchema = z.object({
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  buttonText: z.string(),
  buttonUrl: z.string().optional(),
  supportText: z.string().optional(),
})

const benefitItemSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
})

const benefitsContentSchema = z.object({
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  items: z.array(benefitItemSchema),
  columns: z.number().min(1).max(4).default(3),
})

const featureItemSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
  imageUrl: z.string().optional(),
})

const featuresContentSchema = z.object({
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  items: z.array(featureItemSchema),
  layout: z.enum(['grid', 'list', 'alternating']).default('grid'),
})

const testimonialItemSchema = z.object({
  id: z.string(),
  quote: z.string(),
  authorName: z.string(),
  authorTitle: z.string().optional(),
  authorCompany: z.string().optional(),
  avatarUrl: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
})

const testimonialsContentSchema = z.object({
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  items: z.array(testimonialItemSchema),
  layout: z.enum(['grid', 'carousel', 'list']).default('grid'),
})

const faqItemSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
})

const faqContentSchema = z.object({
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  items: z.array(faqItemSchema),
})

const pricingTierSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.string(),
  period: z.string().optional(),
  description: z.string().optional(),
  features: z.array(z.string()),
  isPopular: z.boolean().default(false),
  ctaText: z.string(),
  ctaUrl: z.string().optional(),
})

const pricingContentSchema = z.object({
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  tiers: z.array(pricingTierSchema),
})

const guaranteeContentSchema = z.object({
  headline: z.string(),
  description: z.string(),
  duration: z.string().optional(),
  iconUrl: z.string().optional(),
  badgeText: z.string().optional(),
})

const countdownContentSchema = z.object({
  headline: z.string().optional(),
  targetDate: z.string().optional(),
  duration: z.number().optional(),
  showDays: z.boolean().default(true),
  showHours: z.boolean().default(true),
  showMinutes: z.boolean().default(true),
  showSeconds: z.boolean().default(true),
  expiredText: z.string().optional(),
})

const formFieldSchema = z.object({
  id: z.string(),
  type: z.enum(['text', 'email', 'phone', 'number', 'textarea', 'select', 'checkbox', 'radio']),
  label: z.string(),
  placeholder: z.string().optional(),
  required: z.boolean().default(false),
  options: z.array(z.string()).optional(),
})

const formContentSchema = z.object({
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  fields: z.array(formFieldSchema),
  submitText: z.string().default('Submit'),
  successMessage: z.string().optional(),
  redirectUrl: z.string().optional(),
})

const logoItemSchema = z.object({
  id: z.string(),
  imageUrl: z.string(),
  alt: z.string().optional(),
  url: z.string().optional(),
})

const logosContentSchema = z.object({
  headline: z.string().optional(),
  items: z.array(logoItemSchema),
})

const statItemSchema = z.object({
  id: z.string(),
  value: z.string(),
  label: z.string(),
  description: z.string().optional(),
  icon: z.string().optional(),
})

const statsContentSchema = z.object({
  headline: z.string().optional(),
  items: z.array(statItemSchema),
})

const comparisonRowSchema = z.object({
  id: z.string(),
  feature: z.string(),
  ourProduct: z.union([z.boolean(), z.string()]),
  competitor: z.union([z.boolean(), z.string()]),
})

const comparisonContentSchema = z.object({
  headline: z.string().optional(),
  ourProductName: z.string().default('Our Product'),
  competitorName: z.string().default('Competitor'),
  rows: z.array(comparisonRowSchema),
})

const socialProofContentSchema = z.object({
  headline: z.string().optional(),
  items: z.array(z.object({
    id: z.string(),
    text: z.string(),
    platform: z.string().optional(),
    avatarUrl: z.string().optional(),
    name: z.string().optional(),
  })),
})

const offerBoxContentSchema = z.object({
  headline: z.string(),
  subheadline: z.string().optional(),
  price: z.string(),
  originalPrice: z.string().optional(),
  savingsText: z.string().optional(),
  items: z.array(z.string()),
  ctaText: z.string(),
  ctaUrl: z.string().optional(),
  guarantee: z.string().optional(),
  urgencyText: z.string().optional(),
})

const dividerContentSchema = z.object({
  style: z.enum(['line', 'dots', 'wave', 'zigzag', 'none']).default('line'),
  color: z.string().optional(),
  thickness: z.number().optional(),
})

const spacerContentSchema = z.object({
  height: z.number().default(40),
})

// ==========================================
// SECTION TYPE CONTENT MAP
// ==========================================

export const SECTION_TYPES = [
  'hero', 'headline', 'subheadline', 'text', 'rich_text', 'image', 'video',
  'audio', 'button', 'cta', 'benefits', 'features', 'testimonials', 'faq',
  'pricing', 'guarantee', 'countdown', 'form', 'logos', 'stats',
  'comparison', 'social_proof', 'offer_box', 'divider', 'spacer'
] as const

export type SectionType = typeof SECTION_TYPES[number]

const sectionPropsSchema = z.object({
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  paddingTop: z.number().optional(),
  paddingBottom: z.number().optional(),
  paddingLeft: z.number().optional(),
  paddingRight: z.number().optional(),
  maxWidth: z.string().optional(),
  align: z.enum(['left', 'center', 'right']).optional(),
  hidden: z.boolean().optional(),
  customCss: z.string().optional(),
})

export const sectionSchema = z.discriminatedUnion('type', [
  z.object({ id: z.string(), type: z.literal('hero'), props: sectionPropsSchema.optional(), content: heroContentSchema }),
  z.object({ id: z.string(), type: z.literal('headline'), props: sectionPropsSchema.optional(), content: headlineContentSchema }),
  z.object({ id: z.string(), type: z.literal('subheadline'), props: sectionPropsSchema.optional(), content: subheadlineContentSchema }),
  z.object({ id: z.string(), type: z.literal('text'), props: sectionPropsSchema.optional(), content: textContentSchema }),
  z.object({ id: z.string(), type: z.literal('rich_text'), props: sectionPropsSchema.optional(), content: richTextContentSchema }),
  z.object({ id: z.string(), type: z.literal('image'), props: sectionPropsSchema.optional(), content: imageContentSchema }),
  z.object({ id: z.string(), type: z.literal('video'), props: sectionPropsSchema.optional(), content: videoContentSchema }),
  z.object({ id: z.string(), type: z.literal('audio'), props: sectionPropsSchema.optional(), content: audioContentSchema }),
  z.object({ id: z.string(), type: z.literal('button'), props: sectionPropsSchema.optional(), content: buttonContentSchema }),
  z.object({ id: z.string(), type: z.literal('cta'), props: sectionPropsSchema.optional(), content: ctaContentSchema }),
  z.object({ id: z.string(), type: z.literal('benefits'), props: sectionPropsSchema.optional(), content: benefitsContentSchema }),
  z.object({ id: z.string(), type: z.literal('features'), props: sectionPropsSchema.optional(), content: featuresContentSchema }),
  z.object({ id: z.string(), type: z.literal('testimonials'), props: sectionPropsSchema.optional(), content: testimonialsContentSchema }),
  z.object({ id: z.string(), type: z.literal('faq'), props: sectionPropsSchema.optional(), content: faqContentSchema }),
  z.object({ id: z.string(), type: z.literal('pricing'), props: sectionPropsSchema.optional(), content: pricingContentSchema }),
  z.object({ id: z.string(), type: z.literal('guarantee'), props: sectionPropsSchema.optional(), content: guaranteeContentSchema }),
  z.object({ id: z.string(), type: z.literal('countdown'), props: sectionPropsSchema.optional(), content: countdownContentSchema }),
  z.object({ id: z.string(), type: z.literal('form'), props: sectionPropsSchema.optional(), content: formContentSchema }),
  z.object({ id: z.string(), type: z.literal('logos'), props: sectionPropsSchema.optional(), content: logosContentSchema }),
  z.object({ id: z.string(), type: z.literal('stats'), props: sectionPropsSchema.optional(), content: statsContentSchema }),
  z.object({ id: z.string(), type: z.literal('comparison'), props: sectionPropsSchema.optional(), content: comparisonContentSchema }),
  z.object({ id: z.string(), type: z.literal('social_proof'), props: sectionPropsSchema.optional(), content: socialProofContentSchema }),
  z.object({ id: z.string(), type: z.literal('offer_box'), props: sectionPropsSchema.optional(), content: offerBoxContentSchema }),
  z.object({ id: z.string(), type: z.literal('divider'), props: sectionPropsSchema.optional(), content: dividerContentSchema }),
  z.object({ id: z.string(), type: z.literal('spacer'), props: sectionPropsSchema.optional(), content: spacerContentSchema }),
])

export const pageSchema = z.object({
  projectType: z.enum(['sales_page', 'saas_page', 'lead_capture', 'webinar', 'product_page']),
  pageVariant: z.string().default('default'),
  theme: themeSchema.optional(),
  sections: z.array(sectionSchema),
  metadata: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
  }).optional(),
})

export type Section = z.infer<typeof sectionSchema>
export type PageJSON = z.infer<typeof pageSchema>
export type SectionProps = z.infer<typeof sectionPropsSchema>
