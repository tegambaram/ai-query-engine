import { useState } from 'react'
import { Database, LayoutDashboard, HelpCircle, MessageSquare, Zap } from 'lucide-react'
import QueryInput from '../components/QueryInput'
import SqlViewer from '../components/SqlViewer'
import ResultsTable from '../components/ResultsTable'
import ExplanationCard from '../components/ExplanationCard'
import LoadingSkeleton from '../components/LoadingSkeleton'
import ErrorAlert from '../components/ErrorAlert'
import { useGenerateQuery, extractErrorMessage } from '../hooks/useGenerateQuery'
import { QueryResultResponse } from '../services/api'
import clsx from 'clsx'

export default function Dashboard() {
  const [result, setResult] = useState<QueryResultResponse | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const { mutate, isPending } = useGenerateQuery()

  const handleQuery = (question: string) => {
    setErrorMsg(null)
    setResult(null)
    mutate(question, {
      onSuccess: (data) => setResult(data),
      onError: (err) => setErrorMsg(extractErrorMessage(err)),
    })
  }

  return (
    <div className="flex min-h-screen bg-gray-950 font-sans">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className="hidden lg:flex flex-col w-64 bg-gray-900 border-r border-gray-800 px-4 py-6 flex-shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-2 mb-8">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight">AI Query</p>
            <p className="text-xs text-gray-500 leading-tight">Engine</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 flex-1">
          <SidebarItem icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" active />
          <SidebarItem icon={<Database className="w-4 h-4" />} label="Schema Explorer" />
          <SidebarItem icon={<MessageSquare className="w-4 h-4" />} label="Query History" />
          <SidebarItem icon={<HelpCircle className="w-4 h-4" />} label="Help" />
        </nav>

        {/* Schema info */}
        <div className="mt-auto p-3 bg-gray-800/50 rounded-xl border border-gray-700/50 space-y-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Schema</p>
          <div className="space-y-1">
            <SchemaTag name="customers" cols="id, name, email, city, created_at" />
            <SchemaTag name="orders" cols="id, customer_id, amount, status, order_date" />
          </div>
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-gray-950/80 backdrop-blur-sm border-b border-gray-800 px-6 py-4">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex items-center gap-3">
              {/* Mobile logo */}
              <div className="lg:hidden w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-bold text-white">Dashboard</h1>
                <p className="text-xs text-gray-500 hidden sm:block">
                  Natural language → SQL → Results
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-900/40 border border-emerald-800/50 rounded-full text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Connected
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Page title */}
          <div>
            <h2 className="text-2xl font-bold text-white">Ask Your Data Anything</h2>
            <p className="text-sm text-gray-500 mt-1">
              Type a business question and get instant SQL queries with results.
            </p>
          </div>

          {/* Stats (static for design) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Tables" value="2" sub="customers, orders" color="brand" />
            <StatCard label="Customers" value="50" sub="seed records" color="purple" />
            <StatCard label="Orders" value="207+" sub="seed records" color="emerald" />
            <StatCard label="AI Model" value="Gemini" sub="2.0 Flash" color="amber" />
          </div>

          {/* Question card with original question (shown after result) */}
          {result && (
            <div className="card animate-fade-in">
              <div className="card-header">
                <div className="p-1.5 bg-blue-500/20 rounded-lg">
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                </div>
                <span className="card-title">Original Question</span>
              </div>
              <p className="text-base text-white font-medium">{result.question}</p>
            </div>
          )}

          {/* Query input */}
          <QueryInput onSubmit={handleQuery} isLoading={isPending} />

          {/* Error */}
          {errorMsg && (
            <ErrorAlert message={errorMsg} onDismiss={() => setErrorMsg(null)} />
          )}

          {/* Loading skeleton */}
          {isPending && <LoadingSkeleton />}

          {/* Results */}
          {result && !isPending && (
            <div className="space-y-4 animate-fade-in">
              <SqlViewer sql={result.sql} />
              <ExplanationCard explanation={result.explanation} />
              <ResultsTable
                results={result.results}
                rowCount={result.rowCount}
                executionTimeMs={result.executionTimeMs}
              />
            </div>
          )}

          {/* Empty state */}
          {!result && !isPending && !errorMsg && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 bg-gray-800/60 rounded-2xl flex items-center justify-center mb-4">
                <Database className="w-8 h-8 text-gray-600" />
              </div>
              <h3 className="text-base font-semibold text-gray-400 mb-1">No results yet</h3>
              <p className="text-sm text-gray-600 max-w-xs">
                Enter a business question above or click one of the example queries to get started.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

// ─── Helper sub-components ───────────────────────────────────────────────────

interface SidebarItemProps {
  icon: React.ReactNode
  label: string
  active?: boolean
}

function SidebarItem({ icon, label, active }: SidebarItemProps) {
  return (
    <button
      className={clsx(
        'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
        active
          ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
          : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/50',
      )}
    >
      {icon}
      {label}
    </button>
  )
}

interface SchemaTagProps {
  name: string
  cols: string
}

function SchemaTag({ name, cols }: SchemaTagProps) {
  return (
    <div>
      <p className="text-xs font-mono text-brand-400">{name}</p>
      <p className="text-xs text-gray-600 truncate">{cols}</p>
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string
  sub: string
  color: 'brand' | 'purple' | 'emerald' | 'amber'
}

const colorMap = {
  brand:   { bg: 'bg-brand-500/10',   text: 'text-brand-300',   border: 'border-brand-500/20' },
  purple:  { bg: 'bg-purple-500/10',  text: 'text-purple-300',  border: 'border-purple-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-300', border: 'border-emerald-500/20' },
  amber:   { bg: 'bg-amber-500/10',   text: 'text-amber-300',   border: 'border-amber-500/20' },
}

function StatCard({ label, value, sub, color }: StatCardProps) {
  const c = colorMap[color]
  return (
    <div className={clsx('rounded-xl p-3 border', c.bg, c.border)}>
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className={clsx('text-lg font-bold', c.text)}>{value}</p>
      <p className="text-xs text-gray-600">{sub}</p>
    </div>
  )
}
