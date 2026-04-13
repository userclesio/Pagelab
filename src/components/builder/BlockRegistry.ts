import { ComponentType } from 'react'
import {
  Layout, Type, AlignLeft, Image, Video, Music, MousePointer,
  Zap, Star, Grid, CheckSquare, MessageSquare, HelpCircle,
  DollarSign, Shield, Timer, FormInput, Building2, BarChart2,
  ArrowLeftRight, ThumbsUp, Gift, Minus
} from 'lucide-react'
import { SectionType } from '@/lib/schemas/page.schema'

export interface BlockDefinition {
  type: SectionType
  label: string
  icon: ComponentType<{ className?: string }>
  category: 'layout' | 'content' | 'conversion' | 'social' | 'media'
  defaultContent: Record<string, unknown>
  defaultProps: Record<string, unknown>
}

export const BLOCK_REGISTRY: BlockDefinition[] = [
  {
    type: 'hero',
    label: 'Hero Section',
    icon: Layout,
    category: 'layout',
    defaultContent: {
      headline: 'Your Compelling Headline Goes Here',
      subheadline: 'A supporting statement that clarifies your value proposition',
      description: 'Brief description of what you offer and why it matters',
      primaryCta: { text: 'Get Started Now', url: '#' },
      secondaryCta: { text: 'Learn More', url: '#' },
    },
    defaultProps: { paddingTop: 80, paddingBottom: 80 },
  },
  {
    type: 'headline',
    label: 'Headline',
    icon: Type,
    category: 'content',
    defaultContent: { text: 'Your Attention-Grabbing Headline', level: 'h2', align: 'center' },
    defaultProps: { paddingTop: 40, paddingBottom: 20 },
  },
  {
    type: 'subheadline',
    label: 'Subheadline',
    icon: AlignLeft,
    category: 'content',
    defaultContent: { text: 'Supporting text that reinforces the main message', align: 'center' },
    defaultProps: { paddingTop: 0, paddingBottom: 40 },
  },
  {
    type: 'text',
    label: 'Text Block',
    icon: AlignLeft,
    category: 'content',
    defaultContent: { text: 'Add your content here. This is a text block where you can write paragraphs.', align: 'left' },
    defaultProps: { paddingTop: 20, paddingBottom: 20 },
  },
  {
    type: 'rich_text',
    label: 'Rich Text',
    icon: AlignLeft,
    category: 'content',
    defaultContent: { html: '<p>Add rich text content here.</p>' },
    defaultProps: { paddingTop: 20, paddingBottom: 20 },
  },
  {
    type: 'image',
    label: 'Image',
    icon: Image,
    category: 'media',
    defaultContent: { src: '', alt: 'Image description', caption: '' },
    defaultProps: { paddingTop: 20, paddingBottom: 20 },
  },
  {
    type: 'video',
    label: 'Video',
    icon: Video,
    category: 'media',
    defaultContent: { url: '', title: 'Video title', controls: true, autoplay: false },
    defaultProps: { paddingTop: 40, paddingBottom: 40 },
  },
  {
    type: 'audio',
    label: 'Audio Player',
    icon: Music,
    category: 'media',
    defaultContent: { url: '', title: 'Audio title', controls: true },
    defaultProps: { paddingTop: 20, paddingBottom: 20 },
  },
  {
    type: 'button',
    label: 'Button',
    icon: MousePointer,
    category: 'conversion',
    defaultContent: { text: 'Click Here', url: '#', variant: 'primary', size: 'lg', align: 'center' },
    defaultProps: { paddingTop: 20, paddingBottom: 20 },
  },
  {
    type: 'cta',
    label: 'CTA Section',
    icon: Zap,
    category: 'conversion',
    defaultContent: {
      headline: 'Ready to Get Started?',
      subheadline: 'Join thousands of satisfied customers',
      buttonText: 'Start Now',
      buttonUrl: '#',
      supportText: '30-day money back guarantee',
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'benefits',
    label: 'Benefits',
    icon: Star,
    category: 'content',
    defaultContent: {
      headline: 'Why Choose Us',
      items: [
        { icon: '✓', title: 'Benefit One', description: 'Description of this key benefit and value.' },
        { icon: '✓', title: 'Benefit Two', description: 'Description of this key benefit and value.' },
        { icon: '✓', title: 'Benefit Three', description: 'Description of this key benefit and value.' },
      ],
      columns: 3,
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'features',
    label: 'Features',
    icon: Grid,
    category: 'content',
    defaultContent: {
      headline: 'Everything You Need',
      items: [
        { icon: '⚡', title: 'Feature One', description: 'How this feature helps your users.' },
        { icon: '🎯', title: 'Feature Two', description: 'How this feature helps your users.' },
        { icon: '💎', title: 'Feature Three', description: 'How this feature helps your users.' },
      ],
      layout: 'grid',
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'testimonials',
    label: 'Testimonials',
    icon: MessageSquare,
    category: 'social',
    defaultContent: {
      headline: 'What Our Customers Say',
      items: [
        { id: '1', quote: 'This product changed my life. Highly recommended!', authorName: 'John Smith', authorTitle: 'CEO', authorCompany: 'Company', rating: 5 },
        { id: '2', quote: 'Amazing results in just 30 days. Worth every penny.', authorName: 'Jane Doe', authorTitle: 'Founder', authorCompany: 'Startup', rating: 5 },
      ],
      layout: 'grid',
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'faq',
    label: 'FAQ',
    icon: HelpCircle,
    category: 'content',
    defaultContent: {
      headline: 'Frequently Asked Questions',
      items: [
        { id: '1', question: 'How does this work?', answer: 'Detailed answer to the question goes here.' },
        { id: '2', question: 'What results can I expect?', answer: 'Detailed answer to the question goes here.' },
        { id: '3', question: 'Is there a guarantee?', answer: 'Yes, we offer a 30-day money back guarantee.' },
      ],
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'pricing',
    label: 'Pricing',
    icon: DollarSign,
    category: 'conversion',
    defaultContent: {
      headline: 'Simple, Transparent Pricing',
      tiers: [
        {
          id: 'basic',
          name: 'Basic',
          price: '$47',
          period: '/month',
          description: 'Perfect for getting started',
          features: ['Feature 1', 'Feature 2', 'Feature 3'],
          isPopular: false,
          ctaText: 'Get Started',
        },
        {
          id: 'pro',
          name: 'Pro',
          price: '$97',
          period: '/month',
          description: 'For growing businesses',
          features: ['Everything in Basic', 'Feature 4', 'Feature 5', 'Feature 6'],
          isPopular: true,
          ctaText: 'Get Pro',
        },
      ],
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'guarantee',
    label: 'Guarantee',
    icon: Shield,
    category: 'conversion',
    defaultContent: {
      headline: '100% Money-Back Guarantee',
      description: 'Try it risk-free for 30 days. If you are not completely satisfied, we will refund your money.',
      duration: '30 days',
      badgeText: 'Risk-Free',
    },
    defaultProps: { paddingTop: 40, paddingBottom: 40 },
  },
  {
    type: 'countdown',
    label: 'Countdown Timer',
    icon: Timer,
    category: 'conversion',
    defaultContent: {
      headline: 'This Offer Expires In:',
      showDays: true,
      showHours: true,
      showMinutes: true,
      showSeconds: true,
      expiredText: 'Offer has expired',
    },
    defaultProps: { paddingTop: 30, paddingBottom: 30 },
  },
  {
    type: 'form',
    label: 'Lead Form',
    icon: FormInput,
    category: 'conversion',
    defaultContent: {
      headline: 'Get Instant Access',
      fields: [
        { id: 'name', type: 'text', label: 'Full Name', placeholder: 'John Smith', required: true },
        { id: 'email', type: 'email', label: 'Email Address', placeholder: 'you@example.com', required: true },
      ],
      submitText: 'Get Access Now',
      successMessage: 'Thank you! Check your email.',
    },
    defaultProps: { paddingTop: 40, paddingBottom: 40 },
  },
  {
    type: 'logos',
    label: 'Logo Grid',
    icon: Building2,
    category: 'social',
    defaultContent: {
      headline: 'As Seen In',
      items: [
        { id: '1', imageUrl: '', alt: 'Company 1' },
        { id: '2', imageUrl: '', alt: 'Company 2' },
        { id: '3', imageUrl: '', alt: 'Company 3' },
      ],
    },
    defaultProps: { paddingTop: 40, paddingBottom: 40 },
  },
  {
    type: 'stats',
    label: 'Stats',
    icon: BarChart2,
    category: 'social',
    defaultContent: {
      headline: 'Our Results',
      items: [
        { id: '1', value: '10,000+', label: 'Happy Customers' },
        { id: '2', value: '$2M+', label: 'Revenue Generated' },
        { id: '3', value: '98%', label: 'Satisfaction Rate' },
      ],
    },
    defaultProps: { paddingTop: 40, paddingBottom: 40 },
  },
  {
    type: 'comparison',
    label: 'Comparison',
    icon: ArrowLeftRight,
    category: 'content',
    defaultContent: {
      headline: 'Why We are Better',
      ourProductName: 'Our Product',
      competitorName: 'Competitor',
      rows: [
        { id: '1', feature: 'Key Feature 1', ourProduct: true, competitor: false },
        { id: '2', feature: 'Key Feature 2', ourProduct: true, competitor: false },
        { id: '3', feature: 'Support', ourProduct: '24/7', competitor: 'Business hours' },
      ],
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'social_proof',
    label: 'Social Proof',
    icon: ThumbsUp,
    category: 'social',
    defaultContent: {
      headline: 'Join Thousands of Happy Users',
      items: [
        { id: '1', text: 'Great product! Really helped my business.', platform: 'Twitter', name: '@johnsmith' },
        { id: '2', text: 'Best investment I made this year.', platform: 'LinkedIn', name: 'Jane D.' },
      ],
    },
    defaultProps: { paddingTop: 40, paddingBottom: 40 },
  },
  {
    type: 'offer_box',
    label: 'Offer Box',
    icon: Gift,
    category: 'conversion',
    defaultContent: {
      headline: 'Special Offer',
      subheadline: 'Limited time only',
      price: '$97',
      originalPrice: '$297',
      savingsText: 'Save 67% Today',
      items: ['Bonus 1: Value Item', 'Bonus 2: Value Item', 'Bonus 3: Value Item'],
      ctaText: 'Get This Deal Now',
      guarantee: '30-day money back guarantee',
      urgencyText: 'Only 48 hours left at this price',
    },
    defaultProps: { paddingTop: 60, paddingBottom: 60 },
  },
  {
    type: 'divider',
    label: 'Divider',
    icon: Minus,
    category: 'layout',
    defaultContent: { style: 'line', color: '#27272A', thickness: 1 },
    defaultProps: { paddingTop: 20, paddingBottom: 20 },
  },
  {
    type: 'spacer',
    label: 'Spacer',
    icon: AlignLeft,
    category: 'layout',
    defaultContent: { height: 40 },
    defaultProps: {},
  },
]

export function getBlockDefinition(type: SectionType): BlockDefinition | undefined {
  return BLOCK_REGISTRY.find(b => b.type === type)
}

export function getBlocksByCategory(category: BlockDefinition['category']): BlockDefinition[] {
  return BLOCK_REGISTRY.filter(b => b.category === category)
}

export function createDefaultSection(type: SectionType): {
  id: string
  type: SectionType
  props: Record<string, unknown>
  content: Record<string, unknown>
} {
  const def = getBlockDefinition(type)
  if (!def) throw new Error(`Unknown block type: ${type}`)

  return {
    id: `section-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    type,
    props: { ...def.defaultProps },
    content: { ...def.defaultContent },
  }
}
