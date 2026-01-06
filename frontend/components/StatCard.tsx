import { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  icon?: ReactNode
  valueClassName?: string
}

export default function StatCard({ label, value, icon, valueClassName = '' }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-primary-600 mb-2">{label}</p>
          <p className={`text-2xl font-bold ${valueClassName || 'text-primary-900'}`}>
            {value}
          </p>
        </div>
        {icon && <div className="text-primary-300">{icon}</div>}
      </div>
    </div>
  )
}
