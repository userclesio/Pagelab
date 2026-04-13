'use client'

import { useEffect, useRef } from 'react'
import { useDebounce } from './useDebounce'
import { PageJSON } from '@/lib/schemas/page.schema'

interface UseAutoSaveOptions {
  projectId: string
  data: PageJSON
  isDirty: boolean
  onSaved?: () => void
  delay?: number
}

export function useAutoSave({ projectId, data, isDirty, onSaved, delay = 2000 }: UseAutoSaveOptions) {
  const debouncedData = useDebounce(data, delay)
  const lastSavedRef = useRef<string>('')
  const isMounted = useRef(true)

  useEffect(() => {
    isMounted.current = true
    return () => { isMounted.current = false }
  }, [])

  useEffect(() => {
    if (!isDirty) return

    const serialized = JSON.stringify(debouncedData)
    if (serialized === lastSavedRef.current) return

    async function save() {
      try {
        const response = await fetch(`/api/projects/${projectId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refined_json_content: debouncedData }),
        })

        if (response.ok && isMounted.current) {
          lastSavedRef.current = serialized
          onSaved?.()
        }
      } catch (error) {
        console.error('[AutoSave] Failed to save:', error)
      }
    }

    save()
  }, [debouncedData, isDirty, projectId, onSaved])
}
