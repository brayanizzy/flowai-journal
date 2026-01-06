'use client'

import { useState, useEffect } from 'react'
import Card from '@/components/Card'
import TradeForm from '@/components/TradeForm'
import TradeTable from '@/components/TradeTable'
import { Plus } from 'lucide-react'

export default function TradesPage() {
  const [trades, setTrades] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchTrades()
  }, [])

  const fetchTrades = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/trades`)
      if (response.ok) {
        const data = await response.json()
        setTrades(data)
      }
    } catch (error) {
      console.error('Failed to fetch trades:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddTrade = async (formData: any) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/trades`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setShowForm(false)
        fetchTrades()
      }
    } catch (error) {
      console.error('Failed to add trade:', error)
    }
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-primary-900 mb-2">Trades</h1>
          <p className="text-primary-600">Manage and track your trading activity</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
        >
          <Plus size={20} />
          New Trade
        </button>
      </div>

      {/* Trade Form */}
      {showForm && (
        <Card title="Create New Trade">
          <TradeForm onSubmit={handleAddTrade} />
        </Card>
      )}

      {/* Trades Table */}
      <Card title="Trade History">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : trades.length > 0 ? (
          <TradeTable trades={trades} />
        ) : (
          <div className="text-center py-12 text-primary-600">
            <p>No trades yet. Click "New Trade" to create one.</p>
          </div>
        )}
      </Card>
    </div>
  )
}
