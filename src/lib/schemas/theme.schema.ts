import { z } from 'zod'

export const fontSchema = z.object({
  family: z.string().default('Inter'),
  size: z.string().optional(),
  weight: z.union([z.string(), z.number()]).optional(),
})

export const colorPaletteSchema = z.object({
  primary: z.string().default('#3B82F6'),
  secondary: z.string().default('#8B5CF6'),
  background: z.string().default('#0A0A0A'),
  surface: z.string().default('#111111'),
  text: z.string().default('#FFFFFF'),
  textMuted: z.string().default('#A1A1AA'),
  border: z.string().default('#27272A'),
  accent: z.string().default('#3B82F6'),
})

export const spacingSchema = z.object({
  containerMaxWidth: z.string().default('1200px'),
  sectionPadding: z.string().default('80px'),
  blockGap: z.string().default('32px'),
})

export const themeSchema = z.object({
  mode: z.enum(['dark', 'light']).default('dark'),
  colors: colorPaletteSchema.optional(),
  fonts: z.object({
    heading: fontSchema.optional(),
    body: fontSchema.optional(),
  }).optional(),
  spacing: spacingSchema.optional(),
  borderRadius: z.string().default('8px'),
})

export type Theme = z.infer<typeof themeSchema>
export type ColorPalette = z.infer<typeof colorPaletteSchema>
