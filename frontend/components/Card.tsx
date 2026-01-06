import { ReactNode } from 'react'

interface CardProps {
  title?: string
  children: ReactNode
  className?: string
}

export default function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-card p-6 ${className}`}>
      {title && (
        <h2 className="text-xl font-bold text-primary-900 mb-6">{title}</h2>
      )}
      {children}
    </div>
  )
}
