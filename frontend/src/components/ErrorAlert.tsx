import { AlertTriangle, X } from 'lucide-react'

interface ErrorAlertProps {
  message: string
  onDismiss: () => void
}

export default function ErrorAlert({ message, onDismiss }: ErrorAlertProps) {
  return (
    <div className="flex items-start gap-3 p-4 bg-red-950/40 border border-red-800/60 rounded-xl animate-fade-in">
      <div className="p-1.5 bg-red-500/20 rounded-lg flex-shrink-0 mt-0.5">
        <AlertTriangle className="w-4 h-4 text-red-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-red-300 mb-0.5">Query Failed</p>
        <p className="text-sm text-red-400/80">{message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="flex-shrink-0 p-1 rounded-lg hover:bg-red-800/30 text-red-400 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
