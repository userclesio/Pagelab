import { z, ZodSchema } from 'zod'

export interface ValidationResult<T> {
  success: boolean
  data?: T
  errors?: ValidationError[]
}

export interface ValidationError {
  path: string
  message: string
}

export function validateWithSchema<T>(
  schema: ZodSchema<T>,
  data: unknown
): ValidationResult<T> {
  const result = schema.safeParse(data)

  if (result.success) {
    return { success: true, data: result.data }
  }

  const errors: ValidationError[] = result.error.issues.map(err => ({
    path: err.path.join('.'),
    message: err.message,
  }))

  return { success: false, errors }
}

export function assertValidSchema<T>(
  schema: ZodSchema<T>,
  data: unknown,
  context = 'Validation'
): T {
  const result = schema.safeParse(data)

  if (!result.success) {
    const messages = result.error.issues.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')
    throw new Error(`${context} failed: ${messages}`)
  }

  return result.data
}
