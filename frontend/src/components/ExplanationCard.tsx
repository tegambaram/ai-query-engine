import { Lightbulb } from 'lucide-react'

interface ExplanationCardProps {
  explanation: string
}

export default function ExplanationCard({ explanation }: ExplanationCardProps) {
  return (
    <div className="card animate-slide-up">
      <div className="card-header">
        <div className="p-1.5 bg-amber-500/20 rounded-lg">
          <Lightbulb className="w-4 h-4 text-amber-400" />
        </div>
        <span className="card-title">Business Explanation</span>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed">{explanation}</p>
    </div>
  )
}
