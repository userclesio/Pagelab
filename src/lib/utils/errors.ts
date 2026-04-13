import { NextResponse } from 'next/server'
import { ZodError } from 'zod'

export interface ApiError {
  error: string
  code: string
  details?: unknown
}

export function createApiError(
  message: string,
  code: string,
  status: number,
  details?: unknown
): NextResponse<ApiError> {
  return NextResponse.json(
    { error: message, code, details },
    { status }
  )
}

export function handleApiError(error: unknown): NextResponse<ApiError> {
  console.error('[API Error]', error)

  if (error instanceof ZodError) {
    return createApiError(
      'Validation error',
      'VALIDATION_ERROR',
      422,
      error.issues
    )
  }

  if (error instanceof Error) {
    // Don't expose internal error messages in production
    const message = process.env.NODE_ENV === 'development'
      ? error.message
      : 'An internal error occurred'

    return createApiError(message, 'INTERNAL_ERROR', 500)
  }

  return createApiError('An unexpected error occurred', 'UNKNOWN_ERROR', 500)
}

export function createUnauthorizedError() {
  return createApiError('Unauthorized', 'UNAUTHORIZED', 401)
}

export function createNotFoundError(resource = 'Resource') {
  return createApiError(`${resource} not found`, 'NOT_FOUND', 404)
}

export function createBadRequestError(message: string, details?: unknown) {
  return createApiError(message, 'BAD_REQUEST', 400, details)
}
