import { PageJSON } from '@/lib/schemas/page.schema'
import { HeroBlock } from './blocks/HeroBlock'
import { HeadlineBlock } from './blocks/HeadlineBlock'
import { SubheadlineBlock } from './blocks/SubheadlineBlock'
import { TextBlock } from './blocks/TextBlock'
import { RichTextBlock } from './blocks/RichTextBlock'
import { ImageBlock } from './blocks/ImageBlock'
import { VideoBlock } from './blocks/VideoBlock'
import { AudioBlock } from './blocks/AudioBlock'
import { ButtonBlock } from './blocks/ButtonBlock'
import { CTABlock } from './blocks/CTABlock'
import { BenefitsBlock } from './blocks/BenefitsBlock'
import { FeaturesBlock } from './blocks/FeaturesBlock'
import { TestimonialsBlock } from './blocks/TestimonialsBlock'
import { FAQBlock } from './blocks/FAQBlock'
import { PricingBlock } from './blocks/PricingBlock'
import { GuaranteeBlock } from './blocks/GuaranteeBlock'
import { CountdownBlock } from './blocks/CountdownBlock'
import { FormBlock } from './blocks/FormBlock'
import { LogosBlock } from './blocks/LogosBlock'
import { StatsBlock } from './blocks/StatsBlock'
import { ComparisonBlock } from './blocks/ComparisonBlock'
import { SocialProofBlock } from './blocks/SocialProofBlock'
import { OfferBoxBlock } from './blocks/OfferBoxBlock'
import { DividerBlock } from './blocks/DividerBlock'
import { SpacerBlock } from './blocks/SpacerBlock'
import { ComponentType } from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const BLOCK_COMPONENTS: Record<string, ComponentType<any>> = {
  hero: HeroBlock,
  headline: HeadlineBlock,
  subheadline: SubheadlineBlock,
  text: TextBlock,
  rich_text: RichTextBlock,
  image: ImageBlock,
  video: VideoBlock,
  audio: AudioBlock,
  button: ButtonBlock,
  cta: CTABlock,
  benefits: BenefitsBlock,
  features: FeaturesBlock,
  testimonials: TestimonialsBlock,
  faq: FAQBlock,
  pricing: PricingBlock,
  guarantee: GuaranteeBlock,
  countdown: CountdownBlock,
  form: FormBlock,
  logos: LogosBlock,
  stats: StatsBlock,
  comparison: ComparisonBlock,
  social_proof: SocialProofBlock,
  offer_box: OfferBoxBlock,
  divider: DividerBlock,
  spacer: SpacerBlock,
}

interface PageRendererProps {
  page: PageJSON
  className?: string
}

export function PageRenderer({ page, className }: PageRendererProps) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: page.theme?.colors?.background || '#0A0A0A',
        color: page.theme?.colors?.text || '#FFFFFF',
        fontFamily: page.theme?.fonts?.body?.family || 'Inter, sans-serif',
      }}
    >
      {page.sections.map(section => {
        const Component = BLOCK_COMPONENTS[section.type]
        if (!Component) return null
        return (
          <Component
            key={section.id}
            content={section.content}
            props={section.props}
          />
        )
      })}
    </div>
  )
}
