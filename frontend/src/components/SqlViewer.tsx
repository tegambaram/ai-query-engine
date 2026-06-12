import { useState } from 'react'
import { Code2, Copy, Check } from 'lucide-react'

interface SqlViewerProps {
  sql: string
}

export default function SqlViewer({ sql }: SqlViewerProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(sql)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Simple SQL syntax highlighting
  const highlightSql = (sql: string): string => {
    const keywords = [
      'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'FULL',
      'ON', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'AS', 'AND', 'OR',
      'NOT', 'IN', 'LIKE', 'BETWEEN', 'IS', 'NULL', 'COUNT', 'SUM', 'AVG', 'MAX',
      'MIN', 'DISTINCT', 'WITH', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'BY',
      'DESC', 'ASC', 'COALESCE', 'ROUND', 'CAST', 'OVER', 'PARTITION',
    ]
    let result = sql
    keywords.forEach((kw) => {
      const regex = new RegExp(`\\b(${kw})\\b`, 'gi')
      result = result.replace(regex, `<span class="text-brand-400 font-semibold">$1</span>`)
    })
    // Strings
    result = result.replace(/'([^']*)'/g, `<span class="text-emerald-400">'$1'</span>`)
    // Numbers
    result = result.replace(/\b(\d+(\.\d+)?)\b/g, `<span class="text-amber-400">$1</span>`)
    return result
  }

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div className="card-header mb-0">
          <div className="p-1.5 bg-purple-500/20 rounded-lg">
            <Code2 className="w-4 h-4 text-purple-400" />
          </div>
          <span className="card-title">Generated SQL</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white border border-gray-700 transition-all"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
      </div>

      <div className="relative">
        <pre className="bg-gray-950 border border-gray-800 rounded-xl p-4 overflow-x-auto text-sm font-mono leading-relaxed">
          <code
            dangerouslySetInnerHTML={{ __html: highlightSql(sql) }}
            className="text-gray-300"
          />
        </pre>
      </div>
    </div>
  )
}
