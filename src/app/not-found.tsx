import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FileQuestion } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-center px-4">
      <div>
        <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-6">
          <FileQuestion className="w-10 h-10 text-zinc-600" />
        </div>
        <h1 className="text-5xl font-bold text-white mb-2">404</h1>
        <p className="text-zinc-400 text-lg mb-8">Page not found</p>
        <Link href="/">
          <Button className="bg-blue-600 hover:bg-blue-500 text-white">Go home</Button>
        </Link>
      </div>
    </div>
  )
}
