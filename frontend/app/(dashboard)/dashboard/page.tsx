'use client'

import { useState, useEffect } from 'react'
import Card from '@/components/Card'
import StatCard from '@/components/StatCard'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

interface DashboardStats {
  totalTrades: number
  winRate: number
  profitLoss: number
  totalReturn: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalTrades: 0,
    winRate: 0,
    profitLoss: 0,
    totalReturn: 0,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/trades/stats`)
        if (response.ok) {
          const data = await response.json()
          setStats(data)
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchStats()
  }, [])

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-primary-900 mb-2">Dashboard</h1>
        <p className="text-primary-600">Welcome back to your trading journal</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Trades"
          value={stats.totalTrades}
          icon={<AlertCircle className="text-primary-600" size={24} />}
        />
        <StatCard
          label="Win Rate"
          value={`${stats.winRate.toFixed(2)}%`}
          icon={<TrendingUp className="text-success" size={24} />}
        />
        <StatCard
          label="Profit/Loss"
          value={`$${stats.profitLoss.toFixed(2)}`}
          icon={stats.profitLoss >= 0 ? <TrendingUp className="text-success" size={24} /> : <TrendingDown className="text-danger" size={24} />}
          valueClassName={stats.profitLoss >= 0 ? 'text-success' : 'text-danger'}
        />
        <StatCard
          label="Total Return"
          value={`${stats.totalReturn.toFixed(2)}%`}
          icon={stats.totalReturn >= 0 ? <TrendingUp className="text-success" size={24} /> : <TrendingDown className="text-danger" size={24} />}
          valueClassName={stats.totalReturn >= 0 ? 'text-success' : 'text-danger'}
        />
      </div>

      {/* Recent Activity */}
      <Card title="Recent Trades" className="lg:col-span-2">
        <div className="text-center py-12 text-primary-600">
          <p>No trades yet. Create your first trade to get started.</p>
        </div>
      </Card>
    </div>
  )
}
