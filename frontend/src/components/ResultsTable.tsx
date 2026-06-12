import { Table2, Clock, Rows } from 'lucide-react'

interface ResultsTableProps {
  results: Record<string, unknown>[]
  rowCount: number
  executionTimeMs: number
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'number') {
    // Format large numbers with commas; decimals to 2dp
    return Number.isInteger(value)
      ? value.toLocaleString()
      : Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }
  if (typeof value === 'boolean') return value ? 'true' : 'false'
  // ISO date strings
  const str = String(value)
  if (/^\d{4}-\d{2}-\d{2}T/.test(str)) {
    return new Date(str).toLocaleDateString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric',
    })
  }
  return str
}

function getStatusColor(value: string): string {
  switch (value.toLowerCase()) {
    case 'completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    case 'pending':   return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
    case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30'
    case 'refunded':  return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    default:          return 'bg-gray-700/40 text-gray-300 border-gray-600/30'
  }
}

export default function ResultsTable({ results, rowCount, executionTimeMs }: ResultsTableProps) {
  if (results.length === 0) {
    return (
      <div className="card animate-slide-up">
        <div className="card-header">
          <div className="p-1.5 bg-emerald-500/20 rounded-lg">
            <Table2 className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="card-title">Query Results</span>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-gray-600">
          <Table2 className="w-10 h-10 mb-3 opacity-40" />
          <p className="text-sm">No results returned</p>
        </div>
      </div>
    )
  }

  const columns = Object.keys(results[0])

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div className="card-header mb-0">
          <div className="p-1.5 bg-emerald-500/20 rounded-lg">
            <Table2 className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="card-title">Query Results</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Rows className="w-3 h-3" />
            {rowCount.toLocaleString()} row{rowCount !== 1 ? 's' : ''}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {executionTimeMs}ms
          </span>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-800/60 border-b border-gray-800">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap"
                >
                  {col.replace(/_/g, ' ')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60">
            {results.map((row, i) => (
              <tr
                key={i}
                className="hover:bg-gray-800/30 transition-colors"
              >
                {columns.map((col) => {
                  const raw = row[col]
                  const formatted = formatValue(raw)
                  const isStatus = col.toLowerCase() === 'status' && typeof raw === 'string'

                  return (
                    <td key={col} className="px-4 py-3 text-gray-300 whitespace-nowrap">
                      {isStatus ? (
                        <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${getStatusColor(raw as string)}`}>
                          {formatted}
                        </span>
                      ) : (
                        <span className={
                          typeof raw === 'number' ? 'font-mono text-emerald-300' : ''
                        }>
                          {formatted}
                        </span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
