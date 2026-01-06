'use client'

import { useState, useEffect } from 'react'
import Card from '@/components/Card'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface AnalyticsData {
  daily: Array<{ date: string; profit: number; trades: number }>
  monthly: Array<{ month: string; profit: number; trades: number }>
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData>({
    daily: [],
    monthly: [],
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/analytics`)
        if (response.ok) {
          const analyticsData = await response.json()
          setData(analyticsData)
        }
      } catch (error) {
        console.error('Failed to fetch analytics:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-primary-900 mb-2">Analytics</h1>
        <p className="text-primary-600">Visualize your trading performance</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Daily Profit/Loss */}
          <Card title="Daily Profit/Loss" className="lg:col-span-1">
            {data.daily.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.daily}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.5rem',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    stroke="#475569"
                    dot={false}
                    name="Profit/Loss"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex justify-center py-12 text-primary-600">
                <p>No data available</p>
              </div>
            )}
          </Card>

          {/* Monthly Trades */}
          <Card title="Monthly Trade Count" className="lg:col-span-1">
            {data.monthly.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.5rem',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="trades" fill="#475569" name="Trades" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex justify-center py-12 text-primary-600">
                <p>No data available</p>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
