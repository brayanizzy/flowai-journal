'use client'

import { useSession } from 'next-auth/react'
import { Bell, User } from 'lucide-react'

export default function Header() {
  const { data: session } = useSession()

  return (
    <header className="bg-white border-b border-primary-200 shadow-sm">
      <div className="px-8 py-4 flex justify-between items-center">
        <div>
          <p className="text-sm text-primary-600">
            Welcome back, <span className="font-semibold text-primary-900">{session?.user?.email || 'User'}</span>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors">
            <Bell size={20} />
          </button>
          <button className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
