'use client'

interface Trade {
  id: string
  symbol: string
  type: string
  entryPrice: number
  exitPrice: number
  quantity: number
  date: string
  profit: number
}

interface TradeTableProps {
  trades: Trade[]
}

export default function TradeTable({ trades }: TradeTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-primary-200">
            <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Symbol</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Type</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Entry</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Exit</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Quantity</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Date</th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-primary-900">P/L</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade) => (
            <tr key={trade.id} className="border-b border-primary-100 hover:bg-primary-50 transition-colors">
              <td className="px-6 py-4 text-sm font-semibold text-primary-900">{trade.symbol}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  trade.type === 'long'
                    ? 'bg-success text-white'
                    : 'bg-danger text-white'
                }`}>
                  {trade.type.toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-primary-700">${trade.entryPrice.toFixed(2)}</td>
              <td className="px-6 py-4 text-sm text-primary-700">${trade.exitPrice.toFixed(2)}</td>
              <td className="px-6 py-4 text-sm text-primary-700">{trade.quantity}</td>
              <td className="px-6 py-4 text-sm text-primary-700">{new Date(trade.date).toLocaleDateString()}</td>
              <td className={`px-6 py-4 text-sm font-semibold text-right ${
                trade.profit >= 0 ? 'text-success' : 'text-danger'
              }`}>
                ${trade.profit.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
