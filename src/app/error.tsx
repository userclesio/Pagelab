'use client'

import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-center px-4">
      <div>
        <div className="w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-red-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Something went wrong</h1>
        <p className="text-zinc-400 mb-2">{error.message}</p>
        <p className="text-zinc-600 text-sm mb-8">Please try again or contact support.</p>
        <Button onClick={reset} className="bg-blue-600 hover:bg-blue-500 text-white">Try again</Button>
      </div>
    </div>
  )
}
